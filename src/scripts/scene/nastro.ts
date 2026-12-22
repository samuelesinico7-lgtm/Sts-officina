import gsap from 'gsap';
export default function nastro(el: HTMLElement) {
  const n = el.querySelector<HTMLElement>('[data-nastro]')!, p = el.querySelector<HTMLElement>('.palco')!; if (!document.documentElement.classList.contains('mosso')) return;
  gsap.matchMedia().add('(min-width: 901px) and (min-height: 560px)', () => {
    const corsa = () => Math.max(0, n.scrollWidth - document.documentElement.clientWidth);
    const t = gsap.to(n, { x: () => -corsa(), ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + corsa(), pin: p, scrub: 0.6, invalidateOnRefresh: true } });
    gsap.fromTo(n.querySelectorAll('img'), { rotate: 7 }, { rotate: -5, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + corsa(), scrub: 1 } });
    // Da tastiera il nastro segue il collegamento a fuoco.
    const f = (e: FocusEvent) => { const li = (e.target as HTMLElement).closest('li'); const st = t.scrollTrigger; if (li && st) scrollTo({ top: st.start + Math.min(corsa(), Math.max(0, li.offsetLeft - 80)), behavior: 'instant' }); };
    n.addEventListener('focusin', f); return () => n.removeEventListener('focusin', f);
  });
}
