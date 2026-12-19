/**
 * Copy de la sección «Del diagnóstico al resultado» de home (Signature V6.1).
 *
 * Narrativa en tres tiempos sobre UN equipo real, con dos fotografías reales:
 *   1. Revisión     → P01: la encimera a gas sin su cubierta, quemadores
 *                     encendidos. Con el scroll aparecen marcadores sobre
 *                     piezas que se VEN en la imagen.
 *   2. Intervención → la misma fotografía, con todas las piezas señaladas.
 *   3. Resultado    → P02: la encimera con su cubierta puesta y los cinco
 *                     quemadores encendidos.
 *
 * RELACIÓN ENTRE LAS DOS FOTOGRAFÍAS. Hasta V6 el catálogo trataba P01 y P02
 * como «grupo D, secuencia sin confirmar» y no las mostraba juntas. En el
 * encargo de V6.1 el propietario pidió expresamente mostrar «la cocina
 * abierta» y luego «la cocina ya reparada, utilizando la fotografía real
 * disponible del resultado final»: esa indicación es la confirmación que
 * faltaba. Si alguna vez se determina que no son el mismo equipo, esta
 * sección debe volver a una sola fotografía.
 *
 * Reglas que siguen vigentes:
 * - Los textos de las piezas describen solo lo visible y la función general
 *   de cada una. No diagnostican la falla de este equipo ni dicen qué pieza
 *   se reparó o se cambió.
 * - `x`, `y` = punto sobre la pieza en fracciones del cuadro (1280×720),
 *   verificado sobre la foto con grilla (artifacts/signature-v5-3/audit).
 * - `tagX`, `tagY` = ancla de la ficha/rótulo, sobre zonas despejadas del
 *   mesón; `tagAlign` = de qué lado del ancla crece.
 * - El texto comercial reutiliza frases validadas (services.ts, hero.ts). El
 *   antiguo titular («Diagnóstico y reparación de fallas comunes») se conserva
 *   íntegro como antetítulo.
 */

export interface DiagnosisPart {
  label: string;
  text: string;
  x: number;
  y: number;
  tagX: number;
  tagY: number;
  tagAlign: 'start' | 'end';
}

export interface DiagnosisPhase {
  id: 'revision' | 'intervencion' | 'resultado';
  /** Nombre corto del tiempo (rótulo y avance). */
  label: string;
  heading: string;
  text: string;
}

export interface DiagnosisContent {
  eyebrow: string;
  heading: string;
  body: string;
  /** Rótulos sobre cada fotografía. */
  beforeChip: string;
  afterChip: string;
  phases: readonly [DiagnosisPhase, DiagnosisPhase, DiagnosisPhase];
  parts: readonly DiagnosisPart[];
  servicesLinkLabel: string;
}

export const diagnosisContent: DiagnosisContent = {
  eyebrow: 'Diagnóstico y reparación de fallas comunes',
  heading: 'Del diagnóstico al resultado',
  body: 'Así se ve una encimera a gas por dentro. Sigue la revisión de sus componentes y compara el equipo abierto con el resultado final.',
  beforeChip: 'Equipo abierto',
  afterChip: 'Resultado',
  phases: [
    {
      id: 'revision',
      label: 'Revisión',
      heading: 'La encimera, sin su cubierta',
      text: 'Sin la cubierta, el mecanismo completo queda a la vista: quemadores, cañerías, cableado y válvulas.',
    },
    {
      id: 'intervencion',
      label: 'Intervención',
      heading: 'Se trabaja sobre el equipo abierto',
      text: 'Con el mecanismo a la vista, la revisión avanza pieza por pieza.',
    },
    {
      id: 'resultado',
      label: 'Resultado',
      heading: 'La encimera, lista',
      text: 'El mismo equipo con su cubierta puesta y los cinco quemadores encendidos.',
    },
  ],
  parts: [
    {
      label: 'Quemadores',
      text: 'Cinco quemadores encendidos. El central es de mayor tamaño que los otros cuatro.',
      x: 0.462,
      y: 0.355,
      tagX: 0.3,
      tagY: 0.075,
      tagAlign: 'start',
    },
    {
      label: 'Cañerías de gas',
      text: 'Tubos metálicos que van desde la zona de las válvulas hasta cada quemador.',
      x: 0.707,
      y: 0.385,
      tagX: 0.64,
      tagY: 0.075,
      tagAlign: 'start',
    },
    {
      label: 'Válvulas y perillas',
      text: 'Una fila de válvulas al frente, cada una con el vástago de su perilla.',
      x: 0.45,
      y: 0.75,
      tagX: 0.2,
      tagY: 0.94,
      tagAlign: 'start',
    },
    {
      label: 'Óxido en la carcasa',
      text: 'La carcasa muestra óxido y residuos acumulados en los bordes.',
      x: 0.86,
      y: 0.55,
      tagX: 0.975,
      tagY: 0.94,
      tagAlign: 'end',
    },
  ],
  servicesLinkLabel: 'Ver los servicios',
};
