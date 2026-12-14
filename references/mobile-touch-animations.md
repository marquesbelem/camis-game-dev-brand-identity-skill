# 📱 Animações Táteis & Responsivas ao Toque (Mobile Touch)

Define os padrões oficiais de **microinterações táteis para dispositivos móveis e interfaces por toque** da **Camis GameDev**. Herda integralmente os tokens e regras de [`visual-core.md`](./visual-core.md) (Light Mode padrão com suporte a Dark Mode, cantos arredondados `16px–24px` / `9999px` e assinatura oficial no rodapé `http://cmbelem.vercel.app/`) e [`xp-tiers.md`](./xp-tiers.md) (`--accent` para botões/foco vs. `--tier-*` para molduras, brilhos e atmosfera).

---

## 1. 🎯 Quando Carregar & Escopo

* **Carregue este módulo** sempre que criar ou revisar qualquer projeto com interface gráfica/toque (**Web responsiva, PWA, Mobile nativo ou UI de jogo com suporte a toque**), ou ao implementar botões, pílulas, cards interativos, modais e HUD mobile.
* **Dispense** apenas em APIs/CLIs puras sem UI (`mobileTouch: false`).

---

## 2. ⏱️ Tokens & Durações Mobile-Friendly (Não Bloqueantes)

Toques em tela precisam de resposta imediata no pressionamento e retorno elástico curto, sem bloquear cliques consecutivos nem competir com o scroll:

| Token | Valor Padrão (Faixa) | Função |
| :--- | :--- | :--- |
| `--touch-press-duration` | `95ms` (`85ms–110ms`) | Compressão tátil no `pointerdown` (`cubic-bezier(0.2, 0, 0, 1)`) |
| `--touch-release-duration` | `180ms` (`150ms–200ms`) | Retorno elástico no `pointerup` (`cubic-bezier(0.22, 1, 0.36, 1)`) |
| `--touch-ripple-duration` | `280ms` (`220ms–300ms`) | Onda radial ou flash de *spotlight* no ponto tocado (`pointer-events: none`) |
| `--touch-scale-btn` | `0.96` | Escala de botões, pílulas e abas pressionadas |
| `--touch-scale-card` | `0.984` | Escala sutil de cards interativos pressionados |
| `--touch-target-min` | `44px` | Área mínima de toque ergonômica em controles primários/HUD mobile |

* **Hold visual mínimo (`~90ms`) sem bloquear `click`:** Em toques rápidos (`pointerdown` → `pointerup` < `90ms`), mantenha a classe visual `.is-touch-pressed` (`data-touch-pressed="true"`) pelo tempo restante até completar `~90ms`. Isso garante feedback visível sem atrasar, interceptar ou cancelar o evento nativo `click` nem impedir toques rápidos consecutivos.

---

## 3. 🛡️ Zero Layout Shift (CLS = 0), Higiene de Gestos & Viewports Mobile

1. **Somente propriedades de compositor / não-geométricas:** anime exclusivamente `transform`, `scale`, `opacity`, `box-shadow`, `border-color` e `background-color`. **Nunca** anime `width`, `height`, `padding`, `margin`, `border-width`, `top`, `left` ou `font-size` ao tocar.
2. **Higiene de gestos em controles interativos:**
   * Aplique `touch-action: manipulation`, `-webkit-tap-highlight-color: transparent` e `user-select: none` em botões, pílulas, abas e cards clicáveis.
   * **Exceções obrigatórias:** preserve `user-select: all` / `text` em chaves Pix, inputs e textos informativos; use `touch-action: pan-x` em faixas horizontais roláveis da `topbar`; reserve `touch-action: none` exclusivamente para `<canvas>` de jogos.
3. **Desambiguação de scroll (sem toques acidentais):** cancele `.is-touch-pressed` e `.is-touch-glow` imediatamente em `pointercancel` ou quando o ponteiro se deslocar **`> 10px`** a partir do ponto de `pointerdown`.
4. **Isolamento de `:hover` (Zero *Sticky Hover*):**
   * Encapsule elevações de `:hover`, *spotlights* contínuos e varreduras *sheen* em `@media (hover: hover) and (pointer: fine)`. Em telas de toque, o card/botão não deve ficar preso no estado *hover* após o toque.
