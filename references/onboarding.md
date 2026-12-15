<!-- @onboarding-key: theme | values: unity-dark-blue, roblox-crimson, scratch-orange -->
<!-- @onboarding-key: colorMode | values: light-only, light-and-dark -->
<!-- @onboarding-key: language | values: bilingual, pt-BR, en -->
<!-- @onboarding-key: pixSupport | values: true, false -->
<!-- @onboarding-key: bookShelves | values: true, false -->
<!-- @onboarding-key: topbarMode | values: sticky, static -->
<!-- @onboarding-key: goal | values: string -->
<!-- @onboarding-key: segment | values: string -->
<!-- @onboarding-key: xpCurve | values: standard, fast-50, custom -->
<!-- @onboarding-key: gameplayModules.bossCombo | values: true, false -->
<!-- @onboarding-key: gameplayModules.dailyGoalCards | values: true, false -->
<!-- @onboarding-key: gameplayModules.mascotCampfire | values: true, false -->
<!-- @onboarding-key: gameplayModules.ioHorde | values: true, false -->
<!-- @onboarding-key: avatarCardFormat | values: simplified, full-hero, none -->
<!-- @onboarding-key: tierVisualScope | values: global-progressive-t0, global-milestones-t2-t4, avatar-only -->
<!-- @onboarding-key: gamificationPalette | values: neon-blue, crimson-rose, solar-orange, arcane-violet, emerald-mint, classic-spectrum -->
<!-- @onboarding-key: paletteSwitcher | values: true, false -->
<!-- @onboarding-key: sfx | values: none, retro, suave -->

# 🚦 Fluxo Obrigatório de Inicialização (Onboarding do Projeto)

> **Manutenção desta lista:** Sempre que uma nova pergunta obrigatória ou opcional for adicionada à skill, adicione também uma linha `<!-- @onboarding-key: ... -->` no topo deste arquivo para que o `/cami-update` detecte automaticamente a novidade em projetos existentes.

Antes de propor código, layouts ou arquitetura para qualquer projeto, a skill **DEVE obrigatoriamente conduzir as seguintes perguntas estruturadas** ao usuário. No comando `/cami-init`, agrupe-as em **2 etapas** (Etapa 1: Identidade Visual; Etapa 2: Gamificação com sugestões pré-preenchidas para o domínio detectado) para economizar turnos de conversa.

---

## Etapa 1 · 🅰️ Diagnóstico de Identidade Visual & Tema

Apresente objetivamente as opções e pergunte qual direção visual o projeto deve seguir:

1. **Qual tema base será adotado?** (`theme`)
   * 🔹 **Tema 1: Dark Blue / Neon Blue (Foco: Unity 3D & Engenharia Sênior)** (`unity-dark-blue`)
     * *Estilo:* Técnico, alta performance, analítico, moderno e limpo.
     * *Cores:* Slate Dark (`#0F172A`), Unity Blue (`#2563EB`), Sky/Neon (`#38BDF8`).
     * *Indicação:* Ferramentas corporativas, dashboards, simuladores, softwares de desenvolvimento e engenharia.
   * 🔺 **Tema 2: Roblox Crimson (Foco: Roblox Studio & Luau)** (`roblox-crimson`)
     * *Estilo:* Dinâmico, energético, juvenil e expressivo.
     * *Cores:* Roblox Red (`#E11D48`), Crimson (`#BE123C`), Soft Rose (`#FB7185`).
     * *Indicação:* Jogos casuais, plataformas sociais, comunidades e produtos voltados ao público jovem/teen.
   * 🔸 **Tema 3: Scratch Orange (Foco: Alfabetização Digital & Lógica)** (`scratch-orange`)
     * *Estilo:* Acolhedor, pedagógico, alto contraste, intuitivo e amigável.
     * *Cores:* Scratch Orange (`#EA580C`), Bright Orange (`#F97316`), Pedagogic Yellow (`#FDE047`).
     * *Indicação:* EdTechs, aplicativos educativos para iniciantes/crianças e ferramentas de aprendizado visual.

