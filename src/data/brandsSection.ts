/** Las marcas y su orden se declaran únicamente en brands.ts. */
export const brandsSectionContent = {
  heading: 'Marcas que atendemos',
  intro:
    'Servicio técnico independiente. La atención depende del modelo y del trabajo que necesites.',
  instruction: 'Elige tu marca y usa el botón bajo los logos para incluirla en el mensaje.',
  prompt: 'Al escribirnos, agrega el modelo y cuéntanos qué ocurre.',
  disclaimer:
    'Sertecline no es servicio oficial ni autorizado de estas marcas, ni está afiliado a sus fabricantes.',
  cta: 'Consultar por WhatsApp',
  message: 'Hola, quiero consultar por mi equipo.',
  messageFor: (name: string) => `Hola, quiero consultar por mi equipo ${name}.`,
} as const;
