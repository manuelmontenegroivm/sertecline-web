// Contrato visual compartido entre Button.astro (<button>) y ButtonLink.astro
// (<a>) — única fuente de verdad de variantes/tamaños para ambas primitivas.
// No incluye estados exclusivos de <button> (disabled) ni el mapa de tamaño
// de ícono (--btn-icon-size): esos siguen siendo responsabilidad local de
// Button.astro, que es el único de los dos que los necesita.

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'outline'
  | 'signal'
  | 'outline-dark'
  | 'paper'
  | 'outline-ink';
export type ButtonSize = 'sm' | 'md' | 'lg';

// V6: los botones son píldoras, como las teclas de un panel de mandos.
export const BUTTON_BASE_CLASSES =
  'inline-flex items-center justify-center whitespace-normal text-center font-semibold rounded-full transition-colors [transition-duration:var(--duration-base)] [transition-timing-function:var(--ease-out)]';

// Contraste (tokens.css): primary = blanco sobre brand-ink 6.36:1 AA;
// ghost/outline = brand-ink sobre claro ≥ 5.55:1 AA.
// V6.2: `signal` conserva texto blanco sobre verde de acción (AA), incluso
// en hover. El verde corporativo original permanece en campos e iconos.
// `outline-dark` = texto claro con borde sobre grafito (17.81:1).
// Sobre el campo verde: WhatsApp pasa de blanco con texto verde a verde de
// oficio con texto blanco (6.36:1). La llamada se ilumina en blanco con texto
// verde. Hover y foco no cambian tamaños ni vuelven negro el icono.
export const BUTTON_VARIANT_CLASSES = {
  primary: 'bg-brand-ink text-paper-2 hover:bg-ink active:opacity-90',
  secondary:
    'border border-hairline-strong bg-paper-2 text-ink hover:border-ink hover:bg-paper active:bg-paper-2',
  ghost: 'bg-transparent text-brand-ink hover:bg-paper-2 active:bg-paper',
  outline: 'border border-brand-ink bg-transparent text-brand-ink hover:bg-paper-2 active:bg-paper',
  signal: 'bg-brand-action text-paper-2 hover:bg-brand-action-hover active:opacity-90',
  'outline-dark':
    'border border-ink-on-dark/40 bg-transparent text-ink-on-dark hover:border-ink-on-dark hover:bg-ink-on-dark/10',
  paper:
    'bg-paper-2 text-brand-ink hover:bg-brand-ink hover:text-paper-2 focus-visible:bg-brand-ink focus-visible:text-paper-2 active:opacity-90',
  'outline-ink':
    'border border-stage/60 bg-transparent text-stage hover:border-paper-2 hover:bg-paper-2 hover:text-brand-ink focus-visible:border-paper-2 focus-visible:bg-paper-2 focus-visible:text-brand-ink',
} satisfies Record<ButtonVariant, string>;

// Padding/tamaños de texto tomados directamente de la escala de espaciado y
// tipografía de tokens.css (4·8·12·16·20·24 / text-sm·base·lg) — nada arbitrario.
export const BUTTON_SIZE_CLASSES = {
  sm: 'gap-1.5 px-4 py-2 text-sm',
  md: 'gap-2 px-6 py-3 text-base',
  lg: 'gap-2.5 px-8 py-4 text-lg',
} satisfies Record<ButtonSize, string>;
