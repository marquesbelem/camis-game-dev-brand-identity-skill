# 🤝 Monetização Ética & Apoio Comunitário (Ad-Free · Free-to-Use · Free-to-Play)

Estende [`pix.md`](./pix.md) (chave, cópia universal e regras de XP) com **posicionamento, valor simbólico, estantes de livros e microcopy**. Herda tokens, temas, cantos arredondados, rodapé e HUD de [`visual-core.md`](./visual-core.md) e [`xp-tiers.md`](./xp-tiers.md). Textos sempre via i18n ([`i18n.md`](./i18n.md)).

> **Tema:** não redefina cores. Use `--bg`, `--surface`, `--fg`, `--muted`, `--line`, `--accent`, `--tier-*`, `--radius-card`, `--radius-pill`. O padrão visual vigente da skill é **Light com toggle Dark** (`visual-core.md`); se o projeto escolheu Dark como padrão no onboarding (`colorMode`), os mesmos tokens se aplicam sem alteração.

---

## 1. 🚫 Regras Inegociáveis

1. **Zero anúncios:** nada de banners de display, pop-ups, interstitials, vídeos recompensados, redes de anúncios, trackers de terceiros nem scripts de ad. Proibido modal de apoio que bloqueie o fluxo ou reapareça em loop.
2. **100% grátis:** nenhuma funcionalidade, conteúdo, fase, tier, cosmético de XP ou vantagem competitiva depende de pagamento (*zero paywall, zero pay-to-win*).
3. **Só dois canais:** (a) **Pix voluntário** (`camisgamedev@gmail.com`, ver `pix.md`); (b) **links de afiliado de livros na Amazon**. Nenhum outro (sem Patreon/Ko-fi/assinaturas/loot boxes, salvo pedido explícito do usuário).
4. **Apoio ≠ progressão:** Pix, cópia da chave ou clique em livro **nunca** concede XP, moedas, streak, tier ou item funcional.
5. **Transparência:** afiliado sempre sinalizado; Pix sempre descrito como voluntário; nada de culpa, urgência falsa, contagem regressiva ou *dark patterns*.
6. **Opt-in e dispensável:** todo card de apoio tem ação de dispensar (`✕`/"Agora não") e **respeita a escolha** (`localStorage`/save) sem reaparecer na sessão.
7. **Sem rastreio extra:** nenhum pixel/analytics de afiliado do nosso lado; o link leva direto à Amazon com `tag` de associado.

---

## 2. 📍 Posicionamento & Gatilhos Contextuais

Princípio: **apoio aparece em fechamento de ciclo, nunca no meio da ação.**

| Momento | Formato | Regras |
| :--- | :--- | :--- |
| **Subida de nível / tier** | *Linha discreta* abaixo do resumo de XP no modal de level-up (texto + link "Guild Support"), **após** o botão principal "Continuar" | Nunca antes de "Continuar"; sem animação própria; não rouba foco |
| **Conclusão de meta/fase/vitória** | Card *Guild Support* compacto na tela de resultado, abaixo de recompensas e próximos passos | Aparece só após o jogador ver sua recompensa; máx. 1 vez por sessão |
| **Sobre / Créditos** | Seção completa: Pix + Salão dos Apoiadores + Estantes | Local principal e permanente do apoio |
| **Perfil / Conquistas (Hub do Jogador)** | Aba ou seção "Guild" com selo (se houver) e atalho para Estantes | Selo é cosmético e opcional |
| **Rodapé** | Card compacto antes da assinatura oficial (`pix.md`) | Sempre acima de `Desenvolvido por Camis GameDev` |
| **Páginas de conteúdo/tutorial** | Estante contextual ao fim do conteúdo ("Para ir além") | 2–4 livros relacionados ao tema da página |

**Proibido:** durante gameplay/combate/foco; ao abrir o app; ao sair; em erros ou derrotas; sobre botões primários; em apps infantis/escolares (`pixSupport == false` → não renderizar nada).
**Frequência:** máx. **1 exibição ativa por tela** e **1 gatilho automático por sessão**; após dispensar, silêncio por no mínimo 7 dias (`guildSupportDismissedAt`).
**Acessibilidade:** `<section aria-labelledby>`, foco visível, `aria-live="polite"` em confirmações, `prefers-reduced-motion` desliga brilho/shimmer, contraste ≥ 4.5:1 em Light e Dark.

