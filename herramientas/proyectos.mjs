// Herramientas para los proyectos de domina-html (submódulo proyectos/ -> domina-html-proyectos):
//   node herramientas/proyectos.mjs inicial [carpeta]    genera inicial/ a partir de final/
//   node herramientas/proyectos.mjs capturas [carpeta]   toma captura.png de final/index.html con Edge headless
//   node herramientas/proyectos.mjs verificar [carpeta]  valida paso 0..N y que final/ pasa todas las comprobaciones
//   node herramientas/proyectos.mjs paquetes             genera proyecto-inicial.zip, proyecto-final.zip y demo/ en dist/proyectos/<slug>/

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync, rmSync, cpSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { deflateRawSync, crc32 } from 'node:zlib';
import { analizar, archivoEnPaso } from '../src/lib/pasos-proyecto.mjs';

const RAIZ = join(import.meta.dirname, '..');
const PROYECTOS = join(RAIZ, 'proyectos');
const SITIO_WEB = 'https://domina-html.pages.dev';
const DEMOS_WEB = 'https://domina-html-proyectos.pages.dev';

const slugDe = (carpeta) => carpeta.replace(/^\d+-/, '');

function carpetas(pedida) {
  if (pedida) return [pedida];
  if (!existsSync(PROYECTOS)) return [];
  return readdirSync(PROYECTOS)
    .filter((c) => /^\d{2}-/.test(c) && existsSync(join(PROYECTOS, c, 'final', 'index.html')))
    .sort();
}

function archivos(dir) {
  const salida = [];
  const recorrer = (d) => {
    for (const nombre of readdirSync(d)) {
      const ruta = join(d, nombre);
      if (statSync(ruta).isDirectory()) recorrer(ruta);
      else salida.push(relative(dir, ruta).split(sep).join('/'));
    }
  };
  recorrer(dir);
  return salida.sort();
}

const LEEME_INICIAL = (titulo, slug, carpeta) => `# ${titulo} · Proyecto inicial

El archivo de estilos (\`estilos.css\`) y los recursos visuales ya vienen preparados para que te concentres 100% en **HTML5 puro**.

1. Abre \`index.html\` en tu editor y busca los comentarios \`<!-- PASO n: ... -->\`.
2. Sigue la guía paso a paso en: ${SITIO_WEB}/proyectos/${slug}
3. Abre \`index.html\` en tu navegador (doble clic o Live Server) para ir comprobando cada cambio.

Resultado final de referencia: ${DEMOS_WEB}/${carpeta}/final/
`;

const LEEME_ARREGLAR = (titulo, slug, carpeta) => `# ${titulo} · Proyecto inicial para auditar y reparar

Este \`index.html\` arranca funcionando a medias pero con errores reales de accesibilidad, semántica y HTML moderno.

1. Sigue la auditoría paso a paso en: ${SITIO_WEB}/proyectos/${slug}
2. Ve corrigiendo cada fallo señalado en \`index.html\` sin tocar \`estilos.css\`.

Versión final corregida: ${DEMOS_WEB}/${carpeta}/final/
`;

const LEEME_FINAL = (titulo, slug) => `# ${titulo} · Proyecto terminado

Versión completa y validada del proyecto **${titulo}**.
Guía paso a paso: ${SITIO_WEB}/proyectos/${slug}
`;

function inicial(carpeta) {
  const base = join(PROYECTOS, carpeta);
  const final = join(base, 'final');
  const destino = join(base, 'inicial');
  const an = analizar(readFileSync(join(final, 'index.html'), 'utf8'));
  const titulo = readFileSync(join(base, 'README.md'), 'utf8').match(/^# \d+\.\s*(.+)$/m)?.[1] ?? carpeta;
  const slug = slugDe(carpeta);

  rmSync(destino, { recursive: true, force: true });
  cpSync(final, destino, {
    recursive: true,
    filter: (origen) => !origen.endsWith(`${sep}index.html`) && !origen.endsWith(`${sep}LEEME.md`)
  });

  writeFileSync(join(destino, 'index.html'), archivoEnPaso(an, 0), 'utf8');
  writeFileSync(
    join(destino, 'LEEME.md'),
    an.arreglar ? LEEME_ARREGLAR(titulo, slug, carpeta) : LEEME_INICIAL(titulo, slug, carpeta),
    'utf8'
  );
  writeFileSync(join(final, 'LEEME.md'), LEEME_FINAL(titulo, slug), 'utf8');
  console.log(`${carpeta}: inicial/ y final/ actualizados (${an.bloques.length} pasos)`);
}

function crearZip(entradas) {
  const partes = [];
  const central = [];
  let desplazamiento = 0;

  for (const { nombre, datos } of entradas) {
    const nombreB = Buffer.from(nombre, 'utf8');
    const comprimido = deflateRawSync(datos, { level: 9 });
    const crc = crc32(datos);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(0, 10);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comprimido.length, 18);
    local.writeUInt32LE(datos.length, 22);
    local.writeUInt16LE(nombreB.length, 26);
    partes.push(local, nombreB, comprimido);

    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4);
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(8, 10);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(comprimido.length, 20);
    c.writeUInt32LE(datos.length, 24);
    c.writeUInt16LE(nombreB.length, 28);
    c.writeUInt32LE(desplazamiento, 42);
    central.push(c, nombreB);

    desplazamiento += 30 + nombreB.length + comprimido.length;
  }

  const centralB = Buffer.concat(central);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0);
  fin.writeUInt16LE(entradas.length, 8);
  fin.writeUInt16LE(entradas.length, 10);
  fin.writeUInt32LE(centralB.length, 12);
  fin.writeUInt32LE(desplazamiento, 16);
  return Buffer.concat([...partes, centralB, fin]);
}

