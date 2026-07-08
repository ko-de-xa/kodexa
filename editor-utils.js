// --- Kodexa: Utilidades compartidas del editor (mini-Emmet, minimapa, linter HTML, formateo, atajos) ---
// Usado tanto por leccion.html (lesson-engine.js) como por playground.html (playground.js)

(function registerHtmlLinter() {
  const VOID_TAGS = new Set(['img','input','br','hr','meta','link','source','area','base','col','embed','param','track','wbr','!doctype']);

  // El contenido real de <script> y <style> ya lo cubren JSHint/CSSLint por
  // separado; aquí solo nos interesa la estructura de tags HTML. Enmascarar
  // ese contenido (reemplazándolo por espacios, preservando saltos de línea
  // para no desalinear las posiciones de error) evita falsos positivos como
  // "a<b>c" o "Array<string>" dentro de código JS, que de otro modo podrían
  // parecer aperturas/cierres de tags válidos.
  function maskEmbeddedCode(text) {
    return text.replace(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/gi, (full, tag, inner) => {
      const maskedInner = inner.replace(/[^\n]/g, ' ');
      return `<${tag}>${maskedInner}</${tag}>`;
    });
  }

  CodeMirror.registerHelper('lint', 'htmlmixed', function(rawText) {
    const text = maskEmbeddedCode(rawText);
    const found = [];
    const stack = [];
    const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*?(\/?)>/g;
    let match;

    while ((match = tagRegex.exec(text)) !== null) {
      const isClosing = match[0][1] === '/';
      const tagName = match[1].toLowerCase();
      const selfClosed = match[2] === '/' || VOID_TAGS.has(tagName);
      const startIdx = match.index;

      if (isClosing) {
        // Buscar hacia abajo en la pila el elemento abierto más cercano que
        // coincida con este cierre (no solo el tope), para no confundir un
        // hijo sin cerrar con un cierre real del padre.
        let matchIdx = -1;
        for (let j = stack.length - 1; j >= 0; j--) {
          if (stack[j].name === tagName) { matchIdx = j; break; }
        }

        if (matchIdx === -1) {
          // No hay ningún elemento abierto con este nombre: cierre huérfano real.
          const lineCh = indexToLineCh(text, startIdx);
          found.push({
            from: CodeMirror.Pos(lineCh.line, lineCh.ch),
            to: CodeMirror.Pos(lineCh.line, lineCh.ch + match[0].length),
            message: `Etiqueta de cierre </${tagName}> sin apertura correspondiente.`,
            severity: 'error'
          });
        } else {
          // Todo lo que quedó abierto POR ENCIMA del match nunca se cerró
          // correctamente; el que sí coincide (matchIdx) se da por cerrado.
          for (let j = stack.length - 1; j > matchIdx; j--) {
            const open = stack[j];
            const lineCh = indexToLineCh(text, open.idx);
            found.push({
              from: CodeMirror.Pos(lineCh.line, lineCh.ch),
              to: CodeMirror.Pos(lineCh.line, lineCh.ch + open.name.length + 1),
              message: `La etiqueta <${open.name}> no tiene su cierre </${open.name}>.`,
              severity: 'error'
            });
          }
          stack.length = matchIdx; // descarta el match y todo lo de encima
        }
      } else if (!selfClosed) {
        stack.push({ name: tagName, idx: startIdx });
      }
    }

    // Lo que quede en la pila al terminar son tags que nunca se cerraron
    stack.forEach(open => {
      const lineCh = indexToLineCh(text, open.idx);
      found.push({
        from: CodeMirror.Pos(lineCh.line, lineCh.ch),
        to: CodeMirror.Pos(lineCh.line, lineCh.ch + open.name.length + 1),
        message: `La etiqueta <${open.name}> no tiene su cierre </${open.name}>.`,
        severity: 'error'
      });
    });

    return found;
  });

  function indexToLineCh(text, index) {
    const sub = text.slice(0, index);
    const lines = sub.split('\n');
    return { line: lines.length - 1, ch: lines[lines.length - 1].length };
  }
})();

