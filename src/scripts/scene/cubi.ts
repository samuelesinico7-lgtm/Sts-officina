import gsap from 'gsap';
// I cubi di lavoro crescono dalla base, uno dopo l'altro.
export default function cubi(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  el.querySelectorAll('svg').forEach((s, i) => { const [f, c, l] = s.querySelectorAll('path'); const t = { trigger: el, start: 'top 82%', once: true };
    gsap.timeline({ scrollTrigger: t, delay: i * 0.14 }).from([f, l], { scaleY: 0, transformOrigin: '50% 100%', duration: 1.1, ease: 'power3.inOut' }, 0).from(c, { y: f.getBBox().height, duration: 1.1, ease: 'power3.inOut' }, 0); });
}
