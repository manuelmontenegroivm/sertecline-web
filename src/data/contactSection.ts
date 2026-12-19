export interface ContactSectionContent {
  eyebrow: string;
  heading: string;
  intro: string;
  /** Qué conviene tener a mano al escribir (V7: lista, antes una nota). */
  checklist: { lead: string; items: readonly string[] };
}

// Copy de la sección "Contacto" (home). Mismo patrón que faqSectionContent.ts,
// coverageSectionContent.ts y servicesSectionContent.ts: contenido editorial
// separado del NAP, que vive en src/data/contact.ts.
export const contactSectionContent: ContactSectionContent = {
  eyebrow: 'Hablemos',
  heading: '¿Necesitas ayuda con tu equipo?',
  intro: 'Cuéntanos qué equipo presenta el problema y revisaremos cómo ayudarte.',
  // V7: la nota «Ten a mano la marca, el modelo y una breve descripción de la
  // falla» se compone como lista —las mismas palabras— para que se lea de un
  // vistazo. Enlaza con la placa de marcas: marca y modelo son lo primero que
  // se pide.
  checklist: {
    lead: 'Ten a mano',
    items: ['La marca', 'El modelo', 'Una breve descripción de la falla'],
  },
} as const;
