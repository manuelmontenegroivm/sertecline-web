/**
 * Motor de movimiento ligado al scroll (Creative Rebuild 2026).
 *
 * Es la misma técnica que la referencia resuelve con GSAP ScrollTrigger
 * —posición de scroll → progreso de una sección → interpolación por tramos—
 * reducida a lo que este sitio usa: un listener pasivo de scroll, un único
 * requestAnimationFrame por cuadro y geometría cacheada.
 *
 * V6: es el único motor de scroll del sitio (Hero, Diagnóstico, Acreditaciones,
 * profundidad y header). GSAP sigue instalado pero ninguna página lo carga: hoy
 * no hay una escena que lo justifique. El desplazamiento permanece nativo, sin
 * Lenis ni normalización de gestos.
 *
 * Lectura y escritura no se mezclan en un mismo cuadro: la geometría de cada
 * elemento se mide en `onLayout` (carga, resize, fuentes y cambios de tamaño
 * del documento) y en el cuadro de scroll solo se lee `scrollY` y se escriben
 * custom properties. Así no hay layout forzado mientras se desplaza.
 */

type Callback = () => void;

const frameCallbacks = new Set<Callback>();
const layoutCallbacks = new Set<Callback>();
let frameQueued = false;
let layoutQueued = false;
let bound = false;

const runFrame = () => {
  frameQueued = false;
  frameCallbacks.forEach((callback) => callback());
};

const queueFrame = () => {
  if (frameQueued) return;
  frameQueued = true;
  requestAnimationFrame(runFrame);
};

const runLayout = () => {
  layoutQueued = false;
  layoutCallbacks.forEach((callback) => callback());
  runFrame();
};

const queueLayout = () => {
  if (layoutQueued) return;
  layoutQueued = true;
  requestAnimationFrame(runLayout);
};

const bind = () => {
  if (bound) return;
  bound = true;
  addEventListener('scroll', queueFrame, { passive: true });
  addEventListener('resize', queueLayout, { passive: true });
  addEventListener('load', queueLayout, { once: true });
  void document.fonts?.ready.then(queueLayout);
  new ResizeObserver(queueLayout).observe(document.body);
};

/** Registra un callback de cuadro (solo escrituras) y uno de medición (solo lecturas). */
export function onScroll(frame: Callback, layout?: Callback) {
  bind();
  frameCallbacks.add(frame);
  if (layout) layoutCallbacks.add(layout);
  queueLayout();
}

/** true si la página puede moverse (ver el script inline de BaseLayout). */
export const motionAllowed = () => document.documentElement.dataset.motion === 'full';

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** Posición absoluta (en px de documento) y alto de un elemento. Solo en `layout`. */
export function measure(element: Element) {
  const rect = element.getBoundingClientRect();
  return { top: rect.top + scrollY, height: rect.height };
}

/** Interpola por tramos: `keys` son pares [scrollY, valor] ordenados por scrollY. */
export function piecewise(y: number, keys: readonly (readonly [number, number])[]) {
  if (y <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [y0, v0] = keys[i - 1];
    const [y1, v1] = keys[i];
    if (y <= y1) return v0 + (v1 - v0) * ((y - y0) / (y1 - y0 || 1));
  }
  return keys[keys.length - 1][1];
}

/**
 * Valor con inercia (V2): sigue a un objetivo acercándose una fracción por
 * cuadro (interpolación exponencial), hasta asentarse. Es lo que GSAP llama
 * `scrub: <segundos>`: el parallax no queda pegado a la rueda del mouse, sino
 * que la sigue con un retraso corto y natural. Se detiene solo cuando llega,
 * así que no hay un bucle de animación permanente.
 *
 * `rate` es la fracción por cuadro a 60 fps (0.12 ≈ 0,4 s para asentarse); se
 * corrige por el tiempo real entre cuadros para que en 120 Hz no vaya el doble
 * de rápido.
 */
export function smoothed(apply: (value: number) => void, rate = 0.12) {
  let current = Number.NaN;
  let target = 0;
  let frame = 0;
  let last = 0;
  const step = (now: number) => {
    const dt = last ? Math.min(64, now - last) : 16.7;
    last = now;
    const k = 1 - Math.pow(1 - rate, dt / 16.7);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.0005) {
      current = target;
      frame = 0;
      last = 0;
    } else {
      frame = requestAnimationFrame(step);
    }
    apply(current);
  };
  return (next: number, immediate = false) => {
    target = next;
    if (immediate || Number.isNaN(current)) {
      current = next;
      apply(current);
      return;
    }
    if (!frame) frame = requestAnimationFrame(step);
  };
}
