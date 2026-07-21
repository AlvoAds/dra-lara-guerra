# Product

## Register

brand

## Platform

web

## Users

A visitante principal é **mulher, geralmente 30+**, buscando cuidado em saúde hormonal, menopausa, SOP, tireoide e emagrecimento com acompanhamento médico. A página fala no feminino, mas permanece **aberta a todos os adultos** que procuram endocrinologia (diabetes, tireoide, obesidade) — homens não devem se sentir excluídos.

Contexto de uso: quase sempre chega pelo **celular**, vinda de anúncio ou busca no Google, em Rio Verde — GO e região. Está decidindo se marca uma consulta e muitas vezes carrega insegurança ou receio de julgamento sobre o próprio corpo. O trabalho a ser feito é simples e único: **sentir confiança suficiente para agendar uma consulta pelo WhatsApp, agora**.

Observação de audiência: a cliente do projeto é a médica; a audiência da página são as pacientes em potencial. Toda decisão de design serve a paciente, não a médica.

## Product Purpose

Transformar quem chega do anúncio/busca em **consulta agendada pelo WhatsApp** para a Dra. Lara Guerra, endocrinologista e metabologista em Rio Verde — GO. É uma landing page de conversão: uma página, uma oferta, uma ação. Sucesso é medido por conversas iniciadas no WhatsApp e conversões registradas no Google Ads — não por tempo de permanência nem por volume de visitas.

## Positioning

Endocrinologia **individualizada e baseada em evidências, com escuta de verdade** — "cuide da sua saúde com quem entende de você". A afirmação estratégica que toda seção reforça: *o cuidado é construído em torno da pessoa, nunca um protocolo copiado.*

## Conversion & proof

- Primary e secondary CTA: **Primário** — Agendar consulta pelo WhatsApp (repetido no cabeçalho, hero, meio, CTA final e botão flutuante; cada especialidade abre o WhatsApp com a mensagem já pronta). **Secundário** — "Conhecer especialidades", para quem ainda não está pronto e precisa entender o atendimento antes de decidir.
- A linha que a visitante lembra depois de 10 segundos: **"Cuide da sua saúde com quem entende de você."**
- Belief ladder (o que ela precisa acreditar, em ordem, antes de agendar): (1) *é uma especialista qualificada* — CRM/GO 30.184, endocrinologista e metabologista; (2) *é competente e séria* — condutas baseadas em evidências, atendimento profissional; (3) *vai me ouvir e cuidar de mim como indivíduo* — escuta ativa, sem julgamentos, nenhum protocolo copiado; (4) *agendar é fácil e sem barreiras* — WhatsApp direto, sem encaminhamento, mensagem já preparada.
- Proof on hand: três depoimentos de pacientes marcados como ilustrativos com disclaimer na página (`content/dra-lara-guerra.json` → `depoimentos`); credencial CRM/GO 30.184; consultório físico no Setor Campestre, Rio Verde — GO; marcação `Physician` em schema.org. **Lacuna:** ainda não há avaliações reais do Google (`avaliacao_google` vazio) nem depoimentos verificados — prova social é o elo mais fraco da escada e vale reforçar quando houver material real.

## Brand Personality

Três palavras: **competente, acolhedora, individualizada**. O primeiro sentimento a transmitir é **confiança na competência** — autoridade médica, credibilidade, seriedade técnica. O calor humano (escuta ativa, ausência de julgamento, linguagem sem jargão) vem logo em seguida e sustenta a confiança, mas não a substitui: primeiro ela é competente, depois ela é acolhedora. Voz clara e direta, em português simples, tranquilizadora, nunca sensacionalista.

## Anti-references

A página **não pode parecer amadora ou caseira** — nada de desalinhamento, fontes padrão, fotos genéricas de banco de imagem, ar de "feito às pressas". Numa decisão de saúde, o acabamento é prova: uma página amadora derrubaria a confiança na competência médica antes mesmo do primeiro parágrafo. O padrão é artesanal e profissional.

## Design Principles

- **Competência se sente.** Cada elemento — tipografia, espaçamento, qualidade da foto, credencial visível — deve sinalizar autoridade médica antes de qualquer outra coisa. O acabamento é o primeiro argumento.
- **Individualizado, nunca copiado.** "Nenhum protocolo copiado" é a promessa; a página deve transmitir cuidado pessoal, não um molde genérico de clínica.
- **Ouvir antes de vender.** Calor e ausência de julgamento reduzem o medo de ser julgada antes de agendar. A escuta é diferencial competitivo, não enfeite.
- **Uma ação, sem atrito.** Um único caminho — WhatsApp — repetido sem pedidos concorrentes, com prioridade absoluta para o celular. Nada compete com o "Agendar consulta".
- **Acabamento é cuidado.** O polimento não é vaidade: é a prova visível de que o mesmo rigor será aplicado ao atendimento. Amadorismo seria contradizer a mensagem.

## Accessibility & Inclusion

Meta: **WCAG 2.1 nível AA**. Necessidades conhecidas: parte do público é mais velho ou tem baixa visão, então tipografia legível e contraste forte são inegociáveis (os tokens de cor já documentam razões de contraste AA+ sobre o fundo claro). Manter: navegação por teclado, `:focus-visible` visível, link "pular para o conteúdo", texto alternativo com voz de marca nas imagens, e alternativa de `prefers-reduced-motion` para todas as animações. A página já implementa a maior parte disso; o compromisso é não regredir.