2. **Modo Claro ou Escuro?** (`colorMode`)
   * **Padrão Obrigatório:** **Tema Claro (Light Mode)** é a configuração padrão.
   * **Tema Escuro (Dark Mode):** Disponível como suporte ou toggle opcional. Pergunte se o projeto será apenas Claro (`light-only`) ou se terá alternância Claro/Escuro (`light-and-dark`).

3. **Qual idioma terá o conteúdo do projeto (UI, copy, mensagens e rodapé)?** (`language`)
   * 🇧🇷 **Somente PT-BR** (`pt-BR`)
   * 🇺🇸 **Somente EN** (`en`)
   * 🌐 **Bilíngue PT + EN** com alternador de idioma (`bilingual` — **recomendado**; PT-BR é o padrão/fallback e EN a alternativa).
   * *Nota:* o onboarding da skill continua sempre em PT; esta escolha afeta apenas o conteúdo dos projetos gerados.

4. **Deseja incluir a seção de apoiar o projeto via Pix (`camisgamedev@gmail.com`)?** (`pixSupport`: Sim / Não)
   * 💚 **Sim (`true` — Recomendado para projetos autorais, gratuitos, portfólio e open-source):** Adiciona um card compacto próximo ao rodapé com a chave `camisgamedev@gmail.com` e cópia em 1 clique. Aplique `references/pix.md`.
   * 🚫 **Não (`false` — Recomendado para apps infantis/escolares ou ferramentas corporativas/clientes):** Nenhuma menção a Pix ou doação na interface.

   * 📚 **Sub-opção (`bookShelves`: Sim / Não — padrão Não):** só se `pixSupport == true`. Adiciona estantes temáticas de livros com link de afiliado Amazon (exige a tag de associado do usuário e divulgação visível). Aplique `references/ethical-monetization.md`.

5. **Qual comportamento terá a Barra Superior (`topbar`)?** (`topbarMode`)
   * 📌 **Fixa / Sticky no topo (`sticky` — Recomendado):** permanece visível no topo ao rolar com *blur* suave, mantendo a marca, os controles e o mini-avatar sempre acessíveis.
   * 📄 **Estática no topo (`static`):** posicionada no topo da página e rola normalmente junto com o conteúdo.

> *Nota automática de Motion (`references/motion-and-fx.md`):* a física de molas CSS `linear()` e os tempos de transição derivam automaticamente do `theme` escolhido (`unity-dark-blue` preciso, `roblox-crimson` elástico, `scratch-orange` macio) com perfil padrão `balanced` — sem pergunta extra obrigatória aqui (ajustável a qualquer momento via `/cami-motion`).

---

## Etapa 2 · 🅱️ Diagnóstico de Gamificação (O Diferencial do Produto)

A gamificação é o núcleo que transforma o projeto em uma experiência memorável e de alta retenção. Apresente sugestões pré-preenchidas com base no projeto inspecionado e colete/confirme:

1. **Qual é o objetivo principal do sistema/produto?** (`goal`)
   *(Ex.: aumentar retenção diária, motivar conclusão de tarefas, combater procrastinação, ensinar uma habilidade complexa, engajar comunidade, melhorar onboarding, fidelizar clientes).*

2. **Qual é o segmento / nicho de atuação?** (`segment`)
   *(Ex.: Educação/EdTech, Produtividade, Saúde/Fitness, Finanças, E-commerce, Jogos/GameDev, RH/Treinamento).*

3. **Quais fontes de XP, conquistas e módulos de gameplay sustentarão a progressão?** (`xpCurve` e `gameplayModules.*`)
   A skill **não usa arquétipos de jogador**. A progressão é guiada **somente por XP e conquistas**, para todos os usuários. Colete:
   * (a) Quais ações geram XP (com peso por impacto);
   * (b) Quais conquistas existirão;
   * (c) Se os limiares dos tiers seguirão a curva padrão (`standard`) ou customizada (`fast-50` — curva rápida de 50% para sessões curtas, ou `custom`);
   * (d) Quais **módulos de gameplay do cotidiano** entrarão no produto — os módulos são **independentes e opcionais** (ex.: comparadores, simuladores ou EdTechs podem omitir *Boss Fight* mantendo Combo, Meta 75%/100%, Cartas, Mascote/Fogueira e Gemas/Horda, adaptando conquistas/missões/cartas para ações reais do domínio). Por padrão para apps de rotina, recomende o quarteto integrado:
     * `gameplayModules.bossCombo`: **Boss Fight + Combo** (`references/loop-boss-combo.md`)
     * `gameplayModules.dailyGoalCards`: **Meta 75%/100% + Crítico + 3 Cartas/Reroll** (`references/loop-daily-cards.md`)
     * `gameplayModules.mascotCampfire`: **Mascote Vivo + Fogueira** (`references/loop-mascot-campfire.md`)
     * `gameplayModules.ioHorde`: **Ímã de Gemas `.io` + Modo Horda *Survivors*** (`references/loop-io-horde.md`)

