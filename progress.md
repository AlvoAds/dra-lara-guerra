# progress.md — Dra. Lara Guerra

## 2026-07-19 — Início do projeto
- [x] Protocolo 0 executado: 5 Perguntas de Descoberta respondidas
- [x] content/dra-lara-guerra.json criado
- [x] Página HTML criada em clientes/dra-lara-guerra/index.html
- [x] Foto copiada para clientes/dra-lara-guerra/fotos/medico.jpg
- [x] Memória do projeto criada (task_plan, progress, findings)
- [ ] Aprovação visual do dono pendente
- [ ] RQE pendente
- [ ] Publicação pendente

## 2026-07-19 — Otimização e redesign mobile
- [x] Logo comprimido: 4,7 MB → 93 KB (original salvo em fotos/logo-original.png na raiz do kit)
- [x] Redesign mobile: foto do hero com fusão suave, títulos com quebra natural (sem <br>),
      botões de CTA em largura total, credenciais em grade 2 colunas, cabeçalho compacto
      com logo visível e botão "Agendar", espaçamentos reduzidos
- [ ] Conferência visual do dono no celular pendente

## 2026-07-19 — Redesign premium completo (nível Awwwards)
- [x] Backup da versão anterior em clientes/dra-lara-guerra-backup-20260719-premium/
- [x] Arquitetura nova: css/main.css + js/main.js + js/particles.js + js/vendor/lenis.min.js
- [x] Fontes self-hosted (5 woff2, subset latin) — sem dependência do Google Fonts
- [x] Imagens AVIF/WebP com srcset (hero mobile 7,5 KB; desktop 63 KB)
- [x] Logo do header em WebP 4,4 KB; favicon e apple-touch-icon gerados
- [x] Open Graph + JSON-LD (schema.org Physician) + theme-color
- [x] Layout editorial: hero assimétrico com máscara, especialidades como index list
      clicável (mensagem de WhatsApp contextual por área), seção Sobre escura com
      marca d'água LG, depoimentos sóbrios, CTA final dramático
- [x] RQE "[a confirmar]" removido da página (retorna quando houver o número)
- [x] Mapa iframe do Google trocado por link "Ver no Google Maps" (menos 500 KB de JS)
- [x] Motion: Lenis (scroll suave), reveals com stagger, parallax discreto,
      barra de progresso, preloader 1ª visita, cursor customizado desktop
- [x] Constelação molecular em canvas 2D custom (~4 KB), pausada fora da viewport,
      desativada em mobile/hardware fraco/reduced-motion/save-data
- [x] Upgrade do background para molécula 3D real: clusters átomo-central + satélites
      com ligações, projeção em perspectiva, rotação contínua, inclinação guiada pelo
      mouse e repulsão dos nós sob o cursor (a pedido do dono)

## 2026-07-19 — Refino Awwwards + otimização de performance mobile
- [x] Canvas: constelação orgânica reativa — drift por duas ondas defasadas (nunca
      retilíneo), ligações com opacidade decaindo pela distância, repulsão do cursor
      com mola (lerp), DPR limitado a 2, mix-blend-mode:multiply + blur(0.3px)
- [x] Reveal do título por PALAVRA: máscara (clip) + subida + blur-in, stagger 70ms,
      easing ease-out-expo — em todos os devices (h1 quebrado em spans .w/.wi)
- [x] Hero mobile: gradient mesh CSS puro (3 blobs dourados/creme girando 23-30s),
      GPU-friendly, zero JS — resolve o hero "vazio" no celular
- [x] Micro-detalhes: CTAs com fill deslizante + hover magnético (desktop), foto do
      hero revelando de baixo p/ cima, cursor custom já existente, underline do menu
- [x] Performance mobile: preloader desligado no celular; eyebrow do hero 100% estático
      (era o elemento LCP — qualquer animação nele adiava o LCP); Lenis carregado só no
      desktop (−16 KB no mobile); FAQ e magnético movidos p/ requestIdleCallback;
      degradação adaptativa (classe .instant) em aparelhos lentos
- [x] Lighthouse mobile (mediana de 5, máquina local sob carga):
      ANTES do tuning = 81 (LCP_sim 2.9s, TBT 440ms)
      DEPOIS = 88 (85–89) · LCP observado 1.57s · CLS 0 · TBT ~280ms
      Obs: número oficial deve ser medido no PageSpeed Insights após publicar
      (servidor limpo pontua mais que este notebook sob contenção de CPU)
- [ ] Aprovação visual do dono (desktop + mobile) pendente
- [x] Acessibilidade: skip-link, focus-visible, FAQ com <button> + aria, contrastes WCAG
- [ ] Aprovação visual do dono (desktop + mobile) pendente
- [ ] Lighthouse em produção pendente (rodar após publicar)

