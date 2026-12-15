---
name: cami-brand-identity
description: Identidade visual, tokens de design e motor de gamificação estratégica para a marca Camis GameDev. Aplica a identidade da marca (padrão Tema Claro com suporte a Escuro, botões e cards arredondados, animações táteis mobile touch-responsive, barra superior Sticky/Estática com mini-avatar HUD, assinatura no rodapé e seção opcional de apoio via Pix) e orienta a concepção e implementação de gamificação baseada em XP e conquistas (objetivos, segmentos, Hub do Jogador em popup modal com Card do Avatar Simplificado, Completo ou Sem Card, tipografia Foil Shimmer e hover spotlight/sheen por tier em todo o projeto), totalmente agnóstica a linguagem, framework ou plataforma.
---

# 🎯 Camis GameDev Identity & Gamification Engine

Skill oficial de **Identidade Visual e Gamificação Estratégica da Camis GameDev**, estruturada com **Progressive Disclosure** em módulos independentes para máxima economia de tokens e 100% agnóstica a stack, linguagem ou plataforma.

---

## ⚡ Comandos Principais (Fluxos Dedicados)

* **Aplicar do zero em um projeto (`/cami-init`):** Siga [`skills/cami-init/SKILL.md`](./skills/cami-init/SKILL.md). Conduz o onboarding em 2 etapas agrupadas, carrega apenas os módulos escolhidos e registra `.agents/cami-brand.json`.
* **Configurar ou evoluir a Gamificação (`/cami-gamification`, `/cami-update gamification` ou `/cami-init gamification`):** Siga [`skills/cami-gamification/SKILL.md`](./skills/cami-gamification/SKILL.md). Expõe e valida de forma modular XP, conquistas (4 slots cosméticos), efeitos visuais por tier, avatares e mini-avatar HUD em popup, temas Light/Dark, SFX, idioma PT/EN e loops *Cotidiano RPG* preservando a identidade da marca e sem conflitar com opções já existentes.
* **Calibrar Motion, Física & Performance 60/120 FPS (`/cami-motion`, `/cami-motion audit` ou `/cami-update motion`):** Siga [`skills/cami-motion/SKILL.md`](./skills/cami-motion/SKILL.md). Aplica tokens `--motion-*`, curvas de mola CSS `linear(...)` derivadas do tema, `View Transitions`, receita opt-in `GSAP + useGSAP` para Next.js/React e delega auditorias profundas ao subagente read-only [`agents/cami-motion-auditor.md`](./agents/cami-motion-auditor.md).
* **Atualizar projeto existente (`/cami-update`):** Siga [`skills/cami-update/SKILL.md`](./skills/cami-update/SKILL.md). Compara localmente o commit salvo em `.agents/cami-brand.json` contra o `HEAD` atual desta skill via [`scripts/cami_sync.py`](./scripts/cami_sync.py), ignora módulos inativos, lê apenas o `git diff` relevante e edita diretamente os arquivos mapeados (com **Modo Bootstrap Inteligente** caso o projeto antigo ainda não tenha `.agents/cami-brand.json`).
* **Atualizar apenas a Barra Superior & Mini-Avatar (`/cami-update-topbar` ou `/cami-update topbar`):** Siga [`skills/cami-update-topbar/SKILL.md`](./skills/cami-update-topbar/SKILL.md). Pergunta entre barra superior `sticky` ou `static`, adiciona/atualiza o mini-avatar HUD na barra superior (quando ativo) e garante o Card do Avatar / Hub do Jogador em popup modal centralizado sem tocar no restante do projeto.

---

## 📚 Módulos de Referência (`references/`)

Ao operar manualmente (ou fora do Antigravity), **leia apenas os módulos aplicáveis ao projeto**:

