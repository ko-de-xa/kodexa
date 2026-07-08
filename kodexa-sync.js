// --- Kodexa: Sincronización con la nube (Supabase) ---
// Con el sistema de tracks independientes, esto ahora sincroniza DOS cosas
// por separado:
//   1. Los datos GLOBALES (perfil, logros, proyectos, objetivos, horas,
//      racha, stats) → tabla `progress` (una fila por usuario, como antes).
//   2. Cada TRACK (individual:html, individual:css, fullstack:fullstack...)
//      → tabla `course_progress` (una fila por usuario+modo+curso).
// Ya NO decide por su cuenta qué datos "ganan" entre local y nube — esa
// decisión vive en kodexa-session.js, que orquesta todo el flujo de login.

const KodexaSync = (function () {
  let lastPushedGlobalJSON = null;
  let lastPushedTrackVersions = {}; // { [trackKey]: JSON de esa versión }
  let lastPushedProjectVersions = {};
  let syncTimer = null;

  function resetPushCache() {
    lastPushedGlobalJSON = null;
    lastPushedTrackVersions = {};
    lastPushedProjectVersions = {};
  }

  // ─── Lectura cruda desde la nube ───
  async function pullRemoteGlobal(uid) {
    if (!KodexaAuth.isReady()) return null;
    const { data } = await kodexaSupabase.from('progress').select('*').eq('user_id', uid).maybeSingle();
    return (data && data.data) ? data.data : null;
  }

  async function pullRemoteTracks(uid) {
    if (!KodexaAuth.isReady()) return {};
    const { data } = await kodexaSupabase.from('course_progress').select('*').eq('user_id', uid);
    const tracks = {};
    (data || []).forEach(row => {
      tracks[KodexaState.getTrackKey(row.mode, row.course)] = row.data;
    });
    return tracks;
  }

  async function pullRemoteProjects(uid) {
    if (!KodexaAuth.isReady()) return [];
    const { data } = await kodexaSupabase.from('projects').select('*').eq('user_id', uid);
    return (data || []).map(rp => ({
      id: rp.id, title: rp.title, type: rp.type, html: rp.html,
      published: rp.published,
      updatedAt: new Date(rp.updated_at).getTime(),
      createdAt: new Date(rp.created_at).getTime()
    }));
  }

  // ─── Subir datos globales ───
  async function pushGlobalNow() {
    if (!KodexaAuth.isReady()) return;
    const user = await KodexaAuth.getCurrentUser();
    if (!user) return;

    const p = KodexaState.load();
    const { tracks, ...globalOnly } = p; // los tracks NO van en esta tabla
    const json = JSON.stringify(globalOnly);
    if (json === lastPushedGlobalJSON) return;

    const { error } = await kodexaSupabase.from('progress').upsert({
      user_id: user.id,
      data: globalOnly,
      updated_at: new Date().toISOString()
    });
    if (!error) lastPushedGlobalJSON = json;
    else { console.error('Error subiendo datos globales:', error); return; }

    // Copia el subconjunto público para el perfil público (XP GLOBAL, suma
    // de todos los tracks — no el de un solo curso).
    await kodexaSupabase.from('profiles').update({
      points: KodexaState.globalXP(p),
      streak: p.streak || 0,
      achievements_count: (p.achievements || []).length,
      hours_studied: Math.round((p.hoursStudied || 0) * 10) / 10,
      avatar_emoji: p.profile?.avatarEmoji || '🧑‍💻',
      display_name: p.profile?.name || undefined,
      bio: p.profile?.bio || ''
    }).eq('id', user.id);
  }

  // ─── Subir todos los tracks que hayan cambiado ───
  async function pushAllTracksNow() {
    if (!KodexaAuth.isReady()) return;
    const user = await KodexaAuth.getCurrentUser();
    if (!user) return;

    const tracks = KodexaState.getAllTracks();
    for (const trackKey in tracks) {
      const json = JSON.stringify(tracks[trackKey]);
      if (lastPushedTrackVersions[trackKey] === json) continue;

      const [mode, course] = trackKey.split(':');
      const { error } = await kodexaSupabase.from('course_progress').upsert({
        user_id: user.id, mode, course,
        data: tracks[trackKey],
        updated_at: new Date().toISOString()
      });
      if (!error) lastPushedTrackVersions[trackKey] = json;
      else console.error('Error subiendo track', trackKey, error);
    }
  }

  // ─── Subir todos los proyectos que hayan cambiado ───
  async function pushAllProjectsNow() {
    if (!KodexaAuth.isReady()) return;
    const user = await KodexaAuth.getCurrentUser();
    if (!user) return;

    const p = KodexaState.load();
    const toUpload = p.projects.filter(pr => lastPushedProjectVersions[pr.id] !== pr.updatedAt);
    if (!toUpload.length) return;

    for (const pr of toUpload) {
      const { error } = await kodexaSupabase.from('projects').upsert({
        id: pr.id, user_id: user.id, title: pr.title, type: pr.type, html: pr.html,
        published: !!pr.published, updated_at: new Date(pr.updatedAt).toISOString()
      });
      if (!error) lastPushedProjectVersions[pr.id] = pr.updatedAt;
      else console.error('Error subiendo proyecto', pr.id, error);
    }
  }

  async function deleteProjectNow(projectId) {
    if (!KodexaAuth.isReady()) return;
    const user = await KodexaAuth.getCurrentUser();
    if (!user) return;
    delete lastPushedProjectVersions[projectId];
    const { error } = await kodexaSupabase.from('projects').delete().eq('id', projectId).eq('user_id', user.id);
    if (error) console.error('Error eliminando proyecto de la nube:', error);
  }

  function startAutoSync() {
    if (syncTimer) return;
    syncTimer = setInterval(async () => {
      if (!KodexaAuth.isReady()) return;
      const user = await KodexaAuth.getCurrentUser();
      if (!user) return;
      await pushAllTracksNow();
      await pushGlobalNow();
      await pushAllProjectsNow();
    }, 15000);
  }

  function stopAutoSync() {
    if (syncTimer) { clearInterval(syncTimer); syncTimer = null; }
  }

  async function pushNow() {
    // Importante: los tracks (course_progress) deben subir ANTES que los
    // datos globales (profiles) — el servidor ahora recalcula el XP global
    // de profiles sumando lo que hay guardado en course_progress, así que
    // si el orden fuera al revés, el XP global quedaría un ciclo de
    // sincronización "atrasado" respecto a la última lección completada.
    await pushAllTracksNow();
    await pushGlobalNow();
    await pushAllProjectsNow();
  }

  return {
    pullRemoteGlobal, pullRemoteTracks, pullRemoteProjects,
    pushNow, deleteProjectNow,
    startAutoSync, stopAutoSync, resetPushCache
  };
})();
