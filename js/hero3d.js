/* Hero 3D — campo de luz volumétrica (WebGL puro, sem bibliotecas).
   ─────────────────────────────────────────────────────────────────
   Milhares de partículas douradas derivam por um fluxo orgânico em
   PROFUNDIDADE 3D real: projeção em perspectiva, paralaxe pelo cursor,
   órbita lenta e ociosa, brilho aditivo sobre o espresso.
   Metáfora da marca: um sistema vivo em equilíbrio — sem clichê clínico.

   · Toda a animação roda na GPU (posição calculada no vertex shader):
     mantém 60fps mesmo com ~7 mil pontos.
   · Canvas OPACO (limpa em espresso) → composição previsível, brilho limpo.
   · Pausa fora da viewport e com a aba oculta. Recupera de context-lost.
   · O chamador só ativa em desktop capaz (ver main.js); aqui há fallback
     silencioso: se não houver WebGL, retorna false e o CSS assume. */

export function init(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: false,              // canvas opaco: pinta o próprio espresso
    antialias: false,          // o disco suave da partícula já é o AA
    depth: false,              // aditivo não precisa de teste de profundidade
    premultipliedAlpha: false,
    powerPreference: 'high-performance',
  }) || canvas.getContext('experimental-webgl');

  if (!gl) return false;

  /* ── Espresso (#1A0F0A) como cor de fundo do render ── */
  const BG = [0x1a / 255, 0x0f / 255, 0x0a / 255];
  const CAMDIST = 11.5;        // distância da câmera ao centro da nuvem
  const COUNT = 2600;          // discreto: poeira de luz, não campo cintilante

  /* ─────────────── Shaders ─────────────── */
  const VERT = `
    precision highp float;
    attribute vec3 aSeed;   // posição-âncora no volume
    attribute float aRnd;   // aleatório 0..1 (cor, tamanho, fase)

    uniform mat4  uProj;
    uniform mat4  uMV;      // modelView (inclui paralaxe + órbita)
    uniform float uTime;
    uniform float uSize;
    uniform float uDPR;

    varying vec3  vColor;
    varying float vAlpha;

    void main() {
      float t  = uTime;
      float ph = aRnd * 6.2831853;
      vec3  s  = aSeed;

      /* Fluxo orgânico: deslocamento LIMITADO em torno da âncora
         (a partícula orbita seu ponto → a nuvem nunca "esvazia").
         Frequências em razões irracionais + fase por partícula
         quebram qualquer padrão visível de onda. */
      vec3 p = s;
      p.x += 0.60 * sin(t * 0.11 + s.z * 0.53 + ph)
           + 0.28 * sin(t * 0.07 - s.y * 0.71 + ph * 1.7);
      p.y += 0.50 * sin(t * 0.09 - s.x * 0.61 + ph * 1.3)
           + 0.24 * cos(t * 0.06 + s.z * 0.64 + ph);
      p.z += 0.45 * sin(t * 0.08 + s.y * 0.42 + ph)
           + 0.22 * cos(t * 0.06 - s.x * 0.55 + ph * 1.4);

      vec4 mv = uMV * vec4(p, 1.0);
      gl_Position = uProj * mv;

      /* Tamanho em perspectiva (mais perto = maior), com variação por partícula. */
      gl_PointSize = clamp(
        uDPR * uSize * (300.0 / -mv.z) * (0.35 + aRnd * 0.82),
        0.5, 32.0 * uDPR
      );

      /* Névoa: o fundo da nuvem derrete no escuro; a frente some no clip. */
      float far  = smoothstep(-(CAMDIST_C + 8.5), -(CAMDIST_C + 1.0), mv.z);
      float near = smoothstep(-(CAMDIST_C - 8.0), -(CAMDIST_C - 4.2), mv.z);
      float fog  = far * mix(1.0, 0.35, near);
      vAlpha = (0.12 + 0.24 * aRnd) * fog;   // bem mais fraco: atmosfera, não brilho

      /* Paleta dourada: caramelo → ouro, com pouquíssimo brilho quente. */
      vec3 caramel = vec3(0.68, 0.51, 0.31);
      vec3 gold    = vec3(0.80, 0.66, 0.42);
      vec3 lite    = vec3(0.93, 0.83, 0.62);
      vec3 col = mix(caramel, gold, smoothstep(0.0, 0.8, aRnd));
      col = mix(col, lite, smoothstep(0.92, 1.0, aRnd) * 0.5);
      vColor = col;
    }
  `.replace(/CAMDIST_C/g, CAMDIST.toFixed(1));

  const FRAG = `
    precision highp float;
    varying vec3  vColor;
    varying float vAlpha;
    uniform float uOpacity;

    void main() {
      vec2  c = gl_PointCoord - 0.5;
      float d = length(c);
      if (d > 0.5) discard;
      float disc = smoothstep(0.5, 0.0, d);      // disco suave
      float core = smoothstep(0.22, 0.0, d);     // núcleo levemente mais quente
      vec3  col  = vColor + core * 0.10;
      float a    = disc * vAlpha * uOpacity;
      gl_FragColor = vec4(col, a);
    }
  `;

  /* ─────────────── Compilação ─────────────── */
  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn('[hero3d] shader:', gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return false;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('[hero3d] link:', gl.getProgramInfoLog(prog));
    return false;
  }
  gl.useProgram(prog);

  /* ─────────────── Geometria (nuvem volumétrica) ─────────────── */
  const seeds = new Float32Array(COUNT * 3);
  const rnds = new Float32Array(COUNT);
  // distribuição em sino (soma de aleatórios) → densa no centro, macia nas bordas.
  // Deslocada para a DIREITA (+x): a luz se junta ao redor do retrato e deixa o
  // lado do título limpo e escuro — negativo proposital, menos poluição.
  const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  for (let i = 0; i < COUNT; i++) {
    seeds[i * 3]     = bell() * 5.2 + 2.4;   // x — concentrado no centro-direita
    seeds[i * 3 + 1] = bell() * 4.2;         // y
    seeds[i * 3 + 2] = bell() * 4.6;         // z — profundidade
    rnds[i] = Math.random();
  }

  const seedBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  const aSeed = gl.getAttribLocation(prog, 'aSeed');
  gl.enableVertexAttribArray(aSeed);
  gl.vertexAttribPointer(aSeed, 3, gl.FLOAT, false, 0, 0);

  const rndBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, rndBuf);
  gl.bufferData(gl.ARRAY_BUFFER, rnds, gl.STATIC_DRAW);
  const aRnd = gl.getAttribLocation(prog, 'aRnd');
  gl.enableVertexAttribArray(aRnd);
  gl.vertexAttribPointer(aRnd, 1, gl.FLOAT, false, 0, 0);

  const uProj = gl.getUniformLocation(prog, 'uProj');
  const uMV = gl.getUniformLocation(prog, 'uMV');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uSize = gl.getUniformLocation(prog, 'uSize');
  const uDPR = gl.getUniformLocation(prog, 'uDPR');
  const uOpacity = gl.getUniformLocation(prog, 'uOpacity');

  /* ─────────────── Estado ─────────────── */
  let W = 0, H = 0, dpr = 1;
  let running = false, rafId = 0, t0 = performance.now();
  let opacity = 0;                       // fade-in suave
  const mouse = { x: 0, y: 0 };          // -1..1
  const rot = { yaw: 0, pitch: 0 };      // paralaxe suavizada

  gl.clearColor(BG[0], BG[1], BG[2], 1);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE);    // aditivo → acúmulo luminoso

  /* ── mat4 mínimas (coluna-maior) ── */
  const proj = new Float32Array(16);
  const mv = new Float32Array(16);
  function perspective(out, fovy, aspect, near, far) {
    const f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = 2 * far * near * nf; out[15] = 0;
  }
  // modelView = T(0,0,-CAMDIST) · Ry(yaw) · Rx(pitch)
  function modelView(out, yaw, pitch, dist) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cx = Math.cos(pitch), sx = Math.sin(pitch);
    // R = Ry · Rx
    const r00 = cy,        r01 = sy * sx,        r02 = sy * cx;
    const r10 = 0,         r11 = cx,             r12 = -sx;
    const r20 = -sy,       r21 = cy * sx,        r22 = cy * cx;
    out[0] = r00; out[1] = r10; out[2] = r20; out[3] = 0;
    out[4] = r01; out[5] = r11; out[6] = r21; out[7] = 0;
    out[8] = r02; out[9] = r12; out[10] = r22; out[11] = 0;
    out[12] = 0;  out[13] = 0;  out[14] = -dist; out[15] = 1;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    W = Math.max(1, rect.width); H = Math.max(1, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    perspective(proj, 0.82, W / H, 0.1, 60);
    gl.uniformMatrix4fv(uProj, false, proj);
    gl.uniform1f(uDPR, dpr);
  }

  function frame(now) {
    if (!running) return;
    const t = (now - t0) / 1000;
    opacity += (1 - opacity) * 0.02;     // ramp ~1.2s

    // paralaxe suave: mouse discreto + balanço lento LIMITADO (sem giro contínuo)
    const tgtYaw = mouse.x * 0.10 + Math.sin(t * 0.05) * 0.05;
    const tgtPitch = mouse.y * 0.07;
    rot.yaw += (tgtYaw - rot.yaw) * 0.04;
    rot.pitch += (tgtPitch - rot.pitch) * 0.04;

    modelView(mv, rot.yaw, rot.pitch, CAMDIST);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(uMV, false, mv);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uSize, 1.0);
    gl.uniform1f(uOpacity, opacity);
    gl.drawArrays(gl.POINTS, 0, COUNT);
    rafId = requestAnimationFrame(frame);
  }

  function play() { if (!running) { running = true; t0 = performance.now() - 400; rafId = requestAnimationFrame(frame); } }
  function pause() { running = false; cancelAnimationFrame(rafId); }

  /* ─────────────── Ciclo de vida ─────────────── */
  new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0 }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));

  addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = -((e.clientY / innerHeight) * 2 - 1);
  }, { passive: true });

  let resizeT;
  addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(resize, 200); }, { passive: true });

  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pause(); });
  canvas.addEventListener('webglcontextrestored', () => { resize(); play(); });

  resize();
  play();
  return true;
}
