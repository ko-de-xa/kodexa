// --- Kodexa: Núcleo de estado compartido ---
// Sistema de MÚLTIPLES TRACKS de progreso, completamente independientes:
//   - Modo "individual": un track por curso (individual:html, individual:css, ...)
//   - Modo "fullstack": un único track para toda la ruta (fullstack:fullstack)
// Cada track tiene su propio: completado, XP, vidas, nivel. Nunca se mezclan
// entre sí, aunque dos tracks distintos reutilicen el mismo catálogo de
// lecciones (ej. "HTML" dentro de Cursos Individuales y "HTML" dentro de la
// Ruta Full Stack son avances 100% separados).
//
// Lo que SÍ es compartido entre todos los tracks (una sola vez por usuario):
// perfil, logros, proyectos, objetivos diarios/semanales, horas estudiadas,
// racha de uso diario y estadísticas de precisión (aciertos/errores).
//
// IMPORTANTE (aislamiento por usuario): el almacenamiento local usa una
// "llave activa" que cambia según quién tenga la sesión iniciada:
//   - Sin sesión (invitado): 'codeZoneProgress'.
//   - Con sesión: 'kodexa_progress_<uid>' — una llave EXCLUSIVA por usuario.
// El cambio de llave lo controla kodexa-session.js en cada carga de página,
// ANTES de que cualquier página llame a KodexaState.load()/loadTrack().

