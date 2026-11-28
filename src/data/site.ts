// Todos los links y datos de contacto viven acá. Cambialos en un solo lugar.

// URL pública del sitio. Se usa en canonical, og:url, og:image, twitter:image,
// sitemap y robots.txt. Cuando esté el dominio propio, cambiar solo esta línea.
export const SITE_URL = 'https://getlucky-landing.netlify.app';

const INSTAGRAM_USUARIO = 'getlucky.dev';

export const site = {
  nombre: 'getLucky()',
  url: SITE_URL,
  titulo: 'getLucky() | Microapps para negocios',
  tituloAusente: '// volvé, te espero',
  descripcion:
    'Microapps simples para negocios, por suscripción mensual. Herramientas que resuelven un problema concreto y se usan desde el navegador.',
  autor: { nombre: 'Luca Colazo', url: 'https://lucavcolazo.xyz' },

  // Único canal de contacto: MD de Instagram.
  // ig.me/m/ abre directo el chat (app o web); si no hay sesión, cae al perfil.
  md: `https://ig.me/m/${INSTAGRAM_USUARIO}`,

  redes: {
    instagram: { valor: `@${INSTAGRAM_USUARIO}`, link: `https://www.instagram.com/${INSTAGRAM_USUARIO}/` },
    github: { valor: 'Lucavcolazo', link: 'https://github.com/Lucavcolazo' },
    linkedin: { valor: 'in/lucavcolazo', link: 'https://www.linkedin.com/in/lucavcolazo/' },
  },
} as const;

export const navLinks = [
  { label: 'cómo funciona', href: '#como-funciona', icono: 'engranaje' },
  { label: 'a medida', href: '#a-medida', icono: 'lapiz' },
  { label: 'faq', href: '#faq', icono: 'pregunta' },
] as const;

export const canales = [
  { canal: 'instagram', valor: site.redes.instagram.valor, link: site.md },
  { canal: 'github', ...site.redes.github },
  { canal: 'linkedin', ...site.redes.linkedin },
] as const;
