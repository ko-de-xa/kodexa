// --- Kodexa: Motor de Lección v2.0 ---
// Mejoras: validador multi-log, IA real, debounce, pistas progresivas, racha diaria, guard de vidas

document.addEventListener('DOMContentLoaded', async () => {

  // ── Se resuelve primero de quién es la sesión (o modo invitado) antes de
  //    tocar cualquier progreso. Todo lo que sigue en este archivo se
  //    ejecuta DESPUÉS de esto, así que loadProgress() de aquí abajo ya lee
  //    siempre de la llave correcta (la del usuario activo, nunca la de
  //    otra cuenta ni la de invitado por accidente). ──
  if (typeof KodexaSession !== 'undefined') await KodexaSession.bootstrap();

  // Fase 3 del CMS: espera a que el contenido real (lecciones) intente
  // cargarse desde la base de datos antes de leer lessonModules — si la
  // base de datos no responde, KodexaContent deja el respaldo de lessons.js.
  if (typeof KodexaContent !== 'undefined') await KodexaContent.ready();

  // ─── 1. ELEMENTOS DEL DOM ───
  const lessonTag          = document.getElementById('lessonTag');
  const lessonTitle        = document.getElementById('lessonTitle');
  const lessonInstructions = document.getElementById('lessonInstructions');
  const codeInput          = document.getElementById('codeInput');
  const outputFrame        = document.getElementById('outputFrame');
  const validateBtn        = document.getElementById('validateBtn');
  const lessonProgressFill = document.getElementById('lessonProgressFill');
  const livesCountSpan     = document.getElementById('livesCount');
  const pointsCountSpan    = document.getElementById('pointsCount');
  const successModal       = document.getElementById('successModal');
  const errorModal         = document.getElementById('errorModal');
  const gameOverModal      = document.getElementById('gameOverModal');
  const errorMessage       = document.getElementById('errorMessage');
  const aiMentorSuccess    = document.getElementById('aiMentorSuccess');
  const nextLessonBtn      = successModal.querySelector('.next-lesson');
  const retryBtn           = errorModal.querySelector('.retry');
  const closeBtns          = document.querySelectorAll('.modal-close');
  const goToDashboardBtn   = document.getElementById('goToDashboardBtn');
  const exitBtn            = document.getElementById('exitBtn');
  const hintBtn            = document.getElementById('hintBtn');
  const hintBox            = document.getElementById('hintBox');
  const hintText           = document.getElementById('hintText');
  const streakBadge        = document.getElementById('streakBadge');
  const livesRefillBtn     = document.getElementById('livesRefillBtn');
  const livesModal         = document.getElementById('livesModal');
  const livesModalClose    = document.getElementById('livesModalClose');

  if (typeof allLessonsFlat === 'undefined') {
    console.error('¡ERROR FATAL! lessons.js no está cargado.');
    return;
  }

  // ─── 2. RUTAS ───
  const ROUTES = {
    html:       { key: "html",       label: "HTML5",      color: "#F97316", dim: "rgba(249,115,22,0.15)" },
    css:        { key: "css",        label: "CSS3",        color: "#22D3EE", dim: "rgba(34,211,238,0.15)" },
    javascript: { key: "javascript", label: "JavaScript",  color: "#EAB308", dim: "rgba(234,179,8,0.15)" }
  };

  function routeKeyFromParam(param) {
    if (param === "js") return "javascript";
    if (ROUTES[param]) return param;
    return null;
  }

  function paramFromRouteKey(key) {
    return key === "javascript" ? "js" : key;
  }

  // ─── Modo (Individual vs Full Stack) y curso actual ───
  // Se lee AQUÍ (antes del primer loadProgress()) porque el progreso ahora
  // depende de en qué "track" estamos: modo=individual&curso=html guarda su
  // propio avance, totalmente separado de modo=fullstack (que usa un único
  // track "fullstack:fullstack" sin importar en qué paso del camino vaya).
  // Compatibilidad: los enlaces viejos con solo `?ruta=` (sin `?modo=`)
  // siguen funcionando como si fueran Individual — así no se rompe ningún
  // enlace guardado de antes de este cambio.
  const earlyParams = new URLSearchParams(window.location.search);
  const currentMode = earlyParams.get('modo') === 'fullstack' ? 'fullstack' : 'individual';
  const currentRouteKey = routeKeyFromParam(earlyParams.get('curso') || earlyParams.get('ruta')) || 'html';
  // La llave de "track" para KodexaState: en modo individual es el curso
  // mismo; en Full Stack SIEMPRE es "fullstack", sin importar si estamos
  // en el paso de HTML, CSS o JS — todo el camino comparte un solo track.
  const currentCourseForTrack = currentMode === 'fullstack' ? 'fullstack' : currentRouteKey;

  // ─── 3. ESTADO ───
  let currentLesson;
  let isPracticeSession = false;
  let failCount = 0;          // Intentos fallidos en la lección actual
  let hintShown = false;
  let lastErrorMessage = '';  // Último mensaje de error mostrado (para el botón de ayuda IA)

  // Combina el track actual (completed/points/lives/lastLifeLostAt) con los
  // campos GLOBALES de racha (streak/lastActivityDate/lastStreakBonusDate)
  // en un solo objeto de trabajo — así el resto del archivo (que ya usaba
  // `progress.X` para todo) no necesita reescribirse por completo. Al
  // guardar, saveProgress() separa de nuevo cada campo a su lugar correcto.
  function loadProgress() {
    const track = KodexaState.loadTrack(currentMode, currentCourseForTrack);
    const g = KodexaState.load();
    return { ...track, streak: g.streak, lastActivityDate: g.lastActivityDate, lastStreakBonusDate: g.lastStreakBonusDate };
  }

  function saveProgress(p) {
    const { streak, lastActivityDate, lastStreakBonusDate, ...trackFields } = p;
    KodexaState.saveTrack(currentMode, currentCourseForTrack, trackFields);
    const g = KodexaState.load();
    g.streak = streak;
    g.lastActivityDate = lastActivityDate;
    g.lastStreakBonusDate = lastStreakBonusDate;
    KodexaState.save(g);
  }

  let progress = loadProgress();

  // Construye la URL de vuelta al mapa de niveles, preservando modo/curso.
  function mapUrl() {
    return currentMode === 'fullstack'
      ? `niveles.html?modo=fullstack`
      : `niveles.html?modo=individual&curso=${paramFromRouteKey(currentRouteKey)}`;
  }

  function leccionUrl(lessonId) {
    const base = currentMode === 'fullstack'
      ? `leccion.html?modo=fullstack&curso=${paramFromRouteKey(currentRouteKey)}`
      : `leccion.html?modo=individual&curso=${paramFromRouteKey(currentRouteKey)}`;
    return `${base}&nivel=${lessonId}`;
  }

  function backToMap() {
    window.location.href = mapUrl();
  }

  // ─── 4. RACHA DIARIA ───
  function updateStreak(won) {
    if (!won) return;
    const today = new Date().toDateString();
    const last  = progress.lastActivityDate;

    if (last === today) {
      // Ya jugó hoy, racha sin cambios
    } else if (last === new Date(Date.now() - 86400000).toDateString()) {
      // Ayer jugó → extender racha
      progress.streak = (progress.streak || 0) + 1;
      progress.lastActivityDate = today;
    } else {
      // Más de un día sin jugar → resetear
      progress.streak = 1;
      progress.lastActivityDate = today;
    }
    saveProgress(progress);
    renderStreak();
  }

  function renderStreak() {
    if (!streakBadge) return;
    const s = progress.streak || 0;
    if (s > 0) {
      streakBadge.textContent = `🔥 ${s} día${s !== 1 ? 's' : ''}`;
      streakBadge.style.display = 'flex';
    } else {
      streakBadge.style.display = 'none';
    }
  }

  // ─── 5. SISTEMA DE VIDAS ───

  const MAX_LIVES = 5;
  const REGEN_INTERVAL_MS = 30 * 60 * 1000; // 30 minutos

  // Banco de preguntas de trivia de código
  const TRIVIA_QUESTIONS = [
    {
      q: "¿Cuál es la forma correcta de crear un párrafo en HTML?",
      options: ["<paragraph>Texto</paragraph>", "<p>Texto</p>", "<text>Texto</text>", "<div>Texto</div>"],
      correct: 1,
      explain: "La etiqueta <code>&lt;p&gt;</code> define un párrafo en HTML."
    },
    {
      q: "En CSS, ¿qué propiedad cambia el color del texto?",
      options: ["text-color", "font-color", "color", "foreground"],
      correct: 2,
      explain: "<code>color</code> es la propiedad CSS para el color del texto."
    },
    {
      q: "¿Cuál de estos declara una variable en JavaScript moderno?",
      options: ["var x = 5", "let x = 5", "int x = 5", "variable x = 5"],
      correct: 1,
      explain: "<code>let</code> y <code>const</code> son las formas modernas de declarar variables en JS."
    },
    {
      q: "¿Qué atributo HTML define la URL de destino de un enlace?",
      options: ["src", "url", "href", "link"],
      correct: 2,
      explain: "El atributo <code>href</code> (Hypertext Reference) define la URL de un enlace <code>&lt;a&gt;</code>."
    },
    {
      q: "¿Cuál es la propiedad CSS para hacer un elemento flexible?",
      options: ["display: block", "display: flex", "display: grid", "display: inline"],
      correct: 1,
      explain: "<code>display: flex</code> activa el modelo Flexbox, ideal para alinear elementos."
    },
    {
      q: "En JavaScript, ¿cómo se imprime algo en la consola?",
      options: ["print('hola')", "echo('hola')", "console.log('hola')", "log.console('hola')"],
      correct: 2,
      explain: "<code>console.log()</code> es el método estándar para imprimir en la consola del navegador."
    },
    {
      q: "¿Qué etiqueta HTML se usa para la imagen más importante de la página?",
      options: ["<picture>", "<img>", "<image>", "<photo>"],
      correct: 1,
      explain: "<code>&lt;img&gt;</code> es la etiqueta para insertar imágenes, con atributo <code>src</code> para la URL."
    },
    {
      q: "¿Qué símbolo se usa para seleccionar una clase en CSS?",
      options: ["#", ".", "@", "&"],
      correct: 1,
      explain: "El punto <code>.</code> selecciona clases. El <code>#</code> selecciona IDs."
    },
    {
      q: "¿Cuál operador compara valor Y tipo en JavaScript?",
      options: ["==", "=", "===", "!=="],
      correct: 2,
      explain: "<code>===</code> es igualdad estricta: compara valor y tipo. <code>==</code> solo compara valor."
    },
    {
      q: "¿Qué etiqueta HTML crea una lista sin orden (viñetas)?",
      options: ["<ol>", "<list>", "<ul>", "<li>"],
      correct: 2,
      explain: "<code>&lt;ul&gt;</code> = Unordered List. <code>&lt;ol&gt;</code> = Ordered List (numerada)."
    },
    {
      q: "En CSS, ¿cómo se aplica un estilo SOLO a elementos dentro de un .container?",
      options: [".container + p", ".container p", ".container > p", "Todos los anteriores según el caso"],
      correct: 3,
      explain: "Depende del caso: <code>.container p</code> (todos los hijos), <code>> p</code> (hijos directos), <code>+ p</code> (hermano inmediato)."
    },
    {
      q: "¿Qué hace <code>document.getElementById('id')</code>?",
      options: [
        "Crea un elemento con ese ID",
        "Selecciona el primer elemento con ese ID del DOM",
        "Elimina el elemento con ese ID",
        "Cambia el ID del elemento"
      ],
      correct: 1,
      explain: "Busca y retorna el primer elemento del DOM que tenga ese <code>id</code> específico."
    }
  ];

  // Inicializar regen timer en progreso si no existe
  function initRegenTimer() {
    if (!progress.lastLifeLostAt) return;
    if (progress.lives >= MAX_LIVES) return;

    const now = Date.now();
    const elapsed = now - progress.lastLifeLostAt;
    const livesEarned = Math.floor(elapsed / REGEN_INTERVAL_MS);

    if (livesEarned > 0) {
      const gained = Math.min(livesEarned, MAX_LIVES - progress.lives);
      progress.lives = Math.min(progress.lives + gained, MAX_LIVES);
      // Ajustar el timestamp para el próximo ciclo
      progress.lastLifeLostAt = progress.lastLifeLostAt + (livesEarned * REGEN_INTERVAL_MS);
      if (progress.lives >= MAX_LIVES) progress.lastLifeLostAt = null;
      saveProgress(progress);
      updateStatsUI();
      if (typeof KodexaSync !== 'undefined') KodexaSync.pushNow();
    }
  }

  function getTimeToNextLife() {
    if (!progress.lastLifeLostAt || progress.lives >= MAX_LIVES) return null;
    const elapsed = Date.now() - progress.lastLifeLostAt;
    const remaining = REGEN_INTERVAL_MS - (elapsed % REGEN_INTERVAL_MS);
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  // Marcar cuándo se perdió la vida para el timer de regen
  function markLifeLost() {
    if (!progress.lastLifeLostAt) {
      progress.lastLifeLostAt = Date.now();
      saveProgress(progress);
    }
  }

  // ─── UI del Modal de Vidas ───
  function openLivesModal() {
    if (!livesModal) return;
    renderLivesModal();
    livesModal.classList.add('show');
  }

  function closeLivesModal() {
    if (!livesModal) return;
    livesModal.classList.remove('show');
    showMethodsPanel();
  }

  function showMethodsPanel() {
    const methods = document.getElementById('livesMethods');
    const trivia  = document.getElementById('triviaPanel');
    const ad      = document.getElementById('adPanel');
    if (methods) methods.style.display = 'block';
    if (trivia)  trivia.style.display  = 'none';
    if (ad)      ad.style.display      = 'none';
  }

  function renderLivesModal() {
    // Actualizar timer
    const timerDesc = document.getElementById('timerDesc');
    const timerTag  = document.getElementById('timerTag');
    if (timerDesc && timerTag) {
      if (progress.lives >= MAX_LIVES) {
        timerDesc.textContent = '¡Ya tienes las vidas al máximo!';
        timerTag.textContent  = '✓ Lleno';
      } else {
        const t = getTimeToNextLife();
        if (t) {
          timerDesc.textContent = `Próxima vida en ${t}`;
          timerTag.textContent  = t;
        } else {
          timerDesc.textContent = 'Una vida cada 30 min sin jugar';
          timerTag.textContent  = 'Automático';
        }
      }
    }

    // Bonus de racha
    const streakBonusDesc = document.getElementById('streakBonusDesc');
    const streakBonusTag  = document.getElementById('streakBonusTag');
    if (streakBonusDesc && streakBonusTag) {
      const s = progress.streak || 0;
      if (s >= 3) {
        streakBonusDesc.textContent = `¡Racha de ${s} días! Ganaste +1 vida de bonus`;
        streakBonusTag.textContent  = '+1 ❤ hoy';
        streakBonusTag.className    = 'lm-tag lm-tag-green';
      } else if (s > 0) {
        streakBonusDesc.textContent = `Racha de ${s} día(s). ¡Llega a 3 para bonus!`;
        streakBonusTag.textContent  = `${s}/3 días`;
      } else {
        streakBonusDesc.textContent = 'Juega 3 días seguidos para ganar +1 vida';
        streakBonusTag.textContent  = '0/3 días';
      }
    }
  }

  // ─── TRIVIA ───
  let currentTriviaIdx = -1;

  function showTrivia() {
    const methods = document.getElementById('livesMethods');
    const triviaPanel = document.getElementById('triviaPanel');
    if (!methods || !triviaPanel) return;

    // Elegir pregunta aleatoria
    currentTriviaIdx = Math.floor(Math.random() * TRIVIA_QUESTIONS.length);
    const q = TRIVIA_QUESTIONS[currentTriviaIdx];

    document.getElementById('triviaQuestion').innerHTML = q.q;
    const optContainer = document.getElementById('triviaOptions');
    optContainer.innerHTML = '';

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'trivia-option';
      btn.innerHTML = opt;
      btn.addEventListener('click', () => answerTrivia(i));
      optContainer.appendChild(btn);
    });

    document.getElementById('triviaFeedback').style.display = 'none';
    methods.style.display = 'none';
    triviaPanel.style.display = 'block';
  }

  function answerTrivia(chosen) {
    const q = TRIVIA_QUESTIONS[currentTriviaIdx];
    const opts = document.querySelectorAll('.trivia-option');
    const feedback = document.getElementById('triviaFeedback');

    // Deshabilitar todas las opciones
    opts.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.correct) btn.classList.add('correct');
      else if (i === chosen && chosen !== q.correct) btn.classList.add('wrong');
    });

    if (chosen === q.correct) {
      // ¡Correcto! Dar vida
      progress.lives = Math.min(progress.lives + 1, MAX_LIVES);
      if (progress.lives < MAX_LIVES) progress.lastLifeLostAt = Date.now();
      else progress.lastLifeLostAt = null;
      saveProgress(progress);
      updateStatsUI();

      feedback.style.display = 'block';
      feedback.style.background = 'rgba(34,197,94,0.1)';
      feedback.style.border = '1px solid rgba(34,197,94,0.3)';
      feedback.style.color = '#4ade80';
      feedback.innerHTML = `✓ ¡Correcto! +1 ❤ — ${q.explain}<br><br><button class="btn btn-green" onclick="closeLivesModalGlobal()" style="width:100%;justify-content:center;margin-top:0.5rem;">¡Genial, seguir jugando!</button>`;
    } else {
      feedback.style.display = 'block';
      feedback.style.background = 'rgba(251,113,133,0.08)';
      feedback.style.border = '1px solid rgba(251,113,133,0.25)';
      feedback.style.color = '#fb7185';
      feedback.innerHTML = `✗ Incorrecto. La respuesta era: <strong>${q.options[q.correct]}</strong>.<br>${q.explain}<br><br><button class="btn btn-ghost" onclick="retryTriviaGlobal()" style="width:100%;justify-content:center;margin-top:0.5rem;">Intentar con otra pregunta</button>`;
    }
  }

  // Funciones globales para los botones inline del HTML
  window.closeLivesModalGlobal = closeLivesModal;
  window.retryTriviaGlobal = showTrivia;

  // ─── VIDEO (simulado) ───
  let adTimer = null;

  function showAdPanel() {
    const methods = document.getElementById('livesMethods');
    const adPanel = document.getElementById('adPanel');
    if (!methods || !adPanel) return;

    methods.style.display = 'none';
    adPanel.style.display = 'block';

    let secs = 30;
    const countdown  = document.getElementById('adCountdown');
    const fill       = document.getElementById('adProgressFill');
    const claimBtn   = document.getElementById('adClaimBtn');

    if (countdown) countdown.textContent = secs;
    if (fill) fill.style.width = '0%';
    if (claimBtn) claimBtn.style.display = 'none';

    clearInterval(adTimer);
    adTimer = setInterval(() => {
      secs--;
      if (countdown) countdown.textContent = secs;
      if (fill) fill.style.width = ((30 - secs) / 30 * 100) + '%';
      if (secs <= 0) {
        clearInterval(adTimer);
        if (countdown) countdown.textContent = '✓';
        if (claimBtn) claimBtn.style.display = 'flex';
      }
    }, 1000);
  }

  function claimAdLife() {
    progress.lives = Math.min(progress.lives + 1, MAX_LIVES);
    if (progress.lives >= MAX_LIVES) progress.lastLifeLostAt = null;
    saveProgress(progress);
    updateStatsUI();
    closeLivesModal();
  }

  // Bonus automático de racha ≥3 (una vez por día)
  function applyStreakBonus() {
    const today = new Date().toDateString();
    if ((progress.streak || 0) >= 3 && progress.lastStreakBonusDate !== today) {
      progress.lives = Math.min(progress.lives + 1, MAX_LIVES);
      progress.lastStreakBonusDate = today;
      saveProgress(progress);
      updateStatsUI();
    }
  }

  // Ticker cada segundo para actualizar timer en modal
  setInterval(() => {
    initRegenTimer();
    const timerTag = document.getElementById('timerTag');
    const timerDesc = document.getElementById('timerDesc');
    if (livesModal && livesModal.classList.contains('show') && timerTag && timerDesc) {
      if (progress.lives >= MAX_LIVES) {
        timerDesc.textContent = '¡Vidas al máximo!';
        timerTag.textContent  = '✓ Lleno';
      } else {
        const t = getTimeToNextLife();
        if (t) {
          timerDesc.textContent = `Próxima vida en ${t}`;
          timerTag.textContent  = t;
        }
      }
    }
  }, 1000);

  // ─── EVENTOS DEL MODAL DE VIDAS ───
  if (livesRefillBtn) livesRefillBtn.addEventListener('click', openLivesModal);
  if (livesModalClose) livesModalClose.addEventListener('click', closeLivesModal);

  const methodTrivia = document.getElementById('methodTrivia');
  const methodAd     = document.getElementById('methodAd');
  const triviaBack   = document.getElementById('triviaBack');
  const adBack       = document.getElementById('adBack');
  const adClaimBtn   = document.getElementById('adClaimBtn');

  if (methodTrivia) methodTrivia.addEventListener('click', showTrivia);
  if (methodAd)     methodAd.addEventListener('click', showAdPanel);
  if (triviaBack)   triviaBack.addEventListener('click', showMethodsPanel);
  if (adBack)       adBack.addEventListener('click', () => { clearInterval(adTimer); showMethodsPanel(); });
  if (adClaimBtn)   adClaimBtn.addEventListener('click', claimAdLife);

  // ─── 5b. FIN SISTEMA DE VIDAS ───

  // ─── 6. MENTOR IA REAL (API de Claude) ───
  async function fetchAIMentorFeedback(lessonTitle, userCode, topic) {
    aiMentorSuccess.innerHTML = `<p class="ai-loading"><span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span> Analizando tu solución…</p>`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: `Eres un mentor de programación amigable y conciso para Kodexa, una plataforma educativa de código para principiantes hispanohablantes.
El estudiante acaba de completar correctamente una lección. Tu tarea:
1. Felicítalo brevemente (1 frase).
2. Explica en 2-3 oraciones qué aprendió y por qué es importante.
3. Da UN tip avanzado o variante interesante relacionada con el tema.
4. Usa código de ejemplo corto si ayuda (en etiquetas <code> o <pre><code>).
Responde SOLO en HTML simple (párrafos <p>, bloques <pre><code>, inline <code>). Sin markdown. Sin encabezados grandes. Máximo 5 párrafos. Tono: motivador, cercano, preciso.`,
          messages: [
            {
              role: "user",
              content: `Lección completada: "${lessonTitle}"
Tema: ${topic || 'programación web'}

Código del estudiante:
${userCode}

Por favor da retroalimentación personalizada basada en su código real.`
            }
          ]
        })
      });

      if (!response.ok) throw new Error(`API error ${response.status}`);
      const data = await response.json();
      const text = data.content?.map(b => b.text || '').join('') || '';
      aiMentorSuccess.innerHTML = text || `<p>¡Excelente trabajo!</p>`;
    } catch (e) {
      console.error('Mentor IA error:', e);
      aiMentorSuccess.innerHTML = `<p>¡Muy bien! Has completado la lección correctamente. Sigue practicando para afianzar lo aprendido.</p>`;
    }
  }

  // ─── 6. CARGA DE LECCIÓN ───
  function loadLessonById(routeKey, lessonId) {
    const route = ROUTES[routeKey];

    currentLesson = allLessonsFlat.find(l => l.id === lessonId);
    if (!currentLesson) { alert('Error: lección no encontrada.'); backToMap(); return; }

    if (progress.lives <= 0 && !progress.completed.includes(currentLesson.id)) {
      alert('¡No tienes vidas! Practica una lección completada para recuperar una.');
      backToMap(); return;
    }

    applyRouteTheme(route);

    const moduleLessons = lessonModules[routeKey].lessons;
    const indexInRoute  = moduleLessons.findIndex(l => l.id === currentLesson.id);
    const pct = Math.round((indexInRoute / moduleLessons.length) * 100);
    lessonProgressFill.style.width = pct + '%';

    lessonTag.textContent          = `// ${route.label} · Nivel ${indexInRoute + 1} de ${moduleLessons.length}`;
    lessonTitle.textContent        = currentLesson.title;
    renderLessonContent();
    codeInput.value                = currentLesson.startCode;
    document.title                 = `Kodexa — ${currentLesson.title}`;

    resetAttemptState();
    updatePreview();
    hideModals();
  }

  function loadPracticeLesson(routeKey) {
    isPracticeSession = true;
    const route = ROUTES[routeKey];

    const completedLessons = allLessonsFlat.filter(l => progress.completed.includes(l.id));
    if (completedLessons.length === 0) {
      alert('Completa al menos una lección para poder practicar.');
      backToMap(); return;
    }

    currentLesson = completedLessons[Math.floor(Math.random() * completedLessons.length)];
    applyRouteTheme(route);

    lessonProgressFill.style.width = '100%';
    lessonTag.textContent          = `// Sesión de práctica`;
    lessonTitle.textContent        = '¡Sesión de práctica!';
    renderLessonContent();
    codeInput.value                = currentLesson.startCode;
    aiMentorSuccess.innerHTML      = `<p>Complétalo correctamente para ganar una vida ❤</p>`;
    document.title                 = 'Kodexa — Práctica';

    resetAttemptState();
    updatePreview();
    hideModals();
  }

  function applyRouteTheme(route) {
    document.documentElement.style.setProperty('--route', route.color);
    document.documentElement.style.setProperty('--route-dim', route.dim);
  }

  function resetAttemptState() {
    failCount  = 0;
    hintShown  = false;
    if (hintBtn) hintBtn.style.display = 'none';
    if (hintBox) hintBox.style.display = 'none';
    aiMentorSuccess.innerHTML = `<p><i>Resuelve el ejercicio para recibir retroalimentación.</i></p>`;
  }

  // ─── 7. VALIDADOR MEJORADO ───
  // Captura console.log ANTES de que el iframe cargue para no re-ejecutar scripts
  let capturedLogs = [];
  const consolePanel = document.getElementById('consolePanel');
  const consoleBody  = document.getElementById('consoleBody');

  function renderConsolePanel(logs) {
    if (!consoleBody) return;
    if (!logs || !logs.length) {
      consoleBody.innerHTML = `<div class="console-empty">Aquí verás lo que imprimas con <code>console.log()</code> — no necesitas abrir la consola del navegador.</div>`;
      return;
    }
    consoleBody.innerHTML = logs.map(entry => `
      <div class="console-line${entry.isError ? ' console-line-error' : ''}">
        <span class="console-line-arrow">${entry.isError ? '✕' : '›'}</span>
        <span>${entry.text.replace(/</g, '&lt;')}</span>
      </div>
    `).join('');
    consoleBody.scrollTop = consoleBody.scrollHeight;
  }

  function updatePreview() {
    capturedLogs = [];
    if (consolePanel) consolePanel.classList.toggle('show', !!(currentLesson && currentLesson.language === 'javascript'));
    try {
      const frameDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;
      if (!frameDoc) return;

      // Inyectar interceptor de console.log (y de errores) en el iframe antes de escribir el contenido del usuario.
      // Esto es lo que le permite a Kodexa mostrar la consola DENTRO de la plataforma —
      // el estudiante nunca necesita abrir las herramientas de desarrollador del navegador.
      const interceptCode = `<script>
        (function() {
          var _log = console.log.bind(console);
          console.log = function() {
            var msg = Array.prototype.slice.call(arguments).map(String).join(' ');
            window.__czLogs = window.__czLogs || [];
            window.__czLogs.push({ text: msg, isError: false });
            _log.apply(console, arguments);
          };
          window.addEventListener('error', function(e) {
            window.__czLogs = window.__czLogs || [];
            window.__czLogs.push({ text: e.message, isError: true });
          });
        })();
      <\/script>`;

      frameDoc.open();
      frameDoc.write(interceptCode + codeInput.value);
      frameDoc.close();

      const logs = (outputFrame.contentWindow && outputFrame.contentWindow.__czLogs) || [];
      capturedLogs = logs.map(l => l.text);
      if (currentLesson && currentLesson.language === 'javascript') renderConsolePanel(logs);
    } catch (e) {
      console.error('updatePreview error:', e);
    }
  }

  function normalizeText(text) {
    if (typeof text !== 'string') return '';
    return text.trim().toLowerCase().replace(/[.,;]/g, '');
  }

  function runValidation() {
    // Actualiza preview justo antes de validar para capturar los logs frescos
    updatePreview();

    // Pequeño delay para que el iframe termine de cargar
    setTimeout(() => {
      doValidation();
    }, 120);
  }

  function doValidation() {
    const frameDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;
    if (!currentLesson) return;

    const rules    = Array.isArray(currentLesson.validation)
      ? currentLesson.validation
      : [currentLesson.validation];

    let isValid         = true;
    let specificError   = null;

    try {
      for (const rule of rules) {
        let rulePassed = false;

        switch (rule.type) {
          case "querySelector": {
            const el      = frameDoc.querySelector(rule.selector);
            const userTxt = normalizeText(el ? el.textContent : '');
            const expTxt  = normalizeText(rule.content);
            if (el && userTxt === expTxt) { rulePassed = true; break; }
            specificError = !el
              ? `¡Ups! No encontré ninguna etiqueta <code>${rule.selector}</code>.`
              : `El texto dentro de tu <code>${rule.selector}</code> es incorrecto.`;
            break;
          }
          case "hasAttribute": {
            const el = frameDoc.querySelector(rule.selector);
            if (el && el.getAttribute(rule.attribute) === rule.value) { rulePassed = true; break; }
            specificError = !el
              ? `No encontré la etiqueta <code>${rule.selector}</code>.`
              : `Asegúrate de que tu <code>${rule.selector}</code> tenga <code>${rule.attribute}="${rule.value}"</code>.`;
            break;
          }
          case "nestedSelector": {
            const el      = frameDoc.querySelector(rule.selector);
            const userTxt = normalizeText(el ? el.textContent : '');
            const expTxt  = normalizeText(rule.content);
            if (el && userTxt === expTxt) { rulePassed = true; break; }
            specificError = !el
              ? `¡Ups! No encontré la estructura correcta.`
              : `El texto dentro de <code>${rule.selector.split('>').pop().trim()}</code> es incorrecto.`;
            break;
          }
          case "hasCssProperty": {
            const el = frameDoc.querySelector(rule.selector);
            if (!el) { specificError = `No encontré el elemento <code>${rule.selector}</code>.`; break; }
            const style    = frameDoc.defaultView.getComputedStyle(el);
            const userVal  = (style.getPropertyValue(rule.property) || '').replace(/\s/g, '');
            const expVal   = rule.value.replace(/\s/g, '');
            if (userVal === expVal) { rulePassed = true; break; }
            specificError = rule.errorHint || `El estilo <code>${rule.property}</code> de <code>${rule.selector}</code> no es correcto.`;
            break;
          }
          case "runAndCheckConsole": {
            // Leer los logs que el interceptor capturó durante la carga del iframe
            let logs = [];
            try {
              logs = outputFrame.contentWindow.__czLogs || [];
            } catch(e) { logs = []; }

            const userOutput = logs.join('\n').trim();
            const expected   = Array.isArray(rule.expectedOutput)
              ? rule.expectedOutput.join('\n').trim()
              : String(rule.expectedOutput).trim();

            if (userOutput === expected) { rulePassed = true; break; }
            specificError = `La consola mostró:<br><code>${userOutput || '(vacío)'}</code><br>pero se esperaba:<br><code>${expected}</code>.`;
            break;
          }
          case "multipleConsole": {
            // Nuevo tipo: valida múltiples líneas de consola
            let logs = [];
            try { logs = outputFrame.contentWindow.__czLogs || []; } catch(e) { logs = []; }
            const expected = Array.isArray(rule.expectedOutput) ? rule.expectedOutput : [rule.expectedOutput];
            const userLogs = logs.map(l => l.trim());
            const allMatch = expected.every((exp, i) => userLogs[i] === String(exp));
            if (allMatch) { rulePassed = true; break; }
            specificError = `La consola mostró:<br><code>${userLogs.join(', ') || '(vacío)'}</code><br>pero se esperaba:<br><code>${expected.join(', ')}</code>.`;
            break;
          }
          case "hasText": {
            // Nuevo tipo: comprueba si el body contiene un texto (sin selector exacto)
            const bodyText = normalizeText(frameDoc.body ? frameDoc.body.textContent : '');
            const needle   = normalizeText(rule.content);
            if (bodyText.includes(needle)) { rulePassed = true; break; }
            specificError = `No encontré el texto <code>${rule.content}</code> en la página.`;
            break;
          }
        }

        if (!rulePassed) {
          isValid = false;
          if (!specificError) specificError = currentLesson.aiMentor.errorHint;
          break;
        }
      }
    } catch (e) {
      console.error('Error en validación:', e);
      isValid      = false;
      specificError = 'Tu código parece tener un error de sintaxis que impidió la validación.';
    }

    // ─── Lógica de vidas / puntos ───
    if (isValid) {
      const wasAlreadyCompleted = progress.completed.includes(currentLesson.id);
      // Los 10 XP se otorgan SOLO la primera vez que se completa esta
      // lección — antes esto no se validaba, y volver a resolver una
      // lección ya aprobada sumaba puntos otra vez, indefinidamente.
      if (!wasAlreadyCompleted) progress.points += 10;
      if (isPracticeSession && progress.lives < 5) progress.lives += 1;
      const set = new Set(progress.completed);
      set.add(currentLesson.id);
      progress.completed = Array.from(set);
      updateStreak(true);
      saveProgress(progress);
      updateStatsUI();
      showSuccessModal();

      // ── Núcleo de estado compartido: estadísticas, objetivos y logros ──
      // (antes decía "window.KodexaState" — KodexaState se declara con
      // const en kodexa-state.js, así que NUNCA se cuelga de window; ese
      // chequeo siempre fallaba en silencio y por eso ni la Precisión ni
      // los avisos instantáneos de nivel/logro se estaban disparando.)
      if (typeof KodexaState !== 'undefined' && !isPracticeSession) {
        KodexaState.recordAttempt(true);
        if (!wasAlreadyCompleted) {
          const newAchievements = KodexaState.recordLessonCompleted(currentMode, currentCourseForTrack);
          const levelUpInfo = KodexaState.checkLevelUp(currentMode, currentCourseForTrack);
          if (levelUpInfo) {
            showLevelUpToast(levelUpInfo);
            progress = loadProgress();
            updateStatsUI();
          }
          if (newAchievements.length) showAchievementToast(newAchievements);

          // ¿Se completó la ruta al 100%? Avisar sobre el certificado disponible.
          if (typeof lessonModules !== 'undefined' && lessonModules[currentRouteKey]) {
            const routeLessons = lessonModules[currentRouteKey].lessons;
            const allDone = routeLessons.every(l => progress.completed.includes(l.id));
            if (allDone) showRouteCompletedToast(currentRouteKey);
          }

          // Sube el progreso a la nube de inmediato (si hay sesión activa) en
          // vez de esperar el ciclo de 15s del auto-sync, para no arriesgar
          // perder esta lección si el usuario cierra la pestaña enseguida.
          if (typeof KodexaSync !== 'undefined') KodexaSync.pushNow();
        }
      }
    } else {
      failCount++;
      if (typeof KodexaState !== 'undefined' && !isPracticeSession) KodexaState.recordAttempt(false);

      // Mostrar botón de pista tras el 2.º intento fallido
      if (failCount >= 2 && hintBtn && !hintShown) {
        hintBtn.style.display = 'flex';
      }

      const finalError = specificError || currentLesson.aiMentor.errorHint;
      if (!isPracticeSession) {
        if (progress.lives > 0) {
          progress.lives = Math.max(0, progress.lives - 1);
          markLifeLost();
          saveProgress(progress);
          updateStatsUI();
          // Subir de inmediato: si el usuario se queda sin vidas y cierra la
          // pestaña o cambia de dispositivo antes del ciclo de 15s del
          // auto-sync, la nube nunca se enteraba de que ya no tenía vidas.
          if (typeof KodexaSync !== 'undefined') KodexaSync.pushNow();
        }
        if (progress.lives <= 0) showGameOverModal();
        else showErrorModal(finalError);
      } else {
        showErrorModal(finalError);
      }
    }
  }

  // ─── 8. UI ───
  function updateStatsUI() {
    livesCountSpan.textContent  = progress.lives;
    pointsCountSpan.textContent = progress.points;
  }

  // Debounce para el preview en tiempo real
  let debounceTimer;
  codeInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(updatePreview, 400);
  });

  function showErrorModal(message) {
    errorMessage.innerHTML = message;
    lastErrorMessage = message;
    const aiHelp = document.getElementById('aiErrorHelp');
    if (aiHelp) { aiHelp.style.display = 'none'; aiHelp.innerHTML = ''; }
    errorModal.classList.add('show');
  }

  function showGameOverModal() { gameOverModal.classList.add('show'); }

  function hideModals() {
    successModal.classList.remove('show');
    errorModal.classList.remove('show');
    gameOverModal.classList.remove('show');
  }

  function showSuccessModal() {
    successModal.classList.add('show');
    spawnConfetti();

    if (isPracticeSession) {
      aiMentorSuccess.innerHTML = `<p>¡Buen trabajo! Has recuperado <strong>+1 vida</strong> ❤</p>`;
      return;
    }

    const mentorConfig = currentLesson.aiMentor.success;
    if (mentorConfig && mentorConfig.type === "dynamic") {
      fetchAIMentorFeedback(currentLesson.title, codeInput.value, mentorConfig.topic);
    } else if (typeof mentorConfig === 'string') {
      aiMentorSuccess.innerHTML = mentorConfig;
    } else {
      fetchAIMentorFeedback(currentLesson.title, codeInput.value, currentLesson.language);
    }
  }

  // ─── 9. CONFETTI ───
  function spawnConfetti() {
    const colors = ['#3B82F6','#22C55E','#EAB308','#A855F7','#F97316','#22D3EE'];
    const container = document.createElement('div');
    container.id = 'confetti-container';
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;';
    document.body.appendChild(container);

    for (let i = 0; i < 80; i++) {
      const p = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size  = 6 + Math.random() * 8;
      const left  = Math.random() * 100;
      const delay = Math.random() * 0.6;
      const dur   = 1.8 + Math.random() * 1.2;
      const rot   = Math.random() * 720;

      p.style.cssText = `
        position:absolute;
        left:${left}%;
        top:-20px;
        width:${size}px;
        height:${size}px;
        background:${color};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        animation: czFall ${dur}s ${delay}s ease-in forwards;
        transform: rotate(0deg);
      `;
      container.appendChild(p);
    }

    // Inyectar keyframes si no existen
    if (!document.getElementById('czConfettiStyle')) {
      const style = document.createElement('style');
      style.id = 'czConfettiStyle';
      style.textContent = `
        @keyframes czFall {
          0%   { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
          80%  { opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg) scale(0.5); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => container.remove(), 4000);
  }

  // ─── 10. NAVEGACIÓN ───
  function goToNext() {
    if (isPracticeSession) { backToMap(); return; }
    const moduleLessons  = lessonModules[currentRouteKey].lessons;
    const indexInRoute   = moduleLessons.findIndex(l => l.id === currentLesson.id);
    const isLastInRoute  = indexInRoute === moduleLessons.length - 1;

    if (!isLastInRoute) {
      // Ir directo al siguiente nivel dentro del mismo curso
      const nextLesson = moduleLessons[indexInRoute + 1];
      window.location.href = leccionUrl(nextLesson.id);
      return;
    }

    // Se terminó este curso. En modo Full Stack, si hay un siguiente paso
    // disponible en el camino, se salta directo a su primera lección
    // (dentro del MISMO track "fullstack:fullstack" — el progreso sigue
    // siendo uno solo para toda la ruta).
    if (currentMode === 'fullstack' && typeof FULLSTACK_PATH !== 'undefined') {
      const stepIndex = FULLSTACK_PATH.steps.indexOf(currentRouteKey);
      const nextStep = FULLSTACK_PATH.steps.slice(stepIndex + 1).find(s => typeof courseIsAvailable === 'function' && courseIsAvailable(s));
      if (nextStep) {
        const firstLesson = lessonModules[nextStep].lessons[0];
        window.location.href = `leccion.html?modo=fullstack&curso=${paramFromRouteKey(nextStep)}&nivel=${firstLesson.id}`;
        return;
      }
    }

    backToMap();
  }

  // ─── 11. EVENTOS ───
  validateBtn.addEventListener('click', runValidation);
  nextLessonBtn.addEventListener('click', goToNext);
  goToDashboardBtn.addEventListener('click', backToMap);
  retryBtn.addEventListener('click', hideModals);
  closeBtns.forEach(btn => btn.addEventListener('click', hideModals));

  // ─── Ayuda IA en el modal de error ───
  // (mismo bug: "window.KodexaAI" nunca existe, así que este botón
  // nunca se activaba — el usuario podía darle clic toda la vida y no
  // pasaba nada, sin ningún error visible en la consola.)
  const aiExplainBtn = document.getElementById('aiExplainBtn');
  if (aiExplainBtn && typeof KodexaAI !== 'undefined') {
    aiExplainBtn.addEventListener('click', async () => {
      const aiHelp = document.getElementById('aiErrorHelp');
      aiHelp.style.display = 'block';
      aiHelp.innerHTML = `<span style="color:#94A3B8;">💡 Pensando…</span>`;
      aiExplainBtn.disabled = true;
      try {
        const html = await KodexaAI.explainError(
          lastErrorMessage.replace(/<[^>]*>/g, ' '),
          codeInput.value,
          currentLesson ? currentLesson.title : ''
        );
        aiHelp.innerHTML = html || '<p>No se pudo generar una explicación. Intenta de nuevo.</p>';
      } catch (e) {
        console.error('Error pidiendo ayuda a la IA:', e);
        aiHelp.innerHTML = '<p>No se pudo conectar con el mentor IA en este momento.</p>';
      } finally {
        aiExplainBtn.disabled = false;
      }
    });
  }

  // Pista progresiva
  if (hintBtn) {
    hintBtn.addEventListener('click', () => {
      hintShown = true;
      hintBtn.style.display = 'none';
      if (hintBox && currentLesson) {
        hintText.innerHTML = currentLesson.aiMentor.errorHint;
        hintBox.style.display = 'block';
      }
    });
  }

  // Tecla Tab en el editor → indenta con 2 espacios
  codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = codeInput.selectionStart;
      const end   = codeInput.selectionEnd;
      codeInput.value = codeInput.value.substring(0, start) + '  ' + codeInput.value.substring(end);
      codeInput.selectionStart = codeInput.selectionEnd = start + 2;
    }
  });

  // ─── Ruta completada al 100%: invitar a reclamar el certificado ───
  function showRouteCompletedToast(routeKey) {
    const ROUTE_LABELS = { html: 'HTML5', css: 'CSS3', javascript: 'JavaScript' };
    setTimeout(() => {
      const toast = document.createElement('div');
      toast.style.cssText = `
        position:fixed; bottom:20px; left:50%; transform:translateX(-50%) translateY(20px);
        z-index:9999; background:linear-gradient(135deg,#1E293B,#243047); border:1px solid rgba(234,179,8,0.4);
        border-radius:14px; padding:0.9rem 1.3rem; display:flex; align-items:center; gap:0.8rem;
        box-shadow:0 8px 24px rgba(0,0,0,0.4); font-family:'Inter',sans-serif; color:#F8FAFC;
        opacity:0; transition:all 0.4s ease; max-width:92vw;
      `;
      toast.innerHTML = `
        <div style="font-size:1.8rem;">🎓</div>
        <div>
          <div style="font-weight:700;font-size:0.92rem;">¡Completaste la ruta de ${ROUTE_LABELS[routeKey] || routeKey}!</div>
          <div style="font-size:0.8rem;color:#94A3B8;">Ve a Certificados para reclamar el tuyo (requiere sesión).</div>
        </div>
        <a href="certificados.html" style="background:#EAB308;color:#0F172A;padding:0.4rem 0.8rem;border-radius:8px;font-weight:700;font-size:0.8rem;text-decoration:none;white-space:nowrap;">Ver</a>
      `;
      document.body.appendChild(toast);
      requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; });
      setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 400);
      }, 6000);
    }, 700);
  }

  // ─── Celebración de subida de nivel / rango ───
  function showLevelUpToast(info) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:9998; display:flex; align-items:center; justify-content:center;
      background:rgba(15,23,42,0.55); backdrop-filter:blur(2px);
    `;
    const box = document.createElement('div');
    box.style.cssText = `
      background:linear-gradient(160deg,#1E293B,#243047);
      border:1px solid rgba(59,130,246,0.4); border-radius:20px;
      padding:2rem 2.2rem; text-align:center; max-width:340px;
      font-family:'Inter',sans-serif; color:#F8FAFC;
      box-shadow:0 16px 40px rgba(0,0,0,0.45);
      transform:scale(0.85); opacity:0; transition:all 0.35s cubic-bezier(.34,1.56,.64,1);
    `;
    const rewardsHtml = info.rewards.length
      ? info.rewards.map(r => `
          <div style="margin-top:0.6rem;font-size:0.82rem;color:#94A3B8;">
            ${r.icon} <strong style="color:#EAB308;">${r.rank}</strong>: ${r.reward}
            ${r.avatars.length ? ` · nuevos avatares: ${r.avatars.join(' ')}` : ''}
          </div>`).join('')
      : '';
    box.innerHTML = `
      <div style="font-size:3rem;margin-bottom:0.5rem;">${info.newRank.icon}</div>
      <div style="font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:1.3rem;">¡Subiste a nivel ${info.newLevel}!</div>
      <div style="color:#3B82F6;font-weight:600;margin-top:0.2rem;">${info.newRank.name}</div>
      ${rewardsHtml}
      <button id="levelUpCloseBtn" style="
        margin-top:1.3rem; background:#3B82F6; border:none; color:white;
        padding:0.6rem 1.4rem; border-radius:10px; font-weight:600; cursor:pointer; font-size:0.88rem;
      ">¡Genial!</button>
    `;
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    requestAnimationFrame(() => { box.style.transform = 'scale(1)'; box.style.opacity = '1'; });

    function close() { overlay.remove(); }
    box.querySelector('#levelUpCloseBtn').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  }

  // ─── Notificación de logro desbloqueado ───
  function showAchievementToast(achievements) {
    achievements.forEach((a, i) => {
      setTimeout(() => {
        const toast = document.createElement('div');
        toast.style.cssText = `
          position:fixed; top:${20 + i * 78}px; right:20px; z-index:9999;
          background:linear-gradient(135deg,#1E293B,#243047);
          border:1px solid rgba(234,179,8,0.4);
          border-radius:14px; padding:0.85rem 1.1rem;
          display:flex; align-items:center; gap:0.7rem;
          box-shadow:0 8px 24px rgba(0,0,0,0.35);
          font-family:'Inter',sans-serif; color:#F8FAFC;
          max-width:300px; transform:translateX(120%); transition:transform 0.4s ease;
        `;
        toast.innerHTML = `
          <div style="font-size:1.8rem;">${a.icon}</div>
          <div>
            <div style="font-size:0.7rem;color:#EAB308;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;">Logro desbloqueado</div>
            <div style="font-weight:700;font-size:0.92rem;">${a.name}</div>
            <div style="font-size:0.78rem;color:#94A3B8;">${a.desc}</div>
          </div>
        `;
        document.body.appendChild(toast);
        requestAnimationFrame(() => { toast.style.transform = 'translateX(0)'; });
        setTimeout(() => {
          toast.style.transform = 'translateX(120%)';
          setTimeout(() => toast.remove(), 400);
        }, 4500);
      }, i * 600);
    });
  }

  // ─── Modo rápido / Modo completo ───
  // Preferencia puramente de interfaz (no es progreso del estudiante), así
  // que se guarda directo en localStorage con una llave fija — no depende
  // de qué usuario tenga la sesión iniciada, es solo "cómo prefiere leer".
  const modeToggle = document.getElementById('modeToggle');
  let lessonMode = localStorage.getItem('kodexaLessonMode') || 'full';

  function renderLessonContent() {
    const hasQuick = !!currentLesson.instructionsQuick;
    // Si esta lección todavía no tiene versión rápida escrita, no tiene
    // caso mostrar el selector — se muestra directo la versión completa.
    modeToggle.style.display = hasQuick ? 'flex' : 'none';
    const useQuick = hasQuick && lessonMode === 'quick';
    lessonInstructions.innerHTML = useQuick ? currentLesson.instructionsQuick : currentLesson.instructions;
    modeToggle.querySelectorAll('.mode-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === (useQuick ? 'quick' : 'full'));
    });
  }

  modeToggle.querySelectorAll('.mode-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      lessonMode = btn.dataset.mode;
      localStorage.setItem('kodexaLessonMode', lessonMode);
      renderLessonContent();
    });
  });

  // ─── 12. CARGA INICIAL ───
  const urlParams   = new URLSearchParams(window.location.search);
  const lessonId    = parseInt(urlParams.get('nivel'));
  const isPractice  = urlParams.get('practice') === 'true';

  exitBtn.href = mapUrl();

  if (typeof KodexaState !== 'undefined') KodexaState.startSession();

  updateStatsUI();
  renderStreak();
  initRegenTimer();
  applyStreakBonus();

  if (isPractice) {
    loadPracticeLesson(currentRouteKey);
  } else {
    loadLessonById(currentRouteKey, lessonId || lessonModules[currentRouteKey].lessons[0].id);
  }
});