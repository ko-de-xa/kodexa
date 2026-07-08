// --- Kodexa: Motor del Playground ---
// Editor libre de 3 paneles (HTML/CSS/JS) sobre un único CodeMirror que
// intercambia "documentos" (CodeMirror.Doc) al cambiar de pestaña — así cada
// lenguaje conserva su propio historial de deshacer y su modo de sintaxis.

document.addEventListener('DOMContentLoaded', async () => {
  if (typeof KodexaSession !== 'undefined') await KodexaSession.bootstrap();

  const TEMPLATES = {
    blank: {
      name: 'Página en blanco', emoji: '📄',
      html: '<h1>Hola, mundo</h1>\n<p>Empieza a escribir aquí.</p>',
      css: 'body {\n  font-family: sans-serif;\n  padding: 2rem;\n}',
      js: '// Tu código JavaScript aquí\nconsole.log("¡Listo para programar!");'
    },
    profile: {
      name: 'Tarjeta de perfil', emoji: '🪪',
      html: '<div class="card">\n  <div class="avatar">🧑‍💻</div>\n  <h2>Tu Nombre</h2>\n  <p>Estudiante de Kodexa</p>\n  <button id="btn">Saludar</button>\n</div>',
      css: 'body { font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0F172A; }\n.card { background: #1E293B; border-radius: 16px; padding: 2rem; text-align: center; color: white; width: 220px; }\n.avatar { font-size: 3rem; }\nbutton { margin-top: 1rem; background: #3B82F6; border: none; color: white; padding: 0.6rem 1.2rem; border-radius: 8px; cursor: pointer; }',
      js: 'document.getElementById("btn").addEventListener("click", () => {\n  alert("¡Hola desde tu tarjeta de perfil!");\n});'
    },
    form: {
      name: 'Formulario de contacto', emoji: '📋',
      html: '<form id="contactForm">\n  <label>Nombre<input type="text" id="name" required></label>\n  <label>Correo<input type="email" id="email" required></label>\n  <label>Mensaje<textarea id="message"></textarea></label>\n  <button type="submit">Enviar</button>\n</form>\n<p id="result"></p>',
      css: 'body { font-family: sans-serif; padding: 2rem; background: #f1f5f9; }\nform { display: flex; flex-direction: column; gap: 0.8rem; max-width: 320px; }\nlabel { font-size: 0.85rem; font-weight: 600; display: flex; flex-direction: column; gap: 0.3rem; }\ninput, textarea { padding: 0.5rem; border-radius: 6px; border: 1px solid #cbd5e1; font-family: inherit; }\nbutton { background: #3B82F6; color: white; border: none; padding: 0.6rem; border-radius: 6px; cursor: pointer; }',
      js: 'document.getElementById("contactForm").addEventListener("submit", (e) => {\n  e.preventDefault();\n  const name = document.getElementById("name").value;\n  document.getElementById("result").textContent = `¡Gracias, ${name}! Tu mensaje fue recibido.`;\n});'
    },
    todo: {
      name: 'Lista de tareas', emoji: '✅',
      html: '<div class="app">\n  <h2>Mis tareas</h2>\n  <input id="taskInput" placeholder="Nueva tarea...">\n  <button id="addBtn">Agregar</button>\n  <ul id="taskList"></ul>\n</div>',
      css: 'body { font-family: sans-serif; background: #0F172A; color: white; display: flex; justify-content: center; padding-top: 3rem; }\n.app { width: 280px; }\ninput { padding: 0.5rem; border-radius: 6px; border: none; width: 65%; }\nbutton { padding: 0.5rem 0.8rem; border-radius: 6px; border: none; background: #3B82F6; color: white; cursor: pointer; }\nul { list-style: none; padding: 0; margin-top: 1rem; }\nli { background: #1E293B; padding: 0.5rem 0.8rem; border-radius: 6px; margin-bottom: 0.4rem; display: flex; justify-content: space-between; }',
      js: 'const list = document.getElementById("taskList");\ndocument.getElementById("addBtn").addEventListener("click", () => {\n  const input = document.getElementById("taskInput");\n  if (!input.value.trim()) return;\n  const li = document.createElement("li");\n  li.innerHTML = `<span>${input.value}</span> <span style="cursor:pointer">✕</span>`;\n  li.querySelector("span:last-child").onclick = () => li.remove();\n  list.appendChild(li);\n  input.value = "";\n});'
    },
    game: {
      name: 'Juego simple', emoji: '🎮',
      html: '<div class="game">\n  <h2>Atrapa el punto</h2>\n  <p>Puntos: <span id="score">0</span></p>\n  <div id="box"><div id="dot"></div></div>\n</div>',
      css: 'body { font-family: sans-serif; background: #0F172A; color: white; text-align: center; padding-top: 2rem; }\n#box { position: relative; width: 280px; height: 280px; background: #1E293B; margin: 1rem auto; border-radius: 12px; overflow: hidden; }\n#dot { position: absolute; width: 32px; height: 32px; border-radius: 50%; background: #22C55E; cursor: pointer; top: 10px; left: 10px; }',
      js: 'const dot = document.getElementById("dot");\nconst box = document.getElementById("box");\nlet score = 0;\nfunction moveDot() {\n  const maxX = box.clientWidth - 32;\n  const maxY = box.clientHeight - 32;\n  dot.style.left = Math.random() * maxX + "px";\n  dot.style.top = Math.random() * maxY + "px";\n}\ndot.addEventListener("click", () => {\n  score++;\n  document.getElementById("score").textContent = score;\n  moveDot();\n});\nmoveDot();'
    }
  };

  if (typeof KodexaState !== 'undefined') KodexaState.startSession();

  // ─── Documentos por lenguaje ───
  const docs = {
    html: CodeMirror.Doc(TEMPLATES.blank.html, 'htmlmixed'),
    css: CodeMirror.Doc(TEMPLATES.blank.css, 'css'),
    js: CodeMirror.Doc(TEMPLATES.blank.js, 'javascript')
  };
  let activeLang = 'html';

  const textarea = document.getElementById('plgCodeInput');
  const cmEditor = CodeMirror.fromTextArea(textarea, {
    theme: 'vscode-dark', lineNumbers: true, matchBrackets: true, autoCloseTags: true,
    indentUnit: 2, tabSize: 2, indentWithTabs: false, styleActiveLine: true,
    gutters: ['CodeMirror-linenumbers', 'CodeMirror-lint-markers'], lint: true,
    extraKeys: buildEditorKeymap(null, () => formatCodeMirror(cmEditor))
  });
  cmEditor.setOption('extraKeys', buildEditorKeymap(cmEditor, () => formatCodeMirror(cmEditor)));
  cmEditor.swapDoc(docs.html);
  cmEditor.setOption('mode', 'htmlmixed');
  cmEditor.getWrapperElement().style.height = '100%';
  attachMinimap(cmEditor);
  // CodeMirror mide su tamaño en el momento en que se crea. Como ahora la
  // creación ocurre después de esperar KodexaSession.bootstrap() (y el
  // widget de sesión puede seguir ajustando el layout justo después), el
  // editor puede quedar con medidas internas incorrectas y verse en blanco
  // hasta que se le pide explícitamente que se vuelva a medir.
  setTimeout(() => cmEditor.refresh(), 50);
  window.addEventListener('resize', () => cmEditor.refresh());

  cmEditor.on('inputRead', function (cm, change) {
    if (cm.state.completionActive) return;
    if (change.origin !== '+input') return;
    const text = change.text ? change.text.join('') : '';
    if (!/^[a-zA-Z<.#-]$/.test(text)) return;
    CodeMirror.commands.autocomplete(cm, null, { completeSingle: false });
  });

  let debounceTimer;
  cmEditor.on('change', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(updatePreview, 350);
  });

  // ─── Cambio de pestaña ───
  document.querySelectorAll('.lang-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeLang = tab.dataset.lang;
      document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const modeMap = { html: 'htmlmixed', css: 'css', js: 'javascript' };
      cmEditor.swapDoc(docs[activeLang]);
      cmEditor.setOption('mode', modeMap[activeLang]);
      cmEditor.performLint && cmEditor.performLint();
      cmEditor.refresh();
      cmEditor.focus();
    });
  });

  // ─── Vista previa combinada ───
  function updatePreview() {
    const html = docs.html.getValue();
    const css = docs.css.getValue();
    const js = docs.js.getValue();
    const combined = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
    document.getElementById('previewFrame').srcdoc = combined;
    document.getElementById('previewStatus').textContent = 'Actualizado ' + new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }

  function getCombinedHtml() {
    const html = docs.html.getValue();
    const css = docs.css.getValue();
    const js = docs.js.getValue();
    return `<!DOCTYPE html>\n<html lang="es">\n<head>\n  <meta charset="UTF-8">\n  <title>Mi proyecto</title>\n  <style>\n${css}\n  </style>\n</head>\n<body>\n${html}\n  <script>\n${js}\n  <\/script>\n</body>\n</html>`;
  }

  // ─── Plantillas ───
  const templateGrid = document.getElementById('templateGrid');
  Object.keys(TEMPLATES).forEach(key => {
    const t = TEMPLATES[key];
    const card = document.createElement('div');
    card.className = 'template-card';
    card.innerHTML = `<div class="emoji">${t.emoji}</div><div class="name">${t.name}</div>`;
    card.addEventListener('click', () => {
      if (docs.html.getValue() || docs.css.getValue() || docs.js.getValue()) {
        if (!confirm('Esto reemplazará tu código actual. ¿Continuar?')) return;
      }
      docs.html.setValue(t.html);
      docs.css.setValue(t.css);
      docs.js.setValue(t.js);
      updatePreview();
      document.getElementById('templatesModal').classList.remove('show');
    });
    templateGrid.appendChild(card);
  });
  document.getElementById('templatesBtn').addEventListener('click', () => document.getElementById('templatesModal').classList.add('show'));
  document.getElementById('closeTemplatesBtn').addEventListener('click', () => document.getElementById('templatesModal').classList.remove('show'));

  // ─── Guardar como proyecto (reutiliza el mismo almacenamiento que Proyectos) ───
  const saveModal = document.getElementById('saveModal');
  document.getElementById('saveBtn').addEventListener('click', () => saveModal.classList.add('show'));
  document.addEventListener('kodexa-save-shortcut', () => saveModal.classList.add('show'));
  document.getElementById('cancelSaveBtn').addEventListener('click', () => saveModal.classList.remove('show'));
  document.getElementById('confirmSaveBtn').addEventListener('click', () => {
    const title = document.getElementById('saveTitleInput').value.trim() || 'Experimento sin título';
    const type = document.getElementById('saveTypeSelect').value;
    const result = KodexaState.saveProject({ title, type, html: getCombinedHtml(), published: false });
    saveModal.classList.remove('show');
    document.getElementById('saveTitleInput').value = '';
    showToast(`✓ Guardado como "${title}"`, 'success');
    if (result.newAchievements && result.newAchievements.length) showAchievementToast(result.newAchievements);
  });

  // ─── Compartir (código embebido en la URL, sin backend) ───
  const shareModal = document.getElementById('shareModal');
  document.getElementById('shareBtn').addEventListener('click', () => {
    const payload = { html: docs.html.getValue(), css: docs.css.getValue(), js: docs.js.getValue() };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const url = `${location.origin}${location.pathname}#code=${encoded}`;
    document.getElementById('shareLinkInput').value = url;
    shareModal.classList.add('show');
  });
  document.getElementById('closeShareBtn').addEventListener('click', () => shareModal.classList.remove('show'));
  document.getElementById('copyShareLinkBtn').addEventListener('click', () => {
    const input = document.getElementById('shareLinkInput');
    input.select();
    navigator.clipboard?.writeText(input.value).then(() => {
      const btn = document.getElementById('copyShareLinkBtn');
      const original = btn.textContent;
      btn.textContent = '¡Copiado!';
      setTimeout(() => btn.textContent = original, 1500);
    }).catch(() => document.execCommand('copy'));
  });

  // Cargar código compartido desde la URL al abrir la página
  (function loadFromShareLink() {
    if (!location.hash.startsWith('#code=')) return;
    try {
      const encoded = location.hash.replace('#code=', '');
      const payload = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      docs.html.setValue(payload.html || '');
      docs.css.setValue(payload.css || '');
      docs.js.setValue(payload.js || '');
    } catch (e) {
      console.warn('No se pudo cargar el código compartido:', e);
    }
  })();

  // ─── IA: Revisar código ───
  const aiPanel = document.getElementById('aiPanel');
  const aiPanelBody = document.getElementById('aiPanelBody');
  const aiPanelTitle = document.getElementById('aiPanelTitle');

  function openAiPanel(title) {
    aiPanelTitle.textContent = title;
    aiPanelBody.innerHTML = `<div class="ai-loading"><span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span> Pensando…</div>`;
    aiPanel.classList.add('show');
  }
  document.getElementById('aiPanelClose').addEventListener('click', () => aiPanel.classList.remove('show'));

  document.getElementById('reviewBtn').addEventListener('click', async () => {
    openAiPanel('🔎 Revisión de código');
    try {
      const combined = getCombinedHtml();
      const html = await KodexaAI.reviewCode(combined, 'HTML + CSS + JS combinados');
      aiPanelBody.innerHTML = html || '<p>No se pudo generar la revisión. Intenta de nuevo.</p>';
    } catch (e) {
      console.error(e);
      aiPanelBody.innerHTML = '<p>No se pudo conectar con el mentor IA en este momento. Intenta de nuevo en unos segundos.</p>';
    }
  });

  // ─── IA: Generar ejercicio ───
  const generateModal = document.getElementById('generateModal');
  document.getElementById('generateBtn').addEventListener('click', () => generateModal.classList.add('show'));
  document.getElementById('cancelGenerateBtn').addEventListener('click', () => generateModal.classList.remove('show'));
  document.getElementById('confirmGenerateBtn').addEventListener('click', async () => {
    const topic = document.getElementById('exerciseTopic').value;
    const level = document.getElementById('exerciseLevel').value;
    generateModal.classList.remove('show');
    openAiPanel('✨ Ejercicio generado');
    try {
      const exercise = await KodexaAI.generateExercise(topic, level);
      if (!exercise) {
        aiPanelBody.innerHTML = '<p>No se pudo generar el ejercicio. Intenta de nuevo.</p>';
        return;
      }
      aiPanelBody.innerHTML = `
        <p><strong>${exercise.title}</strong></p>
        ${exercise.instructions}
        <button class="ai-use-exercise-btn" id="useExerciseBtn">Usar este ejercicio →</button>
      `;
      document.getElementById('useExerciseBtn').addEventListener('click', () => {
        if (docs.html.getValue() || docs.css.getValue() || docs.js.getValue()) {
          if (!confirm('Esto reemplazará tu código actual. ¿Continuar?')) return;
        }
        docs.html.setValue(exercise.starterCode || '');
        docs.css.setValue('');
        docs.js.setValue('');
        activeLang = 'html';
        document.querySelectorAll('.lang-tab').forEach(t => t.classList.toggle('active', t.dataset.lang === 'html'));
        cmEditor.swapDoc(docs.html);
        cmEditor.setOption('mode', 'htmlmixed');
        updatePreview();
        aiPanel.classList.remove('show');
      });
    } catch (e) {
      console.error(e);
      aiPanelBody.innerHTML = '<p>No se pudo conectar con el mentor IA en este momento. Intenta de nuevo en unos segundos.</p>';
    }
  });

  // ─── Notificaciones (toast genérico + logros, mismo estilo que el resto de la app) ───
  function showToast(text, kind) {
    const toast = document.createElement('div');
    const color = kind === 'success' ? '#22C55E' : '#3B82F6';
    toast.style.cssText = `
      position:fixed; top:70px; right:20px; z-index:9999; background:#1E293B; border:1px solid ${color}55;
      border-radius:10px; padding:0.65rem 1rem; color:#F8FAFC; font-size:0.85rem; font-weight:600;
      box-shadow:0 8px 20px rgba(0,0,0,0.35); transform:translateX(120%); transition:transform 0.35s ease;
    `;
    toast.textContent = text;
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.style.transform = 'translateX(0)');
    setTimeout(() => { toast.style.transform = 'translateX(120%)'; setTimeout(() => toast.remove(), 350); }, 2800);
  }

  function showAchievementToast(achievements) {
    achievements.forEach((a, i) => {
      setTimeout(() => {
        const toast = document.createElement('div');
        toast.style.cssText = `
          position:fixed; top:${120 + i * 78}px; right:20px; z-index:9999;
          background:linear-gradient(135deg,#1E293B,#243047); border:1px solid rgba(234,179,8,0.4);
          border-radius:14px; padding:0.85rem 1.1rem; display:flex; align-items:center; gap:0.7rem;
          box-shadow:0 8px 24px rgba(0,0,0,0.35); font-family:'Inter',sans-serif; color:#F8FAFC;
          max-width:300px; transform:translateX(120%); transition:transform 0.4s ease;
        `;
        toast.innerHTML = `
          <div style="font-size:1.8rem;">${a.icon}</div>
          <div>
            <div style="font-size:0.7rem;color:#EAB308;font-weight:600;text-transform:uppercase;">Logro desbloqueado</div>
            <div style="font-weight:700;font-size:0.92rem;">${a.name}</div>
            <div style="font-size:0.78rem;color:#94A3B8;">${a.desc}</div>
          </div>
        `;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.style.transform = 'translateX(0)');
        setTimeout(() => { toast.style.transform = 'translateX(120%)'; setTimeout(() => toast.remove(), 400); }, 4500);
      }, i * 600);
    });
  }

  updatePreview();
});
