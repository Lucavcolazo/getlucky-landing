export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const faq: Pregunta[] = [
  {
    pregunta: '¿Hacés software aparte de las apps?',
    respuesta: 'Sí. Si tu negocio necesita algo puntual, lo desarrollo a medida.',
  },
  {
    pregunta: '¿Cómo se paga?',
    respuesta:
      'Las microapps son por suscripción mensual. Los desarrollos a pedido se presupuestan aparte.',
  },
  {
    pregunta: '¿Tengo que instalar algo?',
    respuesta: 'No. Las apps se usan desde el navegador, en la compu o en el celular.',
  },
  {
    pregunta: '¿Cuándo salen las primeras apps?',
    respuesta: 'Muy pronto. Si querés ser de los primeros en probarlas, escribime por MD.',
  },
];
