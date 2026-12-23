// Regia delle animazioni. I comportamenti comuni sono attributi data-*; le scene complesse sono moduli caricati solo dove servono.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import './barra';
import './fluido';

declare global { interface Window { __moto?: boolean } }
window.__moto = true;
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 1 });
ScrollTrigger.config({ ignoreMobileResize: true });

const tutti = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene = import.meta.glob<{ default: (el: HTMLElement) => void }>('./scene/*.ts');

function comuni() {
  // Titoli: ogni riga sale da dietro il proprio bordo.
  for (const el of tutti('[data-titolo]')) {
    gsap.set(el, { visibility: 'visible' });
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'rg', autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 112, duration: 1.15, ease: 'power4.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    });
  }
  // Testi che si accendono parola per parola seguendo lo scroll.
  for (const el of tutti('[data-parole]')) {
    SplitText.create(el, {
      type: 'words', autoSplit: true, aria: /^H\d$/.test(el.tagName) ? 'auto' : 'none',
      onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.5 } }),
    });
  }
  for (const el of tutti('[data-sale]')) gsap.fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, delay: Number(el.dataset.sale) || 0, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  for (const el of tutti('[data-entra]')) gsap.fromTo(el.children, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  for (const el of tutti('[data-linea]')) gsap.to(el, { scaleX: 1, duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  // Immagini che si espandono fino a riempire la larghezza.
  for (const el of tutti('[data-espandi]')) {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 6%', scrub: 0.6 }, defaults: { ease: 'none' } });
    tl.fromTo(el, { clipPath: 'inset(14% 16% 0% 16%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0);
    if (img) tl.fromTo(img, { scale: 1.28 }, { scale: 1 }, 0);
  }
  for (const el of tutti('[data-par]')) {
    const img = el.querySelector('img'); const q = Number(el.dataset.par) || 7;
    if (img) gsap.fromTo(img, { yPercent: -q, scale: 1 + (q * 2.2) / 100 }, { yPercent: q, scale: 1 + (q * 2.2) / 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  // Le fotografie si scoprono dal basso.
  for (const el of tutti('figure .fot')) gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: el.parentElement, start: 'top 82%', once: true } });
  for (const el of tutti('[data-lato]')) gsap.fromTo(el, { clipPath: el.dataset.lato === 'd' ? 'inset(0% 0% 0% 60%)' : 'inset(0% 60% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: 0.5 } });
  // Un'immagine piccola che si apre fino a riempire lo schermo.
  for (const el of tutti('[data-apre]')) gsap.fromTo(el, { clipPath: 'inset(34% 30% 26% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 5%', scrub: 0.5 } });
  // Pezzi che ruotano e si avvicinano con lo scroll.
  for (const el of tutti('[data-gira] img')) gsap.fromTo(el, { rotate: 14, scale: 0.78 }, { rotate: -5, scale: 1.02, ease: 'none', scrollTrigger: { trigger: el.closest('li') ?? el.parentElement, start: 'top bottom', end: 'bottom 25%', scrub: 0.6 } });
  // Numeri che salgono fino al valore, dentro il loro testo.
  for (const el of tutti('[data-conta]')) {
    const testo = el.textContent!, o = { k: 0 }, scrivi = () => { el.textContent = o.k >= 1 ? testo : testo.replace(/\d+(,\d+)?/g, (n, d) => { const v = parseFloat(n.replace(',', '.')) * o.k; return v.toFixed(d ? d.length - 1 : 0).replace('.', ','); }); };
    gsap.to(o, { k: 1, duration: 1.5, ease: 'power2.out', onUpdate: scrivi, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  }
  // Una riga di calore che avanza lungo l'elenco.
  for (const el of tutti('[data-calore]')) gsap.fromTo(el, { '--c': 0 }, { '--c': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 55%', scrub: 0.4 } });
  // Elementi che scorrono a velocità diversa dalla pagina.
  for (const el of tutti('[data-deriva]')) gsap.fromTo(el, { y: () => Number(el.dataset.deriva) }, { y: () => -Number(el.dataset.deriva), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
}

async function avvia() {
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  if (ridotto) document.documentElement.classList.remove('mosso');
  if (!ridotto) comuni();
  // Le scene si caricano per conto proprio: se una non arriva, il resto della pagina non ne risente.
  for (const el of tutti('[data-scena]')) {
    scene[`./scene/${el.dataset.scena}.ts`]?.().then((m) => m.default(el)).catch((e) => console.warn('Scena non disponibile:', el.dataset.scena, e));
  }
  document.documentElement.classList.add('pronto');
  addEventListener('load', () => ScrollTrigger.refresh());
}
avvia().catch(() => document.documentElement.classList.remove('mosso'));