// ─── Mini-Emmet: expansión de abreviaciones HTML comunes con Tab ───
// No es el Emmet completo (esa librería real tiene 10+ años sin mantenimiento
// activo para CodeMirror 5), pero cubre los patrones que más se usan:
// div.clase, #id, tag*N, padre>hijo, hermano+hermano, y combinaciones simples.
const KodexaEmmet = (function() {
  const SELF_CLOSING = new Set(['img','input','br','hr','meta','link','source','area','base','col','embed','param','track','wbr']);

  function attrsFromShorthand(tag, classes, id) {
    let attrs = '';
    if (id) attrs += ` id="${id}"`;
    if (classes.length) attrs += ` class="${classes.join(' ')}"`;
    return attrs;
  }

  // Parsea un único nodo tipo "div.card#main" o "input:text" o "a"
  function parseNode(token) {
    // input:type -> <input type="...">
    const inputMatch = token.match(/^input:([\w-]+)$/);
    if (inputMatch) {
      return { tag: 'input', extraAttrs: ` type="${inputMatch[1]}"`, classes: [], id: '' };
    }
    const idMatch = token.match(/#([\w-]+)/);
    const classMatches = [...token.matchAll(/\.([\w-]+)/g)].map(m => m[1]);
    let tag = token.replace(/#[\w-]+/, '').replace(/\.[\w-]+/g, '');
    if (!tag) tag = 'div';
    return { tag, extraAttrs: '', classes: classMatches, id: idMatch ? idMatch[1] : '' };
  }

  // Renderiza un nodo (con posible multiplicador *N) a HTML indentado
  function renderNode(token, indent, childHtml) {
    let mult = 1;
    const multMatch = token.match(/\*(\d+)$/);
    if (multMatch) {
      mult = parseInt(multMatch[1], 10);
      token = token.slice(0, multMatch.index);
    }
    const { tag, extraAttrs, classes, id } = parseNode(token);
    const attrs = attrsFromShorthand(tag, classes, id) + extraAttrs;
    const pad = '  '.repeat(indent);
    const lines = [];
    for (let i = 0; i < mult; i++) {
      if (SELF_CLOSING.has(tag)) {
        lines.push(`${pad}<${tag}${attrs}>`);
      } else if (childHtml) {
        lines.push(`${pad}<${tag}${attrs}>`);
        lines.push(childHtml.replace(/^/gm, '  '));
        lines.push(`${pad}</${tag}>`);
      } else {
        lines.push(`${pad}<${tag}${attrs}></${tag}>`);
      }
    }
    return lines.join('\n');
  }

  // ─── Parser de la abreviación completa ───
  // Gramática (simplificada, sin paréntesis ni atributos [..]):
  //   expr   := term ('+' term)*
  //   term   := node ('>' term)?
  //   node   := tagToken (con clases/id/multiplicador ya incluidos en el texto)
  // Es decir: '>' anida (mayor precedencia, liga más fuerte), '+' encadena
  // hermanos en el nivel donde aparece. Por eso "div.container>h1+p" debe
  // anidar h1 Y p dentro de div.container, no solo h1.
  function tokenize(abbr) {
    // Separa la cadena en tokens individuales conservando los operadores > y +
    return abbr.split(/([>+])/).map(s => s.trim()).filter(Boolean);
  }

  // Devuelve { html, consumed } -- consumed = cuántos tokens del array consumió
  function parseTerm(tokens, i) {
    const nodeToken = tokens[i];
    let childHtml = '';
    let next = i + 1;
    if (tokens[next] === '>') {
      const childResult = parseExpr(tokens, next + 1);
      childHtml = childResult.html;
      next = childResult.consumed;
    }
    const html = renderNode(nodeToken, 0, childHtml);
    return { html, consumed: next };
  }

  // expr := term ('+' term)*  -- se detiene si encuentra un '>' que no le
  // corresponde a este nivel (eso lo consume el term anterior, no aquí)
  function parseExpr(tokens, i) {
    const parts = [];
    let cursor = i;
    while (cursor < tokens.length) {
      const term = parseTerm(tokens, cursor);
      parts.push(term.html);
      cursor = term.consumed;
      if (tokens[cursor] === '+') {
        cursor++; // saltar el '+' y seguir con el siguiente hermano
        continue;
      }
      break;
    }
    return { html: parts.join('\n'), consumed: cursor };
  }

  // Expande una abreviación tipo "ul>li.item*3" o "div.container>h1+p"
  function expand(abbr) {
    const tokens = tokenize(abbr);
    if (tokens.length === 0) return '';
    const result = parseExpr(tokens, 0);
    return result.html;
  }

  // Intenta expandir el "token" justo antes del cursor. Devuelve null si no
  // parece una abreviación válida (para no interferir con texto normal).
  function tryExpand(cm) {
    const cursor = cm.getCursor();
    const line = cm.getLine(cursor.line);
    const beforeCursor = line.slice(0, cursor.ch);
    const match = beforeCursor.match(/([a-zA-Z][\w.#:*+>-]*)$/);
    if (!match) return false;

    const abbr = match[1];
    // Heurística: debe contener al menos un carácter "típico de Emmet"
    // (. # > + * :) para no disparar con palabras normales como "div" sueltas
    // sin intención real de usar Emmet.
    if (!/[.#>+*:]/.test(abbr)) return false;

    let html;
    try {
      html = expand(abbr);
    } catch (e) {
      return false;
    }
    if (!html) return false;

    const from = { line: cursor.line, ch: cursor.ch - abbr.length };
    cm.replaceRange(html, from, cursor);

    // Colocar el cursor dentro del primer tag generado, listo para escribir contenido
    const firstLineLen = html.split('\n')[0].length;
    const innerMatch = html.match(/<[^>]+>(<\/|$)/);
    if (innerMatch) {
      const tagCloseIdx = html.indexOf('>') + 1;
      const newPos = cm.posFromIndex(cm.indexFromPos(from) + tagCloseIdx);
      cm.setCursor(newPos);
    }
    return true;
  }

  return { tryExpand, expand };
})();

// ─── Mini-minimapa: vista en miniatura del documento con scroll sincronizado ───
function attachMinimap(cm) {
  const wrapper = cm.getWrapperElement();
  wrapper.classList.add('cm-has-minimap');

  const mapWrap = document.createElement('div');
  mapWrap.className = 'cm-minimap-wrap';
  const mapContent = document.createElement('div');
  mapContent.className = 'cm-minimap-content';
  const viewport = document.createElement('div');
  viewport.className = 'cm-minimap-viewport';
  mapWrap.appendChild(mapContent);
  mapWrap.appendChild(viewport);
  wrapper.appendChild(mapWrap);

  const MINIMAP_FONT_SIZE = 2; // px, escala reducida del documento real

  function render() {
    const text = cm.getValue();
    mapContent.textContent = text;
    mapContent.style.fontSize = MINIMAP_FONT_SIZE + 'px';
    mapContent.style.lineHeight = (MINIMAP_FONT_SIZE + 1) + 'px';
    mapContent.style.color = 'rgba(212,212,212,0.55)';
    syncViewport();
  }

  function syncViewport() {
    const scrollInfo = cm.getScrollInfo();
    const mapHeight = mapWrap.clientHeight;
    const contentHeight = mapContent.scrollHeight || 1;
    const docHeight = scrollInfo.height || 1;

    // Si el documento en miniatura es más alto que el contenedor, lo
    // escalamos hacia abajo para que siempre quepa completo.
    const scale = Math.min(1, mapHeight / contentHeight);
    mapContent.style.transform = `scale(${scale})`;

    const viewportTop = (scrollInfo.top / docHeight) * mapHeight;
    const viewportHeight = Math.max(12, (scrollInfo.clientHeight / docHeight) * mapHeight);
    viewport.style.top = viewportTop + 'px';
    viewport.style.height = viewportHeight + 'px';
  }

  mapWrap.addEventListener('click', (e) => {
    const rect = mapWrap.getBoundingClientRect();
    const clickFraction = (e.clientY - rect.top) / rect.height;
    const scrollInfo = cm.getScrollInfo();
    cm.scrollTo(null, clickFraction * scrollInfo.height - scrollInfo.clientHeight / 2);
  });

  cm.on('change', render);
  cm.on('scroll', syncViewport);
  render();

  return { refresh: render };
}

// ─── Formateo de código con js-beautify, según el modo activo ───
function formatCodeMirror(cm) {
  if (typeof js_beautify === 'undefined') return;
  const mode = cm.getOption('mode');
  const code = cm.getValue();
  const opts = { indent_size: 2, preserve_newlines: true, max_preserve_newlines: 2 };
  let formatted = code;
  try {
    if (mode === 'css') {
      formatted = css_beautify(code, opts);
    } else if (mode === 'javascript') {
      formatted = js_beautify(code, opts);
    } else {
      // htmlmixed: formateamos como HTML (también ordena las etiquetas script y style internas)
      formatted = html_beautify(code, opts);
    }
  } catch (e) {
    console.warn('No se pudo formatear el código:', e);
    return;
  }
  if (formatted && formatted !== code) {
    const cursor = cm.getCursor();
    cm.setValue(formatted);
    cm.setCursor(cursor);
  }
}

// ─── Atajos de teclado adicionales tipo VS Code ───
function buildEditorKeymap(cm, onFormat) {
  return {
    "Tab": function(cm) {
      if (cm.somethingSelected()) {
        cm.execCommand('indentMore');
        return;
      }
      if (KodexaEmmet.tryExpand(cm)) return;
      cm.replaceSelection("  ", "end");
    },
    "Shift-Tab": "indentLess",
    "Ctrl-Space": "autocomplete",
    "Cmd-Space": "autocomplete",
    "Ctrl-S": function(cm) {
      const btn = document.getElementById('validateBtn');
      if (btn) { btn.click(); return false; }
      // Sin botón de validar (estamos en el playground, no en una lección):
      // disparamos un evento que la página puede escuchar para forzar un
      // guardado inmediato en vez de esperar al debounce normal.
      document.dispatchEvent(new CustomEvent('kodexa-save-shortcut'));
      return false;
    },
    "Cmd-S": function(cm) {
      const btn = document.getElementById('validateBtn');
      if (btn) { btn.click(); return false; }
      document.dispatchEvent(new CustomEvent('kodexa-save-shortcut'));
      return false;
    },
    "Shift-Ctrl-F": function(cm) { formatCodeMirror(cm); },
    "Shift-Cmd-F": function(cm) { formatCodeMirror(cm); },
    "Ctrl-/": "toggleComment",
    "Cmd-/": "toggleComment",
    "Ctrl-D": function(cm) {
      const cursor = cm.getCursor();
      const line = cm.getLine(cursor.line);
      cm.replaceRange('\n' + line, { line: cursor.line, ch: line.length });
      cm.setCursor({ line: cursor.line + 1, ch: cursor.ch });
    },
    "Cmd-D": function(cm) {
      const cursor = cm.getCursor();
      const line = cm.getLine(cursor.line);
      cm.replaceRange('\n' + line, { line: cursor.line, ch: line.length });
      cm.setCursor({ line: cursor.line + 1, ch: cursor.ch });
    },
    "Alt-Up": function(cm) {
      const cursor = cm.getCursor();
      if (cursor.line === 0) return;
      const line = cm.getLine(cursor.line);
      const prevLine = cm.getLine(cursor.line - 1);
      cm.replaceRange(line, { line: cursor.line - 1, ch: 0 }, { line: cursor.line - 1, ch: prevLine.length });
      cm.replaceRange(prevLine, { line: cursor.line, ch: 0 }, { line: cursor.line, ch: line.length });
      cm.setCursor({ line: cursor.line - 1, ch: cursor.ch });
    },
    "Alt-Down": function(cm) {
      const cursor = cm.getCursor();
      if (cursor.line >= cm.lastLine()) return;
      const line = cm.getLine(cursor.line);
      const nextLine = cm.getLine(cursor.line + 1);
      cm.replaceRange(nextLine, { line: cursor.line, ch: 0 }, { line: cursor.line, ch: line.length });
      cm.replaceRange(line, { line: cursor.line + 1, ch: 0 }, { line: cursor.line + 1, ch: nextLine.length });
      cm.setCursor({ line: cursor.line + 1, ch: cursor.ch });
    }
  };
}
