#!/usr/bin/env python3
"""Genera audios con Gemini TTS. La API key se lee de ~/.gemini_api_key (nunca se imprime).
Uso: gemini_tts.py <voz> <salida.wav> "<texto>"   (estilo chileno por defecto)"""
import base64, json, os, struct, sys, urllib.request, urllib.error, wave

MODEL = os.environ.get("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
STYLE = ("Habla con acento chileno natural, en un tono cálido, cercano y amable, "
         "como una guía que acompaña paso a paso. Ritmo tranquilo y claro. Texto: ")

def key():
    k = open(os.path.expanduser("~/.gemini_api_key")).read().strip()
    if not k:
        sys.exit("Archivo de clave vacío")
    return k

def tts(voice, text, out):
    body = {
        "contents": [{"parts": [{"text": STYLE + text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": key()},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            data = json.load(r)
    except urllib.error.HTTPError as e:
        msg = e.read().decode()[:400]
        sys.exit(f"HTTP {e.code}: {msg}")
    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    pcm = base64.b64decode(part["data"])
    with wave.open(out, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
    return len(pcm) / 48000

if __name__ == "__main__":
    voice, out, text = sys.argv[1], sys.argv[2], sys.argv[3]
    print(f"{out}: {tts(voice, text, out):.1f}s")
