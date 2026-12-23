// Su schermi larghi si apre un riquadro per volta, al passaggio, al tocco o da tastiera. Sul telefono sono tutti aperti.
export default function fasi(el: HTMLElement) {
  const li = [...el.querySelectorAll<HTMLElement>('li')], bot = li.map((x) => x.querySelector('button')!), largo = matchMedia('(min-width: 901px)');
  const apri = (k: number) => li.forEach((x, i) => { x.toggleAttribute('data-aperto', i === k); bot[i].setAttribute('aria-expanded', String(i === k)); });
  const modo = () => { bot.forEach((b) => (b.tabIndex = largo.matches ? 0 : -1)); if (largo.matches) apri(0); else bot.forEach((b) => b.setAttribute('aria-expanded', 'true')); };
  li.forEach((x, i) => { x.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && largo.matches) apri(i); }); bot[i].addEventListener('click', () => largo.matches && apri(i)); bot[i].addEventListener('focus', () => largo.matches && apri(i)); });
  modo(); largo.addEventListener('change', modo);
}
