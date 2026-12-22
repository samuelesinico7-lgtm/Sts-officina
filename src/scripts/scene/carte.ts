import gsap from 'gsap';
export default function carte(el: HTMLElement) {
  if (!document.documentElement.classList.contains('mosso')) return;
  const pan = [...el.querySelectorAll<HTMLElement>('[data-pan]')], q = <T extends Element>(s: string) => el.querySelector<T>(s)!, H = () => innerHeight, inizio = (i: number) => () => el.getBoundingClientRect().top + scrollY + i * H() * 1.55;
  const st = (i: number, a: number, b: number) => ({ start: () => inizio(i)() - H() * a, end: () => inizio(i)() + H() * b, scrub: 0.5, invalidateOnRefresh: true });
  // Il pannello coperto arretra mentre sale il successivo.
  pan.slice(0, -1).forEach((p, i) => gsap.to(p.querySelector('.dentro'), { scale: 0.9, opacity: 0.25, ease: 'none', scrollTrigger: st(i, -0.55, 1.55) }));
  const c = { m: 71.64 }, let1 = q<SVGTextElement>('[data-lettura]'), g = q<SVGGElement>('[data-ganascia]'), agg = () => { let1.textContent = c.m.toFixed(2).replace('.', ','); g.setAttribute('transform', `translate(${(c.m - 40) * 3.5 > 0 ? (c.m - 40) * 1.15 : 0} 0)`); }; agg();
  gsap.to(c, { m: 40, ease: 'power2.out', onUpdate: agg, scrollTrigger: st(0, 0.6, 0.35) }); gsap.from(q('[data-tondo]'), { rotate: -120, svgOrigin: '190 222', ease: 'none', scrollTrigger: st(0, 0.9, 0.1) });
  gsap.set([q('[data-via]'), q('[data-ok]')], { strokeDasharray: 1, strokeDashoffset: 1 }); const n = el.querySelectorAll('[data-nodo]');
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: st(1, 0.5, 0.45) }).to(q('[data-via]'), { strokeDashoffset: 0, duration: 1 }, 0).from(n[0], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.15 }, 0).from(n[1], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.16 }, 0.42).from(n[2], { scale: 0.6, opacity: 0, transformOrigin: '50% 50%', duration: 0.16 }, 0.84).to(q('[data-ok]'), { strokeDashoffset: 0, duration: 0.14 }, 1);
  const es = [...el.querySelectorAll('.es')], si = es.filter((x) => x.classList.contains('si')), tinte = gsap.utils.interpolate(['#c9973a', '#b8692f', '#8a4a63', '#5a4a94', '#35509a']);
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: st(2, 0.6, 0.35) }).from(es, { scale: 0, transformOrigin: '50% 50%', duration: 0.2, stagger: { amount: 0.5, grid: [10, 10], from: 'start' } }, 0).fromTo(si, { fill: '#b4bcc4' }, { fill: (i) => tinte(i / (si.length - 1)), duration: 0.08, stagger: 0.045 }, 0.5).to(si, { rotate: 60, scale: 1.45, transformOrigin: '50% 50%', duration: 0.1, stagger: 0.045 }, 0.5);
}
