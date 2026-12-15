# 🕹️ Motor de Gamificação & Progressão Visual por XP

A gamificação da Camis GameDev fundamenta-se nos princípios de **Game Thinking**, psicologia comportamental (dopamina, autodeterminação e loops de recompensa positiva) e na tríade de Werbach & Hunter:

## 🧩 A Tríade da Gamificação
1. **Dinâmicas (O "porquê" conceitual):** Narrativa/Jornada, progressão contínua, restrições e regras claras, emoções de superação e relacionamentos.
2. **Mecânicas (As regras e processos que movem a ação):** Desafios, cooperação, competição justa, feedback imediato, ciclos de recompensas e aquisição de habilidades.
3. **Componentes (As ferramentas visuais e tangíveis):**
   * **Moedas & Gemas in-app:** Economia virtual para recompensar ações de valor (ex.: Duolingo, Habitica, AliExpress).
   * **Barras de Progresso & Níveis (XP):** Visualização contínua do avanço e maestria (ex.: LinkedIn "Perfil Campeão", Strava).
   * **Emblemas, Troféus & Colecionáveis:** Livros de adesivos/badges com estados bloqueado (grayscale/silhueta) e desbloqueado (colorido com efeito) (ex.: Swarm/Foursquare, FitOn).
   * **Mapas & Trilhas de Fases:** Percurso visual dividido em nós e checkpoints com bifurcações ou progressão linear (ex.: Duolingo, Samsung Health, Blogilates).
   * **Missões & Tarefas (Quests):** Diárias, semanais e pontuais com metas tangíveis e recompensas na conclusão.
   * **Streaks (Frequência & Chamas):** Contador de dias consecutivos de uso para consolidar hábitos (ex.: Duolingo, Gentler Streak).
   * **Avatares & Mascotes:** Personagens virtuais ou mascotes que reagem emocionalmente às ações do usuário e oferecem tutoria empática (ex.: mascote Duo, Finch, Habitica).
   * **Rankings & Ligas:** Placares de líderes organizados por divisões semelhantes para manter a competição saudável sem desmotivar novatos.

---

## 🧠 Princípios Avançados (extraídos dos vídeos em `gamificação/sintese_videos.md`)
* **Mais que PBL:** Nunca reduza gamificação a pontos, badges e rankings. Garanta desafio, criatividade, social e sensação de crescimento.
* **Aprender fazendo:** Ensine mecânicas via onboarding em desafios pequenos (modelo DragonBox), nunca com manuais longos.
* **Falha segura:** Erro não é final. Retry imediato, XP também por tentativa e sem punições desproporcionais.
* **Progresso visível:** Barras de XP/% do dia e efeito do gradiente de meta (motivação cresce perto da conclusão).
* **XP ponderado por impacto:** Tarefas de alta fricção/alavancagem valem mais XP; peso configurável pelo usuário.
* **Dia mínimo viável + extras:** Cumprir o essencial (ex.: 75%/100%) desbloqueia extras e celebra com pop-up/mudança de cor. Priorize consistência sobre picos.
* **Autonomia:** Avatar, skill tree, metas e recompensas definidos pelo próprio usuário.
* **Narrativa de metas (Boss Fight):** Meta vaga vira chefe com missões e recompensa por etapa.
* **Mercado de recompensas:** Moedas ganhas são gastas em recompensas reais escolhidas pelo usuário.
* **Imprevisibilidade e curiosidade (Octalysis):** Drops raros, missões surpresa e quests geradas por IA.
* **Dificuldade adaptativa:** Ajuste o desafio ao nível para manter o estado de fluxo.
* **Propósito e escolha:** Dê um motivo claro para a tarefa; controle gera conformidade, autonomia gera engajamento. Prefira recompensas intrínsecas (criar, ser reconhecido) a pontos trocáveis superficiais.
* **Hábitos-âncora:** Gamifique poucos hábitos de alta alavancagem (3-10), separados da lista de tarefas e do calendário.
* **Limiares de dia e histórico:** 75% (amarelo) e 100% (verde) com pop-up, calendário semanal/mensal de dias coloridos, "finalizar dia", edição de dias passados e detecção de padrões de hábitos pulados.
* **Feedback encorajador:** O sistema luta junto com o usuário. Nota/XP reforça competência, nunca julga.
* **Respeito ao usuário:** Sem fluff nem recompensas manipuladoras; ofereça dicas opcionais e trilhas não lineares. Vale para todas as idades.

---

