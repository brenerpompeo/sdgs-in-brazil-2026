# Runbook — edições do SDGs in Brazil

Site oficial e perene: https://sdgsinbrazil.pactoglobal.org.br (Vercel, projeto `sdgsinbrazil2026`).
O site não é mais uma landing de um ano só: a home apresenta o fórum, a última edição e a captação da próxima, e cada edição realizada vira uma página de acervo (`/2026`, `/2025`…).

Toda mudança de fase passa por **um arquivo**: `src/data/editions.ts`. Campos `null` escondem o bloco correspondente na UI — nunca preencha com estimativa.

---

## 1. Estrutura canônica da home (padrão oficial da comunicação)

A ordem abaixo vale para todos os sites de evento da casa. O menu do Header (`src/components/Header.tsx`) e o rodapé seguem a mesma sequência. Não reordene sem decisão da comunicação.

| # | Bloco | Componente | Âncora |
|---|---|---|---|
| 1 | O que é o evento e o que ele entrega: Hero (logo, selo da próxima edição, CTAs da fase) + Sobre (tom atemporal) + cards "o que entrega" | `Hero.tsx`, `home/AboutForum.tsx` | `#o-forum` |
| 2 | Última edição: tema, data, local, participantes, big numbers, vídeo memória, palestrantes, link para a página da edição e faixa de acesso ao acervo | `home/LastEdition.tsx`, `EditionNumbers.tsx`, `EditionArchiveStrip.tsx` | `#edicao-2026` |
| 3 | Chamada para ser parceiro (faixa curta) | `home/PartnerBand.tsx` | → `#seja-parceiro` |
| 4 | Contexto: AGNU, Agenda 2030/ODS, por que a semana em Nova York | `home/ContextSection.tsx` | `#contexto` |
| 5 | Sobre o Pacto Global da ONU e a Rede Brasil + realizadores/patrocinadores da última edição | `home/PactoGlobal.tsx`, `EditionPartners.tsx` | `#pacto-global` |
| 6 | Galeria (sempre rotulada com a edição das fotos) | `Gallery2025.tsx` | `#galeria-2025` |
| 7 | Redes sociais (oculta enquanto `SOCIAL_LINKS` estiver vazio) | `home/SocialLinks.tsx` | `#redes` |
| 8 | FAQ | `Faq.tsx` | `#faq` |
| 9 | Seja parceiro: benefícios + contato de parcerias (mailto) + "Quero ser avisado(a)" como ação secundária | `home/PartnerSection.tsx` | `#seja-parceiro` |
| — | Footer | `Footer.tsx` | — |

"Quem já passou pelo SDGs in Brazil" (`PastLeaders.tsx`) fica na página `/2025`, para manter a home enxuta.

## 2. Rotas

| Rota | Conteúdo |
|---|---|
| `/` | Home perene (estrutura canônica acima) |
| `/edicoes` | Índice do acervo: próxima edição + cards das edições realizadas |
| `/2026` | Edição realizada: abertura (tema, stats, três forças), programação + modal de sessão, palestrantes, local, parceiros (com a arte de data), CTA da próxima edição |
| `/2025` | Edição realizada: galeria oficial + "Quem já passou", CTA da próxima edição |
| qualquer outra | Redireciona para `/` |

- Roteador sem dependência: `src/router.tsx` (`usePath`, `navigate`, `<Link>`). Rotas conhecidas em `KNOWN_ROUTES`; componentes em `PAGES` (`src/App.tsx`).
- Âncoras antigas da landing 2026 (`/#programacao`, `/#palestrantes`, `/#sobre`, `/#local`) levam a `/2026#…` (`LEGACY_HOME_ANCHORS`).
- Título, descrição, canonical e Open Graph por rota e idioma: `src/seo.ts` + `meta.routes` nos dicionários.
- `vercel.json` reescreve qualquer caminho sem extensão para `index.html` e remove barra final (`trailingSlash: false`). `vite.config.ts` usa `base: '/'`.

## 3. Virar a fase da próxima edição

Edite `NEXT_EDITION` em `src/data/editions.ts`:

| Fase | O que mudar | Efeito no site |
|---|---|---|
| **Em preparação** (atual) | `status: 'em-preparacao'`, `date: null`, `venue: null`, `startsAt: null` | Selo "Próxima edição · 2027 · Data a anunciar"; CTA "Quero ser avisado(a)"; sem contagem |
| **Data confirmada** | `status: 'data-confirmada'`, `date: { 'pt-BR': '17 de setembro de 2027', 'en-US': 'September 17, 2027' }`, `venue` (PT/EN), `startsAt: '2027-09-17T10:00:00-04:00'` | Selo e FAQ mostram data/local; contagem regressiva liga sozinha |
| **Inscrições abertas** | `status: 'inscricoes-abertas'`, `interestUrl: 'https://…'` | CTA vira "Inscreva-se/Register" e abre o formulário em nova aba (o aviso de mailto some) |
| **Ao vivo** | nada obrigatório; a contagem some sozinha quando `startsAt` passa | — |
| **Realizada** | ver seção 4 | — |

Enquanto `interestUrl` for `null`, "Quero ser avisado(a)" abre um e-mail para `EVENT_CONTACT_EMAIL` (hoje = contato de parcerias; **TODO comunicação:** indicar a caixa do evento).

Regras de segurança:
- Data e local só com confirmação oficial. A contagem só aparece com `startsAt` definido **e no futuro**.
- `date`/`venue` são textos por extenso já traduzidos (PT e EN).