const KodexaState = (function () {
  const GUEST_KEY = 'codeZoneProgress';
  let activeKey = GUEST_KEY;
  const XP_PER_LEVEL = 100; // XP necesario para subir cada nivel (lineal, fácil de ajustar)

  const RANKS = [
    { minLevel: 1,   name: 'Novato',        icon: '🌱', unlockAvatars: ['🧑‍💻','👩‍💻','👨‍💻'], reward: null },
    { minLevel: 5,   name: 'Aprendiz',      icon: '📘', unlockAvatars: ['🦊','🐱'],               reward: 'Recarga completa de vidas' },
    { minLevel: 10,  name: 'Programador',   icon: '💻', unlockAvatars: ['🐼','🤖'],               reward: 'Recarga completa de vidas' },
    { minLevel: 20,  name: 'Desarrollador', icon: '🚀', unlockAvatars: ['🐧','🦉'],               reward: 'Recarga completa de vidas' },
    { minLevel: 35,  name: 'Ingeniero',     icon: '⚙️', unlockAvatars: ['🐢','🐉'],               reward: 'Recarga completa de vidas' },
    { minLevel: 50,  name: 'Arquitecto',    icon: '🏛️', unlockAvatars: ['🦁','🦅'],               reward: 'Recarga completa de vidas' },
    { minLevel: 75,  name: 'Maestro',       icon: '🧠', unlockAvatars: ['🧙','🥷'],               reward: 'Recarga completa de vidas' },
    { minLevel: 100, name: 'Leyenda',       icon: '👑', unlockAvatars: ['🐲','👑'],               reward: 'Recarga completa de vidas' }
  ];

  const ACHIEVEMENTS = [
    { id: 'primer_paso',    name: 'Primer paso',        icon: '🥇', desc: 'Completa tu primera lección', criteriaType: 'lessons_total', criteriaTarget: 1, category: 'progreso', criteria: p => sumCompletedAcrossTracks(p) >= 1 },
    { id: 'diez_lecciones', name: 'En marcha',          icon: '📚', desc: 'Completa 10 lecciones en total',  criteriaType: 'lessons_total', criteriaTarget: 10, category: 'progreso', criteria: p => sumCompletedAcrossTracks(p) >= 10 },
    { id: 'veinticinco',    name: 'Imparable',          icon: '🔥', desc: 'Completa 25 lecciones en total',  criteriaType: 'lessons_total', criteriaTarget: 25, category: 'progreso', criteria: p => sumCompletedAcrossTracks(p) >= 25 },
    { id: 'racha_3',        name: 'Constancia',         icon: '📅', desc: 'Alcanza una racha de 3 días',  criteriaType: 'streak_best', criteriaTarget: 3, category: 'constancia', criteria: p => (p.stats.bestStreak || 0) >= 3 },
    { id: 'racha_7',        name: 'Una semana seguida', icon: '🗓️', desc: 'Alcanza una racha de 7 días',  criteriaType: 'streak_best', criteriaTarget: 7, category: 'constancia', criteria: p => (p.stats.bestStreak || 0) >= 7 },
    { id: 'racha_30',       name: 'Hábito de hierro',   icon: '⛓️', desc: 'Alcanza una racha de 30 días', criteriaType: 'streak_best', criteriaTarget: 30, category: 'constancia', criteria: p => (p.stats.bestStreak || 0) >= 30 },
    { id: 'nivel_5',        name: 'Aprendiz oficial',   icon: '⭐', desc: 'Llega al nivel 5 (XP global)', criteriaType: 'level', criteriaTarget: 5, category: 'nivel', criteria: p => getLevel(globalXP(p)) >= 5 },
    { id: 'nivel_10',       name: 'Programador',        icon: '🌟', desc: 'Llega al nivel 10 (XP global)', criteriaType: 'level', criteriaTarget: 10, category: 'nivel', criteria: p => getLevel(globalXP(p)) >= 10 },
    { id: 'html_completo',  name: 'Maestro del HTML',   icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#E34F26'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='12' fill='#fff'>&lt;/&gt;</text></svg>", desc: 'Termina el curso individual de HTML',  criteriaType: 'course_complete', criteriaTarget: 20, criteriaCourse: 'html', category: 'maestria', criteria: p => trackCompletedCount(p, 'individual', 'html') >= 20 },
    { id: 'css_completo',   name: 'Maestro del CSS',    icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#1572B6'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='13' fill='#fff'>&#123;&#125;</text></svg>", desc: 'Termina el curso individual de CSS',   criteriaType: 'course_complete', criteriaTarget: 20, criteriaCourse: 'css', category: 'maestria', criteria: p => trackCompletedCount(p, 'individual', 'css') >= 20 },
    { id: 'js_completo',    name: 'Maestro del JS',     icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#F0DB4F'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='12' fill='#1a1a1a'>JS</text></svg>", desc: 'Termina el curso individual de JS',    criteriaType: 'course_complete', criteriaTarget: 20, criteriaCourse: 'javascript', category: 'maestria', criteria: p => trackCompletedCount(p, 'individual', 'javascript') >= 20 },
    { id: 'cinco_horas',    name: 'Cinco horas dentro', icon: '⏱️', desc: 'Acumula 5 horas estudiadas',    criteriaType: 'hours_studied', criteriaTarget: 5, category: 'precision', criteria: p => (p.hoursStudied || 0) >= 5 },
    { id: 'sin_errores',    name: 'Precisión perfecta', icon: '🎯', desc: 'Logra 10 aciertos sin fallar',  criteriaType: 'precision_run', criteriaTarget: 10, category: 'precision', criteria: p => (p.stats.bestNoErrorRun || 0) >= 10 },
    { id: 'primer_proyecto',name: 'Creador',            icon: '🛠️', desc: 'Guarda tu primer proyecto',     criteriaType: 'projects_count', criteriaTarget: 1, category: 'creacion', criteria: p => (p.projects || []).length >= 1 }
  ];

  function defaults() {
    return {
      profile: { name: '', avatarEmoji: '🧑‍💻', bio: '' },
      achievements: [],
      projects: [],
      objectives: {
        daily:  { goalMinutes: 15, minutesToday: 0, date: null },
        weekly: { goalLessons: 5, lessonsThisWeek: 0, weekStart: null }
      },
      hoursStudied: 0,
      streak: 0,
      lastActivityDate: null,
      lastStreakBonusDate: null,
      lastSeenLevel: 1,
      stats: {
        totalAttempts: 0,
        totalErrors: 0,
        currentNoErrorRun: 0,
        bestNoErrorRun: 0,
        bestStreak: 0
      },
      tracks: {}
    };
  }

  function defaultTrackProgress() {
    return {
      completed: [],
      points: 0,
      lives: 5,
      lastLifeLostAt: null
    };
  }

  function deepMerge(base, extra) {
    const out = { ...base };
    for (const key in extra) {
      if (extra[key] && typeof extra[key] === 'object' && !Array.isArray(extra[key]) &&
          base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
        out[key] = { ...base[key], ...extra[key] };
      } else {
        out[key] = extra[key];
      }
    }
    return out;
  }

  function load() {
    try {
      const raw = localStorage.getItem(activeKey);
      const saved = raw ? JSON.parse(raw) : {};
      const merged = deepMerge(defaults(), saved);
      merged.tracks = saved.tracks || {};
      return merged;
    } catch {
      return defaults();
    }
  }

  function save(p) {
    localStorage.setItem(activeKey, JSON.stringify(p));
  }

  function useUserKey(uid) { activeKey = 'kodexa_progress_' + uid; }
  function useGuestKey() { activeKey = GUEST_KEY; }
  function getActiveKey() { return activeKey; }

  function peekRaw(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      const merged = deepMerge(defaults(), saved);
      merged.tracks = saved.tracks || {};
      return merged;
    } catch {
      return null;
    }
  }

  function hasMeaningfulData(p) {
    return !!p && (sumCompletedAcrossTracks(p) > 0 || globalXP(p) > 0);
  }

  function getTrackKey(mode, course) {
    return `${mode}:${course}`;
  }

  function loadTrack(mode, course) {
    const p = load();
    return deepMerge(defaultTrackProgress(), p.tracks[getTrackKey(mode, course)] || {});
  }

  function saveTrack(mode, course, trackData) {
    const p = load();
    p.tracks[getTrackKey(mode, course)] = trackData;
    save(p);
  }

  function getAllTracks() {
    return load().tracks;
  }

  function sumCompletedAcrossTracks(p) {
    return Object.values(p.tracks || {}).reduce((sum, t) => sum + ((t.completed || []).length), 0);
  }

  function trackCompletedCount(p, mode, course) {
    const t = p.tracks && p.tracks[getTrackKey(mode, course)];
    return t ? (t.completed || []).length : 0;
  }

  function globalXP(p) {
    return Object.values(p.tracks || {}).reduce((sum, t) => sum + (t.points || 0), 0);
  }

  function getLevel(xp) {
    return Math.floor((xp || 0) / XP_PER_LEVEL) + 1;
  }

  function getXpProgress(xp) {
    const intoLevel = (xp || 0) % XP_PER_LEVEL;
    return { current: intoLevel, needed: XP_PER_LEVEL, pct: Math.round((intoLevel / XP_PER_LEVEL) * 100) };
  }

  function getRank(level) {
    let rank = RANKS[0];
    for (const r of RANKS) if (level >= r.minLevel) rank = r;
    return rank;
  }

  function getNextRank(level) {
    return RANKS.find(r => r.minLevel > level) || null;
  }

  function getUnlockedAvatars(level) {
    let avatars = [];
    RANKS.forEach(r => { if (level >= r.minLevel) avatars = avatars.concat(r.unlockAvatars); });
    return avatars;
  }

  function getAllAvatars() {
    return RANKS.reduce((acc, r) => acc.concat(r.unlockAvatars), []);
  }

  function applyRankReward(track, rank) {
    if (!rank || !rank.reward) return;
    if (rank.reward === 'Recarga completa de vidas') track.lives = 5;
  }

  function checkLevelUp(mode, course) {
    const p = load();
    const newLevel = getLevel(globalXP(p));
    const oldLevel = p.lastSeenLevel || 1;
    if (newLevel <= oldLevel) return null;

    const ranksCrossed = RANKS.filter(r => r.minLevel > oldLevel && r.minLevel <= newLevel);
    if (mode && course) {
      const key = getTrackKey(mode, course);
      if (p.tracks[key] && ranksCrossed.some(r => r.reward)) applyRankReward(p.tracks[key], ranksCrossed[ranksCrossed.length - 1]);
    }
    p.lastSeenLevel = newLevel;
    save(p);

    const newRank = getRank(newLevel);
    return {
      oldLevel, newLevel, newRank,
      rankChanged: ranksCrossed.length > 0,
      rewards: ranksCrossed.filter(r => r.reward).map(r => ({ rank: r.name, icon: r.icon, reward: r.reward, avatars: r.unlockAvatars }))
    };
  }

  let sessionTimer = null;
  const sessionTickMs = 20000;

  function startSession() {
    if (sessionTimer) return;
    sessionTimer = setInterval(() => {
      const p = load();
      p.hoursStudied = (p.hoursStudied || 0) + (sessionTickMs / 3600000);
      recordObjectiveMinutes(p, sessionTickMs / 60000);
      save(p);

      // Además de la cuenta local (para que la interfaz reaccione al
      // instante, y para que invitados/sin sesión sigan viendo su
      // progreso), se reporta al servidor — ahí es donde vive la racha
      // y las horas REALES que se muestran en el admin y el perfil
      // público, y ese número ya no se puede inflar desde la consola.
      if (typeof kodexaSupabase !== 'undefined' && typeof KodexaAuth !== 'undefined' && KodexaAuth.isReady()) {
        kodexaSupabase.rpc('log_activity_minutes', { minutes: sessionTickMs / 60000 }).then(({ error }) => {
          if (error) console.error('Error registrando actividad:', error.message);
        });
      }
    }, sessionTickMs);

    window.addEventListener('beforeunload', stopSession);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopSession(); else startSession();
    });
  }

  function stopSession() {
    if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
  }

  function todayStr() { return new Date().toDateString(); }

  function mondayOfWeek(d) {
    const date = new Date(d);
    const day = date.getDay();
    date.setDate(date.getDate() + ((day === 0 ? -6 : 1) - day));
    return date.toDateString();
  }

  function recordObjectiveMinutes(p, minutes) {
    const today = todayStr();
    if (p.objectives.daily.date !== today) {
      p.objectives.daily.date = today;
      p.objectives.daily.minutesToday = 0;
    }
    p.objectives.daily.minutesToday += minutes;

    const week = mondayOfWeek(new Date());
    if (p.objectives.weekly.weekStart !== week) {
      p.objectives.weekly.weekStart = week;
      p.objectives.weekly.lessonsThisWeek = 0;
    }
  }

  function recordObjectiveLesson(p) {
    const week = mondayOfWeek(new Date());
    if (p.objectives.weekly.weekStart !== week) {
      p.objectives.weekly.weekStart = week;
      p.objectives.weekly.lessonsThisWeek = 0;
    }
    p.objectives.weekly.lessonsThisWeek += 1;
  }

  function recordLessonCompleted(mode, course) {
    const p = load();
    recordObjectiveLesson(p);
    if ((p.streak || 0) > (p.stats.bestStreak || 0)) p.stats.bestStreak = p.streak;
    save(p);
    return checkAchievements(p);
  }

  function recordAttempt(success) {
    const p = load();
    p.stats.totalAttempts += 1;
    if (success) {
      p.stats.currentNoErrorRun = (p.stats.currentNoErrorRun || 0) + 1;
      if (p.stats.currentNoErrorRun > (p.stats.bestNoErrorRun || 0)) p.stats.bestNoErrorRun = p.stats.currentNoErrorRun;
    } else {
      p.stats.totalErrors += 1;
      p.stats.currentNoErrorRun = 0;
    }
    save(p);

    // Igual que con las horas estudiadas: además de la cuenta local (para
    // que la interfaz reaccione al instante), se reporta al servidor —
    // ahí es donde se calcula de verdad si el logro "Precisión perfecta"
    // se desbloqueó, sin depender de lo que diga el navegador.
    if (typeof kodexaSupabase !== 'undefined' && typeof KodexaAuth !== 'undefined' && KodexaAuth.isReady()) {
      kodexaSupabase.rpc('log_attempt_result', { success: !!success }).then(({ error }) => {
        if (error) console.error('Error registrando intento:', error.message);
      });
    }
  }

  function checkAchievements(p) {
    const unlocked = new Set(p.achievements || []);
    const newly = [];
    ACHIEVEMENTS.forEach(a => {
      if (!unlocked.has(a.id) && a.criteria(p)) {
        unlocked.add(a.id);
        newly.push(a);
      }
    });
    if (newly.length) {
      p.achievements = Array.from(unlocked);
      save(p);
    }
    return newly;
  }

  function updateProfile(fields) {
    const p = load();
    p.profile = { ...p.profile, ...fields };
    save(p);
    return p.profile;
  }

  function saveProject(project) {
    const p = load();
    const id = project.id || ('proj_' + Date.now());
    const existingIdx = p.projects.findIndex(pr => pr.id === id);
    const record = { ...project, id, updatedAt: Date.now() };
    if (existingIdx >= 0) p.projects[existingIdx] = { ...p.projects[existingIdx], ...record };
    else { record.createdAt = Date.now(); p.projects.push(record); }
    save(p);
    const newAchievements = checkAchievements(p);
    return { project: record, newAchievements };
  }

  function deleteProject(id) {
    const p = load();
    p.projects = p.projects.filter(pr => pr.id !== id);
    // Se guarda un "recordatorio" de que este proyecto se borró — sin esto,
    // si el borrado en la nube tarda en confirmarse (o si entras de nuevo
    // antes de que termine), kodexa-session.js lo vuelve a bajar de
    // Supabase y "revive" el proyecto que ya habías eliminado.
    p.deletedProjectIds = (p.deletedProjectIds || []).filter(d => d.id !== id);
    p.deletedProjectIds.push({ id, deletedAt: Date.now() });
    save(p);
  }

  // Formatea horas de estudio mostrando minutos cuando el total es poco
  // (0.0h no dice nada útil si alguien lleva apenas 8 minutos estudiando).
  function formatStudyTime(hours) {
    const totalMinutes = Math.round((hours || 0) * 60);
    if (totalMinutes < 60) return `${totalMinutes} min`;
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return m > 0 ? `${h}h ${m}min` : `${h}h`;
  }

  return {
    GUEST_KEY, RANKS, ACHIEVEMENTS,
    load, save, useUserKey, useGuestKey, getActiveKey, peekRaw, hasMeaningfulData,
    getTrackKey, loadTrack, saveTrack, getAllTracks, sumCompletedAcrossTracks, trackCompletedCount, globalXP,
    getLevel, getXpProgress, getRank, getNextRank, getUnlockedAvatars, getAllAvatars, checkLevelUp,
    startSession, stopSession,
    recordLessonCompleted, recordAttempt, checkAchievements,
    updateProfile, saveProject, deleteProject, formatStudyTime
  };
})();