## ✨ Progressão Visual por XP (Interface Premium Evolutiva)

Sem arquétipos: **a interface funciona como um Troféu Vivo**. O XP acumulado e as conquistas desbloqueadas elevam progressivamente o acabamento visual do produto, transformando consistência em prestígio estético sem fricção. Implementação de referência: `demo/xp-visual-progression/index.html`.

* **Filosofia do Piso Digno:** O Tier inicial (`Bronze`) já é limpo, arredondado, acessível e acolhedor — nunca deve parecer quebrado, feio ou punitivo. Os tiers seguintes somam **luxo tátil e profundidade luminosa** (lapidação metálica, *foil shimmer*, faixas aurora, iluminação ambiente e molduras vivas).
* **Aplicação Automática (Auto-Equip) + Toggles & Trava de Tier (Comportamentos Padrão):** Sem inventários complexos. Ao desbloquear uma conquista, o sistema equipa automaticamente o cosmético mais raro de cada *slot*, porém o usuário pode **ativar e desativar cada conquista desbloqueada diretamente na seção de conquistas** (com persistência e efeito imediato). Na **Trilha dos 6 Tiers**, clicar em qualquer tier desbloqueado anterior ao último alcançado volta todo o visual da interface para aquele tier e **bloqueia automaticamente a evolução de XP** até que o último tier desbloqueado seja selecionado novamente. (Comportamentos padrão, sem necessidade de pergunta no onboarding.)
* **Separação Tema Base × Tier & Paletas Progressivas:** A cor de destaque escolhida (`--accent` dos Temas 1, 2 ou 3, ou da paleta selecionada em `gamificationPalette`) governa **botões primários, links e anéis de foco**; já os tokens cromáticos do tier (**paleta de 3 paradas**: `--tier-primary`, `--tier-secondary`, `--tier-tertiary`, `--tier-spark` e `--tier-glow`) governam **molduras, barras de XP, insígnias, holofotes e atmosfera**. Quando `paletteSwitcher == true`, o usuário pode alternar entre as 6 paletas oficiais de [`references/color-palettes.md`](./color-palettes.md) em tempo real sem perder XP ou conquistas.
* **Sistema de Brilho em 3 Camadas (*Triple-Layer Glow*):** A partir do Tier 1, elementos de destaque combinam: (1) *Inner Specular Highlight* no topo do card, (2) *Rim Glow* colorido em borda gradiente de 3 paradas e (3) *Ambient Halo* difuso colorido atrás de avatares, barras e cards ativos — além de *spotlight* radial interativo no cursor e identidade cromática própria por peso de ação/slot.

### Curva Matemática de XP, Subníveis e Pesos de Ação
Os limiares são configuráveis via JSON/config e dicionário i18n. Curva padrão de **6 Tiers** + **Prestígio Infinito**:

| Tier | Nome (PT / EN) | Faixa de XP | Níveis | Papel na Jornada |
| :--- | :--- | :--- | :--- | :--- |
| **0** | Bronze / Bronze | `0 – 99 XP` | 1–2 | Entrada imediata e acolhedora |
| **1** | Prata / Silver | `100 – 299 XP` | 3–5 | Ganho rápido de onboarding |
| **2** | Ouro / Gold | `300 – 699 XP` | 6–9 | Consolidação de hábito |
| **3** | Platina / Platinum | `700 – 1.499 XP` | 10–14 | Engajamento intermediário |
| **4** | Diamante / Diamond | `1.500 – 2.999 XP` | 15–21 | Maestria avançada |
| **5** | Lendário / Legendary | `3.000+ XP` | 22+ | Endgame com **Estrelas de Prestígio (`★1, ★2...`)** a cada `+500 XP` extras |

* **Fórmula paramétrica opcional** para recalibrar escalas por nicho: `XP_tier(i) = round(Base * (Fator^i - 1))` (ex.: `Base = 100`, `Fator = 2.0`).
* **Subníveis internos:** Cada tier divide-se em **3 a 5 subníveis visíveis** (`•••◦`) para evitar vales longos sem recompensa entre marcos maiores.
* **Tabela de pesos por alavancagem:**
  * Micro-ação ou tentativa (falha segura): `5 – 10 XP`
  * Hábito-âncora / tarefa diária: `20 – 35 XP`
  * Sessão profunda / missão semanal: `60 – 140 XP`
  * Marco / *Boss Fight*: `200 – 300 XP`
  * Bônus de streak: `+15%` ou bônus fixo por dia consecutivo (quebrar streak **nunca** remove XP).
