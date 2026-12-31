"""Turns a phone video or photo into the files the site shows (src/components/Real.jsx).

  python3 scripts/real.py home      clip.mov     video at the top of Home
  python3 scripts/real.py displays  clip.mov     video at the top of Displays
  python3 scripts/real.py bench     photo.jpg    also: wiring, person, or a team photo: team-name

Video: 720p and a 480p copy for phones, no sound, at most 20 seconds, starts while
it loads, about 1 to 2 MB. Options: --from 3 starts at second 3, --poster 5 takes
the still from second 5. Photo: turned the right way up, 1200 px (team: 800 px).
The place where it was taken is removed from every file. Only real footage of our
own work goes in here: nothing generated, and nobody who has not said yes."""
import os, subprocess, sys
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'real')
opt = lambda n, d: float(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
a = [x for i, x in enumerate(sys.argv[1:], 1) if not x.startswith('--') and not sys.argv[i - 1].startswith('--')]
if len(a) != 2: sys.exit(__doc__)
slot, src = a; os.makedirs(OUT, exist_ok=True)
if not os.path.exists(src): sys.exit(f'No such file: {src}')
def ff(*args): subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)
if slot in ('home', 'displays'):
    t0 = opt('--from', 0); name = os.path.join(OUT, f'video-{slot}')
    for out, w, rate in ((f'{name}.mp4', 1280, 1000), (f'{name}-small.mp4', 854, 480)):
        ff('-ss', str(t0), '-t', '20', '-i', src, '-an', '-map_metadata', '-1', '-vf', f"scale='min({w},iw)':-2,fps=25,format=yuv420p", '-c:v', 'libx264', '-preset', 'slow', '-crf', '28',
           '-maxrate', f'{rate}k', '-bufsize', f'{rate * 2}k', '-movflags', '+faststart', out)
    ff('-ss', str(opt('--poster', 1)), '-i', f'{name}.mp4', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '74', f'{name}.webp')
    made = [f'video-{slot}{x}' for x in ('.mp4', '-small.mp4', '.webp')]
else:
    from PIL import Image, ImageOps
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB'); size = (800, 1000) if slot.startswith('team-') else (1200, 900)
    ImageOps.fit(im, size, Image.LANCZOS).save(os.path.join(OUT, f'{slot}.webp'), quality=80, method=6); made = [f'{slot}.webp']
for m in made: print(f'public/real/{m}  {os.path.getsize(os.path.join(OUT, m)) // 1024} kB')
