import gsap from 'gsap';
// Ogni settore si allarga e prende colore quando passa al centro: è la larghezza variabile del carattere.
export default function settori(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const li = [...el.querySelectorAll<HTMLElement>('li')];
  const misura = () => li.map((l) => { const s = l.firstElementChild as HTMLElement; s.style.fontStretch = '75%'; const a = s.offsetWidth; s.style.fontStretch = '112%'; const b = s.offsetWidth; return Math.min(112, 75 + (37 * Math.max(0, l.clientWidth - a)) / Math.max(1, b - a)) - 1; });
  let max = misura(); const agg = () => li.map((l) => l.getBoundingClientRect()).forEach((r, i) => { const l = li[i], d = Math.min(1, Math.abs((r.top + r.height / 2) / innerHeight - 0.52) / 0.3), k = 1 - d * d * (3 - 2 * d), s = l.firstElementChild as HTMLElement; s.style.fontStretch = `${75 + (max[i] - 75) * k}%`; s.style.setProperty('--k', String(k)); });
  const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: agg, onRefresh: () => { max = misura(); agg(); } } }); t.to({}, { duration: 1 }); agg();
}
