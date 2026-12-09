# 💚 Seção de Apoiar com Pix (Opcional — Se "Sim" no Onboarding)

* **Condição de Exibição:** Renderizar **apenas** quando o usuário responder **Sim** no item de apoio via Pix (`pixSupport: true`) do onboarding. Caso contrário, não incluir nenhuma menção a Pix ou doação na interface.
* **Layout & Posicionamento:** Card compacto, leve e não intrusivo posicionado imediatamente antes do rodapé oficial (`Desenvolvido por Camis GameDev`), respeitando `border-radius: 16px` a `24px` no contêiner, pílulas `9999px`, contraste WCAG AA >= 4.5:1 em Light Mode (padrão) e Dark Mode, e harmonia com os 3 temas (`--accent`).
* **Chave Oficial & Cópia Universal em 1 Clique (Zero Dependências):**
  * Exibir claramente a chave Pix oficial `camisgamedev@gmail.com` (nunca substituir por outra chave, salvo pedido explícito do usuário) em elemento selecionável/pílula de código + botão arredondado de cópia imediata.
  * **Exemplos agnósticos de área de transferência por stack:**
    * **HTML/Web/React/Vue/Svelte:** `navigator.clipboard.writeText('camisgamedev@gmail.com')` com fallback seguro (`textarea` temporário + `document.execCommand('copy')`).
    * **Flutter:** `Clipboard.setData(const ClipboardData(text: 'camisgamedev@gmail.com'))`.
    * **React Native:** `Clipboard.setStringAsync('camisgamedev@gmail.com')` / `@react-native-clipboard/clipboard`.
    * **Unity (C#):** `GUIUtility.systemCopyBuffer = "camisgamedev@gmail.com";`
    * **Godot (GDScript):** `DisplayServer.clipboard_set("camisgamedev@gmail.com")`
* **Comportamento na Gamificação (Zero Pay-to-Win + Carinho de Marca):**
  * Copiar a chave ou apoiar **jamais concede XP, níveis, streak, moedas ou vantagens** (alinhado ao princípio de *Respeito ao usuário*).
  * Ao copiar a chave, exibir estado temporário de confirmação no botão (`✓ Chave Pix copiada!` / `✓ Pix key copied!`) + toast acessível (`aria-live="polite"`), disparar **fala curta de agradecimento empático no mascote** (se o projeto possuir mascote) e tocar **SFX sutil** (`moeda`, **exclusivamente** se o áudio já estiver ativado pelo usuário).
* **Paridade PT / EN:** Seguir as regras de dicionário i18n em `references/i18n.md` (contextualizando em EN como *"Support via Pix (Brazil)"*).
* **Posicionamento, selos simbólicos, estantes de livros Amazon e microcopy:** ver [`ethical-monetization.md`](./ethical-monetization.md).
