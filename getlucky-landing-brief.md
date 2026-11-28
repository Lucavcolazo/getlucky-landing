# getLucky() — Brief de la landing

> Documento para Claude Code. Describe la landing base de getLucky(): identidad, estructura, textos finales, animaciones, detalles y deploy. Seguilo como fuente de verdad; donde algo no esté definido, elegí la opción más simple que respete la identidad.

---

## 1. Contexto

**getLucky()** es un proyecto unipersonal de Luca Colazo (desarrollador full stack, Argentina). Ofrece **microapps para negocios chicos**: herramientas simples que resuelven un problema concreto, se pagan por suscripción mensual y se usan desde el navegador. También hace **desarrollo de software a pedido**, que se presupuesta aparte.

- Todavía no hay apps lanzadas: la landing presenta la marca y junta contactos.
- Público: dueños de negocios chicos en Argentina. No son técnicos.
- Instagram: `@getlucky.dev`. Dominio: `getlucky.dev`.

**Objetivo de la página:** que un dueño de negocio entienda en 5 segundos qué es getLucky() y escriba por WhatsApp o Instagram.

---

## 2. Stack

- **Astro** (sitio estático, rápido, ideal para landing) + CSS propio con variables. Tailwind es opcional; si lo usás, mapeá los tokens de la sección 3 al theme.
- Sin backend. El contacto es por links directos (WhatsApp, mail, redes).
- Fuentes **self-hosted** con `@fontsource-variable/bricolage-grotesque` y `@fontsource/jetbrains-mono` (mejor performance que Google Fonts).
- Animaciones con CSS y, si hace falta, un script chico en vanilla JS. Sin librerías pesadas de animación.
- Tiene que poder deployarse igual en **Vercel o Netlify** sin cambios (output estático en `dist/`).

### Estructura sugerida

```
src/
  pages/
    index.astro
    404.astro
  components/
    Navbar.astro
    Hero.astro
    Problema.astro
    Manifiesto.astro
    ComoFunciona.astro
    Apps.astro          // preparada, oculta hasta lanzar la primera app
    AMedida.astro
    FAQ.astro
    Contacto.astro
    Footer.astro
    Wordmark.astro      // getLucky() reutilizable
  data/
    site.ts             // links, textos globales, flags
    faq.ts
    apps.ts
  styles/
    tokens.css
    global.css
public/
  favicon.svg
  og.png
```

Todos los links y datos de contacto viven en `src/data/site.ts` para cambiarlos en un solo lugar.

---

## 3. Identidad visual

La estética sale del Instagram de la marca y del portfolio de Luca (lucavcolazo.xyz): tipografía gruesa y apretada, comentarios de código como etiquetas, paleta cálida de hueso, crema, negro y naranja.

### Colores

```css
:root {
  --negro:          #141210;  /* fondo oscuro y texto principal sobre claro */
  --hueso:          #E6DCC8;  /* fondos secundarios, tarjetas sobre crema */
  --crema:          #F7F1E3;  /* fondo principal claro */
  --naranja:        #FF5A1F;  /* acento: paréntesis del logo, fondos llenos, detalles grandes */
  --naranja-texto:  #C2410C;  /* naranja para texto chico sobre crema */
  --naranja-hueso:  #9A3412;  /* naranja para texto chico sobre hueso */
  --texto-suave:    #3A352D;  /* texto secundario sobre claro */
  --apagado-claro:  #6B6458;  /* etiquetas y metadatos sobre claro */
  --apagado-oscuro: #A39C8F;  /* etiquetas y metadatos sobre negro */
  --texto-sobre-negro: #D8CFBE;
  --linea-clara:    #D4C8B0;
  --linea-oscura:   #3A352D;
}
```

**Reglas de contraste (obligatorias):**
- El naranja puro `#FF5A1F` solo va en texto grande (24px o más), en el logo o como fondo. Sobre crema o hueso, para texto chico usá `--naranja-texto` o `--naranja-hueso`.
- Sobre fondo naranja, el texto va siempre en `--negro`.
- Todo texto debe cumplir contraste 4.5:1 (3:1 si es 24px o más).

