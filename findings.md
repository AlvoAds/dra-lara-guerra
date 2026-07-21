# findings.md — Dra. Lara Guerra

## Descobertas e decisões

**RQE pendente**
O RQE da Dra. Lara não foi informado. Substituir "[RQE a confirmar]" antes de publicar.
Localizar no certificado de residência médica ou no portal cfm.org.br.

**Depoimentos ilustrativos**
O dono não tinha depoimentos reais disponíveis. Foram criados 3 relatos ilustrativos dentro das
regras do CFM (sem prometer resultado, sem superlativos). Disclaimer visível abaixo da seção.
Substituir por relatos reais quando disponíveis.

**Foto disponível e de qualidade**
fotos/medico.jpg — foto profissional, blazer preto, adequada para hero. Usada como foto circular
no hero com borda dourada.

**Tirzepatida não citada nominalmente**
O dono mencionou tirzepatida como recurso clínico. Na página, tratada como "medicações modernas
sob prescrição" para evitar sensacionalismo e cumprir o CFM. O FAQ responde à pergunta sobre
injetáveis sem citar marcas.

**Stack: HTML puro em vez de Astro**
Por ser a primeira LP do kit e o dono ser iniciante, optou-se por HTML+CSS puro.
Resultado idêntico para o usuário final; sem etapa de build; deploy por arrastar a pasta.
Quando houver segunda LP, avaliar migração para Astro conforme o PROTOCOLO.

**Google Ads: espaço reservado**
Função gtag_report_conversion() declarada mas comentada. Desbloquear e preencher
AW-XXXXXXXXX/label quando o cliente ativar Google Ads.

**Logo original era 4,7 MB (2026-07-19)**
O arquivo logo.png veio em 2366×1824 px. Como na página ele aparece com no máximo 44 px de
altura, foi redimensionado para 311×240 px (93 KB). Original preservado em fotos/logo-original.png
na raiz do kit. Lição para próximas LPs: sempre conferir o peso das imagens antes de publicar.

**Melhorias pendentes identificadas na análise (2026-07-19)**
~~Favicon, meta tags Open Graph e dados estruturados~~ — feitos no redesign premium.
Pendente: trocar og:image por URL absoluta após definir o domínio.

**Decisões do redesign premium (2026-07-19)**
- Canvas 2D custom no lugar de Three.js para o background molecular: mesmo resultado
  visual nesta complexidade, ~4 KB vs ~150 KB, e a meta Lighthouse >95 fica protegida.
- Verde do WhatsApp restrito ao botão flutuante; CTAs principais na paleta da marca
  (espresso/dourado) — decisão do dono.
- Preloader só na 1ª visita da sessão (sessionStorage), pulado em reduced-motion e
  Save-Data — tráfego pago não espera loader repetido.
- RQE removido da página até o número real existir (antes exibia "[a confirmar]" 3×).
- Especialidades viraram links de WhatsApp com mensagem contextual por área — o lead
  já chega qualificado ("consulta sobre obesidade e emagrecimento", etc.).
- Fontes self-hosted em fonts/ (subset latin). Se mudar pesos/estilos no CSS,
  baixar os woff2 correspondentes — não voltar ao Google Fonts.

**Aprendizados de performance / LCP (2026-07-19)**
- O elemento LCP no mobile é o EYEBROW do hero ("Endocrinologia e Metabologia...").
  Ele precisa ser 100% estático: qualquer animação (opacity OU transform) adia o LCP
  até o movimento parar — o Chrome só registra o paint final quando o elemento assenta.
  Regra para próximas LPs: nunca anime o maior texto acima da dobra.
- LCP observado == FCP observado (~1.57s) = o ideal já foi atingido; o LCP não pode
  ficar melhor que o FCP. Para baixar mais, só reduzindo o FCP (limitado por TTFB+CSS).
- CSS minificado (28→21 KB) foi TESTADO e revertido: ganho real ~35ms no Slow-4G, e um
  arquivo .min.css separado cria risco de servir estilo velho (o dono não regenera build).
  Servimos css/main.css legível de propósito — manutenção segura > 35ms imperceptíveis.
- Medição de Lighthouse neste notebook é ruidosa (±5 pontos) por contenção de CPU com
  os Chrome headless. Para número confiável: matar chromes órfãos, esperar ~6s, rodar
  mediana de 5. Número OFICIAL só no PageSpeed Insights (ambiente limpo) após publicar.
- Preloader é só desktop (1ª visita). No mobile ele cobria o hero e empurrava o LCP;
  desligá-lo no celular foi o maior ganho isolado de LCP.
