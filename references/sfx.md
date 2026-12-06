# 🔊 Efeitos Sonoros de Gamificação (Opcional, `assets/SFX/`)

Só aplique este módulo se o usuário respondeu **Sim** (`sfx: "retro"` ou `sfx: "suave"`) no onboarding. Caso contrário, nenhum áudio deve existir no projeto.

* **Kits disponíveis:** `retro` (chiptune 8-bit, coerente com a intro da marca) e `suave` (senoidal, moderno), em WAV (fonte) e OGG (web/Unity/Godot), sem direitos de terceiros.
* **Mapeamento evento → som:**
  * XP → `xp`
  * Moeda/gema → `moeda`
  * Level up → `level_up`
  * Badge/conquista → `conquista`
  * Missão/tarefa → `missao`
  * Streak → `streak`
  * Dia 75% → `dia_75`
  * Dia 100% → `dia_100`
  * Clique de UI → `clique`
  * Toggle → `toggle_on` / `toggle_off`
* **Estado inicial desligado (opt-in):** com **toggle on/off simples e visível** (🔊/🔇, sem controle de volume), escolha **persistida** (localStorage, preferências do app ou save).
* **Cópia seletiva de ativos:** Copie para o projeto apenas os arquivos do kit escolhido (`assets/SFX/retro/` ou `assets/SFX/suave/`); use OGG em web/engines e WAV como fallback.
* **Regras de reprodução e acessibilidade:**
  * Respeite autoplay: só toque após interação do usuário.
  * Sons curtos, nunca em loop, sem punição sonora em erros (falha segura).
  * Rótulo do toggle e `aria-label` vêm do dicionário i18n (sem strings hardcoded).
  * Tocar som nunca substitui o feedback visual.
  * Mapeie apenas os eventos das mecânicas realmente implementadas.
* **Regerar ou customizar:** `python assets/SFX/gerar_sfx.py`.
