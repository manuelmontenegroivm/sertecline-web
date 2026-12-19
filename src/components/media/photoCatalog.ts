/**
 * Catálogo de fotografías reales publicadas (Signature V3) — única fuente de
 * verdad de QUÉ imagen se usa DÓNDE, con su texto alternativo y su pie.
 *
 * Origen: componentes/ (carpeta externa al repositorio, solo lectura). Las
 * fotos son copias byte a byte (sin EXIF/XMP/IPTC); los dos cuadros de video
 * se extrajeron sin escalar. Inventario completo y motivos de cada archivo no
 * usado: artifacts/signature-v3/inventory/matriz.md.
 *
 * REGLAS DE VERACIDAD
 * - Los pies describen solo lo que se ve: no dicen dónde, cuándo ni a quién, no
 *   diagnostican fallas y no afirman qué se reparó.
 * - V6.2: el propietario confirmó dos parejas adicionales del mismo trabajo:
 *   P01/P02 (encimera) y P16/P15 (tambor). Comparaciones de archivo, sin crear
 *   casos, diagnósticos ni datos técnicos no confirmados.
 * - P01 (encimera abierta) y P02 (encimera de vidrio) son el mismo equipo,
 *   abierto y con su cubierta puesta. Hasta V6 esa relación estaba «sin
 *   confirmar» y nunca compartían página; en el encargo de V6.1 el
 *   propietario pidió mostrarlas como proceso y resultado, y así aparecen en
 *   home («Del diagnóstico al resultado», ver src/data/diagnosis.ts). Es el
 *   mismo par reutilizado en Trabajos reales desde V6.2.
 * - P15 y P16 (tambor de lavadora fuera del equipo) se publican desde V6.1
 *   como fotografías de ARCHIVO, cada una con un pie que describe solo lo que
 *   se ve. NO son un caso publicado y no usan el comparador ni rótulos de
 *   antes/después hasta V6.1. V6.2 confirma la pareja y reutiliza el comparador;
 *   no añade servicio, comuna, fecha ni una ficha de caso.
 * - Sigue sin publicarse P10 (cuba con dominante verde, par B sin datos).
 */
import type { ImageMetadata } from 'astro';
import type { TechIconName } from '../ui/techIconNames';
import encimeraAbierta from '../../assets/images/home/encimera-abierta.jpg';
import encimeraVidrio from '../../assets/images/home/encimera-vidrio.jpg';
import encimeraAcero from '../../assets/images/home/encimera-acero.jpg';
import encimeraEncendida from '../../assets/images/home/encimera-encendida.jpg';
import cocinaDomicilio from '../../assets/images/home/cocina-domicilio.jpg';
import cocinaInstalada from '../../assets/images/home/cocina-instalada.png';
import conexionGas from '../../assets/images/home/conexion-gas.png';
import cubaResiduos from '../../assets/images/home/cuba-residuos.jpg';
import tamborOxido from '../../assets/images/home/tambor-oxido.jpg';
import tamborLimpio from '../../assets/images/home/tambor-limpio.jpg';

