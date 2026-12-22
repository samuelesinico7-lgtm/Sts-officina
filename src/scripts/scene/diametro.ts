import gsap from 'gsap';
export default function diametro(el: HTMLElement) {
  const r = el.querySelector<HTMLInputElement>('[data-dia]')!, v = el.querySelector('[data-val]')!, e = el.querySelector('[data-esito]')!, p = el.querySelector<SVGCircleElement>('[data-pezzo]')!;
  const voci = [...el.querySelectorAll<HTMLElement>('[data-d]')], anelli = [...el.querySelectorAll<SVGGElement>('[data-anello]')];
  const agg = () => {
    const d = Number(r.value), n = voci.filter((x) => Number(x.dataset.d) >= d && Number(x.dataset.d) <= 68).length; v.textContent = String(d); p.setAttribute('r', String(d / 2));
    voci.forEach((x) => x.classList.toggle('no', Number(x.dataset.d) < d)); anelli.forEach((x) => x.classList.toggle('no', Number(x.dataset.anello) < d));
    e.textContent = d > 200 ? 'Supera il massimo dei nostri torni, che è 200 mm.' : d > 68 ? 'Si lavora da spezzone, sul tornio Hitachi Seiki.' : n === 1 ? 'Si lavora da barra su un tornio, oppure da spezzone.' : `Si lavora da barra su ${['', '', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette'][n]} torni, oppure da spezzone.`;
  };
  r.addEventListener('input', agg); agg();
  if (!document.documentElement.classList.contains('mosso')) return;
  gsap.from(anelli.reverse(), { scale: 0, opacity: 0, transformOrigin: '50% 50%', svgOrigin: '0 0', stagger: 0.09, duration: 1.3, ease: 'power3.out', scrollTrigger: { trigger: el.querySelector('svg'), start: 'top 78%', once: true } });
  // Il cursore parte da solo, finché non lo tocca qualcuno.
  const o = { d: 6 }, auto = gsap.to(o, { d: 40, duration: 1.8, delay: 0.5, ease: 'power2.inOut', scrollTrigger: { trigger: el.querySelector('svg'), start: 'top 78%', once: true }, onUpdate: () => { r.value = String(Math.round(o.d)); agg(); } });
  ['pointerdown', 'keydown'].forEach((x) => r.addEventListener(x, () => auto.kill(), { once: true }));
}
