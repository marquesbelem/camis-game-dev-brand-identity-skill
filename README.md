# 🎮 Camis GameDev - AI Brand Identity & Gamification Skill

Skill oficial de **Identidade Visual, Design System e Motor de Gamificação Estratégica** da **Camis GameDev** para desenvolvimento de projetos pessoais.

O grande diferencial desta skill é unir a solidez e rigor de **Engenharia de Software Real** com o poder de engajamento do **Game Design**, transformando sistemas e aplicações comuns em experiências imersivas, motivadoras e de alta retenção de usuários.

A skill é **100% agnóstica a linguagem de programação, framework ou plataforma** (funciona com React, Next.js, Vue, Svelte, Angular, Flutter, React Native, Unity, Godot, HTML/CSS puro, Node.js, Python, etc.).

[![Demo Interativa - Cotidiano RPG & Progressão Visual por XP](demo/xp-visual-progression/banner.png)](https://marquesbelem.github.io/cami-brand-identity-skill/)

> 🎮 **[Abrir Demo Interativa ao Vivo (GitHub Pages)](https://marquesbelem.github.io/cami-brand-identity-skill/)** · Código-fonte em [`demo/xp-visual-progression/index.html`](demo/xp-visual-progression/index.html)

---

## 🌟 Pilares da Skill

```mermaid
flowchart LR
    A["Skill Camis GameDev"] --> B["🎨 Identidade Visual da Marca"]
    A --> C["🕹️ Motor de Gamificação Estratégica"]
    A --> E["🎬 Motion, Timing & 60/120 FPS"]
    A --> D["🌐 Neutralidade Tecnológica + Híbrido"]

    B --> B1["Padrão Tema Claro (Light Mode)"]
    B --> B2["Suporte a Tema Escuro (Dark Mode)"]
    B --> B3["Elementos Arredondados (Cards e Botões)"]
    B --> B4["Rodapé Obrigatório: cmbelem.vercel.app"]
    B --> B5["Apoio via Pix Opcional (camisgamedev@gmail.com)"]
    B --> B6["Barra Superior: Sticky ou Estática"]
    B --> B7["Animações Táteis Mobile & Reduced-Motion"]

    C --> C1["Diagnóstico de Objetivo, Segmento & Modularidade"]
    C --> C2["Mini-Avatar na Barra + Hub em Popup (Simplificado, Completo ou Sem Card)"]
    C --> C3["Foil Shimmer & Hover Spotlight/Sheen Global"]
    C --> C4["Mecânicas Práticas (XP, Streaks, Badges, Horda)"]

    E --> E1["Molas CSS linear() Derivadas do Tema (0 KB JS)"]
    E --> E2["Camada 2 Opt-in Next.js (useGSAP / LazyMotion)"]
    E --> E3["Orçamento 60/120 FPS + Subagente Auditor"]

    D --> D1["Web (Next.js/React), Mobile, Desktop & Engines"]
```

---

## 🎨 1. Identidade Visual da Marca

A identidade visual da Camis GameDev é estruturada em torno de 3 temas principais e diretrizes de design consistentes:

### ☀️ Padrão: Tema Claro (Light Mode)
* **Padrão Obrigatório:** Todas as interfaces adotam o **Tema Claro** por padrão, priorizando clareza, luminosidade suave e alto contraste tipográfico para acessibilidade.
* **Tema Escuro (Dark Mode):** Suportado como alternância (toggle) ou especificação complementar para ambientes noturnos.

### 🔘 Elementos Sempre Arredondados
* **Botões:** Bordas bem arredondadas (estilo *pill* `border-radius: 9999px` ou `16px` a `24px`).
* **Cards e Contêineres:** Cantos arredondados generosos (`border-radius: 16px` a `24px` / squircle), criando uma estética amigável, moderna e tátil.

### 🌈 Cores
Seguir rigorosamente a palheta de cor dos assets da marca.

### 🔗 Assinatura Oficial no Rodapé
Todas as aplicações, landing pages e telas desenvolvidas incluem obrigatoriamente a assinatura oficial no rodapé:
```text
Desenvolvido por Camis GameDev (http://cmbelem.vercel.app/)
```

### 💚 Seção de Apoiar com Pix (Opcional no Onboarding)
Durante o onboarding, a skill pergunta se o projeto deve incluir uma seção de apoio voluntário via Pix (`camisgamedev@gmail.com`) — recomendada (`Sim`) para projetos autorais/gratuitos e dispensável (`Não`) para apps infantis ou corporativos:
* **Card compacto próximo ao rodapé:** exibe a chave `camisgamedev@gmail.com` visível com botão de cópia em 1 clique (universal em Web, Mobile e Engines sem dependências externas).
* **Ética & Toque de Marca:** zero XP ou vantagens (*zero pay-to-win*), com fala empática de agradecimento do mascote, feedback visual arredondado e SFX sutil (se o áudio já estiver ativo).
* **Paridade PT / EN:** totalmente traduzido via dicionário i18n, contextualizando em inglês (*"Support via Pix (Brazil)"*).

### 🤝 Monetização Ética (Ad-Free · Free-to-Play)
Módulo sob demanda em [`references/ethical-monetization.md`](./references/ethical-monetization.md): **zero anúncios e zero paywall**, apoio só via **Pix voluntário** e **afiliado de livros Amazon** em estantes temáticas, exibidos em fechamento de ciclo (level-up, vitória, créditos), com selos simbólicos sem XP, microcopy PT/EN e checklist. Demo: [`demo/ethical-monetization/`](./demo/ethical-monetization/index.html).

### 📱 Animações Táteis & Mobile Touch
Módulo em [`references/mobile-touch-animations.md`](./references/mobile-touch-animations.md): microinterações táteis (`95ms` press / `180ms` release / `280ms` ripple) sem *layout shift*, isolamento de `:hover` em `@media (hover: hover) and (pointer: fine)`, `touch-action: manipulation` com cancelamento em scroll (`> 10px`), alvos ergonômicos `>= 44px` em viewports mobile e fallback tátil estático sob `prefers-reduced-motion: reduce`.

### 🎬 Motion Design, Física de Molas & Orçamento 60/120 FPS
Módulo em [`references/motion-and-fx.md`](./references/motion-and-fx.md) + subcomando `/cami-motion`:
* **Física Real em 0 KB de JS:** tokens semânticos (`--motion-*`) e curvas CSS nativas `linear(...)` derivadas automaticamente do tema (`Unity` precisa/analítica `380/32`, `Roblox` elástica arcade `340/20`, `Scratch` macia `240/22`), com parâmetros equivalentes `(stiffness, damping, mass)` para Flutter, React Native, Unity e Godot.
* **Escalonamento em 2 Camadas (Agnóstico × Next.js/React):** **Camada 1 CSS-First** por padrão (`linear()`, `View Transitions API`, `@starting-style`, *stagger* `<= 260ms`); **Camada 2 Opt-in** apenas para cenas complexas em Next.js/React (`useGSAP({ scope })` + `gsap.matchMedia()`, ou `LazyMotion` caso `motion`/`framer-motion` já esteja instalado — nunca misturando duas engines JS).
* **Orçamento 60/120 FPS:** animações exclusivamente em compositor GPU (`transform`, `scale`, `opacity`, `clip-path`), pausa automática de loops fora da tela (`IntersectionObserver`) e em aba oculta (`visibilitychange`), zero `will-change` permanente e cobertura integral em `prefers-reduced-motion: reduce`.

### 🌍 Suporte a PT e EN
O conteúdo dos projetos gerados pode ser **PT-BR, EN ou bilíngue (PT + EN com alternador)**. A skill pergunta o idioma no onboarding (que continua em PT), exige i18n com chaves de tradução (sem strings hardcoded), usa PT-BR como padrão/fallback e traduz o rodapé:
* PT: `Desenvolvido por Camis GameDev`  |  EN: `Developed by Camis GameDev` (mesmo link).

### 🎭 Comparativo Objetivo dos 3 Temas

| Tema | Foco & Trilha | Paleta Principal | Sensação & Estilo | Indicação de Uso |
| :--- | :--- | :--- | :--- | :--- |
| 🔹 **Dark Blue / Neon Blue** | Unity 3D & Engenharia Sênior | Slate (`#0F172A`), Unity Blue (`#2563EB`), Sky/Neon (`#38BDF8`) | Técnico, analítico, alta performance, futurista | Dashboards, ferramentas dev, simuladores, softwares de engenharia |
| 🔺 **Roblox Crimson** | Roblox Studio & Luau | Roblox Red (`#E11D48`), Crimson (`#BE123C`), Soft Rose (`#FB7185`) | Dinâmico, energético, gamificado, juvenil | Jogos casuais, comunidades, apps sociais, público jovem |
| 🔸 **Scratch Orange** | Alfabetização Digital & Lógica | Scratch Orange (`#EA580C`), Bright Orange (`#F97316`), Yellow (`#FDE047`) | Acolhedor, pedagógico, blocos contrastantes | EdTechs, apps de aprendizagem infantil e tutoriais |

---

## 🕹️ 2. Motor de Gamificação (O Grande Diferencial)

A gamificação da skill é baseada na psicologia comportamental (autodeterminação, feedback de dopamina e ciclos de recompensa contínua), utilizando o acervo prático da pasta `gamificação/` (estudos de caso de apps como **Duolingo**, **Habitica**, **Forest**, **Strava**, **Drops**, **FitOn** e **Waze**).

### 🔄 Fluxo de Descoberta Obrigatório

Antes de escrever qualquer linha de código ou layout, a skill realiza as seguintes perguntas essenciais:

```
1️⃣ Qual é o OBJETIVO do sistema/produto?
   (Ex.: retenção diária, combater procrastinação, ensinar uma habilidade, engajar comunidade)

2️⃣ Qual é o SEGMENTO de mercado?
   (Ex.: Educação, Produtividade, Saúde/Fitness, Finanças, E-commerce, Jogos)

3️⃣ Quais fontes de XP, conquistas e módulos de gameplay sustentarão a progressão?

4️⃣ Qual formato de Card do Avatar / Hub do Jogador adotar? (Popup Simplificado, Popup Completo ou Sem Card — aberto pelo mini-avatar na barra superior)

5️⃣ Qual comportamento da Barra Superior (Sticky ou Estática) e alcance visual dos Tiers na UI? (Global desde Tier 0 | Global por Marcos T2/T4 | Só no Avatar)
```

### ✨ Progressão Visual por XP (sem arquétipos)

A gamificação é guiada **somente por XP e conquistas** — a interface funciona como um **Troféu Vivo** que se torna mais premium automaticamente conforme o usuário avança, em harmonia com os **3 Temas da Marca** (`--accent` governa botões, links e foco; o tier governa molduras, barras, insígnias e atmosfera).

| Tier | Faixa de XP | Camada Visual Cumulativa | Mascote & Símbolo |
| :--- | :--- | :--- | :--- |
| **0 · Bronze** | `0 – 99 XP` | Base limpa, bordas arredondadas e barra sólida | Estágio 0 + `+` |
| **1 · Prata** | `100 – 299 XP` | Lapidação metálica, *glow* suave e barra viva animada | Estágio 1 + `[ ]` |
| **2 · Ouro** | `300 – 699 XP` | Tipografia *foil shimmer*, badges vítreos e flutuação | Estágio 2 + `★` |
| **3 · Platina** | `700 – 1.499 XP` | Cabeçalho *aurora*, borda dupla translúcida e micro-partículas | Estágio 3 + `X` |
| **4 · Diamante** | `1.500 – 2.999 XP` | Orbes de luz ambiente no fundo e feixe *sheen* nos cards | Estágio 4 + Selo Duplo |
| **5 · Lendário** | `3.000+ XP` | Moldura *conic-gradient* viva, constelação e **Estrelas de Prestígio** (`+500 XP`) | Estágio 5 + Coroa |

* **Mini-Avatar HUD na Barra Superior & Hub do Jogador em Popup:** Quando ativo (`Simplificado` ou `Completo`), um **mini-avatar padrão** no canto direito da barra superior (com moldura do tier, nível e micro-barra de XP que pulsa ao ganhar XP) abre um **popup modal centralizado** reunindo o **Card do Avatar + abas de 6 Tiers e Conquistas**, deixando a tela principal livre para o conteúdo do app. Caso o usuário escolha **Sem Card (`none`)**, nem o mini-avatar nem o popup são exibidos. A barra superior também é configurável entre **Sticky (com blur)** ou **Estática**.
* **Alcance Visual Global na UI (Foil Shimmer + Hover em Cards & Subcards):** Opcionalmente aplicado a todo o projeto — de forma **progressiva desde o Tier 0** ou **desbloqueado por marcos (T2 Ouro / T4 Diamante)** — propagando tipografia *Foil Shimmer* (com contraste dedicado para Claro/Escuro), bordas/glow evolutivos e *Hover Cursor Spotlight + Card Sheen* para **todos os cards principais e subcards**.
* **Subníveis & Prestígio Infinito:** Cada tier possui subníveis visíveis (`•••◦`) e o endgame em *Lendário* continua concedendo Estrelas de Prestígio (`★1, ★2...`).
* **4 Slots Cosméticos com Toggle Individual (Conquistas):** Título Honorífico, Aura do Avatar, Selo de Canto (*Card Crest*) e Celebração Especial — equipados automaticamente ao desbloquear, podendo **ativar e desativar cada conquista desbloqueada diretamente na seção de conquistas** com persistência automática e efeito imediato na interface.
* **Seleção de Visual na Trilha dos 6 Tiers + Trava de XP:** Clicar em qualquer tier anterior já desbloqueado volta todo o visual da aplicação para aquele tier e **bloqueia automaticamente a evolução de XP** até que o último tier desbloqueado seja selecionado novamente.
* **Toggle Unificado de Efeitos no Mouse (`cursorFx`):** Ao desativar os mini-avatares do cursor, o círculo luminoso (*Cursor Spotlight* / *Sheen*) nos cards e o rastro de gemas na posição do mouse também são desativados.
* **Acessibilidade & Integridade:** Tema Claro padrão (com Dark Mode opcional), contraste WCAG AA, XP monotônico (nunca diminui) e equivalentes estáticos elegantes para `prefers-reduced-motion`.
* **Demo de referência (Portfólio):** [`demo/xp-visual-progression/index.html`](demo/xp-visual-progression/index.html) — conta com duas abas principais: **`🎮 Playground Interativo`** (os 3 temas, **seletor ao vivo de 6 paletas progressivas** conforme [`references/color-palettes.md`](./references/color-palettes.md) sem perda de XP/conquistas, PT/EN, alternador de Card Simplificado/Completo, seletor de alcance visual Global/Marcos/Avatar, ativos reais e SFX opcional) e **`⚙️ Técnica & Arquitetura`** (diagrama da arquitetura híbrida, laboratório ao vivo comparando as molas `linear()` dos 3 temas + simulação de *Reduced Motion*, matriz Agnóstico × Next.js/React e guardrails de 60/120 FPS).

### ⚔️ Loops Ativos "Cotidiano RPG" (Diversão & Retenção Diária)

Para transformar tarefas reais do dia a dia em um jogo envolvente **sem depender de moedas virtuais** (todos os módulos são **independentes e opcionais**, podendo omitir por exemplo o *Boss Fight* em simuladores/comparadores):

* **Boss Fight Criável & Combo:** Problemas reais viram Chefes com barra de HP (com dano residual *ghost* e impacto), subtarefas atacáveis e multiplicador de Combo (`1.0x → 1.5x`).
* **Meta Diária (`75%` / `100%`), Crítico, Reroll & 3 Cartas Douradas:** `75%` garante o Streak; `100%` (ou derrotar um Boss) abre o minigame de escolher **1 de 3 Cartas Douradas** com Power-Ups (`Overdrive 2x XP`, `Mega Golpe`, `Kit Fogueira + Dados`, `Jackpot`). Ações têm chance de **Crítico (`2x!`)** e missões possuem **`🎲 Reroll`**.
* **Mascote Vivo & Modo Fogueira Anti-Burnout:** Balão de fala contextual reage às ações e cliques no avatar; o **Modo Fogueira** usa Cargas de Descanso para proteger o Streak sem culpa em dias cansativos.
* **🧲 Física `.io` & Modo Horda *Survivors* (35s):** Tarefas reais explodem gemas físicas na tela aspiradas pelo mouse com som ascendente, crescimento `.io` e orbitais; o **Modo Horda (35s)** é livre para bater recordes e fica mais forte conforme você conclui tarefas reais no dia (dando XP + Dano no Boss na 1ª partida do dia).

---

## 🧠 Arquitetura Híbrida: Por que Skill Modular + Subagente Auditor (e não um Agente único)?

Este plugin adota um **modelo híbrido leve**: o núcleo permanece uma **Skill Modular** com *Progressive Disclosure*, complementada por **1 Subagente opcional *read-only*** ([`agents/cami-motion-auditor.md`](./agents/cami-motion-auditor.md)).

### 🎯 Objetivo
Entregar identidade visual, gamificação e motion design de alta performance (especialmente em projetos **Web Next.js / React**, mantendo o núcleo **100% agnóstico a tecnologia**) com **máxima economia de tokens**, **conversa direta** no setup e **auditorias profundas sem poluir o contexto principal**.

### ⚖️ Motivo Técnico da Decisão
| Critério | Agente Único Isolado | Skill Modular Pura | **Plugin Híbrido Leve (Adotado)** |
| :--- | :--- | :--- | :--- |
| **Onboarding (`/cami-init`)** | Lento: subagentes não conversam direto com o usuário (precisam de ponte) | ✅ Conversa direta em 2 turnos | ✅ Conversa direta em 2 turnos |
| **Economia de Tokens** | Baixa: abre nova janela de contexto e re-explora arquivos | ✅ *Progressive Disclosure* via `cami_sync.py` | ✅ *Progressive Disclosure* via `cami_sync.py` |
| **Portabilidade** | Preso ao formato de agentes do host | ✅ Antigravity, Claude Code, Codex, Cursor | ✅ Núcleo portável + Subagente no Plugin |
| **Auditoria em Projetos Grandes** | — | Polui o contexto principal ao ler dezenas de `.tsx`/`.css` | ✅ Delega varredura pesada ao `cami-motion-auditor` |

### 🚀 Vantagens Práticas
1. **Custo zero quando ocioso:** sem regras `always_on`; só consome contexto quando você chama `/cami-init`, `/cami-gamification`, `/cami-motion`, `/cami-update` ou `/cami-update-topbar`.
2. **Updates cirúrgicos:** o `cami_sync.py` lê apenas os módulos ativos e gera `git diff` recortado, ignorando módulos desativados.
3. **Contexto limpo em auditorias Next.js/React:** ao rodar `/cami-motion audit`, o subagente `cami-motion-auditor` lê dezenas de arquivos `.tsx`/`.css` em background (somente leitura) e devolve apenas o diagnóstico priorizado (gargalos de *reflow*, `will-change` indevido, `gsap` sem `useGSAP`, falta de `reduced-motion` e oportunidades de motion).

### 🛠️ Como Usar na Prática
* **Setup inicial:** use `/cami-init` (aplica identidade, gamificação e já herda as molas `linear()` do tema no perfil `balanced` sem perguntas extras).
* **Calibrar Motion & Performance:** use `/cami-motion` para ajustar o perfil (`subtle` | `balanced` | `expressive`) ou ativar a Camada 2 opt-in (`useGSAP` / `LazyMotion`) em cenas complexas de Next.js/React.
* **Auditar um projeto existente:** use `/cami-motion audit` (ou rode `python scripts/cami_sync.py motion --project-root . --audit`) para acionar a triagem automática e o subagente auditor.

---

## 🌐 3. Agnosticismo Tecnológico

A skill pode ser utilizada para construir soluções em qualquer linguagem ou tecnologia:

* **Web Front-end:** React, Next.js, Vue, Svelte, Angular, HTML5/CSS3 (com Tailwind, CSS Modules, Styled-Components).
* **Mobile:** Flutter, React Native, Swift (iOS), Kotlin (Android).
* **Game Development:** Unity (C# / UI Toolkit), Godot (GDScript / UI Nodes), Roblox Studio (Luau).
* **Back-end & Dados:** Regras de negócio de gamificação, APIs REST/GraphQL, cálculo de XP e streaks em Node.js, Python, Go, C#, PostgreSQL, Supabase ou Firebase.
* **Design Systems:** Design tokens em formato JSON, CSS Custom Properties ou documentação para Figma.

---

## 📂 Estrutura do Repositório

```text
📁 cami-brand-identity-skill/
├── 📄 README.md              <- Documentação completa e guia de uso
├── 📄 SKILL.md               <- Índice universal e roteador modular (Progressive Disclosure)
├── 📄 plugin.json            <- Manifesto do plugin Antigravity (/cami-init, /cami-gamification, /cami-motion, /cami-update e /cami-update-topbar)
├── 📁 agents/                <- Subagentes especializados (somente leitura)
│   └── 📄 cami-motion-auditor.md <- Auditor de FPS 60/120, ciclo de vida React/Next.js e cobertura visual
├── 📁 skills/                <- Slash commands dedicados
│   ├── 📁 cami-init/         <- /cami-init: onboarding em 2 etapas + aplicação completa
│   ├── 📁 cami-gamification/ <- /cami-gamification: subcomando modular de gamificação (XP, conquistas, FX, avatares, SFX, PT/EN)
│   ├── 📁 cami-motion/       <- /cami-motion: física de molas linear(), View Transitions, opt-in Next.js e /cami-motion audit
│   ├── 📁 cami-update/       <- /cami-update: atualização incremental econômica em tokens
│   └── 📁 cami-update-topbar/ <- /cami-update-topbar: atualiza barra superior + mini-avatar em popup
├── 📁 references/            <- Módulos independentes carregados sob demanda
│   ├── 📄 onboarding.md      <- Perguntas estruturadas + @onboarding-key canônicas
│   ├── 📄 visual-core.md     <- 3 temas, Light/Dark, cantos arredondados, rodapé e tom de voz
│   ├── 📄 i18n.md            <- Internacionalização PT / EN sem hardcode
│   ├── 📄 pix.md             <- Seção opcional de apoio via Pix
│   ├── 📄 ethical-monetization.md <- Zero anúncios, Guild Support, estantes Amazon, microcopy PT/EN
│   ├── 📄 sfx.md             <- Kits de áudio retro/suave e opt-in
│   ├── 📄 xp-tiers.md        <- Motor de XP, 6 Tiers, Foil Shimmer, Avatares e 4 Slots
│   ├── 📄 color-palettes.md  <- 6 paletas progressivas WCAG AA + troca em runtime sem perda de XP
│   ├── 📄 gamification.md    <- Guia detalhado do subcomando Gamification (capacidades, coexistência e PT/EN)
│   ├── 📄 mobile-touch-animations.md <- Animações táteis mobile, isolamento hover & reduced-motion
│   ├── 📄 motion-and-fx.md   <- Molas CSS linear(), coreografia, escalonamento Next.js/React e orçamento 60/120 FPS
│   ├── 📄 loop-boss-combo.md <- Everyday RPG: Boss Fight & Combo
│   ├── 📄 loop-daily-cards.md<- Everyday RPG: Meta 75%/100%, Crítico, Reroll & 3 Cartas
│   ├── 📄 loop-mascot-campfire.md <- Everyday RPG: Mascote Vivo & Modo Fogueira
│   ├── 📄 loop-io-horde.md   <- Everyday RPG: Ímã de Gemas .io & Modo Horda Survivors
│   └── 📄 checklist.md       <- Validação final da entrega e do manifesto
├── 📁 tests/                 <- Suíte de testes automatizados (paletas, mobile touch, gamification, motion/FPS)
├── 📁 scripts/
│   └── 📄 cami_sync.py       <- Helper local (Python stdlib) para diff seletivo e manifesto
├── 📁 assets/                <- Identidade visual oficial da Camis GameDev
│   ├── 📄 logo.svg           <- Ícone vetorial do plugin
│   ├── 📁 LOGOTIPO/          <- Variações oficiais da logo
│   ├── 📁 SÍMBOLOS/          <- Ícones e selos (+, colchetes, estrelas, x)
│   ├── 📁 FONT/              <- Tipografia da marca
│   ├── 📁 SFX/               <- Kits de áudio retro e suave (OGG/WAV)
│   └── 📁 ...                <- Mockups, padrões e capas
├── 📁 demo/
│   ├── 📁 xp-visual-progression/ <- Implementação de referência interativa (HTML/CSS/JS)
│   └── 📁 ethical-monetization/  <- Demo de Monetização Ética & Estantes Amazon
└── 📁 gamificação/           <- Acervo teórico e referências visuais
    ├── 📄 definição.pdf      <- Tríade de Werbach & Hunter e aplicações reais
    ├── 📄 apps_exemplo.pdf   <- Estudos de caso (Duolingo, Habitica, Strava, etc.)
    ├── 📄 O guia definitivo...pdf <- Retenção, loops de dopamina e mecânicas
    ├── 📄 sintese_videos.md  <- Síntese e princípios extraídos dos vídeos (links_videos.md)
    ├── 📁 transcricoes/      <- Transcrições brutas dos vídeos do YouTube
    └── 🖼️ elementos_*.png    <- Referências visuais de UI gamificada (mapas, moedas, badges)
```

---

## 🚀 Como Utilizar nos seus Projetos Pessoais

### Opção 1: Como Submódulo Git (Recomendado)
Para vincular o plugin a qualquer projeto na pasta padrão do Antigravity e receber atualizações controladas por você via Git:
```bash
git submodule add https://github.com/marquesbelem/cami-brand-identity-skill.git .agents/plugins/cami-brand-identity
```

### Opção 2: Clonando na pasta de Plugins do Projeto
```bash
# Na raiz do seu projeto:
mkdir -p .agents/plugins
git clone https://github.com/marquesbelem/cami-brand-identity-skill.git .agents/plugins/cami-brand-identity
```

> 💡 **Custo Zero de Tokens em Conversas Comuns:** Este plugin **não instala regras `always_on`**. Ele consome **0 tokens** nas suas tarefas normais de programação e só entra em contexto quando você invoca explicitamente `/cami-init`, `/cami-gamification`, `/cami-motion`, `/cami-update` ou `/cami-update-topbar`.

### ⚡ Comandos Slash (`/cami-init`, `/cami-gamification`, `/cami-motion`, `/cami-update` e `/cami-update-topbar`) & Economia de Tokens

1. **Aplicando do zero em um projeto novo (`/cami-init`):**
   * Digite `/cami-init` no chat do projeto.
   * O agente detecta sua stack, conduz o onboarding em **2 etapas agrupadas**, carrega **somente** os módulos de `references/` que você ativou e grava o manifesto versionado **`.agents/cami-brand.json`** (contendo o commit aplicado, suas escolhas e o mapa `mappedFiles` dos arquivos da marca/gamificação).
2. **Configurando ou evoluindo a Gamificação (`/cami-gamification`, `/cami-init gamification` ou `/cami-update gamification`):**
   * Digite `/cami-gamification` (ou `/cami-update gamification`) para expor e ajustar de forma modular **XP**, **conquistas (4 slots cosméticos)**, **efeitos visuais** (*Foil Shimmer*, *Spotlight/Sheen*, `reduced-motion`), **avatares e mini-avatar HUD em popup**, **temas Light/Dark**, **SFX (`retro`/`suave`)**, **idioma PT/EN** e **loops *Cotidiano RPG***.
   * Via CLI local: `python scripts/cami_sync.py gamification --project-root . --focus all` (ou `--focus xp|achievements|fx|avatars|themes|palettes|sfx|language|loops`) inspeciona decisões sem conflitar com opções existentes (`pixSupport`, `bookShelves`, `topbarMode`) e retorna apenas as referências necessárias.
3. **Atualizando com o que há de novo (`/cami-update`):**
   * Primeiro atualize sua cópia/submódulo local via Git quando desejar:
     ```bash
     git submodule update --remote .agents/plugins/cami-brand-identity
     ```
   * Em seguida digite `/cami-update` no chat.
   * O script `scripts/cami_sync.py` compara localmente o commit salvo em `.agents/cami-brand.json` contra o `HEAD` local do submódulo:
     * Se apenas módulos que o projeto **não usa** mudaram (ex.: mudou `sfx.md` e seu projeto não usa áudio), o manifesto avança automaticamente sem ler diffs nem gastar tokens no código.
     * Se módulos ativos mudaram, a IA recebe **apenas o `git diff` dos módulos ativos** e edita diretamente os arquivos listados em `mappedFiles` sem varrer o repositório.
     * **Projetos antigos (sem `.agents/cami-brand.json`):** o `/cami-update` entra automaticamente no **Modo Bootstrap Inteligente**, detectando o commit anterior do submódulo (quando disponível no Git) e inferindo as escolhas já implementadas para confirmar em 1 resumo curto antes de aplicar só o delta faltante.
4. **Calibrando Motion, Molas & Auditando FPS (`/cami-motion` ou `/cami-motion audit`):**
   * Ajusta `motionProfile` (`subtle` | `balanced` | `expressive`), aplica curvas `linear()` por tema e `View Transitions`, ou aciona o subagente read-only `cami-motion-auditor` para auditar performance 60/120 FPS e ciclo de vida Next.js/React.
   * Via CLI local: `python scripts/cami_sync.py motion --project-root . --audit`.
5. **Atualizando apenas a Barra Superior & Mini-Avatar (`/cami-update-topbar` ou `/cami-update topbar`):**
   * Alterna entre barra `sticky` ou `static`, atualiza o mini-avatar HUD no canto direito e garante o Hub do Jogador em popup modal centralizado sem tocar no restante do projeto.

### Exemplos de Prompts para o Agente
> *"Estou criando um app de organização diária em Flutter. Utilize a skill da Camis GameDev para definir o onboarding de gamificação e o visual no Tema 1."*

> *"Quero criar um jogo educativo em Godot. Aplique a identidade visual da Camis GameDev e sugira o sistema de XP, conquistas e a progressão visual por tiers."*

> *"Gere um componente de card de progresso em React com Tailwind, seguindo os botões e cards arredondados da marca, no tema claro com o rodapé oficial."*

> *"/cami-gamification Adicione a paleta Violeta Arcano com seletor ao vivo para o usuário trocar de paleta sem perder XP nem conquistas."*
