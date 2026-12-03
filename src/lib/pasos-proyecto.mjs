// Extrae los pasos de un proyecto HTML a partir de su index.html final.
//
// Marcadores soportados en final/index.html:
//   <!-- PASO n: Título del paso -->
//   ...código HTML...
//   <!-- FIN PASO n -->
//
// Opcional para agregar una línea suelta en un paso posterior:
//   <meta ...> <!-- PASO 3 -->
//
// Modo «arreglar» (cabecera <!-- MODO: arreglar -->):
//   Empieza con el HTML completo roto y en cada paso se reemplazan líneas rotas:
//   <!-- ANTES DEL PASO n: <center>Hola</center> -->
//   <header><h1>Hola</h1></header> <!-- PASO n -->

const INICIO = /^\s*<!--\s*PASO\s+(\d+):\s*(.*?)\s*-->\s*$/;
const FIN = /^\s*<!--\s*FIN\s+PASO\s+(\d+)\s*-->\s*$/;
const MODO = /^\s*<!--\s*MODO:\s*arreglar\s*-->\s*$/;
const ETIQUETA = /\s*<!--\s*PASO\s+(\d+)\s*-->\s*$/;
const ANTES = /^(\s*)<!--\s*ANTES\s+DEL\s+PASO\s+(\d+):\s*(.*?)\s*-->\s*$/;

function parseLinea(texto, pasoPorDefecto) {
  const antes = texto.match(ANTES);
  if (antes) {
    return {
      texto: antes[1] + antes[3],
      paso: 0,
      hasta: Number(antes[2]),
      esAntes: true
    };
  }
  const tag = texto.match(ETIQUETA);
  if (tag) {
    return {
      texto: texto.slice(0, tag.index),
      paso: Number(tag[1]),
      esEtiqueta: true
    };
  }
  return { texto, paso: pasoPorDefecto };
}

export function analizar(fuente) {
  const lineas = fuente.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n');
  const arreglar = lineas.some((l) => MODO.test(l));
  const items = [];
  const bloques = [];
  let actual = null;

  for (const texto of lineas) {
    if (MODO.test(texto)) continue;

    const ini = texto.match(INICIO);
    const fin = texto.match(FIN);

    if (ini) {
      if (actual) throw new Error(`Falta <!-- FIN PASO ${actual.n} --> antes de «${texto.trim()}»`);
      const indent = (texto.match(/^(\s*)/) || ['', ''])[1];
      actual = {
        n: Number(ini[1]),
        titulo: ini[2].trim(),
        indent,
        lineas: []
      };
      bloques.push(actual);
      items.push({ tipo: 'inicio', n: actual.n, titulo: actual.titulo, indent });
      continue;
    }

    if (fin) {
      if (!actual || Number(fin[1]) !== actual.n) {
        throw new Error(`«${texto.trim()}» no coincide con ningún paso abierto`);
      }
      items.push({ tipo: 'fin', n: actual.n, indent: actual.indent });
      actual = null;
      continue;
    }

    const parsed = parseLinea(texto, actual && !arreglar ? actual.n : 0);
    items.push({ tipo: 'linea', bloqueN: actual ? actual.n : null, ...parsed });
    if (actual) {
      actual.lineas.push(parsed);
    }
  }

  if (actual) throw new Error(`Falta <!-- FIN PASO ${actual.n} -->`);
  bloques.forEach((b, idx) => {
    if (b.n !== idx + 1) {
      throw new Error(`Los pasos deben ir consecutivos (se esperaba PASO ${idx + 1}, vino ${b.n})`);
    }
  });

  return { arreglar, items, bloques };
}

const visibleEnPaso = (linea, k) => {
  if (linea.hasta !== undefined && k >= linea.hasta) return false;
  return linea.paso <= k;
};

function desangrar(lineasTexto) {
  const noVacias = lineasTexto.filter((t) => t.trim());
  if (!noVacias.length) return lineasTexto.join('\n');
  const min = Math.min(...noVacias.map((t) => (t.match(/^(\s*)/) || ['', ''])[1].length));
  return lineasTexto.map((t) => t.slice(min)).join('\n');
}

export function archivoEnPaso(an, k) {
  const out = [];
  for (const item of an.items) {
    if (item.tipo === 'inicio') {
      if (k === 0 && !an.arreglar) {
        out.push(`${item.indent}<!-- PASO ${item.n}: ${item.titulo} -->`);
        out.push(`${item.indent}<!-- Escribe aquí el código del paso ${item.n} -->`);
      }
      continue;
    }
    if (item.tipo === 'fin') {
      if (k === 0 && !an.arreglar) {
        out.push(`${item.indent}<!-- FIN PASO ${item.n} -->`);
      }
      continue;
    }
    if (visibleEnPaso(item, k)) {
      out.push(item.texto);
    }
  }
  return out.join('\n') + '\n';
}

export function paso(an, n) {
  const bloque = an.bloques.find((b) => b.n === n);
  if (!bloque) throw new Error(`No existe el PASO ${n}`);

  if (an.arreglar) {
    const antes = an.items
      .filter((it) => it.tipo === 'linea' && it.hasta === n)
      .map((it) => it.texto);
    const despues = an.items
      .filter((it) => it.tipo === 'linea' && it.paso === n)
      .map((it) => it.texto);
    return {
      n,
      titulo: bloque.titulo,
      arreglar: true,
      antes: desangrar(antes),
      codigo: desangrar(despues)
    };
  }

  const codigoDirecto = bloque.lineas
    .filter((l) => l.paso === n && !l.esAntes)
    .map((l) => l.texto);

  const extras = an.items
    .filter((it) => it.tipo === 'linea' && it.paso === n && it.bloqueN !== n && !it.esAntes)
    .map((it) => it.texto);

  return {
    n,
    titulo: bloque.titulo,
    arreglar: false,
    antes: '',
    codigo: desangrar([...codigoDirecto, ...extras])
  };
}