* **Efeito do Gradiente de Meta:** A partir de `75%` do tier atual, a barra de XP ativa pulso sutil e faísca na ponta (*spark tip*); a partir de `90%`, o card de prévia do próximo tier destaca a borda convidando à conclusão.

### Matriz dos 6 Tiers e Camadas Visuais Cumulativas
Cada tier **soma** uma nova camada sem desligar as anteriores:

| Tier | Camada Adicionada | Efeitos Visuais na UI |
| :--- | :--- | :--- |
| **0 · Bronze** | Base Cobre Solar | Card com borda 1px, sombra suave, atmosfera sutil, barra de XP sólida (cobre-âmbar), mascote Estágio 0, moldura simples e selo +. |
| **1 · Prata** | Cromo Ciano-Lavanda & Barra Viva | Cards ganham borda em gradiente tricolor (1.5px), *inner-highlight* superior e *Triple-Layer Glow*; barra "plasma líquido" animada com ponto de luz na ponta; mascote Estágio 1 + selo COLCHETE [ ]. |
| **2 · Ouro** | Ouro Solar *Foil Shimmer* & Badges Vítreos | Títulos grandes (>= 1.5rem) e insígnias de tier recebem gradiente ouro-coral com *shimmer*; badges em *glass pill* luminosos; flutuação do avatar com halo difuso; mascote Estágio 2 + selo ESTRELA ★. |
| **3 · Platina** | Aurora Turquesa-Violeta & Superfícies Iridescentes | Cabeçalho do perfil/painel ganha faixa prismática animada (*aurora header*) e borda dupla translúcida; micro-partículas brilhantes ao ganhar XP; mascote Estágio 3 + selo X. |
| **4 · Diamante** | Prisma Ciano-Índigo-Magenta & Feixe Cristalino | Fundo da página intensifica orbes radiais multicoloridos; cards exibem *cursor spotlight* + reflexo diagonal (*card sheen*); confete estrelado em marcos; mascote Estágio 4 + selo duplo. |
| **5 · Lendário** | Supernova *Conic-Gradient* Viva & Prestígio | Moldura do avatar em *conic-gradient* completo (Amarelo, Ciano, Azul, Roxo, Rosa) + halo pulsante; constelação multicolorida no cabeçalho; borda iridescente viva no card herói; contador de Estrelas de Prestígio; mascote Estágio 5. |

