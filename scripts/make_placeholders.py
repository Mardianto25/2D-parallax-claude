# Membuat gambar placeholder gaya kolase kertas supaya project langsung bisa dirender.
import random
from PIL import Image, ImageDraw, ImageFilter

W, H = 1080, 1920
palettes = [
    [(176, 130, 214), (240, 110, 150), (250, 160, 90), (40, 80, 190), (110, 190, 60)],
    [(120, 90, 200), (230, 90, 140), (255, 190, 80), (30, 110, 170), (80, 170, 80)],
    [(255, 150, 90), (220, 70, 130), (250, 210, 100), (60, 60, 160), (60, 150, 90)],
]

def ragged(y, amp, seed, step=24):
    rnd = random.Random(seed)
    pts = [(0, H)]
    for x in range(0, W + step, step):
        pts.append((x, y + rnd.randint(-amp, amp)))
    pts.append((W, H))
    return pts

for n, pal in enumerate(palettes, 1):
    img = Image.new("RGB", (W, H), pal[0])
    d = ImageDraw.Draw(img)
    layers = [(520, pal[1]), (700, pal[2]), (900, pal[3]), (1180, pal[4]), (1450, pal[4]), (1700, pal[3])]
    for i, (y, col) in enumerate(layers):
        shade = tuple(max(0, c - i * 6) for c in col)
        sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).polygon(ragged(y + 14, 30, n * 10 + i), fill=(0, 0, 0, 70))
        sh = sh.filter(ImageFilter.GaussianBlur(10))
        img.paste(sh, (0, 0), sh)
        d = ImageDraw.Draw(img)
        d.polygon(ragged(y, 30, n * 10 + i), fill=shade)
    noise = Image.effect_noise((W, H), 12).convert("RGB")
    img = Image.blend(img, noise, 0.05)
    img.save(f"public/images/scene{n}.jpg", quality=90)
print("Placeholder dibuat.")
