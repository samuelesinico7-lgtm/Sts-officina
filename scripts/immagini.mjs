// Prepara fotogrammi, illustrazioni e fotografie. uso: node scripts/immagini.mjs <cartella sts>
import sharp from 'sharp'; import fs from 'node:fs';
const S = process.argv[2], O = 'public/img', mis = {}; fs.mkdirSync(O, { recursive: true });
async function salva(nome, img, larg, q = 80) { const b = await img.toBuffer({ resolveWithObject: true }); const l = [...new Set(larg.map((w) => Math.min(w, b.info.width)))]; for (const w of l) await sharp(b.data).resize(w).webp({ quality: q, alphaQuality: 90 }).toFile(`${O}/${nome}-${w}.webp`); mis[nome] = { w: b.info.width, h: b.info.height, l }; }
const f = (n) => fs.existsSync(`${S}/fd/${n}.png`) ? `${S}/fd/${n}.png` : null;
for (const [n, k] of Object.entries({ tornitura: '0022', fresatura: '0060', tempra: '0084', rettifica: '0106', lotto: ['0143', '0125'].find(f) })) if (f(k)) await salva('fase-' + n, sharp(f(k)).removeAlpha().png(), [700, 1360], 82);
if (fs.existsSync(`${S}/tp2`)) for (const x of fs.readdirSync(`${S}/tp2`)) if (/^[a-z]+\.png$/.test(x)) {
  // I bordi dell'ombra sfumano, così l'immagine sta su qualsiasi fondo.
  const { width: w } = await sharp(`${S}/tp2/${x}`).metadata(), m = Buffer.from(`<svg width="${w}" height="${w}"><defs><radialGradient id="g"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  await salva('tipo-' + x.slice(0, -4), sharp(await sharp(`${S}/tp2/${x}`).composite([{ input: m, blend: 'dest-in' }]).png().toBuffer()).png(), [480, 960], 82);
}
if (f('0119')) await salva('lotto-vicino', sharp(f('0119')).removeAlpha().png(), [700, 1360], 80);
const r = (n) => [`${S}/foto/${n}.png`, `${S}/raw/images/${n}.jpg`].find(fs.existsSync);
for (const [n, k] of Object.entries({ 'lotto-1': 'big_1', 'lotto-2': 'big_2', mori: 'big_3', biglia: 'big_4', centro: 'big_5', 'flange-rosse': 'big_6', sede: 'sede', minuterie: 'prod_10', alluminio: 'prod_11', alberini: 'prod_9' })) await salva(n, sharp(r(k)).png(), [700, 1400], 82);
if (f('0022')) await sharp(f('0022')).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile(`${O}/og.jpg`);
fs.writeFileSync('src/data/misure.json', JSON.stringify(mis, null, 1)); console.log(Object.keys(mis).length, 'immagini');
