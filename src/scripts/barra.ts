const b = document.querySelector<HTMLElement>('[data-barra]')!, m = document.querySelector<HTMLElement>('[data-menu]')!, a = b.querySelector<HTMLButtonElement>('[data-apri]')!, resto = [document.querySelector('main')!, document.querySelector('footer')!];
const apri = (s: boolean) => { m.classList.toggle('su', s); m.inert = !s; resto.forEach((r) => (r.inert = s)); a.setAttribute('aria-expanded', String(s)); document.documentElement.style.overflow = s ? 'hidden' : ''; tinta(); };
// La barra prende il colore della sezione che ha sotto.
const sezioni = [...document.querySelectorAll<HTMLElement>('main section, main [data-pan], footer')].reverse();
const tinta = () => { const su = m.classList.contains('su'), c = sezioni.find((x) => { const r = x.getBoundingClientRect(); return r.top <= 32 && r.bottom > 32; }), s = c?.matches('.notte, footer') ? c : undefined; b.classList.toggle('scura', su || !!s); b.classList.toggle('nuda', su || !!s?.matches('.seq') || (!!s && scrollY < 8)); };
let f = 0; addEventListener('scroll', () => { f ||= requestAnimationFrame(() => { f = 0; tinta(); }); }, { passive: true }); addEventListener('resize', tinta); tinta();
a.addEventListener('click', () => apri(!m.classList.contains('su')));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.classList.contains('su')) { apri(false); a.focus(); } });
matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && apri(false));
export {};
