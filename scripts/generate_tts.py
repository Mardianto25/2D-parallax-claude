# Membuat suara narasi per adegan dengan edge-tts (jalan di CPU, tanpa GPU).
# Pakai: pip install edge-tts && python3 scripts/generate_tts.py
# Durasi adegan otomatis disesuaikan dengan panjang suara.
import asyncio
import json
import subprocess
from pathlib import Path

import edge_tts

PAD = 0.8  # jeda (detik) setelah narasi selesai
data = json.loads(Path("scenes.json").read_text(encoding="utf-8"))
tts = data.get("tts", {})
voice = tts.get("voice", "id-ID-GadisNeural")
rate = tts.get("rate", "+0%")
Path("public/audio").mkdir(parents=True, exist_ok=True)


def duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=nw=1:nk=1", str(path),
    ])
    return float(out.decode().strip())


async def main():
    for i, scene in enumerate(data["scenes"], 1):
        text = scene.get("narration", "").strip()
        if not text:
            scene["voice"] = ""
            continue
        out = Path(f"public/audio/voice{i}.mp3")
        await edge_tts.Communicate(text, voice, rate=rate).save(str(out))
        scene["voice"] = f"audio/voice{i}.mp3"
        scene["seconds"] = round(duration(out) + PAD, 2)
        print(f"Scene {i}: {scene['seconds']} dtk")
    Path("scenes.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8"
    )


asyncio.run(main())
