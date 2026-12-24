"""Makes the "Listen" audio for the English industry pages with Kokoro-82M (free, Apache 2.0).

Run it again after changing content/en-industries.json. Only pages whose words changed are made again.
    uv venv --python 3.11 /tmp/voice && source /tmp/voice/bin/activate
    uv pip install "kokoro==0.9.4" "torch==2.8.0" soundfile https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
    python scripts/voice.py            (needs ffmpeg; add page names, such as real-estate, to make only those)
"""
import hashlib, json, os, subprocess, sys, tempfile
from multiprocessing import Pool
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_TELEMETRY", "1")
os.environ.setdefault("HF_HUB_DISABLE_IMPLICIT_TOKEN", "1")
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "voice"
LIST = ROOT / "content" / "voice.json"
VOICE = "hf_beta"  # Kokoro's Indian woman; she reads English with British pronunciation
LANG = "b"
RATE = 24000


def script(i):
    """What is read aloud, one paragraph per item. scripts/check.mjs builds the same text."""
    return [
        i["opening"] + " " + i["emphasis"],
        i["summary"],
        i["cost"],
        *[a + " " + b for a, b in i["issues"]],
        i["notes"], i["follow"], i["review"],
        "Start your free trial, or request a demo.",
    ]


def spoken(text):
    # Written as sounds, because this voice otherwise says "Tug".
    return text.replace("’", "'").replace("TAG CRM", "[TAG](/tˈæɡ/) CRM")


def made(parts):
    """Changes when the words, the voice or the pronunciation change."""
    return hashlib.sha256("\n".join([VOICE, LANG, *map(spoken, parts)]).encode()).hexdigest()[:12]


def trim(a, np):
    """Kokoro leaves long silences around each paragraph; keep only a breath."""
    loud = np.flatnonzero(np.abs(a) > 0.004)
    return a[max(0, loud[0] - 1200):loud[-1] + 2400] if len(loud) else a


def make(job):
    import numpy as np, soundfile as sf, torch
    from kokoro import KPipeline

    global pipe
    key, parts = job
    if "pipe" not in globals():
        torch.set_num_threads(2)
        pipe = KPipeline(lang_code=LANG, repo_id="hexgrad/Kokoro-82M")
    sound = []
    for part in parts:
        for r in pipe(spoken(part), voice=VOICE):
            sound.append(trim(r.audio.numpy(), np))
        sound.append(np.zeros(int(RATE * 0.45), dtype="float32"))
    sound = np.concatenate(sound[:-1])
    # One steady volume for the whole page. Squeezing it (loudnorm) and small files made it sound harsh.
    level = np.sqrt(np.mean(sound[np.abs(sound) > 0.01] ** 2))
    sound = sound * min(10 ** (-18 / 20) / level, 0.89 / np.abs(sound).max())
    file = OUT / f"{key}.mp3"
    with tempfile.TemporaryDirectory() as t:
        sf.write(t + "/a.wav", sound, RATE)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t + "/a.wav", "-ar", "44100", "-ac", "1",
                        "-b:a", "96k", str(file)], check=True)
    return key, {
        "text": hashlib.sha256("\n".join(parts).encode()).hexdigest()[:12],
        "made": made(parts),
        "sound": hashlib.sha256(file.read_bytes()).hexdigest()[:12],
        "seconds": round(len(sound) / RATE),
    }


def main():
    pages = json.loads((ROOT / "content" / "en-industries.json").read_text("utf-8"))
    done = json.loads(LIST.read_text("utf-8")) if LIST.exists() else {}
    OUT.mkdir(exist_ok=True)
    jobs = []
    for i in pages:
        key, parts = i["key"], script(i)
        same = done.get(key, {}).get("made") == made(parts)
        if (sys.argv[1:] and key not in sys.argv[1:]) or (same and (OUT / f"{key}.mp3").exists()):
            continue
        jobs.append((key, parts))
    if not jobs:
        return print("Nothing changed.")
    with Pool(min(3, len(jobs))) as pool:
        for key, clip in pool.imap_unordered(make, jobs):
            done[key] = clip
            order = [i["key"] for i in pages if i["key"] in done]
            LIST.write_text(json.dumps({k: done[k] for k in order}, indent=2) + "\n", "utf-8")
            print(key, clip["seconds"], "s", flush=True)


if __name__ == "__main__":
    main()