4. **Qual formato terá o Card do Avatar / Hub do Jogador?** (`avatarCardFormat`)
   Por padrão, quando ativo, o Card do Avatar **abre em um popup modal centralizado** a partir do **mini-avatar padrão no canto direito da barra superior**, concentrando o **Hub do Jogador** (Card do Avatar + abas de `6 Tiers` e `Conquistas` com rolagem interna suave) e deixando a tela principal livre para o conteúdo do app:
   * 🪶 **Card Simplificado em Popup (`simplified` — Recomendado para apps com conteúdo principal próprio — comparadores, SaaS, EdTechs, ferramentas):** abre o popup com o Card do Avatar enxuto (gaveta de detalhes recolhida por padrão) + abas para `6 Tiers` e `Conquistas`, exibindo apenas os módulos escolhidos.
   * 🛡️ **Card Herói Completo em Popup (`full-hero`):** abre o popup com o Card Herói expandido (avatar grande, card lateral de prévia do próximo tier, subníveis e meta diária visíveis) + abas abertas para `6 Tiers` e `Conquistas`.
   * 🚫 **Sem Card / Sem Gamificação (`none`):** desativa o Card do Avatar — nem o mini-avatar na barra superior nem o popup são renderizados.

5. **Qual será o alcance visual do Tier na interface do projeto?** (`tierVisualScope`)
   * ✨ **Global Completo · Progressivo desde o Tier 0 (`global-progressive-t0` — Recomendado):** *Foil Shimmer* em títulos (`h1`, `h2`, `h3`, display), bordas/glow evolutivos por Tier e **Hover Interativo (*Cursor Spotlight* radial + *Card Sheen* diagonal)** em **todos os cards principais e subcards** já a partir do Bronze (Tier 0), escalando até o Supernova Lendário (Tier 5).
   * 🏆 **Global Completo · Desbloqueio por Marco (`global-milestones-t2-t4` — Tier 2 Ouro / Tier 4 Diamante):** mesmo alcance global em todo o projeto, porém mantendo Tiers 0–1 planos: *Foil Shimmer* nos títulos desperta ao atingir o **Tier 2 (Ouro)** e *Hover Spotlight + Feixe Sheen* em cards e subcards desperta ao atingir o **Tier 4 (Diamante)**.
   * 🎯 **Contido apenas no Card do Avatar / HUD (`avatar-only`)** (ou **Escolha granular** por efeito, caso o domínio exija área de trabalho neutra).

6. **Incluir efeitos sonoros de gamificação?** (`sfx`: `none` | `retro` | `suave`)
   * Se **Não (`none`)**: nenhum áudio no projeto.
   * Se **Sim**: pergunte qual kit (`assets/SFX/`): 🎮 **Retro 8-bit** (`retro` — chiptune, coerente com a intro da marca) ou 🎧 **Suave** (`suave` — senoidal, moderno). Aplique `references/sfx.md`.

7. **Qual paleta de cores progressiva usar e o usuário poderá trocá-la depois?** (`gamificationPalette` e `paletteSwitcher`)
   * **Paleta inicial (`gamificationPalette`):** `neon-blue` (padrão Tema 1), `crimson-rose` (padrão Tema 2), `solar-orange` (padrão Tema 3), `arcane-violet`, `emerald-mint` ou `classic-spectrum`.
   * **Troca em runtime (`paletteSwitcher`):** **Sim (`true` — Recomendado)** exibe seletor arredondado na `topbar` / Hub do Jogador para trocar de paleta a qualquer momento sem perder XP ou conquistas; **Não (`false`)** fixa a paleta escolhida. Aplique `references/color-palettes.md`.
