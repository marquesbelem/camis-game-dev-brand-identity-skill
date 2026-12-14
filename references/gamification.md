# 🎮 Subcomando `Gamification` — Orquestração Modular & Identidade da Marca

Define o guia detalhado de implementação do subcomando dedicado **`/cami-gamification`** (e aliases **`/cami-init gamification`** / **`/cami-update gamification`**) da **Camis GameDev**. Herda integralmente os tokens e diretrizes de [`visual-core.md`](./visual-core.md) (Tema Claro padrão com suporte a Escuro, cantos arredondados `16px–24px` / `9999px` e assinatura oficial no rodapé `http://cmbelem.vercel.app/`), a progressão visual de [`xp-tiers.md`](./xp-tiers.md), a paridade de [`i18n.md`](./i18n.md), o feedback tátil de [`mobile-touch-animations.md`](./mobile-touch-animations.md), os kits opcionais de [`sfx.md`](./sfx.md) e os loops ativos de [`loop-boss-combo.md`](./loop-boss-combo.md), [`loop-daily-cards.md`](./loop-daily-cards.md), [`loop-mascot-campfire.md`](./loop-mascot-campfire.md) e [`loop-io-horde.md`](./loop-io-horde.md).

---

## 1. 🧩 Matriz de Capacidades & Chaves Canônicas (`@onboarding-key`)

O subcomando expõe todas as capacidades de gamificação da skill sob **Progressive Disclosure**: só carregue o módulo de referência correspondente quando a capacidade estiver ativa.

| Capacidade | Chaves Canônicas | Papéis em `mappedFiles` | Referência Sob Demanda |
| :--- | :--- | :--- | :--- |
| **XP & Progressão** | `goal`, `segment`, `xpCurve` (`standard` \| `fast-50` \| `custom`) | `gamificationEngine`, `tokens` | [`xp-tiers.md`](./xp-tiers.md) (`0 → 3.000+ XP`, 6 Tiers Bronze→Lendário + Estrelas de Prestígio `+500 XP`, subníveis `•••◦`, pesos por alavancagem, XP monotônico sem arquétipos) |
| **Conquistas (4 Slots)** | `avatarCardFormat != "none"` ou `tierVisualScope != "avatar-only"` | `gamificationEngine`, `avatarCard` | [`xp-tiers.md`](./xp-tiers.md) (`title`, `aura`, `crest` / *Card Crest* nos cards principais, `celebration` `+`, `[ ]`, `★`, `X` e `+XP` foil; auto-equip da mais rara + toggle `aria-pressed` persistido) |
| **Efeitos Visuais** | `tierVisualScope` (`global-progressive-t0` \| `global-milestones-t2-t4` \| `avatar-only`), `cursorFx` | `tokens`, `gamificationEngine`, cards mapeados | [`xp-tiers.md`](./xp-tiers.md) & [`mobile-touch-animations.md`](./mobile-touch-animations.md) (`.tier-foil-title`, *Triple-Layer Glow* + borda tricolor `border-box` em `.camis-surface-card`/`.camis-subcard`, *Cursor Spotlight* `::before` + *Card Sheen* `::after`, fallback estático `prefers-reduced-motion: reduce`) |
| **Avatares & Hub Modal** | `avatarCardFormat` (`simplified` \| `full-hero` \| `none`), `topbarMode` | `topbar`, `avatarCard`, `layout` | [`xp-tiers.md`](./xp-tiers.md) & [`visual-core.md`](./visual-core.md) (Mascote SVG em 6 estágios + moldura do tier + símbolos `assets/SÍMBOLOS/` + *RPG Companion Squad*; Pílula HUD na `topbar` abrindo Hub em popup modal centralizado) |
| **Temas & Modos** | `theme` (`unity-dark-blue` \| `roblox-crimson` \| `scratch-orange`), `colorMode` (`light-only` \| `light-and-dark`), `gamificationPalette` (`neon-blue` \| `crimson-rose` \| `solar-orange` \| `arcane-violet` \| `emerald-mint` \| `classic-spectrum`), `paletteSwitcher` (`true` \| `false`) | `tokens`, `layout`, `topbar` | [`visual-core.md`](./visual-core.md) & [`color-palettes.md`](./color-palettes.md) (Light-first + Dark opcional; 6 paletas WCAG AA trocáveis em runtime sem perder XP ou conquistas; `--accent` vs `--tier-*`) |
| **Efeitos Sonoros** | `sfx` (`none` \| `retro` \| `suave`) | `sfx` | [`sfx.md`](./sfx.md) (`assets/SFX/<kit>/` em OGG/WAV, opt-in desligado por padrão com toggle `🔊`/`🔇` persistido) |
| **Idioma (PT / EN)** | `language` (`bilingual` \| `pt-BR` \| `en`) | `i18n`, `footer` | [`i18n.md`](./i18n.md) (dicionários sem strings hardcoded, paridade PT/EN, fallback `pt-BR`, alternador `PT \| EN` quando bilíngue) |
| **Loops Cotidiano RPG** | `gameplayModules.bossCombo`, `dailyGoalCards`, `mascotCampfire`, `ioHorde` | `gamificationEngine` | [`loop-boss-combo.md`](./loop-boss-combo.md), [`loop-daily-cards.md`](./loop-daily-cards.md), [`loop-mascot-campfire.md`](./loop-mascot-campfire.md), [`loop-io-horde.md`](./loop-io-horde.md) |