export interface CatalogPhoto {
  /** ID del inventario (P01–P16, V2@segundo). */
  ref: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export const PHOTOS = {
  encimeraAbierta: {
    ref: 'P01',
    src: encimeraAbierta,
    alt: 'Encimera a gas sin su cubierta: cinco quemadores encendidos, cañerías de gas, cableado, válvulas con sus perillas y óxido en la carcasa.',
    caption: 'Encimera a gas sin su cubierta, con los quemadores encendidos.',
  },
  encimeraVidrio: {
    ref: 'P02',
    src: encimeraVidrio,
    alt: 'Encimera a gas de vidrio negro con cinco quemadores encendidos y parrillas de fierro fundido.',
    caption: 'Encimera a gas de vidrio con sus cinco quemadores encendidos.',
  },
  encimeraAcero: {
    ref: 'P07',
    src: encimeraAcero,
    alt: 'Encimera a gas de cinco quemadores con parrillas de fierro, sobre una cubierta de granito oscuro.',
    caption: 'Encimera a gas de cinco quemadores, parrillas de fierro.',
  },
  encimeraEncendida: {
    ref: 'P05',
    src: encimeraEncendida,
    alt: 'Encimera a gas de vidrio negro vista desde arriba, con sus cinco quemadores encendidos.',
    caption: 'Vista cenital: cinco quemadores encendidos.',
  },
  cocinaDomicilio: {
    ref: 'P03',
    src: cocinaDomicilio,
    alt: 'Cocina doméstica con encimera a gas, horno empotrado y campana.',
    caption: 'Cocina doméstica: encimera, horno y campana.',
  },
  cocinaInstalada: {
    ref: 'V2 · 0:37',
    src: cocinaInstalada,
    alt: 'Cocina a gas con sus cinco quemadores encendidos y una etiqueta de eficiencia energética en la puerta del horno.',
    caption: 'Cocina a gas con sus cinco quemadores encendidos. Cuadro de video.',
  },
  conexionGas: {
    ref: 'V2 · 0:29',
    src: conexionGas,
    alt: 'Conexión de gas de una cocina en una pared de cerámica: cañería, llave de paso amarilla y flexible metálico.',
    caption: 'Conexión de gas: llave de paso y flexible. Cuadro de video.',
  },
  cubaResiduos: {
    ref: 'P09',
    src: cubaResiduos,
    alt: 'Interior de la cuba de una lavadora de carga superior, con anillos de residuos y suciedad acumulada.',
    caption: 'Cuba de una lavadora con residuos acumulados.',
  },
  tamborOxido: {
    ref: 'P16',
    src: tamborOxido,
    alt: 'Tambor de acero de una lavadora, fuera del equipo y apoyado en el suelo, con óxido y sarro en su superficie.',
    caption: 'Tambor de una lavadora, fuera del equipo, con óxido y sarro.',
  },
  tamborLimpio: {
    ref: 'P15',
    src: tamborLimpio,
    alt: 'Tambor de acero inoxidable de una lavadora, fuera del equipo y apoyado en el suelo mojado, junto a una manguera.',
    caption: 'Tambor de acero de una lavadora, fuera del equipo.',
  },
} satisfies Record<string, CatalogPhoto>;

export type PhotoKey = keyof typeof PHOTOS;

/** Confirmación del propietario en el brief V6.2; nunca interviene en el contador de casos. */
export const ARCHIVE_COMPARISONS = [
  {
    title: 'Tambor de lavadora',
    before: 'tamborOxido',
    after: 'tamborLimpio',
    caption:
      'El mismo tambor, antes y después. Las fotografías tienen encuadres distintos; puedes verlas completas.',
  },
  {
    title: 'Encimera a gas',
    before: 'encimeraAbierta',
    after: 'encimeraVidrio',
    caption:
      'La misma encimera, abierta y terminada. Los encuadres y proporciones son distintos; puedes ver las fotografías completas.',
  },
] as const satisfies readonly {
  title: string;
  before: PhotoKey;
  after: PhotoKey;
  caption: string;
}[];

export interface ServiceMedia {
  /** Ícono técnico del equipo (siempre). */
  icon: TechIconName;
  /** Fotografía principal de la ficha; sin ella, el hero es un dibujo técnico. */
  hero?: PhotoKey;
  gallery: readonly PhotoKey[];
}

// Por ficha publicada. Sin foto real del equipo, la ficha no inventa una:
// usa el dibujo técnico del equipo y su contenido verificado.
export const SERVICE_MEDIA: Record<string, ServiceMedia> = {
  'reparacion-cocinas': {
    icon: 'cocina',
    hero: 'encimeraVidrio',
    gallery: [
      'encimeraAcero',
      'cocinaInstalada',
      'encimeraEncendida',
      'conexionGas',
      'cocinaDomicilio',
    ],
  },
  'limpieza-lavadoras': {
    icon: 'mantencion',
    hero: 'cubaResiduos',
    gallery: ['tamborOxido', 'tamborLimpio'],
  },
  'reparacion-lavadoras': { icon: 'lavadora-frontal', gallery: [] },
  'reparacion-calefones': { icon: 'calefon', gallery: [] },
  'reparacion-secadoras': { icon: 'secadora', gallery: [] },
  'reparacion-lavavajillas': { icon: 'lavavajillas', gallery: [] },
};

export const getServiceMedia = (serviceId: string): ServiceMedia =>
  SERVICE_MEDIA[serviceId] ?? { icon: 'reparacion', gallery: [] };

/** Archivo fotográfico de /trabajos (sin P01: vive solo en home). */
export const ARCHIVE: readonly PhotoKey[] = [
  'encimeraVidrio',
  'cubaResiduos',
  'encimeraAcero',
  'tamborOxido',
  'conexionGas',
  'cocinaInstalada',
  'encimeraEncendida',
  'cocinaDomicilio',
  'tamborLimpio',
];

/**
 * Evidencia de archivo que acompaña al caso publicado en home (V6.1): trabajo
 * real con lavadoras, fuera del caso. Fotografías sueltas, no un par.
 */
export const WORK_EVIDENCE: readonly PhotoKey[] = ['tamborOxido', 'tamborLimpio', 'cubaResiduos'];