### Tipografía

| Rol | Fuente | Detalles |
|---|---|---|
| Títulos y logo | Bricolage Grotesque | peso 800, interletrado negativo (`-0.04em` en títulos grandes) |
| Cuerpo | Bricolage Grotesque | peso 400–500, `line-height: 1.45` |
| Detalles de código | JetBrains Mono | peso 400–500, para etiquetas `// así`, los `()` del logo y los snippets |

Escala (fluida con `clamp`):

```css
--fs-hero:   clamp(4rem, 13vw, 11.5rem);   /* getLucky() del hero */
--fs-h2:     clamp(2.5rem, 6.5vw, 5.5rem);
--fs-h3:     clamp(1.5rem, 3vw, 2.125rem);
--fs-lead:   clamp(1.25rem, 2.2vw, 1.75rem);
--fs-body:   1.125rem;
--fs-mono:   0.9375rem;
```

- Largo de línea del texto corrido: máximo ~65 caracteres.
- Todo en minúscula y oración normal. **Nunca** etiquetas en mayúsculas sostenidas.

### Logo (wordmark)

`getLucky()`: "getLucky" en Bricolage 800 y los `()` en JetBrains Mono 500 color `--naranja`, con interletrado apretado entre los paréntesis. Siempre con g minúscula y L mayúscula. Crear como componente `Wordmark.astro` con tamaños `sm | md | xl`.

Monograma para favicon: `g()` (g en Bricolage 800 negro, `()` en naranja) sobre círculo crema. Generar `favicon.svg` con eso.

### Trébol

Ícono secundario de la marca: cuatro círculos superpuestos con un tallo curvo. Usarlo **solo** en la sección Manifiesto y en la página 404. SVG de referencia:

```html
<svg viewBox="0 0 100 100" aria-hidden="true">
  <g fill="currentColor">
    <circle cx="50" cy="29" r="19"/><circle cx="71" cy="50" r="19"/>
    <circle cx="50" cy="71" r="19"/><circle cx="29" cy="50" r="19"/>
  </g>
  <path d="M58 58 Q72 78 66 96" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/>
</svg>
```

### Etiquetas de código

El recurso distintivo de la marca: pequeñas etiquetas en mono tipo comentario (`// faq`, `// contacto`) arriba de cada sección. Reglas:
- Una por sección, nunca más. Color `--apagado-*` o naranja según el fondo.
- Tienen que entenderse sin saber programar: son palabras comunes con `//` delante.
- No usar jerga técnica en ningún texto visible.

---

## 4. Voz y textos

- Habla **Luca, en primera persona del singular** ("escribime", "lo desarrollo"). Nunca "nosotros".
- Voseo argentino, cercano y directo.
- **Sin emojis** en ningún lado.
- Se habla de problemas del negocio, no de tecnología.
- "MD" (mensaje directo) en vez de "DM".
- Los textos de esta sección son finales: usalos tal cual.

---

## 5. Secciones

Ritmo de fondos de arriba a abajo: crema → hueso → naranja → crema → negro → crema → negro. Cada sección ocupa el ancho completo; el contenido va en un contenedor de máximo `1200px` con padding lateral `clamp(1.25rem, 5vw, 4rem)`. Alineación a la izquierda en toda la página.

### 5.1 Navbar

```
[getLucky()]                 cómo funciona   a medida   faq   [Escribime]
```

- Sticky arriba, fondo crema al 85% con `backdrop-filter: blur(12px)` y una línea inferior `--linea-clara` que aparece solo después de scrollear.
- Links a anclas de la página con scroll suave.
- Botón "Escribime" negro con texto crema, abre WhatsApp.
- Mobile (< 768px): logo + botón de menú (ícono de líneas, con `aria-label="Abrir menú"`). El menú abre a pantalla completa en crema, links grandes en Bricolage 800, y se cierra con Escape, con el botón o al tocar un link.

