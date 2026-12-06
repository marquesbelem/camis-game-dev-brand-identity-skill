---
name: cami-update-topbar
description: Atualiza exclusivamente a barra superior (Sticky vs. Estática), o mini-avatar HUD no canto direito e a abertura do Hub do Jogador (Card do Avatar + 6 Tiers + Conquistas) em popup modal centralizado, sem tocar no restante do projeto.
---

# 🧭 `/cami-update-topbar` (ou `/cami-update topbar`) — Atualização Focada da Barra Superior & Mini-Avatar

Use este subcomando quando quiser atualizar **apenas a barra superior (`topbar`)**, adicionar/atualizar a **pílula HUD do mini-avatar** e garantir que o **Card do Avatar / Hub do Jogador abra em popup modal centralizado**, preservando o restante do projeto intacto e sem mascarar atualizações pendentes de outros módulos.

> **Caminho base da skill:** os caminhos relativos abaixo (`../../scripts/...` e `../../references/...`) partem de `skills/cami-update-topbar/`. Resolva `<skill_root>` para a pasta raiz da skill se estiver em outro diretório.

---

## Regras de Economia de Tokens
1. **NUNCA** execute `git fetch`, `git pull` ou varredura completa do repositório quando `relevantMappedFiles` já apontar os arquivos da barra superior / layout / Card do Avatar.
2. **NUNCA** leia `references/loop-*.md`, `references/pix.md` ou `references/sfx.md` durante este subcomando.

---

## Passo 1: Inspecionar Estado da Barra Superior

Execute:
```bash
python "<skill_root>/scripts/cami_sync.py" plan-topbar --project-root .
```
*(Fallback sem Python: leia `.agents/cami-brand.json` e localize o componente/HTML da barra superior e do Card do Avatar.)*

---

## Passo 2: Perguntar o Modo da Barra Superior (`topbarMode`)

Pergunte objetivamente ao usuário (usando `ask_question` quando disponível) qual comportamento aplicar na barra superior:
* **(Recommended) Fixa / Sticky no topo (`sticky`):** permanece visível ao rolar a página com *blur* suave, mantendo a marca e o mini-avatar sempre acessíveis no canto direito.
* **Estática no topo (`static`):** posicionada no topo e rola normalmente junto com o conteúdo.

*(Se `avatarCardFormat` não estiver definido no manifesto, confirme também se o projeto usa `simplified`, `full-hero` ou `none`.)*

---

## Passo 3: Leitura Mínima de Referência

Leia **apenas**:
* A seção **Barra Superior Oficial (`topbar`) & Slot do Mini-Avatar** em [`../../references/visual-core.md`](../../references/visual-core.md).
* Se `avatarCardFormat != "none"`: apenas o item **5. Mini-Avatar Padrão na Barra Superior & Popup do Hub do Jogador** em [`../../references/xp-tiers.md`](../../references/xp-tiers.md).

---

## Passo 4: Edição Cirúrgica na Stack do Projeto

Abra diretamente os arquivos indicados em `relevantMappedFiles` (ou localize somente o componente da `topbar` e do `avatarCard`) e aplique:
1. **Modo da Barra Superior (`sticky` ou `static`):** aplique o estilo correspondente (em `sticky`, fundo translúcido com `backdrop-filter: blur(...)`, `position: sticky; top: ...` e `z-index` acima do conteúdo).
2. **Se `avatarCardFormat != "none"`:**
   * Adicione/atualize a **Pílula HUD do Mini-Avatar** no canto direito da barra superior (mini-avatar circular com moldura do Tier + rótulo de Nível + micro-barra de XP recolhendo em telas pequenas + pulso visual ao ganhar XP).
   * Garanta que o **Hub do Jogador** (Card do Avatar no formato `simplified` ou `full-hero` + abas de `6 Tiers` e `Conquistas`, contendo apenas os módulos ativos) abra em **popup modal centralizado** (`✕`, `Esc` e clique fora), removendo eventual card fixo do fluxo principal da página.
3. **Se `avatarCardFormat == "none"`:**
   * Remova/oculte o mini-avatar e o popup da barra superior.

---

## Passo 5: Persistir Escolha no Manifesto (Sem Avançar Outros Módulos)

* Se `.agents/cami-brand.json` já existir:
  ```bash
  python "<skill_root>/scripts/cami_sync.py" mark-synced --project-root . --keep-commit --set-decision topbarMode="<sticky|static>" --map-file topbar="<caminho/relativo>"
  ```
  *(O uso de `--keep-commit` preserva `appliedCommit` para que futuros `/cami-update` não pulem melhorias pendentes de outros módulos.)*
* Se `.agents/cami-brand.json` ainda não existir: salve um manifesto inicial via `save-manifest` registrando `topbarMode`, `avatarCardFormat` e `mappedFiles`.

Apresente um resumo curto com: modo escolhido (`sticky` ou `static`), estado do mini-avatar/popup e arquivos editados.
