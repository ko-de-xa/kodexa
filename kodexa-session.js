// --- Kodexa: Orquestador de sesión ---
// Flujo en cada carga de página:
//   1. ¿Hay sesión iniciada en Supabase? Si no, modo invitado (sin cambios).
//   2. Apuntar KodexaState a la llave de almacenamiento del UID.
//   3. Traer datos GLOBALES (perfil, logros, proyectos, objetivos) +
//      TODOS los tracks (progreso por curso/ruta) desde Supabase.
//   4. Dejar KodexaState listo para que la página renderice.
//
// TODA página que muestre datos del usuario debe hacer:
//     await KodexaSession.bootstrap();
// ANTES de leer o mostrar nada de KodexaState.
//
// Punto clave (evita perder progreso al navegar): la comparación
// local-vs-nube solo ocurre UNA VEZ por sesión de navegador
// (sessionStorage, sobrevive la navegación entre páginas pero se limpia
// al cerrar la pestaña). Después de esa primera resolución, cada página
// confía en el progreso local y solo lo SUBE — nunca lo vuelve a bajar y
// pisar. Con el sistema anterior (una sola fuente de progreso) esto ya se
// corrigió una vez; aquí aplica exactamente la misma protección, ahora
// para el global Y para cada track.

const KodexaSession = (function () {
  let bootstrapPromise = null;

  async function bootstrap() {
    if (bootstrapPromise) return bootstrapPromise;
    bootstrapPromise = _bootstrap();
    return bootstrapPromise;
  }

  async function _bootstrap() {
    if (typeof KodexaAuth === 'undefined' || !KodexaAuth.isReady()) {
      KodexaState.useGuestKey();
      return { mode: 'guest' };
    }

    const user = await KodexaAuth.getCurrentUser();
    if (!user) {
      KodexaState.useGuestKey();
      return { mode: 'guest' };
    }

    KodexaState.useUserKey(user.id);
    KodexaSync.resetPushCache();
    await KodexaAuth.ensureProfileExists(user);

    const RESOLVED_KEY = 'kx_resolved_uid';
    let alreadyResolvedThisSession = false;
    try { alreadyResolvedThisSession = sessionStorage.getItem(RESOLVED_KEY) === user.id; } catch {}

    if (!alreadyResolvedThisSession) {
      const remoteGlobal = await KodexaSync.pullRemoteGlobal(user.id);
      const remoteTracks = await KodexaSync.pullRemoteTracks(user.id);

      // Datos globales: si la nube tiene algo, manda (primera resolución de
      // la sesión — ya sea un dispositivo nuevo o recargar tras cerrar el
      // navegador). Se conservan los tracks locales tal cual por ahora,
      // se fusionan aparte justo abajo.
      if (remoteGlobal) {
        const p = KodexaState.load();

        // Antes, esta fusión reemplazaba TODO lo global con lo que hubiera
        // en la nube — incluyendo `stats` (intentos, precisión), sin
        // comparar cuál de los dos lados tenía más avance real. Si el
        // usuario hacía lecciones en una pestaña y esta resolución corría
        // de nuevo en otra (por ejemplo, al abrir una nueva pestaña o
        // reabrir el navegador antes de que la subida automática
        // alcanzara a sincronizar), la nube —más vieja— le ganaba al
        // progreso local recién hecho, y contadores como "intentos
        // totales" parecían resetearse a la mitad de una sesión de
        // estudio. Ahora cada contador acumulativo se resuelve tomando el
        // mayor de los dos lados, nunca un reemplazo ciego.
        const mergedStats = {};
        const statKeys = new Set([...Object.keys(p.stats || {}), ...Object.keys(remoteGlobal.stats || {})]);
        statKeys.forEach(key => {
          const localVal = (p.stats && p.stats[key]) || 0;
          const remoteVal = (remoteGlobal.stats && remoteGlobal.stats[key]) || 0;
          mergedStats[key] = Math.max(localVal, remoteVal);
        });

        const mergedAchievements = Array.from(new Set([...(p.achievements || []), ...(remoteGlobal.achievements || [])]));

        const merged = {
          ...p,
          ...remoteGlobal,
          tracks: p.tracks,
          stats: mergedStats,
          achievements: mergedAchievements,
          hoursStudied: Math.max(p.hoursStudied || 0, remoteGlobal.hoursStudied || 0),
          streak: Math.max(p.streak || 0, remoteGlobal.streak || 0)
        };
        KodexaState.save(merged);
      }

      // Tracks: por cada uno que exista en la nube, se compara contra el
      // local por lecciones completadas — gana el que tenga más (nunca se
      // descarta en silencio el que tenga más avance).
      if (Object.keys(remoteTracks).length) {
        const p = KodexaState.load();
        Object.keys(remoteTracks).forEach(trackKey => {
          const remoteTrack = remoteTracks[trackKey];
          const localTrack = p.tracks[trackKey];
          const remoteDone = (remoteTrack.completed || []).length;
          const localDone = localTrack ? (localTrack.completed || []).length : -1;
          if (remoteDone >= localDone) p.tracks[trackKey] = remoteTrack;
        });
        KodexaState.save(p);
      }

      // Proyectos: fusión por id, se queda con el más reciente de cada uno.
      // IMPORTANTE: si un proyecto fue eliminado localmente hace poco, NO
      // se vuelve a agregar aunque la nube todavía lo tenga (el borrado en
      // la nube pudo no haber terminado a tiempo) — y de paso se reintenta
      // borrarlo del servidor, por si la primera vez falló.
      const remoteProjects = await KodexaSync.pullRemoteProjects(user.id);
      {
        const p = KodexaState.load();

        // Limpia recordatorios de más de 30 días — ya para entonces el
        // borrado en la nube seguro se sincronizó hace mucho.
        const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
        const deletedIds = (p.deletedProjectIds || []).filter(d => Date.now() - d.deletedAt < THIRTY_DAYS_MS);
        const deletedIdSet = new Set(deletedIds.map(d => d.id));

        const byId = {};
        p.projects.forEach(pr => { byId[pr.id] = pr; });
        remoteProjects.forEach(rp => {
          if (deletedIdSet.has(rp.id)) {
            // Todavía aparece en la nube pero ya se eliminó localmente —
            // se reintenta el borrado remoto, y no se resucita.
            if (typeof KodexaSync.deleteProjectNow === 'function') KodexaSync.deleteProjectNow(rp.id);
            return;
          }
          const localMatch = byId[rp.id];
          if (!localMatch || rp.updatedAt > localMatch.updatedAt) byId[rp.id] = rp;
        });
        p.projects = Object.values(byId);
        p.deletedProjectIds = deletedIds;
        KodexaState.save(p);
      }

      await KodexaSync.pushNow();
      try { sessionStorage.setItem(RESOLVED_KEY, user.id); } catch {}
    }

    // Identidad: la tabla `profiles` es la fuente de verdad del nombre,
    // usuario, avatar y bio — seguro repetirlo en cada página.
    const profile = await KodexaAuth.getCurrentProfile();
    if (profile) {
      const p = KodexaState.load();
      p.profile = {
        name: profile.display_name || '',
        avatarEmoji: profile.avatar_emoji || '🧑‍💻',
        bio: profile.bio || ''
      };
      KodexaState.save(p);
    }

    KodexaSync.startAutoSync();
    return { mode: 'user', user, profile };
  }

  return { bootstrap };
})();
