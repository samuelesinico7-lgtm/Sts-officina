# Fotogrammi della scena 3D -> public/seq/{d,m}. Ai cambi di scena la luce cala e risale. uso: sequenza.py <cartella>
import sys, os, glob
from PIL import Image
S = sys.argv[1]; N = 144; luce = {47: .8, 74: .3, 75: .72, 92: .7, 93: .3, 94: .35, 95: .75, 114: .7, 115: .3, 116: .3, 117: .7}
for m, q in (('d', 74), ('m', 70)):
    h = {int(os.path.basename(f)[:4]): f for f in glob.glob(f'{S}/f{m}/*.png')}; o = f'public/seq/{m}'; os.makedirs(o, exist_ok=True)
    for i in range(N):
        k = min(h, key=lambda x: (abs(x-i), x)); im = Image.open(h[k]).convert('RGB')
        if i in luce: im = Image.blend(Image.new('RGB', im.size, (10, 14, 19)), im, luce[i])
        im.save(f'{o}/{i:03d}.webp', quality=q, method=5)
    print(m, len(h), 'fotogrammi,', sum(os.path.getsize(f) for f in glob.glob(o+'/*.webp'))//1024, 'KB')
# Dal disegno al pezzo: 36 fotogrammi trasparenti -> public/seq/p
h = sorted(glob.glob(f'{S}/dis/*.png')); os.makedirs('public/seq/p', exist_ok=True)
for f in h: Image.open(f).save(f'public/seq/p/{int(os.path.basename(f)[:4]):03d}.webp', quality=76, alpha_quality=85, method=5)
print('p', len(h), 'fotogrammi,', sum(os.path.getsize(f) for f in glob.glob('public/seq/p/*.webp'))//1024, 'KB')
