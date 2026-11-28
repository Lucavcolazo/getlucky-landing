export interface App {
  nombre: string;
  descripcion: string; // una línea
  precio: string; // ej: '$9.900 por mes'
  estado: 'próximamente' | 'disponible';
  link: string;
}

export const apps: App[] = []; // agregar la primera cuando esté lista
