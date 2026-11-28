# getLucky() — landing

Astro estático. Fuente de verdad del diseño y los textos: `getlucky-landing-brief.md`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # sale en dist/
npm run og       # regenera og.png, favicon.svg y apple-touch-icon.png
```

## Pendientes

- `src/data/site.ts`: `SITE_URL` es la URL pública (hoy `https://getlucky-landing.netlify.app`). Al comprar `getlucky.dev`, cambiar solo esa línea y correr `npm run build`.

- `src/data/site.ts`: el contacto es solo por MD de Instagram (`ig.me/m/getlucky.dev`).
- `src/data/apps.ts`: cuando haya una app, agregarla al array y la sección "Las apps" aparece sola.

## Deploy

- **Vercel:** importar el repo, preset Astro.
- **Netlify:** ya está `netlify.toml` (build `npm run build`, publish `dist`).