## 4. Depois do evento: criar a página da edição realizada

Exemplo para 2027.

1. **Config** — em `src/data/editions.ts`, crie `EDITION_2027` (copie `EDITION_2026`): `path: '/2027'`, tema, data, `isoDate`, local, contexto, resumo **no passado**, `numbers` (só números oficiais ou contados dos dados), `hasSchedule/hasSpeakers/hasGallery`, `memoryVideo`.
   Coloque-a no início de `EDITIONS` — `LAST_EDITION` passa a ser 2027 automaticamente (bloco 2 da home, Hero "Reviver a edição…", acervo).
2. **Próxima edição** — atualize `NEXT_EDITION` para o ano seguinte, de volta a `em-preparacao`.
3. **Rota** — em `src/router.tsx`, acrescente `'/2027'` a `RoutePath` e `KNOWN_ROUTES`; em `src/App.tsx`, registre a página em `PAGES`; em `src/seo.ts`, a chave em `ROUTE_KEYS`; nos dois dicionários, `meta.routes.e2027`. Ajuste `EditionPath` em `editions.ts`.
4. **Página** — crie `src/pages/Edition2027Page.tsx` a partir de `Edition2026Page.tsx`.
5. **Dados da programação** — hoje `scheduleData.ts`/`speakersData.ts` são da edição 2026. Antes de trocar pelo conteúdo de 2027, renomeie-os (ex.: `scheduleData2026.ts`) e aponte `Edition2026Page`/`EDITION_2026` para eles, para não apagar o acervo.
6. **Home** — o id `#edicao-2026` do bloco 2, o menu e o rodapé citam 2026: troque para o novo ano (`LastEdition.tsx`, `Header.tsx`, `Footer.tsx`, `nav.edition2026` nos dicionários) e mantenha um redirecionamento em `LEGACY_HOME_ANCHORS` se necessário.
7. **SEO** — acrescente a URL em `public/sitemap.xml` e um `Event` em `subEvent` no JSON-LD do `index.html`.
8. **Copy no passado** — revise PT e EN de tudo o que a página reaproveita (programação, palestrantes, local): sem "garanta", "confirmados", "check-in inicia", "traga passaporte".

## 5. Onde fica cada coisa

| Item | Local | Observação |
|---|---|---|
| Fotos da edição 2025 | `public/assets/sdgs_2025/` | Lidas por `src/data/gallery2025.ts`. Só fotos de 2025 nessa pasta — tudo nela é rotulado "Edição 2025". |
| Fotos de novas edições | `public/assets/sdgs_<ano>/` + um módulo como `gallery2025.ts` | Nunca misturar edições. Comprimir antes (o repositório já tem `optimized/`). |
| Fotos de palestrantes | `public/assets/speakers/` | Resolvidas por nome (`src/i18n/speakerPhotos.ts`). |
| Personalidades de edições anteriores | `src/data/pastLeadersData.ts` + `public/assets/leaders/` | Rotuladas como "edições anteriores" (sem ano registrado). |
| Vídeo memória | `memoryVideo` da edição em `editions.ts` | ID do YouTube; `null` esconde. |
| Números | `numbers` da edição em `editions.ts` | Só oficiais ou derivados dos dados. Público presente ≠ capacidade prevista. |
| Lockup de marcas (PT/EN) | `public/assets/marcas-v2.png`, `marcas_en-v2.png` | É o lockup **da edição 2026**; sempre exibido com rótulo do ano. Ao trocar, versione o nome (`-v3`) e atualize `PT_ART`/dicionários e o `brandsAlt`. |
| Arte de data (PT/EN) | `public/assets/data_horizontal.png`, `data_horizontal_en.png` | Tem "18/09/2026" embutido: **só na página /2026**, nunca na home. |
| Imagem de compartilhamento | `public/assets/og-image.jpg` | **TODO comunicação:** a atual tem a data de 2026 embutida; precisa de versão perene. |
| Textos | `src/i18n/dictionaries/pt-BR.ts` (fonte da forma) e `en-US.ts` | Chave faltando ou sobrando em EN quebra o build. |
| Redes sociais | `src/data/social.ts` | **TODO comunicação:** URLs oficiais; vazio = seção e item de menu ocultos. |
| Contatos | `PARTNER_CONTACT`, `EVENT_CONTACT_EMAIL` em `editions.ts` | |

## 6. Checklist pós-evento

- [ ] Fase virada (seção 3) e página da edição criada (seção 4).
- [ ] Copy da edição realizada no passado, em PT **e** EN.
- [ ] Fotos oficiais da nova edição recebidas, comprimidas e numa pasta própria; galeria rotulada com o ano.
- [ ] Nenhuma foto de uma edição apresentada como de outra (Hero, About, cards).
- [ ] Números oficiais (público, sessões, palestrantes) conferidos com a comunicação; o resto `null`.
- [ ] Vídeo memória publicado e `memoryVideo` preenchido.
- [ ] Lockup de patrocinadores da edição atualizado e rotulado com o ano.
- [ ] `og-image` revisada (sem data vencida).
- [ ] `sitemap.xml` e JSON-LD atualizados.
- [ ] `npm run build` sem erros; conferir `/`, `/edicoes` e as páginas de edição em 320px e 1440px, nos dois idiomas.
- [ ] Links antigos com âncora (`/#programacao` etc.) continuam chegando ao lugar certo.

Nota: elaborado com apoio de IA, revisar antes de finalizar.
