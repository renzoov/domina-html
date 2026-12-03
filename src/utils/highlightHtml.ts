const ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

export function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch] || ch);
}

function highlightTagInner(tagText: string): string {
  // Comentarios HTML
  if (tagText.startsWith("<!--")) {
    return `<span class="hl-comment">${escapeHtml(tagText)}</span>`;
  }
  // Declaración DOCTYPE
  if (/^<!doctype/i.test(tagText)) {
    return `<span class="hl-doctype">${escapeHtml(tagText)}</span>`;
  }

  const m = tagText.match(/^(\<\/?)([a-zA-Z0-9:-]+)([\s\S]*?)(\/?\>)$/);
  if (!m) {
    return escapeHtml(tagText);
  }

  const [, openDelim, tagName, rest, closeDelim] = m;
  let out = `<span class="hl-punct">${escapeHtml(openDelim)}</span>`;
  out += `<span class="hl-tag">${escapeHtml(tagName)}</span>`;

  if (rest) {
    // Atributos: nombre, = y valor entrecomillado o sin comillas
    const attrRegex = /(\s+)([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    while ((match = attrRegex.exec(rest)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(rest.slice(lastIdx, match.index));
      }
      const [, ws, attrName, eq, attrVal] = match;
      out += ws;
      out += `<span class="hl-attr">${escapeHtml(attrName)}</span>`;
      if (eq !== undefined) {
        out += `<span class="hl-punct">${escapeHtml(eq)}</span>`;
      }
      if (attrVal !== undefined) {
        out += `<span class="hl-str">${escapeHtml(attrVal)}</span>`;
      }
      lastIdx = attrRegex.lastIndex;
    }
    if (lastIdx < rest.length) {
      out += escapeHtml(rest.slice(lastIdx));
    }
  }

  out += `<span class="hl-punct">${escapeHtml(closeDelim)}</span>`;
  return out;
}

/**
 * Convierte código HTML5 en HTML seguro con spans semánticos (.hl-*) para resaltado tipo IDE.
 */
export function highlightHtml(source: string): string {
  if (!source) return "";
  const tokenRegex = /(<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/?[a-zA-Z][a-zA-Z0-9:-]*(?:\s+[^<>]*)?\/?>)/gi;
  let result = "";
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(source)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(source.slice(lastIndex, match.index));
    }
    result += highlightTagInner(match[0]);
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < source.length) {
    result += escapeHtml(source.slice(lastIndex));
  }

  // Espacio invisible tras salto de línea final para alinear textarea y capa <pre>
  if (result.endsWith("\n")) {
    result += " ";
  }

  return result;
}

/**
 * Conecta un botón de copia con texto dinámico y retroalimentación temporal.
 */
export function wireCopyButton(button: HTMLButtonElement | null, getText: () => string): void {
  if (!button || button.dataset.copyWired === "1") return;
  button.dataset.copyWired = "1";

  const labelEl = button.querySelector<HTMLElement>("[data-copy-label]");
  const defaultLabel = labelEl?.textContent || "Copiar";
  let timer: number | undefined;

  button.addEventListener("click", async () => {
    const text = getText();
    if (!text) return;

    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch {}
      document.body.removeChild(ta);
    }

    if (copied) {
      button.classList.add("is-copied");
      if (labelEl) labelEl.textContent = "Copiado";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.classList.remove("is-copied");
        if (labelEl) labelEl.textContent = defaultLabel;
      }, 1800);
    }
  });
}
