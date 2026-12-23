// Scorrimento morbido con mouse e trackpad (Lenis), in passo con ScrollTrigger.
// Su telefono e tablet resta quello del dispositivo, e il codice non viene nemmeno scaricato.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  Promise.all([import('lenis'), import('lenis/dist/lenis.css')]).then(([{ default: Lenis }]) => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true, autoToggle: true, stopInertiaOnNavigate: true });
    lenis.on('scroll', ScrollTrigger.update);
    // Un clic ferma lo scivolamento in corso, così i pulsanti che spostano la pagina rispondono subito.
    addEventListener('click', () => lenis.reset(), true);
  }).catch(() => {});
}