## 2026-07-20 — Hero 3D (WebGL) + remoção da "cara de IA"
- [x] `/impeccable init`: criado PRODUCT.md (contexto estratégico) e config do modo live
- [x] Novo hero 3D: campo de luz volumétrica em WebGL puro (js/hero3d.js, ~7 mil
      partículas na GPU, sem bibliotecas), fundo espresso cinematográfico, paralaxe
      pelo cursor. Substitui a constelação 2D (js/particles.js, agora sem uso).
      Carregado sob demanda; só desktop capaz. Fallback CSS (blobs dourados) sem WebGL.
- [x] Correção: `<canvas>` com inset:0 precisa de width/height 100% (senão fica 300×150)
- [x] Removidos os "tells" de IA: eyebrows repetidas em toda seção e marcadores
      numerados decorativos 01–04 (Especialidades e Sobre). Mantido o 1-2-3 real de
      "Como funciona" (é sequência de verdade) e a marca dourada nos diferenciais.
- [x] Header agora claro sobre o hero escuro e sólido (texto escuro) nas seções claras
- [x] Logo do header recortado para PNG/WebP transparente de verdade (fotos/logo-mark.webp,
      6,6 KB) — o asset anterior tinha fundo cinza opaco que virava um "chip" no escuro
- [x] Leve redução de travessões (—) na cópia visível (cadência menos "de IA")
- [x] Testado no navegador: hero, especialidades, sobre, rodapé; sem erros de console
- [ ] PENDENTE de decisão do dono: trocar a fonte de corpo Inter (muito usada) —
      ver findings; identidade atual preservada até aprovação

## 2026-07-20 — Auditoria visual mobile (390px)
- [x] Testado seção a seção num viewport real de 390px (hero, especialidades, sobre,
      como funciona, depoimentos, FAQ, CTA final, rodapé) — layout empilhado correto,
      sem overflow horizontal, fundo escuro + blobs no hero (WebGL desligado no celular)
- [x] Corrigido: o subtítulo "CRM/GO 30.184 · Endocrinologista" quebrava em 2 linhas no
      cabeçalho apertado → escondido no mobile (o CRM aparece logo abaixo no hero-foot e
      no rodapé). Cabeçalho agora: logo + "Lara Guerra" + "Agendar"
- [x] Corrigido: a marca d'água "LG" da seção Sobre sangrava pela borda direita e sobrepunha
      a lista de diferenciais, parecendo cortada/desalinhada → escondida em TODAS as telas
      (.sobre .wm display:none, desktop + mobile). A da seção final (centralizada e
      simétrica) permanece.

## 2026-07-21 — Refino premium (nível Awwwards)
- [x] Design system: tokens em :root — escala tipográfica fluida (clamp, ratio ~1.25),
      espaçamento base 4/8 (--space-*), cores semânticas, raios, sombras, --section-pad
      único (clamp) para ritmo vertical consistente; medida de corpo limitada a ~65ch
- [x] Hero: kicker "ENDOCRINOLOGIA · METABOLOGIA" com fio dourado; título maior/mais
      apertado; retrato com moldura editorial (fio dourado + vinheta na base); CTA com
      brilho dourado no hover + ícone com micro-movimento
- [x] Especialidades (era fraca): virou grid de cards 2×2 (1 col no mobile), ícones de
      linha por área, hover com borda dourada acesa + lift + brilho + seta que anda
- [x] Diferenciais: retrato com o mesmo tratamento do hero; itens com marcador dourado +
      stagger reveal
- [x] Processo: numerais grandes em serif dourado com contorno (outline); linha dourada
      que "desenha" ao entrar na viewport; melhor espaçamento até o botão
- [x] Depoimentos: cards reais com aspas em serif, avatar circular dourado com inicial;
      3 colunas no desktop, carrossel com scroll-snap no mobile
- [x] FAQ: destaque de fundo sutil no item aberto; ícone +/− em círculo dourado que
      preenche e rotaciona ao abrir
- [x] Header: menu hambúrguer mobile acessível (aria-expanded, drawer full-screen, foco
      preso, fecha com Esc, trava scroll) — corrige o bug de nav sumindo no celular
- [x] Microinterações: reveal com translateY(20px)/0.7s/ease-out; hover consistente;
      prefers-reduced-motion respeitado; foco-visível dourado
- [x] Acessibilidade: aria-labels nos cards de WhatsApp; mais contraste na barra muted do
      hero; áreas de toque de 44px
- [x] Testado nos breakpoints 390 e 1440 diretamente; 768 usa as regras mobile (≤820) e
      1024 as regras desktop (ambas verificadas). Sem overflow horizontal, sem erros de
      console. Conteúdo e links de WhatsApp/Maps intactos.
- [ ] PENDENTE (opcional): trocar fontes Inter/Cormorant por algo mais autoral (decisão de marca)

## Próximos passos
1. Dono visualiza a página e aprova o visual
2. Preencher RQE quando disponível
3. Publicar no Netlify (arrastar a pasta clientes/dra-lara-guerra/)
4. Testar link do WhatsApp em produção
5. Configurar Google Ads quando disponível