| Módulo | Quando carregar | Conteúdo |
| :--- | :--- | :--- |
| [`references/onboarding.md`](./references/onboarding.md) | Sempre antes de propor código | Diagnóstico em 2 etapas (Visual + Gamificação) e chaves `@onboarding-key` |
| [`references/visual-core.md`](./references/visual-core.md) | Sempre ativo | 3 temas, Light Mode padrão + Dark, cantos arredondados, rodapé oficial, ativos, neutralidade e tom de voz |
| [`references/i18n.md`](./references/i18n.md) | Sempre ativo | Regras de internacionalização PT / EN, paridade de chaves e formatos locais |
| [`references/xp-tiers.md`](./references/xp-tiers.md) | Sempre ativo | Tríade, princípios, 6 Tiers, Foil Shimmer, Hover Spotlight/Sheen, Avatares, 4 Slots Cosméticos e Guardrails |
| [`references/color-palettes.md`](./references/color-palettes.md) | Sempre que gamificação visual estiver ativa ou ao escolher/trocar paleta de cores | 6 paletas progressivas WCAG AA (`neon-blue` → `classic-spectrum`), troca em runtime (`paletteSwitcher`) sem perda de XP/conquistas e propagação em UI/FX |
| [`references/gamification.md`](./references/gamification.md) | Ao usar `/cami-gamification` ou integrar/ajustar capacidades de gamificação | Matriz de capacidades, regras de coexistência sem conflitos, tokens da marca, microcopy PT/EN e checklist de gamificação |
| [`references/mobile-touch-animations.md`](./references/mobile-touch-animations.md) | Sempre que o projeto possuir interface gráfica/toque (Web responsiva, PWA, Mobile nativo ou UI de jogo) — **ou** ao criar/revisar botões, cards interativos, modais e HUD mobile (dispensável apenas em APIs/CLIs sem UI, `mobileTouch == false`) | Tokens de toque (`95ms`/`180ms`/`280ms`), isolamento de `:hover`, `touch-action: manipulation`, viewports mobile e fallback estático `reduced-motion` |
| [`references/motion-and-fx.md`](./references/motion-and-fx.md) | Sempre que o projeto possuir interface gráfica (`mobileTouch != false` e `motionProfile != "none"`), ou ao usar `/cami-motion` | Tokens `--motion-*`, molas CSS `linear()` por tema, coreografia/`View Transitions`, escalonamento Next.js/React (`useGSAP` opt-in) e orçamento 60/120 FPS |
| [`references/ethical-monetization.md`](./references/ethical-monetization.md) | Se `pixSupport == true` ou `bookShelves == true` — **ou** ao criar/revisar páginas de produto, telas de level-up/vitória, perfil/conquistas, Sobre/Créditos, rodapé ou qualquer fluxo de apoio/monetização | Zero anúncios, Free-to-Play, gatilhos de *Guild Support*, selos simbólicos, estantes Amazon, microcopy PT/EN e checklist |
| [`references/pix.md`](./references/pix.md) | Se `pixSupport == true` | Card compacto de apoio via Pix (`camisgamedev@gmail.com`) com cópia universal e zero pay-to-win |
| [`references/sfx.md`](./references/sfx.md) | Se `sfx != "none"` | Kits `retro` e `suave` em `assets/SFX/`, mapeamento de eventos e opt-in acessível |
| [`references/loop-boss-combo.md`](./references/loop-boss-combo.md) | Se `bossCombo == true` | Boss Fight criável, *ghost HP bar* e multiplicador de Combo (`1.0x → 1.5x`) |
| [`references/loop-daily-cards.md`](./references/loop-daily-cards.md) | Se `dailyGoalCards == true` | Meta diária `75%`/`100%`, Crítico `2x!`, Missões com `🎲 Reroll` e 3 Cartas Douradas |
| [`references/loop-mascot-campfire.md`](./references/loop-mascot-campfire.md) | Se `mascotCampfire == true` | Mascote vivo contextual (*petting*) e Modo Fogueira anti-burnout |
| [`references/loop-io-horde.md`](./references/loop-io-horde.md) | Se `ioHorde == true` | Aspiração magnética `.io` de gemas e Modo Horda *Survivors* (30–40s) |
| [`references/checklist.md`](./references/checklist.md) | Sempre na validação final | Checklist de validação da entrega e integridade de `.agents/cami-brand.json` |

---

## 🤝 Monetização Ética (Gatilho Rápido)

**Gatilho:** qualquer menção a apoio, doação, Pix, afiliado, anúncio, monetização, estante de livros, selo de apoiador, ou ao criar/revisar produto, level-up/vitória, perfil/conquistas, Sobre/Créditos e rodapé.

