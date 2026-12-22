// Sequenza guidata dallo scroll. I file si caricano a maglie sempre più fitte; in memoria restano solo i fotogrammi vicini.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function sequenza(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
  const tela = q<HTMLCanvasElement>('[data-tela]'), cx = tela.getContext('2d', { alpha: false })!, N = Number(el.dataset.tot), base = el.dataset.base!;
  const fasi = [...el.querySelectorAll<HTMLElement>('[data-fase]')], tasti = [...el.querySelectorAll<HTMLButtonElement>('[data-vai]')], inizi = fasi.map((f) => Number(f.dataset.fase));
  let tipo = '', blob: (Blob | undefined)[] = [], bmp = new Map<number, ImageBitmap>(), attesa = new Set<number>(), voluto = 0, disegnato = -1, giro = 0, posto = 0, quieto = 0;
  const stringa = (i: number) => `${base}${tipo}/${String(i).padStart(3, '0')}.webp`;

  function carica() {
    const g = ++giro, ordine: number[] = [], visti = new Set<number>();
    for (const p of [24, 8, 4, 2, 1]) for (let i = 0; i < N; i += p) if (!visti.has(i)) { visti.add(i); ordine.push(i); }
    const prossimo = async (): Promise<void> => {
      // Prima quello che serve adesso, poi il resto in ordine.
      let k = ordine.findIndex((i) => Math.abs(i - voluto) < 4); if (k < 0) k = 0;
      const [i] = ordine.splice(k, 1); if (i === undefined || g !== giro) return;
      try { const r = await fetch(stringa(i)); if (r.ok && g === giro) { blob[i] = await r.blob(); mostra(); } } catch { /* il fotogramma vicino ne prende il posto */ }
      return prossimo();
    };
    for (let i = 0; i < 6; i++) prossimo();
  }
  async function decodifica(i: number) {
    if (bmp.has(i) || attesa.has(i) || !blob[i]) return; attesa.add(i); const g = giro;
    try { const b = await createImageBitmap(blob[i]!); if (g !== giro) b.close(); else { bmp.set(i, b); for (const [k, v] of bmp) if (Math.abs(k - voluto) > 14) { v.close(); bmp.delete(k); } mostra(); } } catch { blob[i] = undefined; } finally { attesa.delete(i); }
  }
  const vicino = (ha: (i: number) => boolean) => { for (let d = 0; d < N; d++) { if (voluto - d >= 0 && ha(voluto - d)) return voluto - d; if (voluto + d < N && ha(voluto + d)) return voluto + d; } return -1; };
  function mostra() {
    const c = vicino((i) => !!blob[i]); if (c >= 0) decodifica(c); for (let d = 1; d < 5; d++) { decodifica(voluto + d); decodifica(voluto - d); }
    const g = Math.floor(posto), k = Math.round((posto - g) * 20) / 20, due = k > 0 && k < 1 && bmp.has(g) && bmp.has(g + 1), i = due ? g : vicino((x) => bmp.has(x)), segno = due ? g + k : i; if (i < 0 || segno === disegnato) return; const b = bmp.get(i)!, W = tela.width, H = tela.height, s = Math.max(W / b.width, H / b.height), w = b.width * s, h = b.height * s;
    // Sugli schermi bassi e larghi si tiene la parte alta, dove sta il pezzo.
    // Tra due fotogrammi si sfuma; quando lo scroll si ferma resta quello più vicino, nitido.
    cx.globalAlpha = 1; cx.drawImage(b, (W - w) / 2, (H - h) * 0.3, w, h); if (due) { cx.globalAlpha = k; cx.drawImage(bmp.get(g + 1)!, (W - w) / 2, (H - h) * 0.3, w, h); } disegnato = segno;
  }
  function misura() {
    const r = Math.min(devicePixelRatio || 1, 1.5), t = innerWidth / innerHeight < 1 ? 'm' : 'd'; const w = Math.round(tela.clientWidth * r), h = Math.round(tela.clientHeight * r);
    if (w !== tela.width || h !== tela.height) { tela.width = w; tela.height = h; cx.imageSmoothingQuality = 'high'; disegnato = -1; }
    if (t !== tipo) { tipo = t; blob = []; bmp.forEach((b) => b.close()); bmp.clear(); disegnato = -1; carica(); }
    mostra();
  }
  misura(); addEventListener('resize', misura);

  // Il primo tratto tiene ferma la barra, l'ultimo tiene fermo il lotto finito.
  const A = 0.05, Z = 0.95, daF = (f: number) => A + (f / (N - 1)) * (Z - A), o = { f: 0 };
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  const segna = () => { posto = o.f; voluto = Math.round(o.f); mostra(); clearTimeout(quieto); quieto = window.setTimeout(() => { posto = voluto; mostra(); }, 140); let k = -1; inizi.forEach((f, i) => { if (tl.progress() >= daF(f) + 0.02) k = i; }); tasti.forEach((t, i) => (i === k ? t.setAttribute('aria-current', 'step') : t.removeAttribute('aria-current'))); };
  tl.to(o, { f: N - 1, duration: Z - A, onUpdate: segna }, A).to({}, { duration: 1 - Z }, Z);
  tl.to(q('[data-apertura]'), { autoAlpha: 0, yPercent: -8, duration: 0.035 }, 0.025).to(q('[data-scala]'), { autoAlpha: 1, duration: 0.03 }, 0.06).to(q('[data-filo]'), { clipPath: 'inset(0 0% 0 0)', duration: Z - A }, A);
  fasi.forEach((f, i) => {
    const s = i ? daF(inizi[i]) + 0.018 : 0.068, e = i < fasi.length - 1 ? daF(inizi[i + 1]) - 0.022 : 1;
    tl.fromTo(f, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.024, ease: 'power2.out' }, s); if (i < fasi.length - 1) tl.to(f, { autoAlpha: 0, y: -34, duration: 0.02, ease: 'power1.in' }, e);
  });
  tasti.forEach((t, i) => t.addEventListener('click', () => { const r = el.getBoundingClientRect(), p = i ? daF(inizi[i]) + 0.06 : 0.12; scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight), behavior: 'smooth' }); }));
  ScrollTrigger.refresh();
}