### Card *Guild Support* (anatomia)
`<section class="card guild-support">` → kicker (`GUILD SUPPORT`) · título curto · 1 frase de transparência · chave Pix em pílula + botão `Copiar` · link secundário "Ver estantes" · botão dispensar. Raio `--radius-card`, botões `--radius-pill`, borda `--line`, sem glow agressivo.

---

## 3. 🏅 Valor Simbólico (sem paywall)

Reconhecimento é **gratidão**, não produto. Nada abaixo desbloqueia função.

* **Selo de Apoiador (`🛡️ Guild Supporter`):** badge cosmético no perfil/créditos. Concessão por **declaração própria** ("Já apoiei") — a skill **não verifica pagamento** nem coleta dados bancários. Fica em `localStorage`/save local; sem ranking, sem comparação, sem destaque de poder.
* **Salão dos Apoiadores (créditos):** lista opcional, mantida manualmente pelo autor, apenas com **nome/apelido autorizado** pelo apoiador (LGPD). Sem valores, sem ordenação por quantia.
* **Conquista de gratidão (opcional):** "Aliado da Guilda" é **conquista sem XP** (`xp: 0`), sem tier e sem SFX de recompensa; só estética (moldura/ícone do selo da marca em `assets/SÍMBOLOS`).
* **Devlogs / Bastidores:** seção pública e gratuita ("Diário do Dev") mostrando o que o apoio financiou (hospedagem, tempo, novos recursos). Transparência > pedido.
* **Estantes temáticas de livros:** curadoria por contexto do projeto (ex.: *Level Design*, *Programação de Jogos*, *Hábitos & Foco*, *Arte & Criatividade*, *Carreira Dev*). Cada estante tem 3–6 livros, tema, e **mini-resenha prática**.
* **Mascote:** agradecimento curto ao copiar a chave (conforme `pix.md`), nunca insistente.

### Estante & Resenha (padrão)
Card de livro: capa/ícone · título · autor · **"Por que ajuda aqui"** (1–2 frases ligadas ao contexto) · **"Ideal para"** (perfil) · botão `Ver na Amazon` (`target="_blank" rel="sponsored noopener noreferrer"`).
* Resenha **prática e honesta**: o que você aplicou/aprendeu; inclua limitação se houver. Só recomende livros que o autor realmente leu/recomendaria.
* Link: `https://www.amazon.com.br/dp/<ASIN>?tag=<SEU-TAG-ASSOCIADO>` (use `amazon.com` em EN quando fizer sentido). Substitua `<SEU-TAG-ASSOCIADO>` pela tag real do usuário; **se ainda não houver tag, não publique a estante** (ou deixe link sem tag, sem rotular como afiliado).
* **Divulgação obrigatória**, visível na própria estante (não só no rodapé): ver microcopy §4. Respeite os termos do Programa de Associados da Amazon (sem preços/estrelas copiados em cache, sem links por e-mail).
* Não ranqueie por comissão; ordene por relevância para o contexto.

---

## 4. ✍️ Microcopy (PT / EN)

Tom: caloroso, curto, sem cobrança (`visual-core.md`). Chaves i18n sugeridas entre parênteses.