**Regras inegociáveis:**
* 🚫 **Zero anúncios** (sem banners, pop-ups ou ad networks) e **zero paywall / pay-to-win**: tudo é Free-to-Use / Free-to-Play.
* 💚 Únicos canais: **Pix voluntário** + **links de afiliado de livros Amazon** (estantes temáticas com mini-resenha e divulgação visível).
* ⚖️ Apoio **nunca** gera XP, tier, moedas ou vantagem; só reconhecimento simbólico.
* ⏱️ Apoio só em **fechamento de ciclo**, dispensável, nunca durante o gameplay.

👉 **Antes de implementar, carregue [`references/ethical-monetization.md`](./references/ethical-monetization.md)** (posicionamento, valor simbólico, microcopy PT/EN e checklist). Demo: [`demo/ethical-monetization/`](./demo/ethical-monetization/index.html).

---

## 📱 Animações Táteis & Mobile Touch (Gatilho Rápido)

**Gatilho:** qualquer projeto com interface Web responsiva, PWA, Mobile ou UI de jogo, ou ao criar/revisar botões, pílulas, cards interativos, modais e HUD mobile.
* **Tokens & Zero Layout Shift:** use compressão rápida (`95ms` press / `180ms` release / `280ms` ripple) apenas em `transform`, `scale`, `opacity` e `box-shadow`, mantendo alvos `>= 44px`.
* **Higiene de Gestos:** aplique `touch-action: manipulation`, isole `:hover` em `@media (hover: hover) and (pointer: fine)` e cancele o estado pressionado em arrastes (`> 10px`) ou `pointercancel` sem bloquear `click`.
* **Acessibilidade:** preserve `:focus-visible` e entregue fallback tátil estático (contorno + contraste) sob `prefers-reduced-motion: reduce`.

👉 **Antes de implementar UI interativa/mobile, carregue [`references/mobile-touch-animations.md`](./references/mobile-touch-animations.md).**

---

## 🎬 Motion Design, Física de Molas & Orçamento 60/120 FPS (Gatilho Rápido)

**Gatilho:** ao criar transições de tela/abas, modais, entradas escalonadas (*stagger*), cenas com scroll em Next.js/React ou auditar quedas de FPS.
* **Arquitetura em 2 Camadas:** **Camada 1 CSS-First (0 KB JS)** com tokens `--motion-*`, molas `linear(...)` derivadas do tema e `View Transitions API`; **Camada 2 Opt-in Next.js/React** (`useGSAP({ scope })` + `gsap.matchMedia()`, ou `LazyMotion` sem misturar duas engines).
* **Orçamento 60/120 FPS:** somente propriedades de compositor GPU, pausa automática fora da tela (`IntersectionObserver`) e aba oculta (`visibilitychange`), zero `will-change` permanente e fallback completo em `prefers-reduced-motion: reduce`.

👉 **Antes de estruturar ou auditar motion, carregue [`references/motion-and-fx.md`](./references/motion-and-fx.md)** (ou acione `/cami-motion` / subagente [`agents/cami-motion-auditor.md`](./agents/cami-motion-auditor.md)).

---

## 🎨 Paletas de Cores Progressivas (Gatilho Rápido)

**Gatilho:** ao configurar a gamificação ou permitir que o usuário escolha/troque a paleta de cores do tema visual em runtime (`gamificationPalette`, `paletteSwitcher`).
* **6 Paletas Oficiais (WCAG AA em Claro & Escuro):** `neon-blue`, `crimson-rose`, `solar-orange`, `arcane-violet`, `emerald-mint` e `classic-spectrum`, propagadas para XP, conquistas, cards, botões, avatares e efeitos visuais.
* **Troca Sem Perda de Progresso:** alterar a paleta atualiza apenas tokens visuais e preferência salva, preservando 100% do XP, tiers, streaks e conquistas.

👉 **Antes de implementar seleção/troca de paletas, carregue [`references/color-palettes.md`](./references/color-palettes.md).** Demo: [`demo/xp-visual-progression/`](./demo/xp-visual-progression/index.html).

---

## 🛠️ Script Auxiliar

* [`scripts/cami_sync.py`](./scripts/cami_sync.py): utilitário em Python 3 stdlib pura (`inspect`, `list-active-refs`, `plan-update`, `plan-topbar`, `gamification`, `motion`, `save-manifest`, `mark-synced`) sem chamadas remotas de rede.