5. **Otimizações para `pointer: coarse` e viewports mobile (`320–375px`, `390–430px`, `640–768px`):**
   * Em `@media (hover: none) and (pointer: coarse)`: oculte seguidores ociosos do cursor (`.cursor-pet`), ative brilho temporário no ponto do toque (`.is-touch-glow`, limpo após `~240ms`), limite rajadas de mini-avatares no toque (`<= 3`) e garanta `min-height: var(--touch-target-min)` (`44px`) nos botões e cards principais.
   * Em viewports estreitos (`<= 640px`), mantenha a `topbar` sticky compacta (controles em faixa horizontal rolável com `touch-action: pan-x` e mini-avatar recolhido para anel + nível curto) e respeite áreas seguras com `env(safe-area-inset-bottom)` em modais e rodapé.
6. **Cuidados estruturais (Armadilhas comuns):**
   * **Nunca** aplique `overflow: hidden` em elementos com `transform-style: preserve-3d` (ex.: cartas 3D que viram) nem em contêineres de avatar que possuem auras, chips ou selos com deslocamento negativo.
   * Quando um elemento já executa `@keyframes` contínuo em `transform` (ex.: `bob` ou `spinSlow` no avatar), aplique o pressionamento via propriedade individual CSS **`scale`** (ex.: `scale: 0.93`) para compor sem interromper a animação.

---

## 4. ♿ Acessibilidade: Teclado & Fallback Não Animado (`prefers-reduced-motion: reduce`)

* **Teclado intacto:** preserve `:focus-visible` (`3px solid var(--accent)`, `outline-offset: 2px`) e ativação nativa via `Enter` / `Space` (`click` com `detail === 0`).
* **Fallback estático obrigatório sob `@media (prefers-reduced-motion: reduce)`:**
  * Desative escalas (`transform: none !important; scale: none !important` no pressionamento — preservando rotações funcionais de estado como `rotateY(180deg)` em cartas já viradas), transições, `.camis-touch-ripple` e partículas de toque.
  * Forneça **feedback tátil instantâneo sem movimento** em `:is(:active, .is-touch-pressed):not(:disabled)`: contorno nítido de foco/ativo (`outline: 2.5px solid var(--accent); outline-offset: 1px`) combinado com contraste sutil de luminância (`filter: brightness(0.95)` no Light Mode e `brightness(1.14)` no Dark Mode).

---

## 5. 🧩 Padrões Agnósticos por Stack

* **Web (HTML/CSS/JS, React, Vue, Svelte, Tailwind):** use delegação global passiva (`pointerdown`, `pointermove` > 10px cancela, `pointerup` com hold `~90ms`, `pointercancel`) atualizando `.is-touch-pressed`, `--mx`/`--my` e `.camis-touch-ripple` (`pointer-events: none`, máx. 4 simultâneos).
* **Flutter:** envolva cards/botões com `AnimatedScale` (`duration: Duration(milliseconds: 95)` no press, `180ms` no release) e `InkWell` / `Material` respeitando `MediaQuery.disableAnimationsOf(context)` (trocando escala por destaque instantâneo de borda/cor) e `SizedBox` mínimo de `48x48dp`.
* **React Native:** use `Pressable` com `Animated.spring` / `withTiming(95ms)` em `transform: [{ scale: 0.96 }]` e verifique `AccessibilityInfo.isReduceMotionEnabled()` para alternar para mudança instantânea de `borderColor` / `backgroundColor`, com `hitSlop` garantindo mínimo de `44x44pt`.
* **Unity (UI Toolkit / uGUI) & Godot:** use `PointerDownEvent` / `PointerUpEvent` (ou `gui_input` em `Control`) animando apenas `scale` em `95ms`/`180ms` e cancelando se o ponteiro sair dos limites ou arrastar `> 10px`, com fallback instantâneo de `modulate` / `borderColor` quando preferência de movimento reduzido estiver ativa.

---

## 6. ✅ Checklist Objetivo de Validação Mobile Touch

1. [ ] Botões, pílulas, abas e cards interativos oferecem feedback tátil claro no toque (`<= 110ms` press, `<= 200ms` release, ripple `<= 300ms`).
2. [ ] Nenhuma propriedade de layout (`width`, `height`, `padding`, `margin`, `top`, `left`) é animada no toque (CLS = 0).
3. [ ] `:hover` está isolado em `@media (hover: hover) and (pointer: fine)` (zero *sticky hover* em touchscreens).
4. [ ] `touch-action: manipulation` e cancelamento por arraste (`> 10px` / `pointercancel`) estão ativos sem bloquear `click` ou scroll.
5. [ ] Alvos de toque confortáveis (`>= 44px`), `topbar` compacta e ausência de overflow horizontal em `320px–430px`.
6. [ ] Teclado (`:focus-visible`) e `@media (prefers-reduced-motion: reduce)` funcionam com fallback tátil estático em Light e Dark Mode.
