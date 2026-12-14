---
name: cami-init
description: Inicializa e aplica do zero toda a identidade visual e gamificação estratégica da Camis GameDev no projeto, com onboarding em 2 etapas, leitura seletiva de módulos e gravação do manifesto .agents/cami-brand.json.
---

# 🚀 `/cami-init` — Inicialização Completa Camis GameDev

Use este comando para aplicar a identidade visual e o motor de gamificação da Camis GameDev **desde o início** em um projeto, salvando as escolhas e o mapa de arquivos em `.agents/cami-brand.json` para que futuras atualizações (`/cami-update`) gastem o mínimo possível de tokens.

> **Atalho dedicado (`/cami-init gamification` ou `/cami-gamification`):** se o usuário quiser configurar ou adicionar especificamente a camada de gamificação (XP, conquistas, efeitos visuais, avatares, temas, SFX, idioma ou loops), siga diretamente [`../cami-gamification/SKILL.md`](../cami-gamification/SKILL.md).

> **Caminho base da skill:** os caminhos relativos abaixo (`../../scripts/...` e `../../references/...`) partem de `skills/cami-init/`. Se estiver usando este comando em outro diretório, resolva `<skill_root>` para a pasta raiz da skill.

---

## Passo 1: Inspeção Rápida do Projeto

1. Execute o script de inspeção:
   ```bash
   python "<skill_root>/scripts/cami_sync.py" inspect --project-root .
   ```
   *(Fallback se não houver Python: verifique se `.agents/cami-brand.json` existe, rode `git -C "<skill_root>" rev-parse HEAD` e identifique a stack pelos arquivos raiz como `package.json`, `pubspec.yaml`, `project.godot` ou `index.html`.)*
2. Se `manifestExists` for `true`, avise o usuário que `.agents/cami-brand.json` já existe e pergunte se deseja **reconfigurar do zero** ou rodar **`/cami-update`**.
3. Leia no máximo **1 ou 2 arquivos raiz** do projeto (ex.: `README.md`, `package.json` ou entrada principal) apenas para inferir o domínio, objetivo e segmento antes do questionário.

---

## Passo 2: Onboarding em 2 Etapas Agrupadas

Leia **exclusivamente** [`../../references/onboarding.md`](../../references/onboarding.md) neste momento. Não leia os demais arquivos de `references/` antes de fechar as escolhas.

1. **Turno 1 — Bloco A (Identidade Visual & Tema):**
   Pergunte de forma objetiva e agrupada as 5 decisões visuais (destacando as recomendações):
   * `theme`: Tema 1 (`unity-dark-blue`), Tema 2 (`roblox-crimson`) ou Tema 3 (`scratch-orange`)
   * `colorMode`: Apenas Claro (`light-only` — padrão) ou Claro + toggle Escuro (`light-and-dark`)
   * `language`: Bilíngue PT + EN (`bilingual` — recomendado), Somente PT-BR (`pt-BR`) ou Somente EN (`en`)
   * `pixSupport`: Incluir seção de apoio via Pix `camisgamedev@gmail.com` (`true` / `false`)
   * `topbarMode`: Barra superior Fixa/Sticky com *blur* (`sticky` — recomendado) ou Estática no topo (`static`)

2. **Turno 2 — Bloco B (Gamificação):**
   Apresente **sugestões pré-preenchidas** compatíveis com a stack e domínio detectados no Passo 1 para que o usuário aprove ou ajuste em um único turno:
   * `goal` e `segment`
   * Fontes de XP, conquistas e `xpCurve` (`standard`, `fast-50` ou `custom`)
   * `gameplayModules` (`bossCombo`, `dailyGoalCards`, `mascotCampfire`, `ioHorde`)
   * `avatarCardFormat` (`simplified` — recomendado, abre em popup via mini-avatar na barra superior com Card + 6 Tiers + Conquistas —, `full-hero` em popup, ou `none` para ocultar mini-avatar e popup)
   * `tierVisualScope` (`global-progressive-t0` — recomendado —, `global-milestones-t2-t4` ou `avatar-only`)
   * `gamificationPalette` (`neon-blue` | `crimson-rose` | `solar-orange` | `arcane-violet` | `emerald-mint` | `classic-spectrum`) e `paletteSwitcher` (`true` recomendado | `false`)
   * `sfx` (`none`, `retro` ou `suave`)

---

## Passo 3: Carregamento Seletivo (Economia de Tokens)

1. Descubra exatamente quais módulos ler executando:
   ```bash
   python "<skill_root>/scripts/cami_sync.py" list-active-refs --decisions-json '<JSON_DAS_DECISOES>'
   ```
2. Leia **exclusivamente** os arquivos listados em `activeReferences`:
   * Sempre ativos: `visual-core.md`, `i18n.md`, `xp-tiers.md`, `mobile-touch-animations.md` (exceto APIs/CLIs sem UI, `mobileTouch == false`).
   * Condicionais: só leia `pix.md` se `pixSupport == true`; só leia `sfx.md` se `sfx != "none"`; só leia `loop-boss-combo.md`, `loop-daily-cards.md`, `loop-mascot-campfire.md` e `loop-io-horde.md` se o respectivo módulo estiver ativo em `gameplayModules`.
   * **Jamais** leia módulos desativados.

---

## Passo 4: Implementação na Stack do Projeto

1. Implemente a identidade visual (tema, Light Mode padrão + Dark se escolhido, cantos arredondados `16px–24px` e `9999px`, animações táteis mobile com isolamento de `:hover`, `touch-action: manipulation` e fallback estático `prefers-reduced-motion: reduce`, rodapé oficial `cmbelem.vercel.app`), dicionários i18n sem strings hardcoded e ativos necessários de `<skill_root>/assets/` (se `sfx` ativo, copie apenas o kit escolhido).
2. Implemente o motor de gamificação por XP e conquistas com os módulos e o formato de Card do Avatar escolhidos, seguindo `demo/xp-visual-progression/` como referência conceitual adaptada à stack do projeto, e garantindo que **todos os componentes de cards e subcards existentes do domínio** recebam `.camis-surface-card` / `.camis-subcard`, `.tier-foil-title` e a marca-d'água do Slot 3 (`Card Crest`) quando `tierVisualScope != "avatar-only"`.

---

## Passo 5: Validação e Gravação do Manifesto

1. Leia [`../../references/checklist.md`](../../references/checklist.md) e valide todos os itens aplicáveis às escolhas do projeto.
2. Salve `.agents/cami-brand.json` preenchendo `decisions` e `mappedFiles` (mapeando os arquivos principais criados/editados, incluindo `tokens`, `topbar`, `layout`, `footer`, `i18n`, `pix`, `gamificationEngine`, `avatarCard`, `sfx` e **todos os componentes de cards existentes do domínio**):
   ```bash
   python "<skill_root>/scripts/cami_sync.py" save-manifest --project-root . --json '<PAYLOAD_JSON>'
   ```
   *(Fallback sem Python: crie `.agents/cami-brand.json` diretamente com `schemaVersion: 1`, `skillPath`, `appliedCommit`, `appliedAt`, `stack`, `decisions` e `mappedFiles`.)*
3. Apresente ao usuário um resumo curto do que foi implementado e dos arquivos registrados em `.agents/cami-brand.json`.
