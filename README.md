# papercut-reels

Video vertikal 9:16 (720x1280, 24 fps) bergaya kolase kertas, dibuat dengan Remotion
dan dirender di GitHub Actions (CPU).

## Cara pakai
1. Buat repo GitHub baru, upload isi folder ini, push ke branch default.
2. Buka tab **Actions** → **Render Video** → **Run workflow**.
3. Setelah selesai, unduh `video` dari bagian **Artifacts**.

## Ganti isi video
- Edit `scenes.json`: gambar, durasi (detik), teks label, dan prompt.
- Taruh gambar sendiri di `public/images/` (rasio 9:16, mis. 1080x1920).
- Musik opsional: taruh mp3 di `public/audio/` lalu isi `"music": "audio/nama.mp3"`.

## Gambar dengan Flux.1
Flux tidak bisa jalan di CPU runner, jadi dipanggil lewat API fal.ai.
1. Daftar di fal.ai, buat API key.
2. Repo → Settings → Secrets and variables → Actions → tambah secret `FAL_KEY`.
3. Jalankan workflow dengan opsi **generate_images** dicentang.
Gambar placeholder di `public/images/` akan ditimpa.

## Lokal (Termux/PC)
    npm install
    npm run studio     # preview
    npm run render     # hasil di out/video.mp4

## Narasi (TTS) & subtitle
- Isi `narration` per adegan di `scenes.json`. Teks yang sama tampil sebagai subtitle.
- Suara dibuat dengan edge-tts (CPU). Ganti suara lewat `tts.voice`,
  mis. `id-ID-GadisNeural` (perempuan) atau `id-ID-ArdiNeural` (laki-laki).
- Durasi adegan otomatis menyesuaikan panjang suara saat workflow berjalan.
- Lokal: `pip install edge-tts && python3 scripts/generate_tts.py`
- Kosongkan `narration` jika adegan tidak perlu suara.