* **Cenário de Fundo Evolutivo (*Game-Stage Background*):** Além dos cards, o fundo da aplicação evolui como uma fase de jogo com grid em perspectiva 2.5D, cantoneiras estilo HUD, paralaxe suave no mouse e sprites flutuantes por tier: *blueprint grid* tático + blocos/símbolos `+` (`Bronze`) → *horizon grid* arcade em movimento + fragmentos de XP `[ ]` (`Prata`) → orbes/moedas solares e estrelas `★` (`Ouro`) → ondas *aurora synth-grid* e glifos girando (`Platina`) → nebulosa prismática com cometas cadentes (`Diamante`) → arena cósmica *endgame* com chuva estelar e coroas (`Lendário`).
* **Alcance Global na UI (Títulos *Foil Shimmer* + Cards & Subcards com Hover Spotlight/Sheen):**
  * Quando o usuário escolher o alcance **Global Completo**, a estética viva do Tier não fica presa ao card do avatar — ela se propaga para **todos os cards e subcards existentes do projeto** conforme o regime escolhido:
    * **Progressivo desde o Tier 0 (`global-progressive-t0` → `data-fx-scope="global-t0"` — Recomendado):**
      * **Tier 0 (Bronze):** `.tier-foil-title` já nasce com gradiente metálico Bronze legível; `.camis-surface-card` e `.camis-subcard` exibem borda sutil tingida pelo tier, sombra acolhedora, elevação leve no `:hover` e *Cursor Spotlight* radial (`::before`, `opacity: 0.45–0.55`).
      * **Tiers 1 a 5 (Prata ao Lendário):** `.camis-surface-card` aplica **borda em gradiente tricolor de 1.5px (`border: 1.5px solid transparent` + `background: linear-gradient(var(--camis-card-bg, var(--surface)), ...) padding-box, linear-gradient(135deg, var(--tier-primary), var(--tier-secondary), var(--tier-tertiary)) border-box`)** e *Triple-Layer Glow* (usando `--camis-card-bg` e variante `.camis-surface-card--tinted` para preservar banners com gradiente próprio sem perder a moldura do tier), além de *shimmer* animado crescente em `.tier-foil-title` e varredura **Card Sheen diagonal (`::after`)** de `-130%` a `130%` nos Tiers 4–5 (e Supernova multicor no Tier 5).
    * **Desbloqueio por Marco (`global-milestones-t2-t4` → `data-fx-scope="global-milestone"` — Tier 2 Ouro / Tier 4 Diamante):** mantém Tiers 0–1 limpos e planos fora do avatar; desperta no **Tier 2 (Ouro)** tanto o *Foil Shimmer* global quanto a **borda tricolor + *Triple-Layer Glow*** em `.camis-surface-card`/`.camis-subcard`, e adiciona *Hover Spotlight + Feixe Sheen* em todos os cards e subcards no **Tier 4 (Diamante)** — nunca deixando os cards sem identidade até o Tier 4.
  * **Compatibilidade com Tailwind / CSS Modules:** Em stacks com classes utilitárias (`border-*`, `hover:border-*`, `bg-*`, `ring-*`), o CSS global deve garantir `border-color: transparent` nas regras de `border-box` dos tiers ativos e evitar `hover:border-*` conflitantes nos cards existentes, mantendo `data-fx-scope` sincronizado dinamicamente pelo `ProgressionProvider` / estado raiz (com as regras CSS de `global-t0` e `global-milestone` sempre disponíveis).
  * **Contraste Light vs. Dark em `.tier-foil-title`:** Sempre definir paradas cromáticas distintas — tons profundos/saturados no **Light Mode** (garantindo leitura nítida sobre `#FFFFFF`/`#F8FAFC`) e tons neon-foil luminosos no **Dark Mode** (`#0F172A`/`#020617`).
  * **Contrato de Delegação Global de Pointer (`--spot-x` / `--spot-y`) & Toggle `cursorFx`:** Em vez de anexar *listeners* em cada card, usar um único `pointermove` global percorrendo os ancestrais de `e.target` até `document.body` (`while (el && el !== document.body)`) para atualizar simultaneamente `--spot-x` e `--spot-y` em qualquer `.camis-hero-card`, `.camis-surface-card` e `.camis-subcard` sob o ponteiro. Todos os pseudo-elementos usam `pointer-events: none` e a varredura `::after` é desativada em `@media (prefers-reduced-motion: reduce)`. **Comportamento padrão:** ao desativar os mini-avatares do cursor (`cursorFx = false`, via `data-cursor-fx="false"` no root), o círculo luminoso radial (`::before`), o feixe diagonal (`::after`) e o rastro de gemas na posição do mouse também devem ser desativados imediatamente. Em dispositivos de toque (`@media (hover: none) and (pointer: coarse)`), isole `:hover` contínuos atrás de `@media (hover: hover) and (pointer: fine)` e use brilho temporário no ponto do toque (`.is-touch-glow`, ver `references/mobile-touch-animations.md`).
  * **Seleção de Visual na Trilha dos 6 Tiers com Trava de XP (Padrão):** Todos os cards da Trilha dos 6 Tiers já desbloqueados (`xp >= tier.xp`) são clicáveis. Clicar em um tier anterior ao último tier desbloqueado (`targetIndex < unlockedTierIndex`) reverte imediatamente todo o visual da aplicação para aquele tier (`data-tier`, tokens `--tier-*`, estágio do avatar e mini-avatares do cursor) e **bloqueia automaticamente a evolução de XP** (`isXpLocked = true`, persistido em storage, sem consumir tarefas/duelos inéditos, exibindo aviso e botão de retomada). O bloqueio permanece ativo até o usuário selecionar novamente o **último tier desbloqueado** (`targetIndex === unlockedTierIndex`), restaurando o visual máximo e liberando o ganho de XP.