### 5.2 Hero (fondo crema)

```
// microapps para negocios

if (negocio)
getLucky()█

Microapps para negocios reales.
Herramientas simples que resuelven un problema concreto de tu negocio.
Se pagan por mes y se usan desde el navegador.

[Escribime por WhatsApp]   [Ver cómo funciona]

// primeras apps: próximamente
```

- `if (negocio)` en JetBrains Mono, tamaño ~40% del wordmark.
- `getLucky()` gigante (`--fs-hero`), es el elemento protagonista de toda la página.
- El bloque de texto debajo, en `--fs-lead` y `--texto-suave`, máximo ~40ch de ancho.
- Botón primario: fondo negro, texto crema. Secundario: borde negro 2px, fondo transparente, ancla a `#como-funciona`.
- La línea final `// primeras apps: próximamente` en mono, `--naranja-texto`.
- Altura mínima: `min-height: calc(100svh - altura navbar)`, contenido centrado verticalmente.

**Animación de carga (el único momento orquestado de la página):**
1. `if (negocio)` se escribe letra por letra (~45ms por carácter).
2. Aparece `getLucky` de golpe con un leve desplazamiento vertical (de 12px a 0, 400ms, `ease-out`).
3. Los `()` aparecen 150ms después.
4. Queda un cursor de bloque `█` en naranja parpadeando después de los paréntesis, 4 veces, y desaparece.
5. El texto y los botones entran juntos con fade de 300ms.

Duración total: menos de 2 segundos. Con `prefers-reduced-motion: reduce`, todo aparece directo sin animación. El texto completo tiene que estar en el HTML desde el inicio (la animación es solo visual, para SEO y lectores de pantalla).

### 5.3 Problema (fondo hueso)

Etiqueta: `// el problema`

Título: **¿Cuánto tiempo se te va en tareas repetitivas?**

Dos bloques lado a lado (apilados en mobile):

| antes (fondo crema) | después (fondo negro, texto crema) |
|---|---|
| Cuadernos, planillas y mensajes que se pierden entre el laburo de todos los días. | Una app simple que lo resuelve sola, mientras vos atendés tu negocio. |

La etiqueta "antes" en mono `--apagado-claro`, "después" en mono naranja.

### 5.4 Manifiesto (fondo naranja, texto negro)

Etiqueta: `// manifiesto`

```
[trébol]

if (negocio)
getLucky()

// traducido:
Si tenés un negocio, la suerte corre por mi cuenta.
```

- Misma composición que el hero pero en negro sobre naranja, más chica (`--fs-h2` aprox. para `getLucky()`).
- El trébol a la derecha en desktop (tamaño grande, ~240px), arriba en mobile.
- Única animación por scroll de la página: cuando la sección entra en pantalla, el trébol rota de -12° a 0° y escala de 0.9 a 1 (500ms). Usar `IntersectionObserver`, una sola vez.

### 5.5 Cómo funciona (fondo crema) — `id="como-funciona"`

Etiqueta: `// así funciona`

Título: **Simple de punta a punta.**

Tres pasos (es una secuencia real, por eso van numerados):

1. **Elegís la app que resuelve tu problema.**
2. **Te suscribís por mes. Sin instalar nada.**
3. **La usás desde el primer día.**

- En desktop, tres columnas; en mobile, una debajo de otra.
- Números en mono naranja grande (`01`, `02`, `03`). El paso 3 con fondo negro y texto crema, los otros con fondo hueso, como en el post de Instagram.

### 5.6 Apps (preparada, oculta)

- Componente listo que lee `src/data/apps.ts`. Si el array está vacío, la sección **no se renderiza**.
- Cada app: nombre, descripción de una línea, precio mensual, estado (`próximamente | disponible`) y link.
- Etiqueta: `// apps`. Título: **Las apps.**
- Diseño: lista vertical con filas grandes, separadas por líneas (no tarjetas idénticas en grilla).

```ts
// src/data/apps.ts
export const apps: App[] = []; // agregar la primera cuando esté lista
```

