// Genera public/og.png, public/favicon.svg y public/apple-touch-icon.png
// con las fuentes reales de la marca (texto convertido a trazos).
// Uso: npm run og
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const font = (p) => readFile(require.resolve(p));

const fonts = [
  { name: 'Bricolage', data: await font('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'), weight: 800 },
  { name: 'JetBrains', data: await font('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'), weight: 500 },
];

const C = { negro: '#141210', crema: '#F7F1E3', naranja: '#FF5A1F', suave: '#3A352D' };

// mini helper para no escribir el árbol de satori a mano
const h = (type, style, ...children) => ({ type, props: { style, children: children.length <= 1 ? children[0] : children } });

const wordmark = (size, color = C.negro) =>
  h('div', { display: 'flex', alignItems: 'baseline', lineHeight: 1 },
    h('span', { fontFamily: 'Bricolage', fontWeight: 800, fontSize: size, letterSpacing: -0.055 * size, color }, 'getLucky'),
    h('span', { fontFamily: 'JetBrains', fontWeight: 500, fontSize: size, letterSpacing: -0.2 * size, color: C.naranja, marginLeft: -0.02 * size }, '()'),
  );

// ---- OG 1200x630 ----
const og = h('div', { position: 'relative', width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: C.crema, padding: '64px 80px' },
  h('div', { fontFamily: 'JetBrains', fontSize: 26, color: '#6B6458', flexShrink: 0 }, '// microapps para negocios'),
  h('div', { display: 'flex', flexDirection: 'column', flexShrink: 0, marginTop: 70 },
    h('div', { fontFamily: 'JetBrains', fontSize: 72, color: C.suave, letterSpacing: -1.5, marginBottom: 4, marginLeft: 6 }, 'if (negocio)'),
    wordmark(200),
  ),
  // abajo a la izquierda, fijo (usuario de Instagram)
  h('div', { position: 'absolute', left: 80, top: 540, fontFamily: 'JetBrains', fontSize: 28, color: C.negro }, '@getlucky.dev'),
);

const ogSvg = await satori(og, { width: 1200, height: 630, fonts });
await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile('public/og.png');

// ---- monograma g() ----
const monogram = (size, pad) =>
  h('div', { width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.crema, borderRadius: size / 2 },
    h('div', { display: 'flex', alignItems: 'baseline', lineHeight: 1, marginTop: -size * 0.07, marginLeft: -size * 0.02 },
      h('span', { fontFamily: 'Bricolage', fontWeight: 800, fontSize: size * pad, color: C.negro }, 'g'),
      h('span', { fontFamily: 'JetBrains', fontWeight: 500, fontSize: size * pad, letterSpacing: -0.2 * size * pad, color: C.naranja, marginLeft: -size * 0.05 }, '()'),
    ),
  );

const favSvg = await satori(monogram(64, 0.56), { width: 64, height: 64, fonts });
await writeFile('public/favicon.svg', favSvg);

// apple-touch-icon: fondo cuadrado (iOS redondea las esquinas solo)
const appleNode = h('div', { width: 180, height: 180, display: 'flex', background: C.crema }, monogram(180, 0.56));
const appleSvg = await satori(appleNode, { width: 180, height: 180, fonts });
await sharp(Buffer.from(appleSvg)).png().toFile('public/apple-touch-icon.png');

console.log('og.png, favicon.svg y apple-touch-icon.png generados en public/');