### Arquitetura de Avatares Evolutivos, Formatos do Card e Símbolos (`assets/SÍMBOLOS`)
O avatar é composto automaticamente em **3 anéis**:
1. **Mascote SVG Evolutivo (6 estágios morfológicos):** Evolui silhueta, expressão, acessórios (visor, asas/antenas geométricas, coroa) e brilho do Estágio 0 ao 5, com reações curtas a eventos (`idle`, `xp-gain`, `tier-up`).
2. **Moldura Progressiva:** Anel simples no Bronze até *conic-gradient* rotativo no Lendário.
3. **Insígnia Oficial da Marca:** Utiliza os símbolos reais de `assets/SÍMBOLOS` (`+`, `COLCHETE`, `ESTRELA`, `X`) com variações de cor contrastantes ao fundo ativo.
4. **Mini-Avatares no Cursor/Toque (*RPG Companion Squad & Cursor Spawner*):** Pequenos mascotes dos tiers já desbloqueados que brotam dinamicamente na posição do ponteiro/clique (com frequência, variedade e leque arcade crescentes por tier) somados a um esquadrão de *companions* em miniatura que segue o cursor em cadeia (`1` a `4` mascotes conforme a progressão), sempre em camada `pointer-events: none`, com toggle visível para o usuário e desativação automática sob `prefers-reduced-motion: reduce`. Em telas `pointer: coarse`, oculte os seguidores ociosos (`.cursor-pet`) e limite rajadas de toque a no máximo 3 mini-avatares (ver `references/mobile-touch-animations.md`). **Comportamento padrão:** ao desativar os mini-avatares (`cursorFx = false`), o círculo luminoso (*spotlight*) nos cards e o rastro de gemas na posição do mouse também são desativados.
5. **Mini-Avatar Padrão na Barra Superior & Popup do Hub do Jogador:**
   * **Pílula HUD do Mini-Avatar na Barra Superior:** Localizada no canto direito da `topbar` sempre que `avatarCardFormat` for `simplified` ou `full-hero` (ocultada por completo quando `avatarCardFormat == "none"`). Composta por mini-avatar circular com Mascote SVG do estágio atual + moldura evolutiva do Tier (anel simples no Bronze até *conic-gradient* vivo no Lendário) + rótulo curto de Nível (`Nv. X` / `Lv. X`) + micro-barra linear de XP (em viewports mobile estreitos, recolhe o texto/barra mantendo o mini-avatar + badge curto de nível). Pulsa visualmente (`react-xp`) e anima o preenchimento da micro-barra sempre que o usuário ganha XP com o popup fechado, preservando o princípio de *Progresso Visível*, além de exibir indicador sutil de cadeado quando o XP estiver pausado em um tier anterior.
   * **Popup Modal Centralizado do Hub do Jogador:** Inicia **fechado por padrão** (deixando a página principal 100% livre para o conteúdo do app) e abre ao clicar no mini-avatar da barra superior (`aria-haspopup="dialog"`, `aria-expanded`). Usa backdrop escurecido/blur (`role="dialog"`, `aria-modal="true"`), fechável via botão `✕`, tecla `Esc` ou clique fora (devolvendo foco ao mini-avatar), com rolagem interna suave e **3 abas limpas** (`Resumo / Avatar`, `6 Tiers` e `Conquistas`), exibindo apenas os elementos dos `gameplayModules` ativos:
     * **🪶 Card Simplificado (`simplified` — Recomendado para apps com conteúdo principal próprio):** dentro da aba principal do popup, faixa horizontal compacta (avatar médio clicável + `Tier · Nível` em *foil shimmer* + pílula de XP + fala curta de 1 linha; barra única de XP com miniatura inline do próximo tier + pílulas compactas e gaveta `Detalhes ▾` recolhida por padrão), acompanhado das abas `6 Tiers` e `Conquistas`.
     * **🛡️ Card Herói Completo (`full-hero`):** dentro do popup, dashboard expandido com avatar grande, card lateral dedicado de Prévia do Próximo Tier, barras separadas de subníveis/meta diária e faixa de camadas sempre visíveis, acompanhado das abas abertas `6 Tiers` e `Conquistas`.
     * **🚫 Sem Card (`none`):** nem o mini-avatar na barra superior nem o popup são renderizados.

### Conquistas como Multiplicadores Cosméticos Automáticos (4 Slots)
Independentemente do tier de XP, conquistas ativam automaticamente **4 slots visuais** (a conquista mais rara de cada slot prevalece):
1. **Slot Título Honorífico:** Tag/fita exibida junto ao nome ou nível do usuário.
2. **Slot Aura do Avatar:** Anel orbital ou faíscas sutis ao redor da moldura (ligado a consistência e streaks).
3. **Slot Selo de Canto (*Card Crest*):** Marca d'água decorativa nos cantos dos cards principais da aplicação (`.camis-surface-card` de destaque e `.camis-hero-card`, nunca restrita apenas ao popup fechado do Avatar) usando os símbolos da marca.
4. **Slot Celebração Especial:** Partículas customizadas nos formatos `+`, `[ ]`, `★`, `X` e pílulas flutuantes `+XP` em estilo *foil*.

