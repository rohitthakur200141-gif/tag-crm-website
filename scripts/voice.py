"""Makes the "Listen" audio for the English industry pages with Kokoro-82M (free, Apache 2.0).

Run it again after changing content/en-industries.json. Only pages whose words changed are made again.
    uv venv --python 3.11 /tmp/voice && source /tmp/voice/bin/activate
    uv pip install "kokoro==0.9.4" "torch==2.8.0" soundfile https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
    python scripts/voice.py            (needs ffmpeg; add page names, such as real-estate, to make only those)
"""
import hashlib, json, os, subprocess, sys, tempfile
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
os.environ.setdefault("HF_HUB_DISABLE_IMPLICIT_TOKEN", "1")
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "voice"
LIST = ROOT / "content" / "voice.json"
VOICE = "af_heart"


def script(i):
    """What is read aloud, one paragraph per item. scripts/check.mjs builds the same text."""
    return [
        i["opening"] + " " + i["emphasis"],
        i["summary"],
        *[a + " " + b for a, b in i["issues"]],
        i["notes"], i["follow"], i["review"],
        "Start your free trial, or request a demo.",
    ]


def spoken(text):
    return text.replace("TAG CRM", "Tag C R M").replace("CRM", "C R M").replace("’", "'")


def main():
    import numpy as np, soundfile as sf
    from kokoro import KPipeline

    pages = json.loads((ROOT / "content" / "en-industries.json").read_text("utf-8"))
    done = json.loads(LIST.read_text("utf-8")) if LIST.exists() else {}
    OUT.mkdir(exist_ok=True)
    pipe = None
    for i in pages:
        key, parts = i["key"], script(i)
        mark = hashlib.sha256("\n".join(parts).encode()).hexdigest()[:12]
        if sys.argv[1:] and key not in sys.argv[1:]:
            continue
        if done.get(key, {}).get("text") == mark and (OUT / f"{key}.mp3").exists():
            continue
        pipe = pipe or KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
        sound = []
        for part in parts:
            sound += [r.audio.numpy() for r in pipe(spoken(part), voice=VOICE)]
            sound.append(np.zeros(int(24000 * 0.45), dtype="float32"))
        sound = np.concatenate(sound[:-1])
        with tempfile.TemporaryDirectory() as t:
            sf.write(t + "/a.wav", sound, 24000)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t + "/a.wav", "-af", "loudnorm=I=-16:TP=-1.5",
                            "-ar", "24000", "-ac", "1", "-b:a", "48k", str(OUT / f"{key}.mp3")], check=True)
        done[key] = {"text": mark, "seconds": round(len(sound) / 24000)}
        LIST.write_text(json.dumps(done, indent=2) + "\n", "utf-8")
        print(key, done[key]["seconds"], "s", flush=True)


main()
