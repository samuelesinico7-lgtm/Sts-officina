import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function nastro(el: HTMLElement) {
  const n = el.querySelector<HTMLElement>('[data-nastro]')!; if (!document.documentElement.classList.contains('mosso')) return;
  gsap.matchMedia().add('(min-height: 560px)', () => {
    const li = [...n.children] as HTMLElement[], im = li.map((l) => l.querySelector('img')!), u = li[li.length - 1], corsa = () => Math.max(0, u.offsetLeft + u.offsetWidth + parseFloat(getComputedStyle(n).paddingLeft) - n.offsetLeft - document.documentElement.clientWidth);
    // Il palco resta fermo con position: sticky; l'altezza della sezione dà la corsa.
    const alta = () => { el.style.height = `${innerHeight + corsa() * (innerWidth < 900 ? 0.8 : 1)}px`; }; alta(); ScrollTrigger.addEventListener('refreshInit', alta);
    // Ogni pezzo ruota e cresce passando al centro dello schermo.
    const agg = () => { const W = innerWidth; li.map((l) => l.getBoundingClientRect()).forEach((r, i) => { const k = gsap.utils.clamp(-1, 1, (r.left + r.width / 2 - W / 2) / (W * 0.75)); if (r.right < -W || r.left > 2 * W) return; gsap.set(im[i], { rotate: k * 16, scale: 1.04 - Math.abs(k) * 0.26, y: Math.abs(k) * 26 }); }); };
    const t = gsap.to(n, { x: () => -corsa(), ease: 'none', onUpdate: agg, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: agg } });
    gsap.from(li, { x: () => innerWidth * 0.5, stagger: 0.06, ease: 'none', onUpdate: agg, scrollTrigger: { trigger: el, start: 'top 85%', end: 'top top', scrub: 0.5 } }); agg();
    // Da tastiera il nastro segue il collegamento a fuoco.
    const f = (e: FocusEvent) => { const l = (e.target as HTMLElement).closest('li'); const st = t.scrollTrigger; if (l && st && (e.target as HTMLElement).matches(':focus-visible')) scrollTo({ top: st.start + Math.min(1, Math.max(0, l.offsetLeft - 80) / Math.max(1, corsa())) * (st.end - st.start), behavior: 'instant' }); };
    n.addEventListener('focusin', f); ScrollTrigger.refresh(); return () => { n.removeEventListener('focusin', f); ScrollTrigger.removeEventListener('refreshInit', alta); el.style.height = ''; };
  });
}
