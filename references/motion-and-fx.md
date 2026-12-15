# 🎬 Motion Design, Física de Molas, Coreografia & Orçamento 60/120 FPS

Define os padrões oficiais de **animação com propósito, física de molas, coreografia espacial e governança de performance (60/120 FPS)** da **Camis GameDev**. Coexiste com [`mobile-touch-animations.md`](./mobile-touch-animations.md) (que governa gestos táteis, alvos `>= 44px` e isolamento de `:hover`) e herda integralmente [`visual-core.md`](./visual-core.md) (Light Mode padrão com suporte a Dark Mode, cantos arredondados `16px–24px` / `9999px`, separação `--accent` vs. `--tier-*` e assinatura oficial `http://cmbelem.vercel.app/`).

---

## 1. 🎯 Escopo & Quando Carregar

* **Carregue este módulo** sempre que o projeto possuir interface gráfica (Web / Next.js / React, PWA, Mobile ou UI de jogo) para estruturar tokens de movimento, curvas de mola, transições entre estados/abas, coreografia de entrada e orçamento de FPS.
* **Dispense** apenas em APIs/CLIs sem interface (`mobileTouch == false` ou `motionProfile == "none"`).
* **Princípio Central (Propósito sobre Enfeite):** toda animação deve responder a uma de 3 funções ergonômicas — **orientação espacial** (de onde veio / para onde vai), **confirmação de ação** (registro imediato de clique/XP) ou **continuidade de estado** (troca de aba/tema/modal sem corte brusco). Movimentos decorativos que atrasam a leitura ou o clique devem ser rejeitados.

---

## 2. ⏱️ Tokens Semânticos & Física de Mola Real por Tema (0 KB JS)

Em vez de curvas genéricas (`ease-in-out`), a marca utiliza **tokens semânticos** e **curvas CSS nativas `linear(...)`** pré-calculadas a partir de equações físicas reais de mola *(stiffness, damping, mass)* — entregando sensação orgânica e tátil a **0 KB de JavaScript**.

