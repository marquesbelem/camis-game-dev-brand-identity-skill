# ⚔️ Módulo Everyday RPG: Boss Fight Criável & Multiplicador de Combo

Além da elevação estética por XP (`references/xp-tiers.md`), sistemas que resolvem problemas reais do cotidiano transformam a rotina em **gameplay ativo sem depender de moedas virtuais**. Este módulo é **independente e opcional** (`gameplayModules.bossCombo == true`).

* **Transformar metas grandes em Chefes:** O usuário converte qualquer problema real (ex.: *"Zerar caixa de entrada"*, *"Organizar finanças"*, *"Entregar módulo"*) em um **Boss** com nome, barra de HP estilo jogo de luta e subtarefas/etapas clicáveis.
* **Feedback visceral de impacto:** Cada etapa concluída (e ações do dia) causa dano ao Boss com barra de **dano residual (*ghost HP bar*)**, tremor leve (*hit shake* desativado em `reduced-motion`) e números flutuantes `-XX HP`.
* **Multiplicador de Combo:** Ações em sequência escalam o Combo (`1.0x` → `1.15x` → `1.3x` → `1.5x MAX`), amplificando XP e dano ao Boss sem punir pausas com perda de XP.
* **Vitória no Boss:** Zerar o HP dispara bônus de XP, celebração e abertura automática do **Minijogo das 3 Cartas Douradas** (quando `gameplayModules.dailyGoalCards` estiver ativo).