### 5.7 A medida (fondo negro, texto crema) — `id="a-medida"`

Etiqueta: `// a medida`

Título: **¿Necesitás algo que no está en la lista?**

Texto: Además de las microapps, desarrollo software a pedido para tu negocio. Me contás qué necesitás y te paso un presupuesto.

Botón: **Contame tu idea** (fondo naranja, texto negro, abre WhatsApp con mensaje precargado: "Hola, tengo una idea para mi negocio").

### 5.8 FAQ (fondo crema) — `id="faq"`

Etiqueta: `// faq`

Título: **Preguntas frecuentes.**

Acordeón accesible (usar `<details>`/`<summary>` o botones con `aria-expanded`). Solo una abierta a la vez es opcional; las dos formas están bien. Apertura con transición de altura suave (200ms) y el ícono `+` que rota a `×`.

Contenido desde `src/data/faq.ts`:

1. **¿Hacés software aparte de las apps?**
   Sí. Si tu negocio necesita algo puntual, lo desarrollo a medida.
2. **¿Cómo se paga?**
   Las microapps son por suscripción mensual. Los desarrollos a pedido se presupuestan aparte.
3. **¿Tengo que instalar algo?**
   No. Las apps se usan desde el navegador, en la compu o en el celular.
4. **¿Cuándo salen las primeras apps?**
   Muy pronto. Si querés ser de los primeros en probarlas, escribime por MD.

### 5.9 Contacto (fondo negro, texto crema) — `id="contacto"`

Etiqueta: `// contacto`

Título gigante: **Escribime.**

Texto: Contame qué te come tiempo en tu negocio y vemos si una app lo resuelve.

Lista de canales, cada uno una fila grande clickeable con el nombre en mono `--apagado-oscuro` y el valor en Bricolage 700:

| canal | valor | link |
|---|---|---|
| whatsapp | [TU_NUMERO] | `https://wa.me/[TU_NUMERO]` |
| mail | [TU_EMAIL] | `mailto:[TU_EMAIL]` |
| instagram | @getlucky.dev | `https://instagram.com/getlucky.dev` |
| github | Lucavcolazo | `https://github.com/Lucavcolazo` |
| linkedin | in/lucavcolazo | `https://www.linkedin.com/in/lucavcolazo/` |

- Hover: la fila cambia el valor a naranja y aparece una flecha `↗` a la derecha.
- Links externos con `target="_blank" rel="noopener"`.
- `[TU_NUMERO]` y `[TU_EMAIL]` son placeholders: dejalos en `site.ts` marcados con `TODO` para que Luca los complete.

### 5.10 Footer (fondo negro, continúa del contacto)

```
getLucky()                                   if (negocio) getLucky()
─────────────────────────────────────────────────────────────────────
© 2026 getLucky()   hecho por Luca Colazo        instagram  github  linkedin
```

"Luca Colazo" linkea a `https://lucavcolazo.xyz`. Línea divisoria `--linea-oscura`.

---

## 6. Detalles que suman

Sin modo dev. Estos son los detalles chicos que le dan personalidad:

- **Selección de texto:** `::selection` con fondo naranja y texto negro.
- **Foco visible:** outline de 3px naranja con offset de 3px en todos los elementos interactivos.
- **Cursor del hero:** el cursor `█` parpadeante solo en la animación inicial (ver 5.2).
- **Botones:** al hacer hover se desplazan 2px hacia arriba y aparece una sombra dura sin blur (`4px 4px 0 var(--negro)` o en naranja según el fondo). Nada de sombras difusas.
- **Título de la pestaña:** `getLucky() | Microapps para negocios`. Cuando el usuario cambia de pestaña, el título pasa a `// volvé, te espero` y vuelve al original al regresar.
- **Página 404:** fondo crema, trébol grande, título **// 404: acá no hay suerte.** y botón **Volver al inicio**.
- **Consola del navegador:** un `console.log` con el wordmark en ASCII y "¿Sos dev? Escribime, capaz armamos algo juntos." Detalle para curiosos.

