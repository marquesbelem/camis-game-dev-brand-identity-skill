---
name: cami-update
description: Atualiza incrementalmente um projeto com as novidades locais da skill Camis GameDev usando economia máxima de tokens (compara commits locais via .agents/cami-brand.json, ignora módulos inativos, lê apenas o git diff relevante e edita direto os arquivos mapeados).
---

# ⚡ `/cami-update` — Atualização Incremental com Economia de Tokens

Use este comando após atualizar a cópia/submódulo local da skill Camis GameDev no projeto para aplicar **somente o que mudou** desde a última sincronização registrada em `.agents/cami-brand.json`.

> **Atalhos dedicados:**
> * **`/cami-update gamification` (ou `/cami-gamification`):** para configurar, adicionar ou evoluir capacidades de gamificação sem varrer o projeto, siga diretamente [`../cami-gamification/SKILL.md`](../cami-gamification/SKILL.md).
> * **`/cami-update topbar` (ou `/cami-update-topbar`):** para atualizar apenas a barra superior e o mini-avatar em popup, siga diretamente [`../cami-update-topbar/SKILL.md`](../cami-update-topbar/SKILL.md).

## Regras de Ouro de Economia de Tokens
1. **NUNCA** execute `git fetch` ou `git pull` na pasta da skill (a comparação é 100% local contra o commit atual do submódulo/clone).
2. **NUNCA** leia o `SKILL.md` raiz nem abra todos os arquivos de `references/` preventivamente.
3. **NUNCA** faça varredura global cega no repositório do projeto pelo LLM: use `mappedFiles` em `.agents/cami-brand.json` e, quando precisar localizar cards existentes sem cobertura visual, use exclusivamente a lista cirúrgica `cardVisualAudit` retornada por `cami_sync.py plan-update`.

---

## Passo 1: Planejar Atualização Local

Execute:
```bash
python "<skill_root>/scripts/cami_sync.py" plan-update --project-root .
```
*(Fallback sem Python: leia `.agents/cami-brand.json`, obtenha `HEAD` local com `git -C "<skill_root>" rev-parse HEAD` e rode `git -C "<skill_root>" diff -U2 <appliedCommit>..HEAD -- references/` apenas nos módulos ativos.)*

---

## Passo 2: Rotear pelo `status` Retornado

### Caso A · `UP_TO_DATE`
Responda em **1 linha** informando que o projeto já está sincronizado com o commit atual da skill (`<short_sha>`) e encerre.

### Caso B · `NOOP_SYNCED`
O manifesto já foi avançado automaticamente para o commit atual porque apenas módulos desativados neste projeto (`skippedInactiveModules`) ou documentos internos mudaram. Informe em **1–2 linhas** sem ler diffs nem editar código.

### Caso C · `MISSING_MANIFEST` (Modo Bootstrap Inteligente)
Projeto antigo que já usava a skill antes da criação de `.agents/cami-brand.json`:
1. Use `detectedPreviousCommit` (se retornado) e inspecione rapidamente apenas os arquivos principais de estilo/layout/rodapé/i18n/gamificação do projeto para inferir `decisions` e montar `mappedFiles`.
2. Apresente **1 resumo curto** com as escolhas inferidas e o mapa de arquivos para confirmação do usuário.
3. Após confirmação:
   * Se `detectedPreviousCommit` existir: salve o manifesto apontando para o commit antigo (`save-manifest --commit <detectedPreviousCommit>`) e rode `plan-update` em seguida para aplicar **apenas o delta** até o `HEAD` atual.
   * Se não houver commit anterior detectável: salve o manifesto no `HEAD` atual, leia somente os arquivos ativos de `references/` + `references/checklist.md` para preencher eventuais lacunas e atualize os arquivos mapeados.

### Caso D · `NEEDS_UPDATE`
1. **Novas perguntas ou mudanças destrutivas:** Se `newOnboardingKeys` não estiver vazio (ou se algum diff exigir escolha/remoção destrutiva), leia apenas a seção correspondente em `../../references/onboarding.md` e pergunte ao usuário **somente os itens novos** antes de aplicá-los.
2. **Melhorias nos módulos já ativos (`activeDiffs`):** Aplique **direto sem pedir confirmação prévia**:
   * Leia cada diff em `activeDiffs` (já recortado com `-U2` apenas para os módulos ativos do projeto).
   * Abra diretamente os arquivos listados em `mappedFiles` e aplique as atualizações necessárias na stack do projeto.
   * Só abra algum arquivo de `../../references/` (lendo apenas o trecho específico) se um hunk de `activeDiffs` precisar de contexto extra.
   * Se `changedAssets` listar novos ativos aplicáveis (ex.: novos símbolos ou novos áudios no kit `sfx` ativo), copie apenas esses arquivos para o projeto.
3. **Sincronização visual de cards existentes (`cardVisualAudit.needsCardVisualSync == true` ou `reason == "CARD_VISUAL_SYNC_NEEDED"`):**
   * Se `cardVisualAudit.missingCssFeatures` não estiver vazio, abra `mappedFiles.tokens` e alinhe as regras de `.camis-surface-card`, `.camis-subcard` e `.tier-foil-title` com a seção **Alcance Global na UI** de `../../references/xp-tiers.md` (garantindo que utilitários como Tailwind `border-*`, `hover:border-*`, `bg-*` e `ring-*` não anulem a borda tricolor `border-box`, o *Triple-Layer Glow*, o *Cursor Spotlight* `::before` e o *Card Sheen* `::after`).
   * Abra cada arquivo listado em `cardVisualAudit.cardsMissingSurfaceClass` e `cardVisualAudit.unmappedCardFiles`, aplique `.camis-surface-card` nos cards existentes (e `.camis-surface-card--tinted` em banners com gradiente próprio), `.camis-subcard` nos subcards internos, `.tier-foil-title` nos títulos de seção/card (`h1`/`h2`/`h3`) e marca-d'água do Slot 3 (`Card Crest`) nos cards principais.
   * No Passo 3 (`mark-synced`), registre todos os componentes de card em `mappedFiles` via `--map-file`.

---

## Passo 3: Finalizar Sincronização

1. Avance `appliedCommit` para o `HEAD` atual (incluindo eventuais novas decisões ou novos arquivos mapeados):
   ```bash
   python "<skill_root>/scripts/cami_sync.py" mark-synced --project-root .
   ```
   *(Se houve novas decisões ou novos arquivos criados, passe `--set-decision chave=valor_json` e/ou `--map-file papel=caminho/relativo`.)*
2. Entregue um resumo objetivo: commits (`<old_short_sha> → <new_short_sha>`), módulos atualizados, módulos inativos ignorados e arquivos editados.
