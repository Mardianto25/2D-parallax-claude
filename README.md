# Paper Cutout Reels

Project video vertikal bergaya paper-cutout menggunakan Remotion. Rendering dilakukan di GitHub Actions menggunakan CPU.

## Membuat video melalui GitHub Actions

1. Buka tab **Actions**.
2. Pilih workflow **Create Paper Cutout Video**.
3. Klik **Run workflow**.
4. Biarkan **Generate ulang gambar** tidak dicentang untuk memakai gambar yang sudah ada di repository.
5. Centang opsi tersebut jika ingin membuat ulang gambar menggunakan fal.ai.
6. Tunggu job selesai, lalu unduh **paper-cutout-video** dari bagian Artifacts.

### Secret opsional

Jika ingin generate gambar dengan fal.ai, tambahkan repository secret:

- `FAL_KEY`: API key fal.ai.

Tanpa secret ini, workflow tetap bisa berjalan menggunakan gambar yang sudah tersedia di `public/images/`.

## Mengubah konten

Edit `scenes.json` untuk mengubah prompt gambar, caption, narasi, suara, durasi, dan musik.

Voice TTS default: `id-ID-GadisNeural`. Pilihan lain misalnya `id-ID-ArdiNeural`.

## Menjalankan secara lokal

```bash
npm install
python -m pip install edge-tts
python scripts/generate_tts.py
npm run typecheck
npx remotion browser ensure
npm run render
```

Hasil video berada di `out/video.mp4`.

## Catatan teknis

- Output: 1080 × 1920, 30 FPS, MP4 H.264.
- Workflow tunggal: `.github/workflows/render.yml`.
- Generate gambar memakai API fal.ai hanya jika opsi diaktifkan.
- TTS menggunakan Edge TTS.
- Runner GitHub Actions menggunakan CPU; tidak memerlukan GPU.
- Scene saat ini masih menggunakan gambar utuh dengan gerakan kamera. Rigging karakter dan animasi tiap potongan kertas merupakan tahap pengembangan terpisah.
