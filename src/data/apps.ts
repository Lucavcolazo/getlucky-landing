export type TipoCobro = 'unico' | 'mensual';

export interface App {
  nombre: string;
  descripcion: string; // una línea
  precio: number; // en pesos, sin formato: 14900
  tipo: TipoCobro; // 'unico' = pago único; 'mensual' = suscripción (a futuro)
  estado: 'próximamente' | 'disponible';
  link: string;
}

// Agregar la primera cuando esté lista. Mientras el array esté vacío, la sección no se muestra.
// Ejemplo: { nombre: 'Presupuestos', descripcion: '…', precio: 14900, tipo: 'unico', estado: 'disponible', link: 'https://…' }
export const apps: App[] = [];

const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

/** '$ 14.900 · pago único' o '$ 9.900/mes', según el tipo de cobro. */
export const precioApp = (app: Pick<App, 'precio' | 'tipo'>) =>
  app.tipo === 'mensual' ? `${pesos.format(app.precio)}/mes` : `${pesos.format(app.precio)} · pago único`;