**Evitar** (para que no parezca una plantilla):
- Fade-and-slide en cada sección al scrollear. Solo hay dos momentos animados: la carga del hero y el trébol del manifiesto.
- Tarjetas idénticas con sombra gris suave y el mismo border-radius en todo.
- Degradados decorativos.
- Etiquetas en MAYÚSCULAS.
- Números en elementos que no son una secuencia (solo "cómo funciona" lleva números).

Radios de borde: `24px` en bloques grandes, `12px` en botones, `999px` en nada (no usar pills).

---

## 7. Responsive y accesibilidad

- Mobile first. Probar en 360px, 390px, 768px, 1024px y 1440px.
- Nada se desborda horizontalmente; el wordmark del hero escala con `clamp`.
- HTML semántico: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`. Un solo `h1` (el `getLucky()` del hero, con el texto completo "if (negocio) getLucky()" accesible).
- Áreas táctiles de 44px mínimo.
- `prefers-reduced-motion` desactiva todas las animaciones.
- `lang="es-AR"`.

---

## 8. SEO y metadatos

- `<title>`: getLucky() | Microapps para negocios
- `description`: Microapps simples para negocios, por suscripción mensual. Herramientas que resuelven un problema concreto y se usan desde el navegador.
- Open Graph y Twitter card con `og.png` de 1200×630: fondo crema, `if (negocio)` en mono y `getLucky()` grande con los paréntesis naranjas, `getlucky.dev` abajo a la izquierda. Generala como SVG y exportala a PNG, o armá una ruta que la genere en build.
- `favicon.svg` con el monograma `g()` y `apple-touch-icon.png` de 180×180.
- `theme-color`: `#F7F1E3`.
- `sitemap` con `@astrojs/sitemap` y `robots.txt`.

---

## 9. Performance

- Lighthouse 95+ en las cuatro categorías.
- Fuentes con `font-display: swap` y preload de Bricolage (solo subset latin).
- Cero JS en el cliente salvo: animación del hero, menú mobile, acordeón (si no usás `<details>`), observer del trébol y el cambio de título. Todo en scripts chicos inline o islands de Astro.
- Sin imágenes pesadas: todo es tipografía y SVG.

---

## 10. Deploy

Funciona igual en las dos plataformas (sitio estático, `npm run build` → `dist/`).

**Vercel:** importar el repo, framework preset Astro, sin configuración extra.

**Netlify:** build command `npm run build`, publish directory `dist`. Agregar `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

**Dominio `getlucky.dev`:** los dominios `.dev` exigen HTTPS (están en la lista HSTS preload). Vercel y Netlify emiten el certificado automáticamente al conectar el dominio, así que no hay que configurar nada más.

---

## 11. Checklist de terminado

- [ ] Las 9 secciones visibles (Apps oculta mientras `apps.ts` esté vacío) con los textos exactos de la sección 5.
- [ ] Animación del hero según 5.2, menos de 2 segundos, y desactivada con reduced motion.
- [ ] Navbar sticky con menú mobile accesible.
- [ ] FAQ como acordeón accesible con teclado.
- [ ] Todos los links de contacto salen de `site.ts`; placeholders marcados con `TODO`.
- [ ] Contraste verificado en todas las combinaciones de color.
- [ ] Sin emojis, sin mayúsculas sostenidas, sin "nosotros".
- [ ] 404 personalizada, favicon, OG image y metadatos.
- [ ] Responsive sin scroll horizontal de 360px a 1440px.
- [ ] Build estático que deploya en Vercel y en Netlify.

---

## 12. Prompt sugerido para arrancar en Claude Code

```
Leé getlucky-landing-brief.md completo. Armá la landing en Astro siguiendo
el brief al pie de la letra: tokens de color y tipografía de la sección 3,
textos exactos de la sección 5 y solo las dos animaciones definidas.
Empezá por tokens.css, Wordmark y el Hero con su animación; mostrame eso
antes de seguir con el resto de las secciones.
```