---

## 2. ⚖️ Regras de Coexistência & Não-Conflito entre Opções

1. **`avatarCardFormat == "none"` × `tierVisualScope`:**
   * Oculta a Pílula HUD do mini-avatar na `topbar` e não renderiza o popup modal do Hub do Jogador.
   * Se `tierVisualScope` for `global-progressive-t0` ou `global-milestones-t2-t4`, a progressão de XP continua governando títulos *Foil Shimmer*, bordas tricolores e brilho nos cards/subcards normalmente.
   * Se `tierVisualScope == "avatar-only"` **e** todos os `gameplayModules` forem `false`, a gamificação fica totalmente inativa (`gamificationEnabled: false`) sem deixar listeners, classes ou referências órfãs no DOM.
2. **Desacoplamento entre `gameplayModules`:**
   * Vitória em Boss só abre o minigame das **3 Cartas Douradas** quando `dailyGoalCards == true`; caso contrário, entrega apenas XP de vitória e celebração direta.
   * Acerto Crítico `2x!` e a 1ª partida diária do Modo Horda só aplicam dano ao Boss quando `bossCombo == true`.
3. **Toggle Unificado `cursorFx == false` (`data-cursor-fx="false"`):**
   * Desativa simultaneamente os mini-avatares seguidores/spawner no cursor, o *Cursor Spotlight* (`::before`), o feixe *Card Sheen* (`::after`) e o rastro de gemas magnéticas na posição do ponteiro.
4. **Trava Visual na Trilha dos 6 Tiers (`isXpLocked`):**
   * Selecionar um tier anterior já desbloqueado reverte o visual global para aquele tier e pausa a evolução de XP sem consumir tarefas inéditas até o usuário retornar ao último tier alcançado.
5. **Cópia Seletiva de `sfx`:**
   * Se `sfx == "none"`, nenhum arquivo de áudio, tag `<audio>` ou toggle sonoro deve existir no projeto.
   * Se `sfx` for `retro` ou `suave`, copie apenas `assets/SFX/<kit>/` e mapeie exclusivamente os eventos dos módulos ativos.
6. **Preservação de Opções Não Relacionadas no Manifesto:**
   * Invocar `/cami-gamification` **nunca** sobrescreve `pixSupport`, `bookShelves` ou `topbarMode` já salvos em `.agents/cami-brand.json` (a menos que o usuário peça alteração explícita) e preserva integralmente a regra de [`ethical-monetization.md`](./ethical-monetization.md): apoio voluntário ou Pix jamais concede XP, tier ou vantagem.
7. **Troca Não-Destrutiva de Paleta (`paletteSwitcher`):**
   * Alternar `gamificationPalette` em runtime altera apenas os tokens visuais e a preferência persistida, mantendo intactos XP, tier atual/travado, streak, conquistas e missões (ver [`color-palettes.md`](./color-palettes.md)).

---

## 3. 🎨 Identidade Visual Camis GameDev na Camada de Gamificação

* **Light-First + Dark Mode:** O tema claro (`data-theme="light"`) é o padrão obrigatório; se `colorMode == "light-and-dark"`, forneça toggle acessível mantendo contraste WCAG AA (`>= 4.5:1`), incluindo paradas cromáticas distintas em `.tier-foil-title` para Light (tons profundos/saturados) e Dark (tons neon-foil luminosos).
* **Geometria Sempre Arredondada:** Cards, subcards e o popup modal do Hub usam `--radius-card` (`16px–24px` / `24px`); botões, pílulas, badges, abas e barras de XP usam `--radius-pill` (`9999px`).
* **Separação `--accent` × `--tier-*`:** A cor do tema base (`--accent`) controla botões primários, links e foco (`:focus-visible`); os tokens do tier (`--tier-primary`, `--tier-secondary`, `--tier-tertiary`, `--tier-spark`, `--tier-glow`) controlam molduras, barras de XP, insígnias e atmosfera.
* **Animações Táteis & Movimento Reduzido:** Aplique compressão rápida (`95ms` press / `180ms` release / `280ms` ripple), isolamento de `:hover` em `@media (hover: hover) and (pointer: fine)`, alvos `>= 44px` e equivalentes estáticos elegantes sob `@media (prefers-reduced-motion: reduce)`.
* **Rodapé Oficial:** Garanta a assinatura `Desenvolvido por` / `Developed by Camis GameDev` apontando para `http://cmbelem.vercel.app/`.

