# Fotogrammi della scena 3D -> public/seq/{d,m}. Ai cambi di scena la luce cala e risale. uso: sequenza.py <cartella> [film]
import sys, os, glob
from PIL import Image
S = sys.argv[1]; N = 144; luce = {47: .8, 74: .3, 75: .72, 92: .7, 93: .3, 94: .35, 95: .75, 114: .7, 115: .3, 116: .3, 117: .7}
# Se ci sono i fotogrammi resi più nitidi (hd, hm, hm2) si usano quelli.
def cart(n): h = f"{S}/{n.replace('f', 'h', 1)}"; return h if len(glob.glob(h+'/*.png')) >= len(glob.glob(f'{S}/{n}/*.png')) > 0 else f'{S}/{n}'
LARG = {'d': 1600, 'm': 810}; FILM = {'d': 1600, 'm': 1080}
def ridotta(im, w): return im if im.width <= w else im.resize((w, round(im.height*w/im.width/2)*2), Image.LANCZOS)
for m, q in () if 'film' in sys.argv else (('d', 72), ('m', 70)):
    h = {int(os.path.basename(f)[:4]): f for f in glob.glob(cart(f'f{m}')+'/*.png')}; o = f'public/seq/{m}'; os.makedirs(o, exist_ok=True)
    for i in range(N):
        k = min(h, key=lambda x: (abs(x-i), x)); im = ridotta(Image.open(h[k]).convert('RGB'), LARG[m])
        if i in luce: im = Image.blend(Image.new('RGB', im.size, (10, 14, 19)), im, luce[i])
        im.save(f'{o}/{i:03d}.webp', quality=q, method=5)
    print(m, len(h), 'fotogrammi,', sum(os.path.getsize(f) for f in glob.glob(o+'/*.webp'))//1024, 'KB')
# Dal disegno al pezzo: 36 fotogrammi trasparenti -> public/seq/p
h = sorted(glob.glob(f'{S}/dis/*.png')); os.makedirs('public/seq/p', exist_ok=True)
for f in h: Image.open(f).save(f'public/seq/p/{int(os.path.basename(f)[:4]):03d}.webp', quality=76, alpha_quality=85, method=5)
print('p', len(h), 'fotogrammi,', sum(os.path.getsize(f) for f in glob.glob('public/seq/p/*.webp'))//1024, 'KB')
os.makedirs('public/seq/p/s', exist_ok=True)
for f in h: Image.open(f).resize((720, 405), Image.LANCZOS).save(f'public/seq/p/s/{int(os.path.basename(f)[:4]):03d}.webp', quality=74, alpha_quality=80, method=5)
# Filmato per telefoni e tablet: 288 passi. I mezzi fotogrammi veri stanno in fm2 (nome = 2 x fotogramma); dove mancano si sfuma.
import subprocess, tempfile
for m in 'md':
    t = tempfile.mkdtemp(); h = {int(os.path.basename(f)[:4]): f for f in glob.glob(cart(f'f{m}')+'/*.png')}; mezzi = {int(os.path.basename(f)[:4]): f for f in glob.glob(cart(f'f{m}2')+'/*.png')}; veri = 0
    def quadro(i):
        im = ridotta(Image.open(h[i]).convert('RGB'), FILM[m]); return Image.blend(Image.new('RGB', im.size, (10, 14, 19)), im, luce[i]) if i in luce else im
    for i in range(N):
        a = quadro(i); a.save(f'{t}/{2*i:04d}.jpg', quality=96)
        if 2*i+1 in mezzi: b = ridotta(Image.open(mezzi[2*i+1]).convert('RGB'), FILM[m]); b = Image.blend(Image.new('RGB', b.size, (10, 14, 19)), b, (luce.get(i, 1)+luce.get(i+1, 1))/2); veri += 1
        elif i+1 < N and i not in (47, 73, 93, 115): b = Image.blend(a, quadro(i+1), .5)
        else: b = a
        b.save(f'{t}/{2*i+1:04d}.jpg', quality=96)
    w, x = a.size; o = f'public/seq/film-{m}.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', '24', '-i', f'{t}/%04d.jpg', '-vf', f'crop={w//2*2}:{x//2*2}', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '27', '-refs', '4', '-level', '4.1', '-g', '24', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an', o], check=True)
    print('film', m, veri, 'mezzi veri,', os.path.getsize(o)//1024, 'KB')
