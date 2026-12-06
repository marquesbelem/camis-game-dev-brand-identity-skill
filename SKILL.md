---
name: cami-brand-identity
description: Identidade visual, tokens de design e motor de gamificação estratégica para a marca Camis GameDev. Aplica a identidade da marca (padrão Tema Claro com suporte a Escuro, botões e cards arredondados, barra superior Sticky/Estática com mini-avatar HUD, assinatura no rodapé e seção opcional de apoio via Pix) e orienta a concepção e implementação de gamificação baseada em XP e conquistas (objetivos, segmentos, Hub do Jogador em popup modal com Card do Avatar Simplificado, Completo ou Sem Card, tipografia Foil Shimmer e hover spotlight/sheen por tier em todo o projeto), totalmente agnóstica a linguagem, framework ou plataforma.
---

# 🎯 Camis GameDev Identity & Gamification Engine

Skill oficial de **Identidade Visual e Gamificação Estratégica da Camis GameDev**, estruturada com **Progressive Disclosure** em módulos independentes para máxima economia de tokens e 100% agnóstica a stack, linguagem ou plataforma.

---

## ⚡ Comandos Principais (Fluxos Dedicados)

* **Aplicar do zero em um projeto (`/cami-init`):** Siga [`skills/cami-init/SKILL.md`](./skills/cami-init/SKILL.md). Conduz o onboarding em 2 etapas agrupadas, carrega apenas os módulos escolhidos e registra `.agents/cami-brand.json`.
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
| [`references/pix.md`](./references/pix.md) | Se `pixSupport == true` | Card compacto de apoio via Pix (`camisgamedev@gmail.com`) com cópia universal e zero pay-to-win |
| [`references/sfx.md`](./references/sfx.md) | Se `sfx != "none"` | Kits `retro` e `suave` em `assets/SFX/`, mapeamento de eventos e opt-in acessível |
| [`references/loop-boss-combo.md`](./references/loop-boss-combo.md) | Se `bossCombo == true` | Boss Fight criável, *ghost HP bar* e multiplicador de Combo (`1.0x → 1.5x`) |
| [`references/loop-daily-cards.md`](./references/loop-daily-cards.md) | Se `dailyGoalCards == true` | Meta diária `75%`/`100%`, Crítico `2x!`, Missões com `🎲 Reroll` e 3 Cartas Douradas |
| [`references/loop-mascot-campfire.md`](./references/loop-mascot-campfire.md) | Se `mascotCampfire == true` | Mascote vivo contextual (*petting*) e Modo Fogueira anti-burnout |
| [`references/loop-io-horde.md`](./references/loop-io-horde.md) | Se `ioHorde == true` | Aspiração magnética `.io` de gemas e Modo Horda *Survivors* (30–40s) |
| [`references/checklist.md`](./references/checklist.md) | Sempre na validação final | Checklist de validação da entrega e integridade de `.agents/cami-brand.json` |

---

## 🛠️ Script Auxiliar

* [`scripts/cami_sync.py`](./scripts/cami_sync.py): utilitário em Python 3 stdlib pura (`inspect`, `list-active-refs`, `plan-update`, `save-manifest`, `mark-synced`) sem chamadas remotas de rede.