| Chave | PT-BR | EN |
| :--- | :--- | :--- |
| `gs.kicker` | Apoio da Guilda | Guild Support |
| `gs.title` | Curtiu a jornada? | Enjoying the quest? |
| `gs.desc` | Tudo aqui é grátis e sem anúncios. Se quiser ajudar a manter o projeto, um Pix voluntário já faz diferença. | Everything here is free and ad-free. If you'd like to help keep it going, a voluntary Pix tip means a lot. |
| `gs.noReward` | Apoiar não dá XP nem vantagens: é só gratidão. | Supporting grants no XP or perks: it's just gratitude. |
| `gs.copy` / `gs.copied` | Copiar chave Pix / ✓ Chave Pix copiada! | Copy Pix key / ✓ Pix key copied! |
| `gs.pixNote` | Pix é o sistema de pagamento brasileiro. | Pix is Brazil's instant payment system. |
| `gs.later` | Agora não | Not now |
| `gs.thanks` | Obrigada por jogar junto! 💜 | Thanks for playing along! 💜 |
| `gs.levelUp` | Subiu de nível! Quer apoiar a guilda? É opcional. | Level up! Want to support the guild? Totally optional. |
| `gs.win` | Fase concluída! Se este projeto te ajudou, você pode apoiar, se quiser. | Stage cleared! If this helped you, you can support it: only if you want to. |
| `shelf.kicker` | Estante da Guilda | Guild Bookshelf |
| `shelf.intro` | Livros que realmente me ajudaram neste tema. | Books that genuinely helped me with this topic. |
| `shelf.why` | Por que ajuda aqui | Why it helps here |
| `shelf.for` | Ideal para | Great for |
| `shelf.cta` | Ver na Amazon | View on Amazon |
| `shelf.disclosure` | Link de afiliado: como Associada da Amazon, posso receber uma comissão por compras qualificadas, sem custo extra para você. | Affiliate link: as an Amazon Associate I may earn from qualifying purchases, at no extra cost to you. |
| `badge.supporter` | Apoiador da Guilda | Guild Supporter |
| `badge.honor` | Selo simbólico, sem vantagens. Marque se já apoiou. | Symbolic badge, no perks. Check it if you've supported. |
| `credits.hall` | Salão dos Apoiadores | Supporters' Hall |
| `devlog.title` | Diário do Dev: para onde vai o apoio | Dev Diary: where support goes |

**Evite:** "Ajude-nos ou o projeto acaba", "Só falta você", "Última chance", "Desbloqueie…", "Premium", emojis de alerta, culpa ou escassez.

---

## 5. ✅ Checklist de Validação (objetivo)

**Anti-anúncio & ética**
1. [ ] Nenhum banner, pop-up, interstitial, script de ad ou tracker de terceiros (`grep` por `adsbygoogle`, `doubleclick`, `adsterra`, `<ins`, `iframe` de ads).
2. [ ] Nenhuma funcionalidade/conteúdo bloqueado por pagamento; nenhum item "premium".
3. [ ] Apoio/cópia/clique em livro **não** altera XP, moedas, streak, tier nem estado funcional (revisar o código de eventos).
4. [ ] Canais limitados a Pix (`camisgamedev@gmail.com`) e Amazon afiliado.
5. [ ] Link afiliado com `rel="sponsored noopener noreferrer"`, `tag` real e **divulgação visível** na estante, em PT e EN.
6. [ ] Card dispensável, persistência da dispensa e **no máx. 1 gatilho automático por sessão**; nunca durante gameplay/combate.
7. [ ] Microcopy sem urgência, culpa, escassez ou promessa de vantagem.

**Identidade CamisGameDev**
8. [ ] Usa apenas tokens existentes (`--surface`, `--accent`, `--line`, `--radius-*`); sem cores/hex novos fora dos tokens.
9. [ ] Cards `16–24px`, botões/pílulas `9999px`; nenhum canto reto.
10. [ ] Light/Dark funcionando com toggle e contraste ≥ 4.5:1; foco visível por teclado.
11. [ ] Linguagem HUD (kicker em caixa-alta, XP/conquistas) coerente com `xp-tiers.md`; selo é cosmético e sem XP.
12. [ ] PT/EN com paridade total de chaves; Pix explicado em EN como sistema brasileiro.
13. [ ] `prefers-reduced-motion` respeitado; `aria-live="polite"` nas confirmações.
14. [ ] Card *Guild Support* fica **acima** do rodapé `Desenvolvido por / Developed by Camis GameDev` (`http://cmbelem.vercel.app/`).
15. [ ] Salão dos Apoiadores só com nomes autorizados e sem valores.

Demo de referência: [`demo/ethical-monetization/index.html`](../demo/ethical-monetization/index.html).
