import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
export default function disegno(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const q = <T extends Element>(s: string) => el.querySelector<T>(s)!, t = (s: string) => el.querySelectorAll(s), N = Number(el.dataset.tot), tela = q<HTMLCanvasElement>('[data-tela]'), cx = tela.getContext('2d')!;
  const lieve = matchMedia('(max-width: 900px), (pointer: coarse)').matches; if (lieve) { tela.width = 720; tela.height = 405; }
  const im: HTMLImageElement[] = []; let visto = -1, quieto = 0; const o = { f: 0 };
  const pronto = (k: number) => im[k]?.complete && im[k].naturalWidth > 0, pieno = (i: number, a: number) => { cx.globalAlpha = a; cx.drawImage(im[i], 0, 0, tela.width, tela.height); };
  const mostra = (fermo = false) => { const f = Math.round(o.f), g = Math.floor(o.f), h = Math.round((o.f - g) * 20) / 20; clearTimeout(quieto); if (!fermo) quieto = window.setTimeout(() => mostra(true), 140);
    // Dissolvenza esatta tra due fotogrammi trasparenti.
    if (!lieve && !fermo && h > 0 && h < 1 && pronto(g) && pronto(g + 1)) { if (visto === g + h) return; visto = g + h; cx.clearRect(0, 0, tela.width, tela.height); cx.globalCompositeOperation = 'lighter'; pieno(g, 1 - h); pieno(g + 1, h); cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1; return; }
    let i = -1; for (let d = 0; d < N && i < 0; d++) for (const k of [f - d, f + d]) if (pronto(k)) { i = k; break; } if (i < 0 || i === visto) return; visto = i; cx.clearRect(0, 0, tela.width, tela.height); pieno(i, 1); };
  // I fotogrammi si scaricano solo quando la scena si avvicina.
  new IntersectionObserver((e, io) => { if (!e.some((x) => x.isIntersecting)) return; io.disconnect(); for (let i = 0; i < N; i++) { const x = im[i] = new Image(); x.onload = () => mostra(); x.src = `${el.dataset.base}${lieve ? 's/' : ''}${String(i).padStart(3, '0')}.webp`; x.decode?.().catch(() => {}); } }, { rootMargin: '200% 0px' }).observe(el);
  const [a, b] = [...t('[data-frase]')].map((x) => SplitText.create(x, { type: 'lines', mask: 'lines', linesClass: 'rg' }));
  gsap.set(t('[data-tratto], [data-spigolo]'), { strokeDasharray: 1, strokeDashoffset: 1 }); gsap.set(t('[data-frase]')[1], { visibility: 'visible' }); gsap.set(b.lines, { yPercent: 125 });
  gsap.from(a.lines, { yPercent: 118, duration: 1.15, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 45%', once: true } });
  // Il contorno comincia a tracciarsi mentre la scena entra.
  gsap.to(q('[data-tratto]'), { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 55%', end: 'top -75%', scrub: 0.5 } });
  const L = { x: 0 }, svg = q<SVGElement>('[data-svg]'), lama = q<HTMLElement>('[data-lama]');
  const taglio = () => { const p = L.x * 100; tela.style.clipPath = `inset(-10% ${100 - p}% -10% 0)`; svg.style.clipPath = `inset(-10% -10% -10% ${p ? p : -10}%)`; lama.style.left = p + '%'; };
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 } })
    .fromTo(t('[data-sfuma]'), { opacity: 0 }, { opacity: 1, duration: 0.07, stagger: 0.05 }, 0.02)
    .to(t('[data-spigolo]'), { strokeDashoffset: 0, duration: 0.06, stagger: 0.007 }, 0.05)
    .fromTo(t('[data-quota]'), { opacity: 0 }, { opacity: 1, duration: 0.04, stagger: 0.025 }, 0.16)
    .to(lama, { opacity: 1, duration: 0.02 }, 0.35).to(L, { x: 1, duration: 0.2, ease: 'power1.inOut', onUpdate: taglio }, 0.36).to(lama, { opacity: 0, duration: 0.02 }, 0.55)
    .to(a.lines, { yPercent: -125, duration: 0.05, stagger: 0.012, ease: 'power2.in' }, 0.4).to(t('[data-frase]')[0], { autoAlpha: 0, duration: 0.015 }, 0.445).to(b.lines, { yPercent: 0, duration: 0.07, stagger: 0.015, ease: 'power2.out' }, 0.46)
    .to(q('[data-carta]'), { opacity: 0, duration: 0.12 }, 0.5)
    .to(o, { f: N - 1, duration: 0.34, ease: 'power1.inOut', onUpdate: () => mostra() }, 0.57).to(q('[data-banco]'), { scale: innerWidth < 900 ? 1.34 : 1.06, yPercent: innerWidth < 900 ? 0 : 5, duration: 0.34, ease: 'power1.inOut' }, 0.57)
    .fromTo(q('[data-fine]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: 'power2.out' }, 0.76).to({}, { duration: 0.05 }, 0.95);
  taglio();
}
