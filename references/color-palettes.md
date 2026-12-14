# 🎨 Paletas de Cores Progressivas & Troca Dinâmica (`gamificationPalette`)

Define o catálogo oficial de **paletas de cores selecionáveis** e o contrato de **troca dinâmica em tempo real (`paletteSwitcher`)** para a camada de gamificação da **Camis GameDev**. Herda integralmente as superfícies Light-first + Dark Mode, os cantos arredondados (`16px–24px` em cards/modais e `9999px` em botões/pílulas) e a assinatura oficial no rodapé (`http://cmbelem.vercel.app/`) de [`visual-core.md`](./visual-core.md), a matriz de 6 Tiers de [`xp-tiers.md`](./xp-tiers.md), os tokens táteis e equivalentes estáticos sob `prefers-reduced-motion: reduce` de [`mobile-touch-animations.md`](./mobile-touch-animations.md) e a paridade de [`i18n.md`](./i18n.md).

---

## 1. 🌈 Catálogo Oficial das 6 Paletas Progressivas (`gamificationPalette`)

Todas as paletas abaixo foram verificadas para garantir contraste **WCAG AA (`>= 4.5:1`)** em **Light Mode** (`#FFFFFF` / `#F8FAFC` / `#F1F5F9`) e **Dark Mode** (`#0F172A` / `#020617` / `#1E293B`):

| ID (`gamificationPalette`) | Nome & Indicação | Light Mode (`--accent` / `--accent-fg` / `--palette-ink`) | Dark Mode (`--accent` / `--accent-fg` / `--palette-ink`) | Progressão Visual dos 6 Tiers (T0 → T5) |
| :--- | :--- | :--- | :--- | :--- |
| **`neon-blue`** | 🔹 **Cyber Neon Blue** *(Padrão Tema 1 · Unity/Engenharia)* | `#1D4ED8` / `#FFFFFF` / `#1D4ED8` | `#2563EB` / `#FFFFFF` / `#60A5FA` | Safira → Ciano Elétrico → Azul Aurora → Índigo Neon → Supernova Ciano-Dourado (`* AZUL.png`) |
| **`crimson-rose`** | 🔺 **Roblox Crimson** *(Padrão Tema 2 · Jogos/Social)* | `#BE123C` / `#FFFFFF` / `#BE123C` | `#E11D48` / `#FFFFFF` / `#FDA4AF` | Brasa Rubi → Carmesim Vivo → Rubi-Ouro → Magenta Neon → Supernova Carmesim-Violeta |
| **`solar-orange`** | 🔸 **Scratch Solar** *(Padrão Tema 3 · EdTech/Pedagógico)* | `#C2410C` / `#FFFFFF` / `#B45309` | `#F59E0B` / `#0F172A` / `#FCD34D` | Terracota → Âmbar Solar → Ouro-Sol → Coral-Âmbar → Arena Solar Radiante (`* AMARELO.png`) |
| **`arcane-violet`** | 🟣 **Arcane Violet** *(RPG, Símbolos Roxo & Produtividade)* | `#6D28D9` / `#FFFFFF` / `#6D28D9` | `#7C3AED` / `#FFFFFF` / `#C4B5FD` | Ametista → Violeta Arcano → Fúcsia Místico → Prisma Lilás → Coroa Astral (`* ROXO.png`) |
| **`emerald-mint`** | 🟢 **Emerald Mint** *(Hábitos, Foco, Saúde & Co-op)* | `#047857` / `#FFFFFF` / `#047857` | `#10B981` / `#022C22` / `#6EE7B7` | Jade → Menta Boreal → Turquesa-Esmeralda → Aurora Verde-Ciano → Gaia Prismática |
| **`classic-spectrum`** | 🌈 **Clássica Multicor** *(Espectro Tradicional 6 Tiers)* | `#1D4ED8` / `#FFFFFF` / `#1D4ED8` | `#2563EB` / `#FFFFFF` / `#60A5FA` | Bronze → Prata → Ouro → Platina → Diamante → Lendário (espectro clássico completo) |

---

## 2. 🔄 Escolha Inicial, Troca Dinâmica (`paletteSwitcher`) & Preservação de Progresso

* **Escolha inicial (`gamificationPalette`):** Definida no onboarding ou via `/cami-gamification`. Se omitida, herda automaticamente o padrão do tema base (`unity-dark-blue` → `neon-blue`; `roblox-crimson` → `crimson-rose`; `scratch-orange` → `solar-orange`).
* **Troca após a escolha inicial (`paletteSwitcher: true`):** Quando ativo (padrão recomendado), disponibilize um seletor compacto em pílula na barra superior (`topbar`) e/ou dentro do **Hub do Jogador** (`role="group"` com botões arredondados `aria-pressed` e preview de 3 cores, ou `<select>` acessível).
* **Invariante Não-Destrutiva (Obrigatória):** Alterar `gamificationPalette` atualiza **exclusivamente** a camada de apresentação (`state.palette`, atributo `data-palette` e variáveis CSS) e persiste a preferência (`localStorage`, preferências do usuário ou save). **Nunca** pode zerar, recalcular ou sobrescrever `xp`, `tierIndex`, `pinnedTierIndex`, `streak`, conquistas desbloqueadas, `equippedSlotOverrides`, `disabledCelebrations`, missões ou estado do Boss.

---

## 3. 🎯 Propagação Consistente nos Elementos de Gamificação & Acessibilidade

A paleta selecionada deve governar de forma coesa todos os tokens abaixo, preservando contraste **WCAG AA (`>= 4.5:1`)** em Light e Dark Mode:

* **Tokens de Acento, Tinta & Badges:** `--accent`, `--accent-strong`, `--accent-soft`, `--accent-fg`, `--palette-ink`, `--palette-badge-1`, `--palette-badge-2`, `--palette-badge-fg`.
* **Tokens do Tier Atual:** `--tier-primary`, `--tier-secondary`, `--tier-tertiary`, `--tier-spark`, `--tier-glow`, `--tier-glow-strong`.
* **Tokens Tipográficos & Supernova:** `--foil-1`, `--foil-2`, `--foil-3` (paradas profundas no Light Mode e luminosas no Dark Mode), `--palette-supernova-border`, `--palette-supernova-conic`.

| Grupo de UI | Elementos Afetados pela Paleta | Garantia de Legibilidade |
| :--- | :--- | :--- |
| **Indicadores de XP** | `.xp-fill`, `.topbar-xp-fill`, `.horde-xp-fill`, `.sub-dot`, `.tier-pill`, `.prestige-pill`, `.float-xp` | Barras em gradiente `--tier-*`; pílulas e textos sobre gradiente usam `--palette-badge-1/2` com `--palette-badge-fg` (`>= 4.5:1`). |
| **Estados de Conquistas** | `.ach-card.unlocked`, `.ach-mini-bar`, `.ach-icon`, `.ach-slot`, `.ach-status`, `.ach-active-pill`, `.honor-pill`, `.avatar-aura`, `.card-crest` | Rótulos de status ativos (`.ach-status`, `.ach-active-pill`) usam `--palette-ink` com contraste `>= 4.5:1` sobre `--surface` e `--surface-alt`. |
| **Cards & Títulos Foil** | `.card` / `.camis-surface-card`, `.subcard` / `.camis-subcard`, bordas `border-box`, Tier 5 Supernova e `.tier-foil-title` | `--foil-1/2/3` mantêm contraste mínimo `>= 4.5:1` contra `--surface` tanto em Light Mode quanto em Dark Mode. |
| **Botões & Controles** | `.btn-primary`, `.seg-btn`, `.palette-swatch-btn`, `.avatar-hub-tab`, `.btn-horde`, `.action-btn` / `.act-xp`, `:focus-visible` | Botões primários usam `--accent` / `--accent-strong` com `--accent-fg`; foco de teclado visível em `3px solid var(--accent)`. |
| **Efeitos Visuais & Avatares** | `.orb-1/2/3`, `.game-grid-horizon`, `.hud-corners`, *Cursor Spotlight* (`::before`), *Card Sheen* (`::after`), `.hero-aurora`, `.hero-constellation`, `mascotSVG()`, mini-avatares no cursor, canvases e `.camis-touch-ripple` | Respeitam `cursorFx == false` e mantêm equivalentes estáticos legíveis sob `@media (prefers-reduced-motion: reduce)`. |

---

## 4. 🧩 Exemplo Agnóstico & Microcopy Canônica PT / EN

### Exemplo de Troca Não-Destrutiva (Web / JS)
```js
function setGamificationPalette(paletteId) {
  if (!GAMIFICATION_PALETTES[paletteId]) return;
  state.palette = paletteId; // Não altera xp, streak, quests nem conquistas
  saveState();
  applyPaletteTokens(paletteId, state.dark, getActiveTierIndex());
  render();
}
```
* **React / Tailwind:** armazene `palette` em `ProgressionProvider`, aplique `data-palette={palette}` no `<html>` e mapeie `--accent`, `--palette-ink` e `--tier-*` no CSS global.
* **Flutter:** exponha `GamificationPaletteExtension extends ThemeExtension<...>` derivado do `paletteId` selecionado e do `Brightness` atual.
* **Unity / Godot:** armazene `paletteId` em `PlayerPrefs` / `ConfigFile` separado do save de XP/conquistas e atualize o `Theme` / `StyleBoxFlat` / `USS` em runtime.

### Microcopy Canônica PT / EN (`i18n`)

| Chave | PT-BR | EN |
| :--- | :--- | :--- |
| `palette.label` | `Paleta Visual` | `Visual Palette` |
| `palette.neonBlue` | `Neon Blue` | `Neon Blue` |
| `palette.crimsonRose` | `Carmesim` | `Crimson Rose` |
| `palette.solarOrange` | `Laranja Solar` | `Solar Orange` |
| `palette.arcaneViolet` | `Violeta Arcano` | `Arcane Violet` |
| `palette.emeraldMint` | `Menta Esmeralda` | `Emerald Mint` |
| `palette.classicSpectrum` | `Clássica (6 Tiers)` | `Classic (6 Tiers)` |
| `palette.changedToast` | `🎨 Paleta alterada para {name} (progresso preservado)` | `🎨 Palette switched to {name} (progress preserved)` |

---

## 5. ✅ Checklist Objetivo de Validação de Paletas

1. [ ] O usuário consegue escolher entre as paletas definidas (`neon-blue`, `crimson-rose`, `solar-orange`, `arcane-violet`, `emerald-mint`, `classic-spectrum`).
2. [ ] Quando `paletteSwitcher == true`, o usuário consegue trocar de paleta a qualquer momento após a escolha inicial (com persistência).
3. [ ] Trocar de paleta preserva 100% do XP, tier atual/travado, streak, conquistas, cosméticos equipados e missões.
4. [ ] XP, conquistas, cards, botões, avatares e efeitos visuais refletem a paleta ativa de maneira uniforme.
5. [ ] Light Mode (padrão) e Dark Mode mantêm contraste WCAG AA (`>= 4.5:1`) em todos os textos, botões, badges e títulos *Foil Shimmer*.
6. [ ] Cantos arredondados (`16px–24px` / `9999px`), resposta tátil mobile, `prefers-reduced-motion` e rodapé `http://cmbelem.vercel.app/` permanecem intactos.
