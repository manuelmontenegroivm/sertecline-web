import { technicianAccreditations } from './accreditations';

/**
 * Copy del archivo fotográfico de home (Signature V6). El texto vive aquí;
 * sections/Archive.astro decide la composición: una galería editorial donde
 * cada pieza —fotografía o video real— lleva su texto.
 *
 * REGLAS DE VERACIDAD (no son estilo):
 * - Todo el material es real (`componentes/`). No hay imágenes ni video
 *   generados con IA. Cada pieza muestra un equipo DISTINTO.
 * - La galería presenta servicios, no un proceso de reparación. Solo la
 *   última pieza es un trabajo: el "antes" del caso publicado, rotulado.
 * - Las frases reutilizan lo validado: services.ts, hero.ts y
 *   accreditations.ts (atribuida a la persona, rótulo literal importado).
 * - `credit` describe solo lo que se ve en la pieza que Archive.astro le
 *   asigna (ver `media` allí): si cambia la pieza, cambia el crédito.
 */
export interface StoryScene {
  id: string;
  heading: string;
  body: string;
  /** Qué se ve, sin afirmar dónde, cuándo ni qué se reparó. */
  credit: string;
}

export const homeStoryContent = {
  heading: 'Cocinas y lavadoras en detalle',
  note: 'Cada foto o video muestra un equipo distinto del archivo de Sertecline.',
  skipLabel: 'Saltar al trabajo publicado',
  beforeChip: 'Antes · caso publicado',
  resultLinkLabel: 'Comparar antes y después',
  scenes: [
    {
      id: 'escena-gas',
      heading: 'Calefones y cocinas a gas',
      body: `Visitas a domicilio de un técnico con acreditación personal como ${technicianAccreditations[0].toLowerCase()}.`,
      credit: 'Encimera a gas, horno y campana.',
    },
    {
      id: 'escena-instalacion',
      heading: 'Instalación y revisión',
      body: 'Instalación de calefones y revisión de equipos de línea blanca, según el tipo de equipo.',
      credit: 'Conexión de gas y cocina instalada en una sola toma.',
    },
    {
      id: 'escena-cocinas',
      heading: 'Cocinas, encimeras y hornos',
      body: 'Diagnóstico y reparación de fallas comunes, con visita técnica a domicilio.',
      credit: 'Encimera a gas de cinco quemadores.',
    },
    {
      id: 'escena-resultado',
      heading: 'La cuba antes de la limpieza',
      body: 'Compara los residuos que se ven en la cuba con la misma pieza después de la limpieza.',
      credit: 'Vista interior de la cuba de la lavadora.',
    },
  ] satisfies StoryScene[],
} as const;