---

## 4. ✍️ Microcopy Canônica PT / EN (`i18n`)

Todas as strings de gamificação devem residir nos dicionários de tradução (sem hardcode), mantendo paridade completa entre PT-BR e EN:

| Chave | PT-BR | EN |
| :--- | :--- | :--- |
| `hud.level` | `Nv. {level}` | `Lv. {level}` |
| `hud.xpGain` | `+{xp} XP` | `+{xp} XP` |
| `hud.openHub` | `Abrir Hub do Jogador` | `Open Player Hub` |
| `hub.kicker` | `PROGRESSÃO DO JOGADOR` | `PLAYER PROGRESSION` |
| `hub.title` | `Hub de Conquistas & Tiers` | `Tiers & Achievements Hub` |
| `hub.tabOverview` | `Avatar & XP` | `Avatar & XP` |
| `hub.tabTiers` | `6 Tiers` | `6 Tiers` |
| `hub.tabAchievements` | `Conquistas` | `Achievements` |
| `tier.names` | `Bronze, Prata, Ouro, Platina, Diamante, Lendário` | `Bronze, Silver, Gold, Platinum, Diamond, Legendary` |
| `tier.nextPreview` | `Faltam {xp} XP para {tier}` | `{xp} XP left to reach {tier}` |
| `tier.prestige` | `Prestígio ★{count}` | `Prestige ★{count}` |
| `tier.xpLocked` | `Visual fixado em {tier} · Evolução de XP pausada` | `Visual pinned to {tier} · XP progression paused` |
| `tier.resumeXp` | `Retomar evolução no Tier atual` | `Resume progression at current Tier` |
| `ach.unlocked` | `Conquista desbloqueada!` | `Achievement unlocked!` |
| `ach.toggleEquip` | `Cosmético equipado (clique para alternar)` | `Cosmetic equipped (click to toggle)` |
| `fx.cursorToggle` | `Efeitos no cursor: {state}` | `Cursor effects: {state}` |
| `sfx.toggleOn` | `🔊 Som de gamificação ativado` | `🔊 Gamification sound on` |
| `sfx.toggleOff` | `🔇 Som de gamificação silenciado` | `🔇 Gamification sound muted` |

---

## 5. ✅ Checklist Objetivo de Validação de Gamificação

1. [ ] Apenas os módulos ativos (`activeGamificationReferences`) foram carregados e implementados, sem código morto de módulos desligados.
2. [ ] Nenhuma opção conflitante foi gerada (`avatarCardFormat == "none"` oculta mini-avatar/popup; `cursorFx == false` desliga spotlight, sheen e rastro; `pixSupport`/`topbarMode` preservados).
3. [ ] Light Mode é o padrão (`data-theme="light"`), Dark Mode funciona quando ativo, cards usam `16px–24px` e botões/pílulas usam `9999px`.
4. [ ] `--accent` governa botões/links/foco enquanto `--tier-*` governa molduras, barras, insígnias e atmosfera; sem arquétipos de jogador; paletas (`gamificationPalette`) mantêm contraste WCAG AA (`>= 4.5:1`) em Claro/Escuro e troca sem perda de progresso quando `paletteSwitcher == true`.
5. [ ] Conquistas suportam os 4 slots cosméticos com auto-equip e toggle individual (`aria-pressed`), e a Trilha dos 6 Tiers suporta trava visual de XP.
6. [ ] Microcopy PT/EN possui paridade total de chaves i18n, sem strings hardcoded, e o rodapé oficial `http://cmbelem.vercel.app/` permanece intacto.
7. [ ] `@media (prefers-reduced-motion: reduce)` oferece fallback estático e `:hover` contínuo está isolado em `@media (hover: hover) and (pointer: fine)`.
8. [ ] Se `sfx != "none"`, apenas o kit escolhido foi copiado, com estado inicial desligado (opt-in) e toggle persistido; `.agents/cami-brand.json` foi salvo/atualizado.
