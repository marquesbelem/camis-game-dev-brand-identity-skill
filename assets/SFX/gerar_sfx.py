"""
Gerador de efeitos sonoros de gamificação da Camis GameDev.

Síntese 100% procedural (numpy): nenhum sample ou som de terceiros.
Saída: assets/SFX/<kit>/<evento>.wav (+ .ogg se ffmpeg estiver disponível).

Kits:  retro (8-bit, ondas quadradas/triangulares)  |  suave (senoidais, moderno)
Uso:   python assets/SFX/gerar_sfx.py [--kit retro|suave|todos] [--sem-ogg]
Deps:  pip install numpy imageio-ffmpeg   (imageio-ffmpeg só para gerar OGG)
"""
import argparse
import subprocess
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
SR = 44100


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def osc(kind, freq, n):
    t = np.arange(n) / SR
    ph = (freq * t) % 1.0
    if kind == "square":
        return np.where(ph < 0.5, 1.0, -1.0)
    if kind == "tri":
        return 4 * np.abs(ph - 0.5) - 1
    return np.sin(2 * np.pi * ph)


def env(n, a, r):
    e = np.ones(n)
    na = max(1, min(int(a * SR), n // 2))
    nr = max(1, min(int(r * SR), n // 2))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def tone(kind, midi, dur, vol=0.3, a=0.003, r=0.08, glide=None):
    n = int(dur * SR)
    if glide is None:
        w = osc(kind, mtof(midi), n)
    else:  # glissando de midi -> glide
        f = mtof(midi) * (mtof(glide) / mtof(midi)) ** (np.arange(n) / n)
        ph = np.cumsum(f) / SR
        w = np.sign(np.sin(2 * np.pi * ph)) if kind == "square" else np.sin(2 * np.pi * ph)
    return w * env(n, a, r) * vol


def seq(notes, kind, vol=0.3, gap=0.0):
    """notes: lista de (midi, dur). Toca em sequência."""
    out = []
    for m, d in notes:
        out.append(tone(kind, m, d, vol))
        if gap:
            out.append(np.zeros(int(gap * SR)))
    return np.concatenate(out)


def mix(*parts):
    n = max(len(p) for p in parts)
    out = np.zeros(n)
    for p in parts:
        out[: len(p)] += p
    return out


def delay(x, t):
    return np.concatenate([np.zeros(int(t * SR)), x])


# ---------------------------------------------------------------- eventos
def eventos(kind, suave):
    v = 0.22 if not suave else 0.3
    up = lambda *m: [(x, 0.07 if not suave else 0.09) for x in m]
    return {
        # ganhar XP / moeda: dois blips ascendentes curtos
        "xp": seq([(88, 0.05), (93, 0.14)], kind, v),
        # moeda: tom agudo com glide
        "moeda": mix(tone(kind, 83, 0.08, v), delay(tone(kind, 90, 0.25, v), 0.07)),
        # level up: arpejo maior ascendente + acorde final
        "level_up": np.concatenate([
            seq(up(72, 76, 79, 84), kind, v),
            mix(*[tone(kind, m, 0.5, v * 0.7, r=0.3) for m in (72, 76, 79, 84)]),
        ]),
        # conquista / badge: fanfarra curta
        "conquista": np.concatenate([
            seq([(79, 0.09), (79, 0.09), (79, 0.09)], kind, v),
            mix(tone(kind, 84, 0.6, v, r=0.35), tone(kind, 88, 0.6, v * 0.8, r=0.35)),
        ]),
        # missão concluída: dois acordes resolvendo
        "missao": np.concatenate([
            mix(*[tone(kind, m, 0.14, v * 0.7) for m in (67, 71, 74)]),
            mix(*[tone(kind, m, 0.45, v * 0.7, r=0.25) for m in (72, 76, 79)]),
        ]),
        # streak mantido: chama subindo
        "streak": seq(up(69, 72, 76), kind, v),
        # limiar 75% do dia (amarelo): meia celebração
        "dia_75": seq([(76, 0.1), (81, 0.3)], kind, v),
        # limiar 100% do dia (verde): celebração completa
        "dia_100": np.concatenate([
            seq(up(76, 79, 83, 88), kind, v),
            mix(*[tone(kind, m, 0.6, v * 0.7, r=0.35) for m in (76, 83, 88)]),
        ]),
        # UI
        "clique": tone(kind, 84, 0.04, v * 0.8, a=0.001, r=0.03),
        "toggle_on": seq([(79, 0.05), (86, 0.09)], kind, v * 0.8),
        "toggle_off": seq([(86, 0.05), (79, 0.09)], kind, v * 0.8),
    }


KITS = {"retro": ("square", False), "suave": ("sine", True)}


def normalizar(x, pico=0.8):
    m = np.max(np.abs(x)) or 1.0
    return x / m * pico


def salvar_wav(path, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def wav_para_ogg(wav, ogg):
    try:
        import imageio_ffmpeg
        exe = imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return False
    r = subprocess.run([exe, "-y", "-loglevel", "error", "-i", str(wav),
                        "-c:a", "libvorbis", "-q:a", "4", str(ogg)])
    return r.returncode == 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kit", default="todos", choices=["retro", "suave", "todos"])
    ap.add_argument("--sem-ogg", action="store_true")
    args = ap.parse_args()
    for nome, (kind, suave) in KITS.items():
        if args.kit not in ("todos", nome):
            continue
        d = HERE / nome
        d.mkdir(exist_ok=True)
        for ev, x in eventos(kind, suave).items():
            wav = d / f"{ev}.wav"
            salvar_wav(wav, normalizar(x))
            ogg_ok = "" if args.sem_ogg else (" +ogg" if wav_para_ogg(wav, d / f"{ev}.ogg") else " (ogg indisponível)")
            print(f"{nome}/{ev}.wav{ogg_ok}")


if __name__ == "__main__":
    main()
