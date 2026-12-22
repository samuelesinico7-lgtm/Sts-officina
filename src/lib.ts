import misure from './data/misure.json';
const B = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => B + p;
export const ANTEPRIMA = !!process.env.ANTEPRIMA;
export const foto = (n: string) => { const m = (misure as Record<string, { w: number; h: number; l: number[] }>)[n]; if (!m) throw new Error('Immagine mancante: ' + n); return { ...m, src: u(`/img/${n}-${m.l.at(-1)}.webp`), srcset: m.l.map((w) => `${u(`/img/${n}-${w}.webp`)} ${w}w`).join(', ') }; };
