---
name: cami-motion
description: Subcomando dedicado de Motion Design, Física de Molas, Coreografia e Performance 60/120 FPS da Camis GameDev (/cami-motion, /cami-motion audit, /cami-update motion ou /cami-init motion). Configura tokens de movimento, curvas linear() por tema, View Transitions, receita opt-in GSAP/React e delega auditorias profundas ao subagente read-only cami-motion-auditor.
---

# 🎬 `/cami-motion` (ou `/cami-motion audit` · `/cami-update motion`)

Use este comando para estruturar, calibrar ou auditar **animações com propósito, física de molas (`linear()`), coreografia e orçamento de 60/120 FPS** preservando a identidade visual da **Camis GameDev** (Light Mode padrão, cantos arredondados `16px–24px` / `9999px` e rodapé `http://cmbelem.vercel.app/`).

> **Caminho base:** os caminhos relativos abaixo (`../../scripts/...` e `../../references/...`) partem de `skills/cami-motion/`. Resolva `<skill_root>` para a pasta raiz do plugin se necessário.

---

## Regras de Economia de Tokens
1. **NUNCA** faça varredura cega de todo o repositório na conversa principal: comece por `cami_sync.py motion`.
2. **NUNCA** carregue `references/pix.md`, `references/ethical-monetization.md`, `references/sfx.md` ou `references/loop-*.md` ao rodar `/cami-motion`.

---

## Passo 1: Inspecionar Stack, Física do Tema & Auditoria Estática

Execute:
```bash
python "<skill_root>/scripts/cami_sync.py" motion --project-root . --audit
```
*(Fallback sem Python: inspecione `.agents/cami-brand.json` e `package.json` para identificar stack, `theme` e eventuais bibliotecas como `gsap`, `@gsap/react`, `motion` ou `framer-motion`.)*

---

## Passo 2: Auditoria Profunda via Subagente (Quando Aplicável)

* Se o usuário pediu **`/cami-motion audit`** ou se `motionAudit.needsMotionAttention == true` em um projeto médio/grande (especialmente Next.js/React com múltiplos componentes):
  * Delegue a inspeção detalhada dos arquivos sinalizados para o subagente read-only **`cami-motion-auditor`** (`agents/cami-motion-auditor.md`, via `invoke_subagent` quando disponível) passando `skill_root`, `detectedStack` e `motionAudit`.
  * Se o usuário pediu **apenas auditoria**, apresente o diagnóstico priorizado do subagente e encerre sem editar código.

---

## Passo 3: Confirmar Perfil & Escalonamento (Sem Conflitos)

1. A física base (`unity-dark-blue` = *snappy*, `roblox-crimson` = *bouncy*, `scratch-orange` = *gentle*) deriva automaticamente do `theme` atual.
2. Pergunte objetivamente apenas se o usuário deseja ajustar:
   * **`motionProfile`:** `balanced` (padrão recomendado), `subtle` (dashboards densos), `expressive` (portfólios/jogos) ou `none`.
   * **Camada de Implementação:** **Camada 1 CSS-First (0 KB JS — Padrão)** ou **Camada 2 Opt-in Next.js/React** (`useGSAP` + `gsap.matchMedia()` apenas para *scroll* narrativo/cenas complexas, ou `LazyMotion` se `motion`/`framer-motion` já existir no `package.json`).
3. Leia **exclusivamente** [`../../references/motion-and-fx.md`](../../references/motion-and-fx.md) (e [`../../references/mobile-touch-animations.md`](../../references/mobile-touch-animations.md) apenas se precisar ajustar microinterações de toque).

---

## Passo 4: Implementar com Orçamento 60/120 FPS

1. Aplique os tokens `--motion-*` e a curva `linear(...)` do tema (com fallback `cubic-bezier(0.22, 1, 0.36, 1)`) em `mappedFiles.tokens`.
2. Aplique coreografia GPU-only (`transform`, `scale`, `translate`, `opacity`, `clip-path`), `View Transitions API` para troca de abas/filtros/temas e `@starting-style` para modais, respeitando teto de *stagger* `<= 280ms`.
3. Garanta pausa automática de loops contínuos (`visibilitychange` + `IntersectionObserver`), zero `will-change` permanente em listas, zero *scroll hijacking* e fallback completo em `@media (prefers-reduced-motion: reduce)`.
4. Em Next.js/React com Camada 2 opt-in, isole em `"use client"` com `useGSAP({ scope })` + `gsap.matchMedia()` (sem misturar duas engines JS).

---

## Passo 5: Validar e Persistir no Manifesto

1. Valide o checklist da seção 6 de [`../../references/motion-and-fx.md`](../../references/motion-and-fx.md).
2. Se `.agents/cami-brand.json` existir, salve a decisão sem perder o commit de sincronização:
   ```bash
   python "<skill_root>/scripts/cami_sync.py" mark-synced --project-root . --keep-commit --scope motion --set-decision motionProfile="<PERFIL>"
   ```
3. Resuma objetivamente: perfil/física aplicados, camada adotada (0 KB CSS-First ou Opt-in), correções de FPS/acessibilidade e arquivos editados.
