// Generate gambar scene dengan Flux.1 lewat fal.ai (butuh env FAL_KEY).
// Flux TIDAK bisa jalan di CPU GitHub Actions, jadi dipanggil via API.
// Pakai: FAL_KEY=xxx node scripts/generate-images.mjs [--force]
import fs from 'node:fs/promises';
import path from 'node:path';

const key = process.env.FAL_KEY;
if (!key) {
  console.error('FAL_KEY belum di-set.');
  process.exit(1);
}
const force = process.argv.includes('--force');
const data = JSON.parse(await fs.readFile('scenes.json', 'utf8'));

for (const [i, scene] of data.scenes.entries()) {
  const out = path.join('public', scene.image);
  if (!force) {
    try {
      await fs.access(out);
      if (process.env.SKIP_EXISTING === '1') {
        console.log(`Lewati (sudah ada): ${out}`);
        continue;
      }
    } catch {}
  }
  const prompt = `${scene.prompt}, ${data.style}`;
  console.log(`Scene ${i + 1}: generate...`);
  const res = await fetch('https://fal.run/fal-ai/flux/dev', {
    method: 'POST',
    headers: {Authorization: `Key ${key}`, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      prompt,
      image_size: 'portrait_16_9',
      num_inference_steps: 28,
      num_images: 1,
    }),
  });
  if (!res.ok) throw new Error(`fal.ai ${res.status}: ${await res.text()}`);
  const json = await res.json();
  const url = json.images?.[0]?.url;
  if (!url) throw new Error('Respons tidak berisi gambar');
  const img = await fetch(url);
  await fs.mkdir(path.dirname(out), {recursive: true});
  await fs.writeFile(out, Buffer.from(await img.arrayBuffer()));
  console.log(`Tersimpan: ${out}`);
}
