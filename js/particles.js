/* Constelação orgânica — rede de nós dourados com ligações por proximidade.
   · Drift orgânico: cada nó vagueia numa trajetória curva (duas ondas
     defasadas sobre uma âncora que deriva lentamente) — nunca retilíneo.
   · Ligações finas cuja opacidade decai com a distância.
   · Repulsão suave do cursor com easing (lerp) e retorno em mola.
   Canvas 2D puro, sem bibliotecas. DPR limitado a 2.
   Pausa fora da viewport e com a aba oculta. Máx. 45 nós. */

export function init(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true });
  const REPULSE = 120;   // raio de influência do cursor (px)

  let W = 0, H = 0;
  let nodes = [];
  let running = false, rafId = 0;
  const mouse = { x: -9999, y: -9999 };

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function seed() {
    const n = clamp(Math.round((W * H) / 34000), 24, 45);
    nodes = Array.from({ length: n }, () => {
      const z = rand(0.4, 1); // profundidade visual: tamanho, alpha, velocidade
      return {
        ax: rand(0, W), ay: rand(0, H),                  // âncora
        vax: rand(-0.05, 0.05) * z, vay: rand(-0.04, 0.04) * z,
        a1: rand(10, 26), a2: rand(6, 18),               // amplitudes do vaivém
        f1: rand(0.00006, 0.00012), f2: rand(0.00004, 0.0001),
        p1: rand(0, Math.PI * 2), p2: rand(0, Math.PI * 2),
        ox: 0, oy: 0,                                    // deslocamento pelo cursor
        x: 0, y: 0, z,
      };
    });
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function update(t) {
    for (const n of nodes) {
      n.ax += n.vax; n.ay += n.vay;
      if (n.ax < -40) n.ax = W + 40; else if (n.ax > W + 40) n.ax = -40;
      if (n.ay < -40) n.ay = H + 40; else if (n.ay > H + 40) n.ay = -40;

      // trajetória curva: duas ondas defasadas em cada eixo
      const wx = Math.sin(t * n.f1 + n.p1) * n.a1 + Math.cos(t * n.f2 + n.p2) * n.a2;
      const wy = Math.cos(t * n.f1 * 0.9 + n.p2) * n.a1 * 0.8 + Math.sin(t * n.f2 * 1.1 + n.p1) * n.a2;

      // repulsão suave do cursor
      const px = n.ax + wx + n.ox;
      const py = n.ay + wy + n.oy;
      const dx = px - mouse.x, dy = py - mouse.y;
      const d = Math.hypot(dx, dy);
      if (d < REPULSE && d > 0.5) {
        const f = (1 - d / REPULSE) * 3;
        n.ox = clamp(n.ox + (dx / d) * f, -60, 60);
        n.oy = clamp(n.oy + (dy / d) * f, -60, 60);
      }
      n.ox += -n.ox * 0.06; // retorno em mola, sem movimento brusco
      n.oy += -n.oy * 0.06;

      n.x = n.ax + wx + n.ox;
      n.y = n.ay + wy + n.oy;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const L = Math.min(150, W * 0.11);

    // ligações — opacidade decai com a distância
    ctx.lineWidth = 0.8;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const A = nodes[i], B = nodes[j];
        const d = Math.hypot(A.x - B.x, A.y - B.y);
        if (d < L) {
          const alpha = (1 - d / L) * 0.17 * ((A.z + B.z) / 2);
          ctx.strokeStyle = `rgba(146, 111, 66, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(A.x, A.y);
          ctx.lineTo(B.x, B.y);
          ctx.stroke();
        }
      }
    }

    // nós (halo suave + núcleo)
    for (const n of nodes) {
      const r = 1 + 1.9 * n.z;
      ctx.fillStyle = `rgba(201, 168, 108, ${(0.05 + 0.07 * n.z).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(184, 144, 90, ${(0.3 + 0.42 * n.z).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(t) {
    if (!running) return;
    update(t);
    draw();
    rafId = requestAnimationFrame(loop);
  }

  function play() {
    if (!running) { running = true; rafId = requestAnimationFrame(loop); }
  }
  function pause() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0 })
    .observe(canvas);
  document.addEventListener('visibilitychange', () =>
    document.hidden ? pause() : play()
  );

  addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    mouse.x = -9999; mouse.y = -9999;
  });

  let resizeT;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(resize, 200);
  }, { passive: true });

  resize();
  play();
}