### Durações & Stagger Contido
| Token | Valor Padrão | Uso Canônico |
| :--- | :--- | :--- |
| `--motion-instant` | `90ms` | Micro-confirmações e resposta imediata |
| `--motion-fast` | `160ms` | Tooltips, pills, chips, troca de estado em botões |
| `--motion-base` | `240ms` | Transições de cards, abas e painéis |
| `--motion-slow` | `380ms` | Entrada de seções, modais e *drawers* |
| `--motion-ceremony` | `560ms` | Cerimônia de *Tier-Up*, *Boss Defeat* e Cartas Douradas |
| `--motion-stagger-step` | `42ms` | Atraso incremental entre itens de uma lista/grade |
| `--motion-stagger-cap` | `260ms` | **Teto máximo de stagger** (máx. 6 itens escalonados; itens `>= 6` entram juntos no teto) |
| `--motion-ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Desaceleração limpa para saídas e *View Transitions* |

### Física Derivada Automaticamente do Tema
O `theme` selecionado no onboarding define automaticamente a personalidade física da mola (`--motion-spring-brand`), sem exigir pergunta obrigatória extra no `/cami-init`:

| Tema | Personalidade Física | Parâmetros `(stiffness, damping, mass)` | Overshoot / Duração | Curva CSS Nativa `linear(...)` |
| :--- | :--- | :--- | :--- | :--- |
| 🔹 **Unity (`unity-dark-blue`)** | **Snappy / Analítica** (*critically damped*) | `(380, 32, 1)` | `~1.2%` · `380ms` | `linear(0, 0.367 8%, 0.684 17%, 0.888 26%, 0.985 35%, 1.012 45%, 1.008 58%, 1.002 75%, 1)` |
| 🔺 **Roblox (`roblox-crimson`)** | **Arcade Elástica** (*underdamped*) | `(340, 20, 1)` | `~7.6%` · `480ms` | `linear(0, 0.418 8%, 0.805 17%, 1.028 26%, 1.076 34%, 1.038 45%, 0.994 58%, 0.996 72%, 1.001 86%, 1)` |
| 🔸 **Scratch (`scratch-orange`)** | **Macia / Pedagógica** (*gentle*) | `(240, 22, 1)` | `~3.1%` · `460ms` | `linear(0, 0.285 8%, 0.596 18%, 0.842 28%, 0.982 38%, 1.031 49%, 1.021 62%, 1.005 78%, 1)` |

### Perfis Opcionais (`motionProfile`, ajustável via `/cami-motion`)
* **`subtle`:** escala temporal `0.78x`, deslocamento `6px`, stagger `26ms`, força curva *snappy* sem *overshoot*. Ideal para dashboards corporativos e SaaS densos.
* **`balanced` (Padrão):** escala `1.0x`, deslocamento `12px`, stagger `42ms`, usa a mola nativa do tema ativo.
* **`expressive`:** escala `1.14x`, deslocamento `18px`, stagger `50ms` (mantendo o teto `<= 280ms`). Ideal para portfólios, landing pages e jogos.

---

## 3. 🎭 Coreografia & Vocabulário Técnico Oficial

Padronize o vocabulário entre design e código:
* **Staggered Entrance (`stagger`):** entrada em cascata apenas no primeiro carregamento ou troca de aba, limitada a `4–6` elementos visíveis e `<= 260ms` de atraso acumulado.
* **Modal & Hub do Jogador:** abertura com `@starting-style` + `scale(0.96 → 1)` + `opacity(0 → 1)` usando `--motion-spring-brand`; fechamento rápido (`--motion-fast` + `--motion-ease-out`) para nunca parecer lento.
* **View Transitions API:** para troca de abas principais, filtros de cards e alternância Light/Dark ou de Paleta, envolva a mutação de DOM com `document.startViewTransition(() => updateDOM())` (com *feature detection* e desativação imediata sob `prefers-reduced-motion: reduce`).
* **Cartas Douradas 3D & HUD `+XP`:** preserve `transform-style: preserve-3d` sem `overflow: hidden` nas cartas que viram; pílulas `+XP` flutuam exclusivamente via `translate3d` e `opacity` com `pointer-events: none`.

---

## 4. 🌐 Escalonamento em 2 Camadas (Agnóstico × Next.js / React)

### Camada 1 — Padrão Obrigatório CSS-First (0 KB de Lib JS · Todas as Stacks)
Resolva **85%+ das interações** usando apenas recursos nativos da plataforma:
* **Web (HTML/CSS/Tailwind/Next.js/Vue/Svelte):** CSS Custom Properties (`--motion-*`), curvas `linear(...)` com fallback `cubic-bezier(0.22, 1, 0.36, 1)` para navegadores legados, `@starting-style`, `View Transitions API` e WAAPI (`element.animate`).
* **Flutter:** traduza a tupla `(stiffness, damping, mass)` diretamente para `SpringDescription(mass: 1, stiffness: ..., damping: ...)` com `SpringSimulation` e `AnimatedSwitcher`, respeitando `MediaQuery.disableAnimationsOf(context)`.
* **React Native:** use `Animated.spring` ou `react-native-reanimated` (`withSpring(target, { stiffness, damping, mass })`) respeitando `AccessibilityInfo.isReduceMotionEnabled()`.
* **Unity & Godot:** use `Mathf.SmoothDamp` / *Tween* (`Tween.TRANS_SPRING` / `EASE_OUT`) nos mesmos intervalos `90ms–380ms` sem bloquear o input do jogador.

### Camada 2 — Opt-in para Cenas Complexas em Next.js / React (Sob Demanda)
Só introduza uma biblioteca JS quando CSS nativo não bastar: **narrativas longas sincronizadas ao scroll (*pin/scrub*)**, **Hero cinematográfico**, **Boss Fight multi-etapa** ou **morphing/draw complexo de SVG**.

1. **Receita Oficial GSAP + `@gsap/react` (Next.js App Router):**
   * Isolar em componente `"use client"`.
   * Usar obrigatoriamente `useGSAP(() => { const mm = gsap.matchMedia(); ... }, { scope: containerRef })` — garante limpeza automática de timelines e `ScrollTrigger` na troca de rota sem vazamento de memória.
   * Animar exclusivamente `xPercent`, `yPercent`, `scale`, `rotation` e `autoAlpha`.
   * Envolver animações espaciais em `mm.add('(prefers-reduced-motion: no-preference)', ...)` com fallback de *fade* simples em `(prefers-reduced-motion: reduce)`.
2. **Regra de Não-Conflito de Engines:**
   * Se o `package.json` já usar `motion` ou `framer-motion`, reutilize `<LazyMotion features={domAnimation}>` com os mesmos parâmetros `{ type: "spring", stiffness, damping, mass }` em vez de adicionar GSAP.
   * **Nunca** misture GSAP e Framer Motion na mesma página sem justificativa explícita.

---

## 5. 🛡️ Orçamento Estrito de 60/120 FPS & Acessibilidade

1. **Somente Propriedades de Compositor GPU:** anime **exclusivamente** `transform`, `translate`, `scale`, `rotate`, `opacity` e `clip-path` simples. **Proibido** animar `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width` ou `font-size`.
2. **Pausa Automática Fora da Tela e Aba Oculta:**
   * Todo loop contínuo (*Game-Stage Background* em `<canvas>`, *Foil Shimmer*, *Conic-Gradient*, *Cursor Companions*) **DEVE** pausar quando `document.hidden === true` (`visibilitychange`) e pausar animações CSS em cards fora da viewport via `IntersectionObserver` (ex.: classe `.is-offscreen-paused`).
3. **Higiene de GPU & Blur:**
   * **Proibido** declarar `will-change: transform` permanente em dezenas de cards em repouso (use apenas durante interação/animação ativa ou confie na promoção automática do compositor).
   * Limite `backdrop-filter: blur()` à `topbar` sticky e aos backdrops de modal; nunca empilhe `blur` dentro de listas longas.
4. **Interrompibilidade & Zero Scroll Hijacking:**
   * Cliques rápidos consecutivos devem cancelar/retomar a transição atual suavemente (CSS transitions e springs fazem isso nativamente; em timelines JS use `overwrite: 'auto'`).
   * **Nunca** sequestre ou substitua o scroll nativo do navegador (*scroll hijacking*).
5. **Fallback Integral em `@media (prefers-reduced-motion: reduce)`:**
   * Zere deslocamentos espaciais, *stagger*, *overshoot*, `cursor-world` e partículas contínuas; mantenha transições instantâneas ou feedback tátil estático (`outline` + luminância), preservando estados funcionais como `rotateY(180deg)` em cartas viradas.

---

## 6. ✅ Checklist Objetivo de Motion & FPS

1. [ ] Tokens `--motion-*` e mola `linear(...)` do tema ativo estão aplicados sem depender de JS para micro-interações?
2. [ ] Nenhuma animação altera geometria de layout (`width`, `height`, `top`, `left`, `margin`, `padding`) e não há `will-change` permanente em listas?
3. [ ] Loops contínuos (`<canvas>`, *shimmer*, partículas) pausam automaticamente em `visibilitychange` (`document.hidden`) e fora da viewport (`IntersectionObserver`)?
4. [ ] Entradas escalonadas (*stagger*) respeitam o teto `<= 280ms` e não há *scroll hijacking*?
5. [ ] Em Next.js/React com Camada 2 ativa, todas as timelines usam `useGSAP({ scope })` + `gsap.matchMedia()` (ou `LazyMotion` único sem engine duplicada)?
6. [ ] `@media (prefers-reduced-motion: reduce)` elimina movimento espacial e mantém contraste/estado funcionais intactos?
