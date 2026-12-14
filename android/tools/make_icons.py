"""Makes the launcher icons and splash logo from public/icon-512.png (the red Petixa dog)."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

src = Image.open(sys.argv[1]).convert("RGBA")
res = Path(sys.argv[2])
bbox = src.getbbox()
logo = src.crop(bbox)

def fit(img, box):
    w, h = img.size
    s = min(box / w, box / h)
    return img.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)

def centered(canvas, img):
    canvas.alpha_composite(img, ((canvas.width - img.width) // 2, (canvas.height - img.height) // 2))
    return canvas

dens = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
for name, d in dens.items():
    out = res / f"mipmap-{name}"
    out.mkdir(parents=True, exist_ok=True)
    # Legacy icon (Android 7 and older): white rounded square, logo inside.
    n = round(48 * d)
    big = n * 4
    base = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    ImageDraw.Draw(base).rounded_rectangle((0, 0, big - 1, big - 1), radius=big // 5, fill=(255, 255, 255, 255))
    centered(base, fit(logo, int(big * 0.70)))
    base.resize((n, n), Image.LANCZOS).save(out / "ic_launcher.png", optimize=True)
    # Adaptive foreground (Android 8+): 108dp canvas, logo inside the 66dp safe circle.
    f = round(108 * d)
    fg = Image.new("RGBA", (f, f), (0, 0, 0, 0))
    centered(fg, fit(logo, round(58 * d)))
    fg.save(out / "ic_launcher_foreground.png", optimize=True)

# Splash logo: 120dp, xxhdpi file so phones scale it down cleanly.
draw = res / "drawable-xxhdpi"
draw.mkdir(parents=True, exist_ok=True)
fit(logo, 360).save(draw / "splash_logo.png", optimize=True)
print("icons done")
