---
name: cami-gamification
description: Subcomando dedicado de Gamificação da Camis GameDev (/cami-gamification, /cami-update gamification ou /cami-init gamification). Configura, adiciona ou evolui XP, conquistas (4 slots cosméticos), efeitos visuais por tier, avatares e mini-avatar HUD em popup, temas Light/Dark, SFX retro/suave, loops Cotidiano RPG e microcopy PT/EN preservando a identidade da marca.
---

# 🎮 `/cami-gamification` (ou `/cami-init gamification` · `/cami-update gamification`)

Use este subcomando para configurar, adicionar ou evoluir **capacidades de gamificação** (XP, conquistas, efeitos visuais, avatares, temas, efeitos sonoros, idioma PT/EN e loops *Cotidiano RPG*) preservando a identidade visual da **Camis GameDev** sem alterar módulos não relacionados do projeto.

> **Caminho base da skill:** os caminhos relativos abaixo (`../../scripts/...` e `../../references/...`) partem de `skills/cami-gamification/`. Resolva `<skill_root>` para a pasta raiz da skill se estiver em outro diretório.

---

## Regras de Economia de Tokens
1. **NUNCA** execute `git fetch`, `git pull` ou varredura cega no repositório quando `relevantMappedFiles` ou `cardVisualAudit` já apontarem os arquivos.
2. **NUNCA** leia `references/pix.md`, `references/ethical-monetization.md`, `references/sfx.md` (se `sfx == "none"`) ou módulos `references/loop-*.md` desativados.

---

## Passo 1: Inspecionar Estado de Gamificação

Execute (passe `--focus <all|xp|achievements|fx|avatars|themes|palettes|sfx|language|loops>` se o usuário pedir uma capacidade específica):
```bash
python "<skill_root>/scripts/cami_sync.py" gamification --project-root . --focus all
```
*(Fallback sem Python: leia `.agents/cami-brand.json` e localize os arquivos de tokens, layout, i18n, barra superior, Card do Avatar e motor de gamificação.)*

---

## Passo 2: Selecionar / Confirmar Capacidades (Sem Conflitos)

Use os valores atuais de `.agents/cami-brand.json` como padrão para preservar opções não relacionadas (`pixSupport`, `bookShelves`, `topbarMode`). Pergunte objetivamente (via `ask_question` quando disponível) apenas o que ainda não estiver definido ou o que o usuário quiser ajustar:
* **XP & Progresso:** `goal`, `segment`, `xpCurve` (`standard` | `fast-50` | `custom`).
* **Conquistas & Avatares:** `avatarCardFormat` (`simplified` recomendado | `full-hero` | `none`) — quando ativo, mini-avatar HUD na `topbar` abre o Hub (`Avatar & XP`, `6 Tiers`, `Conquistas` com 4 slots cosméticos e toggle individual).
* **Efeitos Visuais:** `tierVisualScope` (`global-progressive-t0` recomendado | `global-milestones-t2-t4` | `avatar-only`) e `cursorFx` (`true` | `false`).
* **Temas, Paletas & Idioma:** `theme` (`unity-dark-blue` | `roblox-crimson` | `scratch-orange`), `colorMode` (`light-and-dark` | `light-only`), `gamificationPalette` (`neon-blue` | `crimson-rose` | `solar-orange` | `arcane-violet` | `emerald-mint` | `classic-spectrum`), `paletteSwitcher` (`true` | `false`) e `language` (`bilingual` | `pt-BR` | `en`).
* **Áudio & Loops *Cotidiano RPG*:** `sfx` (`none` | `retro` | `suave`) e `gameplayModules` (`bossCombo`, `dailyGoalCards`, `mascotCampfire`, `ioHorde`).

---

## Passo 3: Carregamento Seletivo (Progressive Disclosure)

Resolva exatamente os módulos necessários para as escolhas confirmadas:
```bash
python "<skill_root>/scripts/cami_sync.py" gamification --project-root . --focus "<FOCO>" --decisions-json '<JSON_DAS_DECISOES>'
```
Leia **exclusivamente** os arquivos listados em `activeGamificationReferences` (começando por [`../../references/gamification.md`](../../references/gamification.md)). Verifique `warnings` antes de editar.

---

## Passo 4: Implementação Preservando a Identidade Camis GameDev

Edite diretamente `relevantMappedFiles` (e os itens apontados em `cardVisualAudit` se `tierVisualScope != "avatar-only"`):
1. **Identidade & Acessibilidade:** Light Mode como padrão (`data-theme="light"`) com suporte a Dark Mode; cards/modais com cantos arredondados `16px–24px` e botões/pílulas `9999px`; `--accent` para botões/links/foco e `--tier-*` para molduras, barras, insígnias e atmosfera; feedback tátil mobile + fallback estático `prefers-reduced-motion: reduce`; rodapé oficial `http://cmbelem.vercel.app/`.
2. **Gamificação Sem Conflitos:** implemente apenas os módulos ativos, sem arquétipos de jogador; mantenha trava visual de XP na Trilha dos 6 Tiers, toggle individual nos 4 slots de conquistas, `cursorFx` unificado, cópia seletiva de `assets/SÍMBOLOS/` e `assets/SFX/<kit>/` (opt-in desligado por padrão) e paridade completa PT/EN sem strings hardcoded.

---

## Passo 5: Validação e Persistência no Manifesto

1. Valide o checklist de `../../references/gamification.md` (seção 5) e `../../references/checklist.md`.
2. Persista em `.agents/cami-brand.json`:
   * Se o manifesto já existir:
     ```bash
     python "<skill_root>/scripts/cami_sync.py" mark-synced --project-root . --keep-commit --scope gamification --set-decision ... --map-file ...
     ```
     *(O uso de `--keep-commit` preserva `appliedCommit` para não mascarar atualizações pendentes de outros módulos.)*
   * Se o manifesto ainda não existir: salve via `save-manifest --project-root . --json '<PAYLOAD_JSON>'`.
3. Apresente um resumo curto com: capacidades configuradas, arquivos editados e referência ao manifesto atualizado.
