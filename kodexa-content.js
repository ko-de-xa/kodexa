// --- Kodexa: Cargador de contenido (Fase 3 del CMS) ---
// Qué hace:
//   lessons.js sigue siendo el respaldo — se carga primero y deja todo
//   funcionando exactamente como antes. Este script se carga DESPUÉS y
//   trata de reemplazar ese contenido con lo que haya en Supabase (donde
//   ahora vive la fuente real, editable desde el panel de administración).
//   Si Supabase no responde, o la tabla de lecciones está vacía (por
//   ejemplo, si todavía no corriste las migraciones del CMS), Kodexa
//   simplemente se queda con el respaldo de lessons.js — nunca se rompe
//   por esto.
//
// Por qué mutar los objetos en vez de reemplazarlos:
//   lessons.js declara `const COURSE_CATALOG`, `const FULLSTACK_PATH` y
//   `const lessonModules` — al ser `const`, ningún otro script puede
//   reasignar esas variables (`COURSE_CATALOG = otraCosa` lanzaría un
//   error). Pero SÍ se puede vaciar y volver a llenar el mismo objeto,
//   y como todos los scripts de la página comparten el mismo objeto en
//   memoria, cualquier código que lea `COURSE_CATALOG` después de este
//   cambio ve el contenido nuevo automáticamente.
//
// Cómo se usa en cada página:
//   <script src="lessons.js"></script>
//   <script src="kodexa-content.js"></script>
//   ...
//   await KodexaContent.ready();   // ANTES de leer lessonModules, etc.

const KodexaContent = (function () {
  let readyPromise = null;

  function replaceContents(target, fresh) {
    Object.keys(target).forEach(k => delete target[k]);
    Object.assign(target, fresh);
  }

  async function loadFromDatabase() {
    if (typeof kodexaSupabase === 'undefined') {
      console.warn('Kodexa: Supabase no está disponible — usando el contenido local de lessons.js.');
      return;
    }

    try {
      const [coursesRes, routeRes, routeCoursesRes, lessonsRes] = await Promise.all([
        kodexaSupabase.from('courses').select('*').order('order_index'),
        kodexaSupabase.from('routes').select('*').eq('id', 'fullstack').maybeSingle(),
        kodexaSupabase.from('route_courses').select('course_id, order_index').eq('route_id', 'fullstack').order('order_index'),
        kodexaSupabase.from('lessons').select('*').eq('published', true).order('lesson_number')
      ]);

      const courses = coursesRes.data;
      const lessons = lessonsRes.data;

      // Si la base de datos todavía no tiene contenido real (por ejemplo,
      // no se ha corrido la migración de datos), no se toca nada — mejor
      // quedarse con el respaldo funcional que con una tabla vacía.
      if (!courses || !courses.length || !lessons || !lessons.length) {
        console.warn('Kodexa: la base de datos de contenido está vacía o no disponible — usando lessons.js como respaldo.');
        return;
      }

      // ─── Reconstruir COURSE_CATALOG ───
      const newCatalog = {};
      courses.forEach(c => {
        newCatalog[c.id] = { title: c.title, icon: c.icon, color: c.color, comingSoon: c.coming_soon };
      });

      // ─── Reconstruir lessonModules ───
      const newModules = {};
      lessons.forEach(l => {
        if (!newModules[l.course_id]) {
          newModules[l.course_id] = {
            title: (newCatalog[l.course_id] && newCatalog[l.course_id].title) || l.course_id,
            dependsOn: null,
            lessons: []
          };
        }
        newModules[l.course_id].lessons.push({
          id: l.lesson_number,
          language: l.course_id,
          title: l.title,
          instructionsQuick: l.instructions_quick,
          instructions: l.instructions,
          startCode: l.start_code,
          validation: l.validation,
          aiMentor: l.ai_mentor
        });
      });

      // ─── Reconstruir FULLSTACK_PATH ───
      let newFullstackPath = null;
      if (routeRes.data) {
        const steps = (routeCoursesRes.data || []).map(rc => rc.course_id);
        newFullstackPath = { title: routeRes.data.title, description: routeRes.data.description, steps };
      }

      // ─── Aplicar todo — solo si llegamos hasta aquí sin errores ───
      // (se revisa "undefined" Y "null": index.html, por ejemplo, deja
      // lessonModules en null si lessons.js llega a fallar por completo).
      if (typeof COURSE_CATALOG !== 'undefined' && COURSE_CATALOG) replaceContents(COURSE_CATALOG, newCatalog);
      if (typeof lessonModules !== 'undefined' && lessonModules) replaceContents(lessonModules, newModules);
      else if (typeof window !== 'undefined') window.lessonModules = newModules;
      if (newFullstackPath && typeof FULLSTACK_PATH !== 'undefined' && FULLSTACK_PATH) replaceContents(FULLSTACK_PATH, newFullstackPath);

      console.log('Kodexa: contenido cargado desde la base de datos (' + lessons.length + ' lecciones).');
    } catch (e) {
      console.error('Kodexa: error cargando contenido desde la base de datos, usando lessons.js como respaldo.', e);
    }
  }

  function ready() {
    if (!readyPromise) readyPromise = loadFromDatabase();
    return readyPromise;
  }

  return { ready };
})();
