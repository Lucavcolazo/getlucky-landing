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
    respuesta: 'Las apps se compran con un pago único. Los desarrollos a pedido se presupuestan aparte.',
  },
  {
    pregunta: '¿Tengo que instalar algo?',
    respuesta: 'No. Las apps se usan desde el navegador, en la compu o en el celular.',
  },
  {
    pregunta: '¿Dónde quedan mis datos?',
    respuesta: 'En tu dispositivo. Nadie más los ve, ni siquiera yo.',
  },
  {
    pregunta: '¿Puedo usarla en la compu y en el celular?',
    respuesta:
      'Sí, pero los datos no se pasan solos entre dispositivos. Podés exportarlos e importarlos con un archivo.',
  },
  {
    pregunta: '¿Qué pasa si cambio de celular?',
    respuesta: 'Exportás tu respaldo antes y lo cargás en el nuevo.',
  },
  {
    pregunta: '¿Cuándo salen las primeras apps?',
    respuesta: 'Muy pronto. Si querés ser de los primeros en probarlas, escribime por MD.',
  },
];