* **Estado bloqueado vs. desbloqueado & Toggle Individual (Comportamento Padrão):** Itens bloqueados exibem silhueta em escala de cinza, barra `progresso / meta` e descrição do cosmético que será ativado; itens desbloqueados exibem cor plena, reflexo *foil* e são **clicáveis (`aria-pressed`) para ativar e desativar cada comportamento diretamente** na seção **Conquistas & 4 Slots Cosméticos**, com persistência automática e efeito imediato na interface (nos slots `title`, `aura` e `crest` alterna entre desligado e Rank 1/Rank 2; no slot `celebration` liga/desliga individualmente partículas de símbolos e pílulas `+XP` *foil*).

### Cerimônia de Tier-Up, Prévia de Meta e Microinterações
* **Feedback imediato:** Pílula flutuante `+XX XP` sobre o botão/card acionado, reação do mascote e SFX `xp`/`missao` (se opt-in ativo).
* **Widget obrigatório de Prévia do Próximo Tier:** Exibe miniatura da próxima evolução do mascote, XP restante e qual camada visual será ativada.
* **Cerimônia de Subida de Tier:** Modal/overlay curto e acessível comparando *Antes → Depois*, listando a nova camada visual e disparando confete na paleta do novo tier + SFX `level_up` (dispensável por botão, clique fora ou `Esc`).

### Contrato de Design Tokens Agnóstico & Guardrails de Acessibilidade
* **Estado mínimo sugerido:** `{ xp, tierIndex, pinnedTierIndex, subLevel, prestigeStars, streakDays, cursorFx, activeLayers[], cosmeticSlots: { title, aura, crest, celebration }, equippedSlotOverrides, disabledCelebrations }`.
* **Tokens mapeáveis (CSS Variables / Tailwind / Flutter `ThemeExtension` / Unity-Godot):** `--accent`, `--accent-strong`, `--accent-fg`, `--palette-ink`, `--palette-badge-1`, `--palette-badge-2`, `--palette-badge-fg`, `--foil-1`, `--foil-2`, `--foil-3`, `--tier-primary`, `--tier-secondary`, `--tier-tertiary`, `--tier-spark`, `--tier-glow`, `--tier-glow-strong`.
* **Guardrails inegociáveis:**
  * **Monotonicidade:** XP nunca diminui e tiers nunca são perdidos.
  * **Contraste WCAG AA:** Efeitos são estritamente decorativos; texto e controles mantêm contraste >= 4.5:1 em Light Mode (padrão) e Dark Mode.
  * **`prefers-reduced-motion: reduce`:** Substitui animações contínuas, *shimmer* em movimento, rotação de moldura e confete por **equivalentes estáticos de alto padrão** (gradientes metálicos fixos, bordas duplas e brilhos estáticos preservados).
  * **Orçamento 60/120 FPS:** Loops contínuos (*Game-Stage Background* em `<canvas>`, *Foil Shimmer*, *Conic-Gradient* e *Cursor Companions*) devem respeitar [`references/motion-and-fx.md`](./motion-and-fx.md), pausando automaticamente quando a aba estiver oculta (`visibilitychange`) ou fora da viewport (`IntersectionObserver`), sem `will-change` permanente em listas de cards.
  * **Identidade preservada:** Cantos arredondados (`16px–24px` e `9999px`) e rodapé oficial da Camis GameDev intactos em todos os tiers.

---

## 🎯 Matriz de Aplicação por Segmento
* **Educação / Ensino Digital:** Trilhas em mapa de fases, quizzes interativos, streaks diários, vidas/corações, badges de maestria pedagógica.
* **Produtividade & Hábitos:** RPG de tarefas (HP/XP/Ouro ao cumprir to-dos), avatares evolutivos, penalidades amigáveis (árvore que morre no Forest se perder foco).
* **Saúde & Bem-Estar:** Metas de tempo/quilometragem, medalhas comemorativas, mascotes de bem-estar (Finch), frequência cardíaca e rankings ao vivo.
* **Finanças & Negócios:** Construção de cidades/reinos virtuais com base na disciplina de gastos (Fortune City), níveis de benefícios do cliente (Nubank, Starbucks Rewards).
* **Onboarding & Engajamento Corporativo:** Checklist gamificado com percentual de perfil preenchido, desbloqueio de ferramentas progressivo e missões iniciais guiadas.