function paquetes() {
  for (const carpeta of carpetas()) {
    const slug = slugDe(carpeta);
    const destino = join(RAIZ, 'dist', 'proyectos', slug);
    mkdirSync(destino, { recursive: true });

    for (const tipo of ['inicial', 'final']) {
      const dir = join(PROYECTOS, carpeta, tipo);
      if (!existsSync(dir)) continue;
      const entradas = archivos(dir).map((rel) => {
        // Limpiar marcadores <!-- PASO ... --> dentro del zip final para que el alumno reciba HTML limpio
        let datos = readFileSync(join(dir, rel));
        if (tipo === 'final' && rel === 'index.html') {
          const an = analizar(datos.toString('utf8'));
          datos = Buffer.from(archivoEnPaso(an, an.bloques.length), 'utf8');
        }
        return { nombre: `${slug}-${tipo}/${rel}`, datos };
      });
      writeFileSync(join(destino, `proyecto-${tipo}.zip`), crearZip(entradas));
    }

    // Copia limpia de la demo en /proyectos/<slug>/demo/ para funcionar en local y despliegues sin repo externo
    const dirFinal = join(PROYECTOS, carpeta, 'final');
    const dirDemo = join(destino, 'demo');
    rmSync(dirDemo, { recursive: true, force: true });
    cpSync(dirFinal, dirDemo, { recursive: true });
    const an = analizar(readFileSync(join(dirFinal, 'index.html'), 'utf8'));
    writeFileSync(join(dirDemo, 'index.html'), archivoEnPaso(an, an.bloques.length), 'utf8');

    console.log(`${carpeta}: zips + demo/ en dist/proyectos/${slug}/`);
  }
}

function encontrarEdge() {
  const candidatos = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  const ruta = candidatos.find((p) => existsSync(p));
  if (!ruta) throw new Error('No se encontró Microsoft Edge para generar capturas.');
  return ruta;
}

function capturas(pedida) {
  const edge = encontrarEdge();
  for (const carpeta of carpetas(pedida)) {
    const base = join(PROYECTOS, carpeta);
    const finalHtml = join(base, 'final', 'index.html');
    const outPng = join(base, 'captura.png');
    const url = pathToFileURL(finalHtml).href;
    execSync(
      `"${edge}" --headless=new --disable-gpu --window-size=1280,820 --screenshot="${outPng}" "${url}"`,
      { stdio: 'pipe' }
    );
    console.log(`${carpeta}: captura.png generada`);
  }
}

function verificar(pedida) {
  let fallas = 0;
  for (const carpeta of carpetas(pedida)) {
    const base = join(PROYECTOS, carpeta);
    const finalPath = join(base, 'final', 'index.html');
    const iniPath = join(base, 'inicial', 'index.html');
    const capPath = join(base, 'captura.png');
    try {
      const an = analizar(readFileSync(finalPath, 'utf8'));
      if (!an.bloques.length) throw new Error('Sin pasos');
      if (!existsSync(iniPath)) throw new Error('Falta inicial/index.html');
      if (readFileSync(iniPath, 'utf8').replace(/\r\n/g, '\n') !== archivoEnPaso(an, 0)) {
        throw new Error('inicial/index.html desincronizado respecto a final/index.html');
      }
      if (!existsSync(capPath)) throw new Error('Falta captura.png');
      console.log(`${carpeta}: OK (${an.bloques.length} pasos)`);
    } catch (e) {
      fallas++;
      console.error(`${carpeta}: ERROR -> ${e.message}`);
    }
  }
  if (fallas) process.exit(1);
}

const [comando, carpeta] = process.argv.slice(2);
if (comando === 'inicial') for (const c of carpetas(carpeta)) inicial(c);
else if (comando === 'paquetes') paquetes();
else if (comando === 'capturas') capturas(carpeta);
else if (comando === 'verificar') verificar(carpeta);
else {
  console.log('Uso: node herramientas/proyectos.mjs <inicial|capturas|verificar|paquetes> [carpeta]');
  process.exit(1);
}
