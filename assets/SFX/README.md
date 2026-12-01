# 🔊 SFX de Gamificação Camis GameDev

Dois kits, gerados por `gerar_sfx.py` (WAV fonte + OGG leve): `retro/` (8-bit, ondas quadradas) e `suave/` (senoidais, moderno).

| Arquivo | Evento de gamificação |
| :--- | :--- |
| `xp` | Ganhar XP |
| `moeda` | Ganhar moeda/gema |
| `level_up` | Subir de nível |
| `conquista` | Badge/conquista desbloqueada |
| `missao` | Missão/tarefa concluída |
| `streak` | Streak mantido |
| `dia_75` / `dia_100` | Limiares do dia (amarelo / verde) |
| `clique` | Clique de UI |
| `toggle_on` / `toggle_off` | Ligar/desligar o som |

## Licença
Síntese 100% procedural (`numpy`), sem samples ou material de terceiros. Uso livre em projetos e vídeos monetizados.

## Regerar
```bash
pip install numpy imageio-ffmpeg
python assets/SFX/gerar_sfx.py [--kit retro|suave|todos] [--sem-ogg]
```
