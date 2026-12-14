#!/usr/bin/env python3
"""Genera todos los audios de la guía con Gemini TTS (voz Zephyr) a partir de los textos de app.js.
Salida: audio/<id>.m4a  ·  Reintenta si la API limita el ritmo. Uso: python3 tools/generar_audios.py [id ...]"""
import os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(__file__))
import gemini_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = os.environ.get("VOZ", "Zephyr")
INTRO = ("Soy tu guía de Mobile One. En un ratito te muestro cómo se hace una venta, de principio a fin. "
         "Elige cómo vendes hoy: en caja, o en la sala con el POS móvil. Tú decides, yo te voy contando.")

js = open(os.path.join(ROOT, "app.js"), encoding="utf8").read()
items = {"intro": INTRO}
for say, aud in re.findall(r"say: '((?:[^'\\]|\\.)*)'.*?audio: '(\w+)'", js):
    items[aud] = say.replace("\\'", "'")

only = sys.argv[1:]
os.makedirs(os.path.join(ROOT, "audio"), exist_ok=True)
for aud, text in items.items():
    if only and aud not in only:
        continue
    text = re.sub(r'\bPOS\b', 'pos', text)  # que lo lea como palabra («pos») y no deletree P-O-S
    wav = f"/tmp/{aud}.wav"
    out = os.path.join(ROOT, "audio", f"{aud}.m4a")
    for intento in range(5):
        try:
            gemini_tts.VOICE = VOICE
            dur = gemini_tts.tts(VOICE, text, wav)
            break
        except SystemExit as e:
            print(f"{aud}: {e} (reintento {intento + 1})")
            time.sleep(8 * (intento + 1))
    else:
        print(f"{aud}: FALLÓ"); continue
    subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", wav, out], check=True)
    os.remove(wav)
    print(f"{aud}: {dur:.1f}s ok")
    time.sleep(2)
