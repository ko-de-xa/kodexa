// --- Catálogo de Lecciones ---
// Versión 3.0 CORREGIDA ✅

// ─── Catálogo de cursos (metadatos para la pantalla de selección) ───
// `available: false` = "Próximamente 🔒" — el curso existe en la lista pero
// todavía no tiene lecciones. Cuando se agregue contenido nuevo, basta con
// crear su módulo en lessonModules (como html/css/javascript) y cambiar
// esto a `available: true`; no hace falta tocar nada más del sistema de
// cursos individuales, la pantalla de selección y el dashboard ya son
// dinámicos respecto a este catálogo.
const COURSE_CATALOG = {
  html:       { title: "HTML",       icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#E34F26'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='12' fill='#fff'>&lt;/&gt;</text></svg>", color: "#F97316" },
  css:        { title: "CSS",        icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#1572B6'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='13' fill='#fff'>&#123;&#125;</text></svg>", color: "#22D3EE" },
  javascript: { title: "JavaScript", icon: "<svg viewBox='0 0 32 32' width='1em' height='1em' style='vertical-align:-0.15em;'><rect width='32' height='32' rx='7' fill='#F0DB4F'/><text x='16' y='21' text-anchor='middle' font-family='Arial,sans-serif' font-weight='700' font-size='12' fill='#1a1a1a'>JS</text></svg>", color: "#EAB308" },
  git:        { title: "Git",        icon: "🔧", color: "#F05033", comingSoon: true },
  react:      { title: "React",      icon: "⚛️", color: "#61DAFB", comingSoon: true },
  node:       { title: "Node.js",    icon: "🟢", color: "#3C873A", comingSoon: true },
  python:     { title: "Python",     icon: "🐍", color: "#3776AB", comingSoon: true },
  sql:        { title: "SQL",        icon: "🗄️", color: "#00758F", comingSoon: true }
};

// ─── Ruta Full Stack: la secuencia completa, un curso lleva al siguiente ───
// A diferencia de "Cursos Individuales" (donde cada curso es independiente
// y se puede empezar en cualquier orden), aquí SÍ hay una cadena: no se
// desbloquea el siguiente curso de la ruta hasta terminar el anterior
// DENTRO de esta misma ruta (el progreso de la ruta es 100% independiente
// del progreso en Cursos Individuales, aunque reutilice las mismas
// lecciones — ver kodexa-state.js, sistema de "tracks").
const FULLSTACK_PATH = {
  title: "Ruta Full Stack",
  description: "Aprende siguiendo un camino completo, de HTML hasta un proyecto final.",
  steps: ["html", "css", "javascript", "git", "react", "node", "sql"]
};

function courseIsAvailable(courseKey) {
  const meta = COURSE_CATALOG[courseKey];
  return !!meta && !meta.comingSoon && !!(typeof lessonModules !== 'undefined' && lessonModules[courseKey] && lessonModules[courseKey].lessons.length);
}

const lessonModules = {
  "html": {
    title: "HTML",
    dependsOn: null,
    lessons: [
      {
        id: 1,
        language: "html",
        title: "Nivel 1: Tu Primer Título",
        instructionsQuick: `
          <p>Las etiquetas HTML van en pares: apertura <code>&lt;h1&gt;</code> y cierre <code>&lt;/h1&gt;</code> (con diagonal). Todo lo que escribas en medio se muestra como el <strong>título principal</strong> de la página.</p>
          <pre><code>&lt;h1&gt;Bienvenido&lt;/h1&gt;</code></pre>
          <p>⚠️ Error típico: olvidar la diagonal en el cierre — <code>&lt;h1&gt;texto&lt;h1&gt;</code> está mal, debe ser <code>&lt;h1&gt;texto&lt;/h1&gt;</code>.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe un título que diga "Hola Mundo" dentro de una etiqueta <code>&lt;h1&gt;</code>.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a escribir tu primera línea de código HTML: un <strong>título</strong>. Al terminar esta lección sabrás qué es una "etiqueta" HTML, cómo se escribe, y cómo hacer que el navegador muestre un título grande en la pantalla.</p>
          <p>El objetivo de hoy es simple pero importante: escribir tu primer <code>&lt;h1&gt;</code> y entender exactamente qué está pasando cuando lo haces.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Imagina que quieres escribirle una carta a alguien. Si escribes todo con el mismo tamaño de letra, sin títulos ni párrafos, es difícil de leer — no se distingue qué es lo más importante.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en un periódico. La noticia principal tiene un titular ENORME en la portada — eso es lo primero que ves. HTML necesita una forma de decirle al navegador "esto es lo más importante de la página", y para eso existe la etiqueta <code>&lt;h1&gt;</code> (la "h" es de "heading", encabezado en inglés).
          </div>
          <p>Sin etiquetas como <code>&lt;h1&gt;</code>, el navegador no tendría forma de saber qué texto es un título y cuál es contenido normal — todo se vería igual, como una pared de texto plano.</p>

          <h4>3. Explicación 📖</h4>
          <p>HTML (HyperText Markup Language) funciona a base de <strong>etiquetas</strong>. Una etiqueta es una palabra especial entre los símbolos <code>&lt;</code> y <code>&gt;</code>, y le dice al navegador cómo tratar el texto que está adentro.</p>
          <p>Casi todas las etiquetas vienen en <strong>pares</strong>:</p>
          <ul>
            <li>Una etiqueta de <strong>apertura</strong>: <code>&lt;h1&gt;</code> — le dice al navegador "empieza un título aquí".</li>
            <li>Una etiqueta de <strong>cierre</strong>: <code>&lt;/h1&gt;</code> (nota la diagonal <code>/</code>) — le dice "el título termina aquí".</li>
          </ul>
          <p>Todo el texto que pongas ENTRE la apertura y el cierre es lo que se mostrará como título. Esto se usa siempre que quieras el título principal de una página, sección o artículo — casi cualquier página web real tiene un <code>&lt;h1&gt;</code>.</p>

          <h4>4. Anatomía 🔬</h4>
          <p>Vamos a descomponer esta línea de código en sus partes:</p>
          <pre><code>&lt;h1&gt;Hola Mundo&lt;/h1&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;h1&gt;</span>
            <span class="anatomy-explain">Etiqueta de <strong>apertura</strong>. Le avisa al navegador: "a partir de aquí, es un título nivel 1".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">Hola Mundo</span>
            <span class="anatomy-explain">El <strong>contenido</strong> — el texto real que verá la persona que visite la página.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/h1&gt;</span>
            <span class="anatomy-explain">Etiqueta de <strong>cierre</strong>. La diagonal <code>/</code> le dice al navegador: "aquí termina el título".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <p>Este código:</p>
          <pre><code>&lt;h1&gt;Hola Mundo&lt;/h1&gt;</code></pre>
          <p>Se ve así en el navegador:</p>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-size:2rem;font-weight:700;font-family:sans-serif;">Hola Mundo</div>
          </div>
          <p>¿Ves la relación? El texto que escribiste ENTRE las etiquetas es exactamente lo que aparece en pantalla — pero ahora se ve grande y en negritas, porque los navegadores le dan automáticamente ese estilo a los <code>&lt;h1&gt;</code>.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            Cada página web debería tener <strong>solo un</strong> <code>&lt;h1&gt;</code> — es una buena práctica que hasta Google toma en cuenta para entender de qué trata tu página. Si ves el código fuente de sitios como Wikipedia, el título del artículo siempre está en un único <code>&lt;h1&gt;</code>.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;h1&gt;Hola Mundo&lt;h1&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;h1&gt;Hola Mundo&lt;/h1&gt;</code>
            </div>
          </div>
          <p>El error más común al empezar es olvidar la diagonal <code>/</code> en la etiqueta de cierre. Sin ella, el navegador no sabe dónde termina tu título, y esto puede hacer que el resto de tu página se vea mal — recuerda: <strong>apertura sin diagonal, cierre con diagonal</strong>.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa solo <strong>un</strong> <code>&lt;h1&gt;</code> por página — es el título principal, no uno más.</li>
            <li>Escribe el contenido del <code>&lt;h1&gt;</code> de forma clara — debería describir de qué trata la página.</li>
            <li>No uses <code>&lt;h1&gt;</code> solo porque quieres texto grande — para eso existe CSS (lo verás más adelante). El <code>&lt;h1&gt;</code> es para el título más importante, semánticamente.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — el más simple</div>
            <pre><code>&lt;h1&gt;Bienvenido&lt;/h1&gt;</code></pre>
            <p>Un título de una sola palabra. Así de simple puede ser.</p>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — un título más largo</div>
            <pre><code>&lt;h1&gt;Mi Blog de Viajes por Latinoamérica&lt;/h1&gt;</code></pre>
            <p>El contenido puede ser tan largo como necesites — sigue siendo una sola etiqueta.</p>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (una tienda en línea)</div>
            <pre><code>&lt;h1&gt;Zapatería García — Calidad desde 1985&lt;/h1&gt;</code></pre>
            <p>Así se vería el título principal de la página de inicio de un negocio real.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasaría si escribes <code>&lt;h1&gt;Hola&lt;/h2&gt;</code> (abres con h1 pero cierras con h2)? Piénsalo antes de ver la respuesta...</summary>
            <p>La mayoría de los navegadores intentan "adivinar" qué quisiste hacer y corrigen el error solos, pero el resultado puede ser impredecible o verse distinto en cada navegador. Por eso es tan importante que la etiqueta de apertura y la de cierre <strong>siempre coincidan</strong>.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Ahora te toca a ti. Escribe un título que diga exactamente <strong>"Hola Mundo"</strong> dentro de una etiqueta <code>&lt;h1&gt;</code>, con su apertura y su cierre correctos.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si al validar tu código te marca un error, lee la pista que aparece — te va a guiar sin darte la respuesta completa. Si te quedas atorado, usa el botón <strong>"Pídele ayuda a la IA"</strong> que aparece en el mensaje de error: te dará pistas progresivas basadas en tu código exacto.</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li>Las etiquetas HTML van entre <code>&lt;</code> y <code>&gt;</code>, y casi siempre en pares (apertura y cierre).</li>
              <li><code>&lt;h1&gt;</code> es el título más importante de una página — debería haber solo uno por página.</li>
              <li>La etiqueta de cierre siempre lleva una diagonal: <code>&lt;/h1&gt;</code>.</li>
              <li>El texto entre la apertura y el cierre es lo que se muestra en pantalla.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            📄 En el próximo nivel aprenderás sobre <strong>los párrafos</strong> (<code>&lt;p&gt;</code>) — la etiqueta que vas a usar para todo el texto normal de tus páginas, mucho más seguido que los títulos.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "h1",
          content: "Hola Mundo"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Usaste <code>&lt;h1&gt;</code> y <code>&lt;/h1&gt;</code> de maravilla.</p>`,
          errorHint: `Recuerda, la estructura es <code>&lt;h1&gt;</code>Texto<code>&lt;/h1&gt;</code>.`
        }
      },
      {
        id: 2,
        language: "html",
        title: "Nivel 2: Los Párrafos",
        instructionsQuick: `
          <p><code>&lt;p&gt;</code> es la etiqueta para <strong>texto normal</strong> — la vas a usar más que cualquier otra. Todo lo que no sea título, lista o botón, probablemente va dentro de un <code>&lt;p&gt;</code>.</p>
          <pre><code>&lt;p&gt;Puedes escribir lo que sea aquí.&lt;/p&gt;</code></pre>
          <p>⚠️ Cada <code>&lt;p&gt;</code> es un bloque separado — el navegador siempre pone espacio antes y después, automáticamente.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe "Este es mi primer sitio web" dentro de una etiqueta <code>&lt;p&gt;</code>.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender la etiqueta que más vas a usar en toda tu vida como desarrollador: <code>&lt;p&gt;</code>, de "párrafo". Es la forma de escribir texto normal en una página web.</p>
          <p>El objetivo de hoy: entender cuándo usar <code>&lt;p&gt;</code> en vez de <code>&lt;h1&gt;</code>, y escribir tu primer párrafo real.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Ya sabes escribir un título con <code>&lt;h1&gt;</code>. Pero una página no puede ser solo títulos — necesitas texto normal para explicar cosas, contar historias, describir productos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en un libro. La portada tiene el título en letras grandes (tu <code>&lt;h1&gt;</code>), pero el contenido del libro — todas esas líneas normales que lees — son párrafos. Sin párrafos, un libro sería solo una portada sin nada adentro.
          </div>
          <p>El navegador necesita saber dónde empieza y termina cada bloque de texto normal, para poder darle su espaciado correcto y no pegar todo en una sola línea gigante.</p>

          <h4>3. Explicación 📖</h4>
          <p>La etiqueta <code>&lt;p&gt;</code> funciona exactamente igual que <code>&lt;h1&gt;</code>: apertura, contenido, cierre.</p>
          <ul>
            <li><code>&lt;p&gt;</code> — abre el párrafo.</li>
            <li>El texto que quieras — el contenido.</li>
            <li><code>&lt;/p&gt;</code> — cierra el párrafo.</li>
          </ul>
          <p>La diferencia con <code>&lt;h1&gt;</code> no está en la sintaxis (se escribe igual) sino en el <strong>significado</strong>: <code>&lt;h1&gt;</code> es para el título más importante, <code>&lt;p&gt;</code> es para texto normal, de cualquier largo. Puedes tener tantos <code>&lt;p&gt;</code> como quieras en una página — a diferencia del <code>&lt;h1&gt;</code>, que debería haber solo uno.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;p&gt;Este es mi primer sitio web&lt;/p&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;p&gt;</span>
            <span class="anatomy-explain">Abre un nuevo párrafo. La "p" es de "paragraph" (párrafo en inglés).</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">Este es mi primer sitio web</span>
            <span class="anatomy-explain">El texto que se mostrará, tal cual lo escribiste.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/p&gt;</span>
            <span class="anatomy-explain">Cierra el párrafo — no olvides la diagonal.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;h1&gt;Mi Página&lt;/h1&gt;
&lt;p&gt;Bienvenido a mi primer sitio web.&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-size:1.7rem;font-weight:700;font-family:sans-serif;margin-bottom:0.5rem;">Mi Página</div>
            <div style="font-family:sans-serif;">Bienvenido a mi primer sitio web.</div>
          </div>
          <p>Nota cómo el <code>&lt;h1&gt;</code> se ve grande y en negritas, mientras que el <code>&lt;p&gt;</code> se ve como texto normal — el navegador les da estilos distintos automáticamente según su significado.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            <code>&lt;p&gt;</code> es una de las etiquetas HTML más antiguas que existen — está en el estándar desde la primera versión de HTML, en 1991. Sigue siendo, hasta hoy, la etiqueta más usada en la web entera.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;p&gt;Todo mi texto va aquí sin ningún otro párrafo aunque sea muy largo&lt;/p&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;p&gt;Primera idea.&lt;/p&gt; &lt;p&gt;Segunda idea, en su propio párrafo.&lt;/p&gt;</code>
            </div>
          </div>
          <p>Un error común de principiante es meter TODO el texto de una página en un solo <code>&lt;p&gt;</code> gigante. Es mejor dividir tus ideas en varios párrafos — así como en un libro, cada idea nueva merece su propio párrafo.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Un párrafo, una idea. Si cambias de tema, abre un <code>&lt;p&gt;</code> nuevo.</li>
            <li>No uses <code>&lt;p&gt;</code> para títulos ni subtítulos — para eso existen <code>&lt;h1&gt;</code> a <code>&lt;h6&gt;</code>.</li>
            <li>No dejes párrafos vacíos <code>&lt;p&gt;&lt;/p&gt;</code> solo para agregar espacio en blanco — eso se hace con CSS, no con HTML vacío.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — un párrafo simple</div>
            <pre><code>&lt;p&gt;Hola, soy nuevo aquí.&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — varios párrafos</div>
            <pre><code>&lt;p&gt;Primer párrafo sobre mí.&lt;/p&gt;
&lt;p&gt;Segundo párrafo sobre mis proyectos.&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (una biografía)</div>
            <pre><code>&lt;h1&gt;Ana Torres — Diseñadora&lt;/h1&gt;
&lt;p&gt;Soy diseñadora gráfica con 5 años de experiencia en branding.&lt;/p&gt;</code></pre>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si pones dos etiquetas <code>&lt;p&gt;</code> una justo después de la otra, sin espacio ni salto de línea en tu código? Piénsalo antes de ver la respuesta...</summary>
            <p>Se van a ver exactamente igual que si hubieras dejado espacios o saltos de línea en tu código — el navegador ignora los espacios en blanco "extra" en el código HTML y siempre pone su propio espaciado entre párrafos. Por eso puedes formatear tu código como quieras para que sea legible, sin afectar el resultado.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Escribe "Este es mi primer sitio web" dentro de una etiqueta <code>&lt;p&gt;</code>.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Y si te quedas atorado, usa el botón "Pídele ayuda a la IA" — te va a dar pistas basadas en tu código exacto, sin regalarte la respuesta.</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;p&gt;</code> es la etiqueta para texto normal — la más usada de todo HTML.</li>
              <li>Puedes tener tantos párrafos como quieras en una página.</li>
              <li>Un párrafo, una idea — no metas todo tu texto en uno solo.</li>
              <li>El navegador ignora espacios extra en tu código; siempre aplica su propio espaciado entre párrafos.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            🏷️ En el próximo nivel aprenderás sobre los <strong>atributos</strong> — información extra que le puedes dar a una etiqueta, como un identificador o una clase.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "p",
          content: "Este es mi primer sitio web"
        },
        aiMentor: {
          success: `<p>¡Excelente! Usaste la etiqueta <code>&lt;p&gt;</code> correctamente.</p>`,
          errorHint: `Asegúrate de usar <code>&lt;p&gt;</code>...<code>&lt;/p&gt;</code>.`
        }
      },
      {
        id: 3,
        language: "html",
        title: "Nivel 3: Los Atributos",
        instructionsQuick: `
          <p>Un <strong>atributo</strong> es información extra dentro de la etiqueta de apertura, en pares <code>nombre="valor"</code>. Por ejemplo, <code>class</code> le pone una "etiqueta" identificadora a un elemento.</p>
          <pre><code>&lt;p class="destacado"&gt;Texto.&lt;/p&gt;</code></pre>
          <p>⚠️ El valor SIEMPRE va entre comillas — <code>class=destacado</code> (sin comillas) es incorrecto.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un párrafo con un atributo <code>class</code> con valor "importante".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender qué son los <strong>atributos</strong>: información extra que le puedes agregar a cualquier etiqueta para darle más significado o personalizarla.</p>
          <p>El objetivo de hoy: entender la sintaxis <code>nombre="valor"</code> y usar el atributo <code>class</code> por primera vez.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Hasta ahora, tus etiquetas solo tienen texto adentro. Pero a veces necesitas darle a una etiqueta información adicional que NO es parte del texto visible — por ejemplo, "este párrafo es especial" o "esta imagen viene de tal archivo".</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una caja de mudanza. La caja (la etiqueta) contiene cosas (el contenido), pero además le puedes pegar una etiqueta de papel que diga "FRÁGIL" o "COCINA" — esa etiqueta de papel es información extra sobre la caja, sin ser parte de lo que hay adentro. Eso es exactamente un atributo.
          </div>
          <p>Sin atributos, no podrías decirle a un párrafo "eres especial" para luego darle un color distinto con CSS, ni decirle a una imagen de dónde sacar la foto.</p>

          <h4>3. Explicación 📖</h4>
          <p>Los atributos van SIEMPRE dentro de la etiqueta de apertura, después del nombre de la etiqueta, así:</p>
          <pre><code>&lt;etiqueta atributo="valor"&gt;</code></pre>
          <ul>
            <li>El nombre del atributo (ej. <code>class</code>) va pegado a la etiqueta, con un espacio antes.</li>
            <li>Le sigue un signo de igual <code>=</code>, sin espacios alrededor (aunque funciona igual con espacios, no es la costumbre).</li>
            <li>El valor va entre comillas — dobles <code>"..."</code> es lo más común.</li>
          </ul>
          <p>Puedes poner varios atributos en una misma etiqueta, uno después del otro, separados por espacios. Los usarás constantemente: para clases de CSS, para enlaces, para identificar elementos únicos, y mucho más.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;p class="importante"&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;p</span>
            <span class="anatomy-explain">El nombre de la etiqueta — sin cerrar todavía el <code>&gt;</code>.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">class</span>
            <span class="anatomy-explain">El nombre del atributo. <code>class</code> es de los más usados — sirve para agrupar elementos y luego darles estilo con CSS.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">="importante"</span>
            <span class="anatomy-explain">El valor del atributo, entre comillas. Aquí decides tú qué nombre ponerle.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&gt;</span>
            <span class="anatomy-explain">Ahora sí se cierra la etiqueta de apertura.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;p class="importante"&gt;Este texto tiene una clase&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">Este texto tiene una clase</div>
          </div>
          <p>Por sí solo, el atributo <code>class</code> NO cambia cómo se ve el texto — se ve igual que un párrafo normal. Su verdadero poder aparece cuando lo combinas con CSS (lo verás en la siguiente ruta), que puede decir "todo lo que tenga class='importante', ponlo en rojo".</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            El atributo <code>class</code> se llama así, pero en HTML NO tiene nada que ver con las "clases" de programación orientada a objetos — es solo un nombre de agrupación. Un mismo elemento puede tener varias clases a la vez, separadas por espacios: <code>class="importante destacado"</code>.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;p class=importante&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;p class="importante"&gt;</code>
            </div>
          </div>
          <p>Olvidar las comillas es el error más común. Aunque algunos navegadores lo "perdonan" y funciona de todos modos, es una mala práctica que puede causar errores raros — siempre usa comillas en los valores de atributos.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa siempre comillas dobles <code>"..."</code> para los valores — es la convención más común.</li>
            <li>Dale nombres descriptivos a tus clases: <code>class="tarjeta-producto"</code> es mejor que <code>class="c1"</code>.</li>
            <li>No inventes atributos que no existen esperando que hagan algo — cada atributo tiene un propósito específico definido por HTML.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — una sola clase</div>
            <pre><code>&lt;p class="aviso"&gt;Cuidado.&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — dos clases a la vez</div>
            <pre><code>&lt;p class="aviso urgente"&gt;¡Cuidado, urgente!&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (una tarjeta de producto)</div>
            <pre><code>&lt;p class="precio"&gt;$299&lt;/p&gt;</code></pre>
            <p>Así es como una tienda en línea marcaría el precio para después darle estilo grande y en verde con CSS.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puede un <code>&lt;h1&gt;</code> tener un atributo <code>class</code> también, igual que un <code>&lt;p&gt;</code>? Piénsalo antes de ver la respuesta...</summary>
            <p>¡Sí! Casi cualquier etiqueta HTML puede tener atributos como <code>class</code> — no es exclusivo de los párrafos. De hecho, la mayoría de las etiquetas que usarás en la vida real van a tener al menos un atributo.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un párrafo con un atributo <code>class</code> con valor "importante".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa bien las comillas y el signo de igual. Si te quedas atorado, usa el botón "Pídele ayuda a la IA" en el mensaje de error.</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li>Los atributos van dentro de la etiqueta de apertura, en pares <code>nombre="valor"</code>.</li>
              <li>El valor siempre va entre comillas.</li>
              <li><code>class</code> agrupa elementos para poder darles estilo con CSS más adelante.</li>
              <li>Una etiqueta puede tener varios atributos, y una clase puede tener varios valores separados por espacio.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            🖼️ En el próximo nivel usarás tu primer atributo con un propósito real: mostrar una <strong>imagen</strong> con la etiqueta <code>&lt;img&gt;</code>.
          </div>
        `,
        startCode: `<p>Soy un párrafo.</p>`,
        validation: {
          type: "hasAttribute",
          selector: "p",
          attribute: "class",
          value: "importante"
        },
        aiMentor: {
          success: { type: "dynamic", topic: "html-attributes" },
          errorHint: `Revisa la sintaxis: <code>class="importante"</code> dentro de la etiqueta de apertura.`
        }
      },
      {
        id: 4,
        language: "html",
        title: "Nivel 4: Las Imágenes",
        instructionsQuick: `
          <p><code>&lt;img&gt;</code> muestra una imagen. Es una etiqueta especial: <strong>no lleva cierre</strong> (no hay <code>&lt;/img&gt;</code>), porque no envuelve contenido. El atributo <code>src</code> ("source") le dice de dónde sacar la imagen.</p>
          <pre><code>&lt;img src="logo.png"&gt;</code></pre>
          <p>⚠️ <code>src</code> debe apuntar exactamente al nombre del archivo (o URL) donde está la imagen.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Agrega una imagen con <code>src="logo.png"</code>.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a mostrar imágenes en una página web con <code>&lt;img&gt;</code>, y vas a conocer las etiquetas "solitarias" — las que no necesitan cierre.</p>
          <p>El objetivo de hoy: usar el atributo <code>src</code> para decirle al navegador qué imagen mostrar.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>El texto no es suficiente para casi ninguna página web real — necesitas fotos, logos, ilustraciones, íconos. HTML necesita una forma de decir "aquí va una imagen, y está guardada en este archivo".</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en un marco de fotos vacío colgado en la pared. El marco (<code>&lt;img&gt;</code>) no contiene la foto en sí — solo la MUESTRA. Tú le dices al marco "pon esta foto de mi álbum" (el atributo <code>src</code>) y él se encarga de mostrarla en su lugar.
          </div>
          <p>Sin <code>&lt;img&gt;</code>, cada página web tendría que ser solo texto — nada de fotos de productos, avatares de perfil, ni ilustraciones.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>&lt;img&gt;</code> es diferente a todo lo que has visto: NO envuelve texto, así que no tiene sentido que tenga cierre. Es una etiqueta que se "auto-completa" con un solo <code>&lt;img&gt;</code>.</p>
          <p>Como no hay contenido entre apertura y cierre, TODA la información se pasa a través de atributos. El más importante es <code>src</code> (de "source", fuente): le dice al navegador exactamente qué archivo de imagen mostrar — puede ser un archivo en tu misma carpeta (<code>src="logo.png"</code>) o una URL completa de internet (<code>src="https://ejemplo.com/foto.jpg"</code>).</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;img src="logo.png"&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;img</span>
            <span class="anatomy-explain">La etiqueta de imagen — "img" es abreviación de "image".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">src="logo.png"</span>
            <span class="anatomy-explain">El atributo con la ruta al archivo. Aquí busca un archivo llamado "logo.png" en la misma carpeta.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&gt;</span>
            <span class="anatomy-explain">Cierra la etiqueta — y ya. No hay <code>&lt;/img&gt;</code>, no lo necesita.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;img src="logo.png"&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="width:120px;height:80px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:0.75rem;font-family:sans-serif;border:1px dashed #94a3b8;">🖼️ logo.png</div>
          </div>
          <p>Si el archivo "logo.png" realmente existiera en tu proyecto, verías la imagen ahí. En el editor de Kodexa, como no hay un archivo real llamado así, el navegador muestra un ícono de "imagen rota" — es exactamente el comportamiento esperado.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            <code>&lt;img&gt;</code> es una de las pocas etiquetas HTML originales que sigue prácticamente sin cambios desde 1993. Se agregó específicamente para el navegador Mosaic, uno de los primeros navegadores gráficos, y desde entonces cambió para siempre cómo se ve la web.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;img src="logo.png"&gt;&lt;/img&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;img src="logo.png"&gt;</code>
            </div>
          </div>
          <p>Un error común es intentar "cerrar" <code>&lt;img&gt;</code> como si fuera <code>&lt;p&gt;</code> o <code>&lt;h1&gt;</code>. No hace falta — <code>&lt;img&gt;</code> pertenece a un grupo de etiquetas "vacías" que nunca llevan cierre (otras son <code>&lt;br&gt;</code> y <code>&lt;hr&gt;</code>).</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Verifica que el valor de <code>src</code> coincida EXACTO con el nombre del archivo, incluyendo mayúsculas/minúsculas.</li>
            <li>Siempre agrega también el atributo <code>alt</code> (lo verás en una lección próxima) para describir la imagen — es clave para accesibilidad.</li>
            <li>Usa nombres de archivo descriptivos: <code>logo-empresa.png</code> es mejor que <code>img1.png</code>.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — archivo local</div>
            <pre><code>&lt;img src="foto.jpg"&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — imagen desde internet</div>
            <pre><code>&lt;img src="https://ejemplo.com/imagenes/perro.png"&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (avatar de perfil)</div>
            <pre><code>&lt;img src="avatar-usuario.jpg"&gt;
&lt;p&gt;Ana Torres&lt;/p&gt;</code></pre>
            <p>Así es como cualquier red social muestra tu foto de perfil junto a tu nombre.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>Si el archivo de imagen NO existe (como "logo.png" en este ejercicio), ¿el navegador da un error y deja de funcionar la página? Piénsalo antes de ver la respuesta...</summary>
            <p>No — el navegador simplemente muestra un ícono de "imagen rota" (o nada, según el navegador) y sigue mostrando el resto de la página con total normalidad. HTML es muy "tolerante": un recurso faltante no rompe toda la página.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Agrega una imagen con <code>src="logo.png"</code>.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que hayas escrito exactamente <code>src="logo.png"</code> dentro de <code>&lt;img&gt;</code>. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;img&gt;</code> muestra imágenes y NO lleva etiqueta de cierre.</li>
              <li>El atributo <code>src</code> indica de dónde sacar la imagen (archivo local o URL).</li>
              <li>Si el archivo no existe, el navegador muestra un ícono de imagen rota, pero la página sigue funcionando.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            🔗 En el próximo nivel aprenderás a crear <strong>enlaces</strong> — la etiqueta que conecta una página con otra, la base de toda la navegación en internet.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "hasAttribute",
          selector: "img",
          attribute: "src",
          value: "logo.png"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Usaste <code>src</code> correctamente.</p>`,
          errorHint: `Asegúrate de tener <code>&lt;img src="logo.png"&gt;</code>.`
        }
      },
      {
        id: 5,
        language: "html",
        title: "Nivel 5: Los Enlaces",
        instructionsQuick: `
          <p>La etiqueta <code>&lt;a&gt;</code> ("anchor") crea enlaces clickeables. El atributo <code>href</code> ("hypertext reference") dice a dónde va el enlace. A diferencia de <code>&lt;img&gt;</code>, <code>&lt;a&gt;</code> SÍ lleva cierre, porque envuelve el texto clickeable.</p>
          <pre><code>&lt;a href="https://google.com"&gt;Ir a Google&lt;/a&gt;</code></pre>
          <p>⚠️ El texto entre <code>&lt;a&gt;</code> y <code>&lt;/a&gt;</code> es lo que se ve y se puede hacer clic — <code>href</code> es a dónde te lleva.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un enlace a "kodexa.com" con el texto "Mi sitio web".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a crear <strong>enlaces</strong> — la etiqueta que conecta una página con otra, y que le dio a la web su nombre: "World Wide WEB" es, literalmente, una red de páginas conectadas por enlaces.</p>
          <p>El objetivo de hoy: usar <code>&lt;a&gt;</code> con el atributo <code>href</code> para crear tu primer enlace.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin enlaces, cada página web sería una isla — tendrías que escribir la dirección completa en la barra del navegador cada vez que quisieras ir a otro sitio. Internet como la conocemos no existiría.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en las notas al pie de un libro de investigación: "para más información, ver página 45". Esa nota es un enlace en papel — te dice a dónde ir. Un <code>&lt;a&gt;</code> en HTML hace exactamente eso, pero en vez de "ver página 45", dice "haz clic aquí para ir a otro sitio", y te lleva ahí automáticamente.
          </div>
          <p>Los enlaces son literalmente lo que hace que la web sea una "red" (web significa "telaraña" en inglés) — cada página conectada con otras.</p>

          <h4>3. Explicación 📖</h4>
          <p>La etiqueta se llama <code>&lt;a&gt;</code>, de "anchor" (ancla, en inglés) — un nombre un poco raro por razones históricas, pero así se quedó. Necesita el atributo <code>href</code> (de "hypertext reference") para saber a dónde llevar al usuario.</p>
          <p>A diferencia de <code>&lt;img&gt;</code>, la etiqueta <code>&lt;a&gt;</code> SÍ envuelve contenido — el texto (o incluso una imagen) que va entre <code>&lt;a&gt;</code> y <code>&lt;/a&gt;</code> es lo que se convierte en clickeable, usualmente subrayado y de otro color por defecto.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;a href="https://kodexa.com"&gt;Mi sitio web&lt;/a&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;a</span>
            <span class="anatomy-explain">Abre el enlace. "a" es de "anchor".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">href="https://kodexa.com"</span>
            <span class="anatomy-explain">El atributo con el destino — a dónde va el usuario al hacer clic.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">Mi sitio web</span>
            <span class="anatomy-explain">El texto visible y clickeable.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/a&gt;</span>
            <span class="anatomy-explain">Cierra el enlace — todo lo que estaba antes de esto ya no es parte del link.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;a href="https://kodexa.com"&gt;Mi sitio web&lt;/a&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;color:#2563eb;text-decoration:underline;">Mi sitio web</div>
          </div>
          <p>Por defecto, los navegadores muestran los enlaces subrayados y en azul — es una convención tan antigua que casi todos los usuarios de internet la reconocen sin pensarlo. Más adelante, con CSS, podrás cambiar ese estilo.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            El color azul para los enlaces no es casualidad: lo eligió Tim Berners-Lee, el inventor de la web, en la década de 1990 — y se volvió tan estándar que romper esa convención (usar enlaces de otro color sin subrayado) puede confundir a los usuarios sobre qué es clickeable.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;a&gt;Mi sitio web&lt;/a&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;a href="https://kodexa.com"&gt;Mi sitio web&lt;/a&gt;</code>
            </div>
          </div>
          <p>Olvidar el <code>href</code> es un error muy común — sin él, el enlace se ve igual pero NO lleva a ningún lado al hacer clic. Un <code>&lt;a&gt;</code> sin <code>href</code> es básicamente un párrafo con estilo raro.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa texto descriptivo: "Ir a mi portafolio" es mejor que "haz clic aquí" — ayuda a la accesibilidad y al SEO.</li>
            <li>Para enlaces externos importantes, considera agregar <code>target="_blank"</code> (abre en pestaña nueva) — lo verás en niveles avanzados.</li>
            <li>Revisa que tus URLs empiecen con <code>https://</code> cuando enlaces a otro sitio completo.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — enlace externo</div>
            <pre><code>&lt;a href="https://wikipedia.org"&gt;Wikipedia&lt;/a&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — enlace a otra página de tu propio sitio</div>
            <pre><code>&lt;a href="contacto.html"&gt;Contáctame&lt;/a&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (menú de navegación)</div>
            <pre><code>&lt;a href="inicio.html"&gt;Inicio&lt;/a&gt;
&lt;a href="productos.html"&gt;Productos&lt;/a&gt;
&lt;a href="contacto.html"&gt;Contacto&lt;/a&gt;</code></pre>
            <p>Así se construye el menú de navegación de casi cualquier sitio web real.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes poner una imagen (<code>&lt;img&gt;</code>) DENTRO de un enlace <code>&lt;a&gt;</code>, en vez de texto? Piénsalo antes de ver la respuesta...</summary>
            <p>¡Sí! Es muy común — así es como funcionan la mayoría de los logos que llevan a la página de inicio al hacer clic: <code>&lt;a href="inicio.html"&gt;&lt;img src="logo.png"&gt;&lt;/a&gt;</code>. La imagen entera se vuelve clickeable.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un enlace a "kodexa.com" con el texto "Mi sitio web".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que el texto entre <code>&lt;a&gt;</code> y <code>&lt;/a&gt;</code> diga exactamente "Mi sitio web". Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;a&gt;</code> crea enlaces clickeables, y SÍ lleva etiqueta de cierre.</li>
              <li><code>href</code> define a dónde va el enlace.</li>
              <li>El texto entre apertura y cierre es lo que se ve y se puede clickear.</li>
              <li>Sin <code>href</code>, el enlace no lleva a ningún lado.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            📋 En el próximo nivel aprenderás a crear <strong>listas</strong> — perfectas para menús, pasos, o cualquier colección de elementos.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "a",
          content: "Mi sitio web"
        },
        aiMentor: {
          success: `<p>¡Genial! Creaste un enlace correcto.</p>`,
          errorHint: `Tu <code>&lt;a&gt;</code> debe tener el texto "Mi sitio web".`
        }
      },
      {
        id: 6,
        language: "html",
        title: "Nivel 6: Las Listas",
        instructionsQuick: `
          <p>Una lista sin orden usa <code>&lt;ul&gt;</code> ("unordered list") como contenedor, y cada elemento va en su propio <code>&lt;li&gt;</code> ("list item") <strong>adentro</strong> del <code>&lt;ul&gt;</code>.</p>
          <pre><code>&lt;ul&gt;
  &lt;li&gt;Manzana&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          <p>⚠️ Los <code>&lt;li&gt;</code> deben ir DENTRO del <code>&lt;ul&gt;</code>, nunca sueltos.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una lista con un solo ítem "Manzana".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a crear <strong>listas</strong> — la forma correcta de mostrar una colección de elementos, como ingredientes, pasos, o enlaces de menú.</p>
          <p>El objetivo de hoy: entender que las listas necesitan DOS etiquetas trabajando juntas, no una sola.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Podrías intentar hacer una lista con puros párrafos, pero eso no le dice al navegador (ni a un lector de pantalla para personas con discapacidad visual) que esos elementos están relacionados como una colección.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una lista del supermercado escrita en una servilleta vs. una app de notas con una lista real, con viñetas. Ambas tienen la misma información, pero la lista de verdad comunica claramente "esto es una colección de cosas separadas" — eso es justo lo que <code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code> hacen en HTML.
          </div>
          <p>Las listas también son semánticamente importantes: buscadores y lectores de pantalla usan esa estructura para entender mejor tu contenido.</p>

          <h4>3. Explicación 📖</h4>
          <p>Una lista en HTML siempre necesita DOS tipos de etiquetas trabajando juntas:</p>
          <ul>
            <li><code>&lt;ul&gt;</code> — el "contenedor" de toda la lista (unordered list, lista sin orden numérico).</li>
            <li><code>&lt;li&gt;</code> — cada elemento individual DENTRO del <code>&lt;ul&gt;</code> (list item).</li>
          </ul>
          <p>Puedes tener tantos <code>&lt;li&gt;</code> como necesites dentro de un mismo <code>&lt;ul&gt;</code>. El navegador automáticamente le pone una viñeta (un puntito) a cada <code>&lt;li&gt;</code>.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;ul&gt;
  &lt;li&gt;Manzana&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;ul&gt;</span>
            <span class="anatomy-explain">Abre el contenedor de la lista completa.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;li&gt;Manzana&lt;/li&gt;</span>
            <span class="anatomy-explain">Un elemento de la lista, con su propia apertura y cierre, viviendo DENTRO del <code>&lt;ul&gt;</code>.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/ul&gt;</span>
            <span class="anatomy-explain">Cierra el contenedor — después de esto, ya no eres parte de la lista.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;ul&gt;
  &lt;li&gt;Manzana&lt;/li&gt;
  &lt;li&gt;Pera&lt;/li&gt;
  &lt;li&gt;Uva&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <ul style="font-family:sans-serif;margin-left:1.2rem;">
              <li>Manzana</li><li>Pera</li><li>Uva</li>
            </ul>
          </div>
          <p>Cada <code>&lt;li&gt;</code> aparece en su propia línea, con una viñeta (•) automática — no tuviste que escribir el puntito tú mismo, el navegador lo agrega solo por ser un <code>&lt;li&gt;</code>.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            El estilo de la viñeta (punto, círculo, cuadrado, o nada) se puede cambiar por completo con CSS — muchos menús de navegación que ves en sitios reales, sin ningún punto visible, en realidad SÍ son listas <code>&lt;ul&gt;</code>/<code>&lt;li&gt;</code> por dentro, solo que el diseñador quitó las viñetas con estilo.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;li&gt;Manzana&lt;/li&gt;</code> (suelto, sin <code>&lt;ul&gt;</code>)
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;ul&gt;&lt;li&gt;Manzana&lt;/li&gt;&lt;/ul&gt;</code>
            </div>
          </div>
          <p>Un <code>&lt;li&gt;</code> nunca debería existir solo, fuera de un <code>&lt;ul&gt;</code> (o de <code>&lt;ol&gt;</code>, que verás pronto). Es como tener una página suelta de un libro sin el libro — técnicamente el navegador la muestra de todos modos, pero no es HTML correcto.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Nunca pongas texto directo dentro de <code>&lt;ul&gt;</code> — todo debe estar envuelto en <code>&lt;li&gt;</code>.</li>
            <li>Usa listas para cualquier colección de 2+ elementos relacionados — ingredientes, pasos, enlaces de menú.</li>
            <li>Indenta tus <code>&lt;li&gt;</code> visualmente en el código (como en los ejemplos) — hace tu código mucho más fácil de leer.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — lista de un elemento</div>
            <pre><code>&lt;ul&gt;
  &lt;li&gt;Café&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — lista de varios elementos</div>
            <pre><code>&lt;ul&gt;
  &lt;li&gt;Lunes&lt;/li&gt;
  &lt;li&gt;Martes&lt;/li&gt;
  &lt;li&gt;Miércoles&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (menú de navegación)</div>
            <pre><code>&lt;ul&gt;
  &lt;li&gt;&lt;a href="inicio.html"&gt;Inicio&lt;/a&gt;&lt;/li&gt;
  &lt;li&gt;&lt;a href="tienda.html"&gt;Tienda&lt;/a&gt;&lt;/li&gt;
&lt;/ul&gt;</code></pre>
            <p>Así se construyen la mayoría de los menús de navegación de la web real — combinando listas con enlaces.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes poner una lista completa DENTRO de un <code>&lt;li&gt;</code> de otra lista (una lista dentro de otra)? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — se llaman "listas anidadas" y son muy comunes para representar jerarquías, como un índice con subtemas. Un <code>&lt;li&gt;</code> puede contener perfectamente su propio <code>&lt;ul&gt;</code> completo adentro.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una lista con un solo ítem "Manzana".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que el <code>&lt;li&gt;</code> esté DENTRO del <code>&lt;ul&gt;</code>, no fuera. Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li>Las listas necesitan <code>&lt;ul&gt;</code> (contenedor) y <code>&lt;li&gt;</code> (cada elemento), trabajando juntos.</li>
              <li>Los <code>&lt;li&gt;</code> siempre van DENTRO del <code>&lt;ul&gt;</code>, nunca sueltos.</li>
              <li>El navegador agrega la viñeta automáticamente.</li>
              <li>Se pueden anidar listas dentro de otras listas.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            ♿ En el próximo nivel aprenderás sobre el atributo <strong>alt</strong> en imágenes — clave para la accesibilidad de tu página.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "ul > li",
          content: "Manzana"
        },
        aiMentor: {
          success: `<p>¡Excelente! Entendiste la estructura de listas.</p>`,
          errorHint: `Usa <code>&lt;ul&gt;&lt;li&gt;Manzana&lt;/li&gt;&lt;/ul&gt;</code>.`
        }
      },
      {
        id: 7,
        language: "html",
        title: "Nivel 7: Atributo Alt",
        instructionsQuick: `
          <p><code>alt</code> ("alternative text") describe una imagen en palabras. Lo lee un lector de pantalla para personas con discapacidad visual, y aparece si la imagen no carga.</p>
          <pre><code>&lt;img src="gato.jpg" alt="Un gato sentado"&gt;</code></pre>
          <p>⚠️ Todas tus imágenes deberían tener <code>alt</code> — es una de las prácticas de accesibilidad más importantes en HTML.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Agrega una imagen con <code>src="gato.jpg"</code> y <code>alt="Un gato sentado"</code>.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender sobre <code>alt</code>, uno de los atributos más importantes de HTML por una razón que no es visual: la <strong>accesibilidad</strong>.</p>
          <p>El objetivo de hoy: entender por qué cada imagen debería describirse en texto, y hacerlo tú mismo.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>No todas las personas que visitan tu página pueden VER las imágenes. Personas con discapacidad visual usan "lectores de pantalla" — programas que leen en voz alta el contenido de una página. Si una imagen no tiene descripción, el lector de pantalla simplemente no puede decir nada sobre ella.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Imagina escuchar un audiolibro de una novela con ilustraciones. Si el narrador simplemente dice "[imagen]" cada vez que hay un dibujo, pierdes toda esa parte de la historia. Pero si dice "una ilustración de un castillo al atardecer", puedes imaginarla perfectamente. El atributo <code>alt</code> es esa narración para las imágenes de tu página.
          </div>
          <p><code>alt</code> también aparece como texto de respaldo si la imagen no logra cargar (por una conexión lenta, o un enlace roto), y ayuda a los buscadores como Google a entender de qué trata tu imagen.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>alt</code> es un atributo más que agregas a <code>&lt;img&gt;</code>, igual que <code>src</code> — solo que su valor no es una ruta de archivo, sino una <strong>descripción en palabras</strong> de lo que muestra la imagen.</p>
          <p>Una buena descripción es breve pero específica: no "imagen" ni "foto1", sino algo como "Un gato anaranjado durmiendo en un sofá azul" — lo suficientemente detallado para que alguien que no puede ver la imagen entienda qué se está perdiendo.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;img src="gato.jpg" alt="Un gato sentado"&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">src="gato.jpg"</span>
            <span class="anatomy-explain">De dónde sacar la imagen (ya lo conoces de la lección anterior).</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">alt="Un gato sentado"</span>
            <span class="anatomy-explain">La descripción en texto — esto es lo que "ve" un lector de pantalla, o lo que aparece si la imagen no carga.</span>
          </div>
          <p>Nota que <code>&lt;img&gt;</code> ahora tiene DOS atributos, uno después del otro, separados por un espacio — así se combinan varios atributos en una misma etiqueta.</p>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;img src="gato.jpg" alt="Un gato sentado"&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla (imagen cargada normalmente)</div>
            <div style="width:120px;height:80px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:0.75rem;font-family:sans-serif;border:1px dashed #94a3b8;">🖼️ gato.jpg</div>
          </div>
          <p>Visualmente, cuando la imagen SÍ carga bien, el atributo <code>alt</code> es invisible — no cambia nada en pantalla. Su valor se activa solo cuando hace falta: imagen rota, o lector de pantalla activo.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            Google usa el texto <code>alt</code> de tus imágenes para entender de qué tratan cuando indexa tu sitio en su buscador — es una de las razones por las que las páginas con buen <code>alt</code> suelen posicionarse mejor en resultados de búsqueda de imágenes.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;img src="gato.jpg" alt="imagen"&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;img src="gato.jpg" alt="Un gato sentado"&gt;</code>
            </div>
          </div>
          <p>Poner <code>alt="imagen"</code> o <code>alt="foto"</code> técnicamente cumple con tener el atributo, pero no sirve de nada — no describe lo que realmente hay en la imagen. Siempre sé específico.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Describe lo que la imagen MUESTRA, no lo que representa emocionalmente — "Tres personas sonriendo en una oficina" en vez de "Trabajo en equipo".</li>
            <li>No empieces con "Imagen de..." o "Foto de..." — los lectores de pantalla ya anuncian que es una imagen, es redundante.</li>
            <li>Si una imagen es puramente decorativa (sin información importante), se puede usar <code>alt=""</code> (vacío) para que el lector de pantalla la ignore.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — descripción simple</div>
            <pre><code>&lt;img src="perro.jpg" alt="Un perro café corriendo"&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — descripción de un gráfico</div>
            <pre><code>&lt;img src="grafica.png" alt="Gráfica de ventas creciendo de enero a junio"&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (foto de producto en tienda)</div>
            <pre><code>&lt;img src="tenis-rojos.jpg" alt="Tenis deportivos rojos, vista lateral"&gt;</code></pre>
            <p>Así describiría el producto una tienda en línea real, ayudando tanto a la accesibilidad como a que el producto aparezca en búsquedas de imágenes.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si dejas <code>alt=""</code> completamente vacío? ¿Es lo mismo que no ponerlo? Piénsalo antes de ver la respuesta...</summary>
            <p>No es lo mismo. <code>alt=""</code> le dice explícitamente al lector de pantalla "esta imagen es decorativa, ignórala" — es una decisión intencional. No poner <code>alt</code> en absoluto suele interpretarse como un error, y algunos lectores de pantalla leen en voz alta el nombre completo del archivo, que casi nunca es útil.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Agrega una imagen con <code>src="gato.jpg"</code> y <code>alt="Un gato sentado"</code>.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que tengas AMBOS atributos, <code>src</code> y <code>alt</code>, con los valores exactos. Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>alt</code> describe una imagen en texto, para lectores de pantalla y como respaldo si la imagen no carga.</li>
              <li>Debe ser específico y descriptivo, no genérico.</li>
              <li><code>alt=""</code> (vacío) es válido para imágenes puramente decorativas.</li>
              <li>Mejora tanto la accesibilidad como el posicionamiento en buscadores.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            🔢 En el próximo nivel aprenderás sobre las <strong>listas ordenadas</strong> — para cuando el orden de los elementos sí importa, como en una receta.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "hasAttribute",
          selector: "img[src='gato.jpg']",
          attribute: "alt",
          value: "Un gato sentado"
        },
        aiMentor: {
          success: `<p>¡Perfecto! El atributo <code>alt</code> es esencial.</p>`,
          errorHint: `Asegúrate de incluir ambos atributos: <code>src</code> y <code>alt</code>.`
        }
      },
      {
        id: 8,
        language: "html",
        title: "Nivel 8: Listas Ordenadas",
        instructionsQuick: `
          <p><code>&lt;ol&gt;</code> ("ordered list") es igual que <code>&lt;ul&gt;</code>, pero numera automáticamente cada <code>&lt;li&gt;</code> (1, 2, 3...) en vez de poner viñetas. Úsala cuando el ORDEN importa.</p>
          <pre><code>&lt;ol&gt;
  &lt;li&gt;Oro&lt;/li&gt;
  &lt;li&gt;Plata&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una lista ordenada con "Oro" y "Plata".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender <code>&lt;ol&gt;</code>, la versión "numerada" de las listas que ya conoces — para cuando el orden de los elementos importa de verdad.</p>
          <p>El objetivo de hoy: distinguir cuándo usar <code>&lt;ul&gt;</code> y cuándo <code>&lt;ol&gt;</code>.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Ya sabes hacer listas con <code>&lt;ul&gt;</code>, pero esas viñetas (•) no comunican ningún orden — el primer elemento no es "más importante" que el segundo. A veces sí necesitas ese orden: los pasos de una receta, el podio de una competencia, un ranking.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una receta de cocina. Si los pasos aparecieran con viñetas sueltas en vez de numerados, ¿cómo sabrías si vas primero a "batir los huevos" o a "hornear 30 minutos"? El orden literalmente cambia el resultado. <code>&lt;ol&gt;</code> existe exactamente para esos casos.
          </div>
          <p>Usar <code>&lt;ol&gt;</code> en vez de <code>&lt;ul&gt;</code> cuando el orden importa también ayuda a lectores de pantalla a comunicar correctamente la secuencia.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>&lt;ol&gt;</code> funciona EXACTAMENTE igual que <code>&lt;ul&gt;</code> por dentro — sigue usando <code>&lt;li&gt;</code> para cada elemento. La única diferencia es la etiqueta contenedora: <code>&lt;ol&gt;</code> en vez de <code>&lt;ul&gt;</code>.</p>
          <p>El navegador automáticamente numera cada <code>&lt;li&gt;</code> en orden (1, 2, 3...) — tú no escribes los números, el navegador los agrega solo, y los actualiza automáticamente si agregas o quitas elementos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;ol&gt;
  &lt;li&gt;Oro&lt;/li&gt;
  &lt;li&gt;Plata&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;ol&gt;</span>
            <span class="anatomy-explain">Abre la lista ORDENADA — todo lo de adentro se numerará automáticamente.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;li&gt;Oro&lt;/li&gt;</span>
            <span class="anatomy-explain">Primer elemento — se mostrará como "1. Oro".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;li&gt;Plata&lt;/li&gt;</span>
            <span class="anatomy-explain">Segundo elemento — se mostrará como "2. Plata".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;ol&gt;
  &lt;li&gt;Oro&lt;/li&gt;
  &lt;li&gt;Plata&lt;/li&gt;
  &lt;li&gt;Bronce&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <ol style="font-family:sans-serif;margin-left:1.2rem;">
              <li>Oro</li><li>Plata</li><li>Bronce</li>
            </ol>
          </div>
          <p>Compara esto con el resultado de <code>&lt;ul&gt;</code> de la lección anterior — mismo código de <code>&lt;li&gt;</code>, pero ahora aparecen números en vez de viñetas, gracias al cambio de <code>&lt;ul&gt;</code> a <code>&lt;ol&gt;</code>.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            <code>&lt;ol&gt;</code> tiene un atributo poco conocido llamado <code>start</code>, que te permite empezar la numeración en otro número: <code>&lt;ol start="5"&gt;</code> empezaría a contar desde 5 en vez de 1 — útil para continuar una lista dividida en varias secciones.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;ol&gt;1. Oro 2. Plata&lt;/ol&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;ol&gt;&lt;li&gt;Oro&lt;/li&gt;&lt;li&gt;Plata&lt;/li&gt;&lt;/ol&gt;</code>
            </div>
          </div>
          <p>No escribas los números tú mismo — el navegador los agrega automáticamente. Si escribes "1." y "2." a mano dentro del texto, terminarías con números duplicados y, peor, si reordenas los elementos tendrías que corregir los números manualmente.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa <code>&lt;ol&gt;</code> solo cuando el orden realmente importa — pasos, rankings, instrucciones.</li>
            <li>Usa <code>&lt;ul&gt;</code> para todo lo demás — el orden no comunica nada especial.</li>
            <li>Nunca escribas los números manualmente dentro del texto — deja que el navegador lo haga.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — podio de competencia</div>
            <pre><code>&lt;ol&gt;
  &lt;li&gt;Ana&lt;/li&gt;
  &lt;li&gt;Luis&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — pasos de una receta</div>
            <pre><code>&lt;ol&gt;
  &lt;li&gt;Batir los huevos&lt;/li&gt;
  &lt;li&gt;Agregar harina&lt;/li&gt;
&lt;/ol&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (instrucciones de instalación)</div>
            <pre><code>&lt;ol&gt;
  &lt;li&gt;Descarga el archivo&lt;/li&gt;
  &lt;li&gt;Ejecútalo como administrador&lt;/li&gt;
  &lt;li&gt;Sigue el asistente&lt;/li&gt;
&lt;/ol&gt;</code></pre>
            <p>Así se ven las instrucciones de instalación de casi cualquier software real.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>Si tienes 5 elementos en un <code>&lt;ol&gt;</code> y eliminas el primero, ¿los números de los demás se actualizan solos? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — como el navegador calcula los números automáticamente basándose en la posición de cada <code>&lt;li&gt;</code>, si eliminas el primero, el que era "2" ahora se vuelve "1" automáticamente, sin que tengas que tocar nada.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una lista ordenada con "Oro" y "Plata".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que uses <code>&lt;ol&gt;</code> (no <code>&lt;ul&gt;</code>) y que "Plata" sea el SEGUNDO <code>&lt;li&gt;</code>. Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;ol&gt;</code> numera automáticamente cada <code>&lt;li&gt;</code> — úsala cuando el orden importa.</li>
              <li>Por dentro funciona igual que <code>&lt;ul&gt;</code>, usando los mismos <code>&lt;li&gt;</code>.</li>
              <li>Nunca escribas los números tú mismo.</li>
              <li>El atributo <code>start</code> permite cambiar desde qué número empezar.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            📦 En el próximo nivel conocerás <strong>&lt;div&gt;</strong> — la etiqueta contenedora más usada de todo HTML, para agrupar y organizar tu contenido.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "ol > li:nth-child(2)",
          content: "Plata"
        },
        aiMentor: {
          success: `<p>¡Exacto! <code>&lt;ol&gt;</code> para listas numeradas.</p>`,
          errorHint: `Asegúrate de tener dos <code>&lt;li&gt;</code>: "Oro" y "Plata".`
        }
      },
      {
        id: 9,
        language: "html",
        title: "Nivel 9: Contenedores (Div)",
        instructionsQuick: `
          <p><code>&lt;div&gt;</code> es un contenedor "genérico" — no tiene ningún significado especial, solo AGRUPA otros elementos para que los trates como un bloque conjunto (útil para organizar y, más adelante, aplicar estilos con CSS).</p>
          <pre><code>&lt;div&gt;
  &lt;h2&gt;Noticia&lt;/h2&gt;
  &lt;p&gt;¡Nuevo nivel!&lt;/p&gt;
&lt;/div&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un <code>&lt;div&gt;</code> con un <code>&lt;h2&gt;</code> "Noticia" y un <code>&lt;p&gt;</code> "¡Nuevo nivel!".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender <code>&lt;div&gt;</code>, probablemente la etiqueta HTML más usada en la web real — un contenedor "de todo uso" para agrupar contenido.</p>
          <p>El objetivo de hoy: entender qué significa "agrupar" elementos y por qué es tan importante para organizar una página.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Imagina que tienes un título y un párrafo que forman una "noticia" — quieres poder moverlos, darles estilo, o tratarlos como UN bloque conjunto, en vez de dos elementos sueltos sin relación.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una caja de cartón para mudanza. No le importa qué guardes adentro — libros, ropa, platos — su trabajo es simplemente AGRUPAR cosas para que las puedas mover juntas. <code>&lt;div&gt;</code> es esa caja: no le importa qué contenido tenga adentro, solo agrupa para que trates ese grupo como una unidad.
          </div>
          <p>Sin <code>&lt;div&gt;</code>, cada título y párrafo estaría "suelto" en la página, sin ninguna forma de decir "estos elementos van juntos, son un bloque".</p>

          <h4>3. Explicación 📖</h4>
          <p><code>&lt;div&gt;</code> es de "division" (división, en inglés) — es un contenedor sin ningún significado propio. A diferencia de <code>&lt;p&gt;</code> (que significa "esto es un párrafo") o <code>&lt;h1&gt;</code> (que significa "esto es el título principal"), <code>&lt;div&gt;</code> no dice nada sobre QUÉ es su contenido — solo que está agrupado.</p>
          <p>Dentro de un <code>&lt;div&gt;</code> puedes meter cualquier otra etiqueta: párrafos, títulos, imágenes, listas, incluso OTROS <code>&lt;div&gt;</code> anidados. Es la herramienta de organización más flexible de HTML.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;div&gt;
  &lt;h2&gt;Noticia&lt;/h2&gt;
  &lt;p&gt;¡Nuevo nivel!&lt;/p&gt;
&lt;/div&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;div&gt;</span>
            <span class="anatomy-explain">Abre el contenedor — todo lo que esté adentro se considera un solo grupo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;h2&gt;Noticia&lt;/h2&gt;</span>
            <span class="anatomy-explain">Un subtítulo, DENTRO del div (h2 es un título de nivel 2, más pequeño que h1).</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;p&gt;¡Nuevo nivel!&lt;/p&gt;</span>
            <span class="anatomy-explain">Un párrafo, también DENTRO del mismo div — ambos elementos ahora son parte del mismo grupo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/div&gt;</span>
            <span class="anatomy-explain">Cierra el contenedor.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;div&gt;
  &lt;h2&gt;Noticia&lt;/h2&gt;
  &lt;p&gt;¡Nuevo nivel!&lt;/p&gt;
&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">
              <div style="font-size:1.3rem;font-weight:700;margin-bottom:0.3rem;">Noticia</div>
              <div>¡Nuevo nivel!</div>
            </div>
          </div>
          <p>Visualmente, un <code>&lt;div&gt;</code> por sí solo NO cambia cómo se ve nada — el título y el párrafo se ven exactamente igual que si no estuvieran agrupados. El verdadero poder del <code>&lt;div&gt;</code> aparece cuando le agregas <code>class</code> y le das estilo con CSS a TODO el grupo de una vez.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            Antes de que existieran las etiquetas semánticas modernas (<code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code>, que verás en niveles intermedios), TODA página web se construía únicamente con <code>&lt;div&gt;</code> combinados con <code>class</code> descriptivas, como <code>class="header"</code> o <code>class="footer"</code>. Todavía verás mucho código así en sitios reales.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;div&gt;&lt;h2&gt;Noticia&lt;/h2&gt;&lt;/div&gt; &lt;p&gt;¡Nuevo nivel!&lt;/p&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;div&gt;&lt;h2&gt;Noticia&lt;/h2&gt;&lt;p&gt;¡Nuevo nivel!&lt;/p&gt;&lt;/div&gt;</code>
            </div>
          </div>
          <p>Un error común es cerrar el <code>&lt;div&gt;</code> demasiado pronto, dejando el segundo elemento FUERA del grupo por accidente. Siempre revisa que todo lo que quieras agrupar esté entre la apertura y el cierre correctos.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa <code>&lt;div&gt;</code> cuando ninguna otra etiqueta más específica tenga sentido — es el último recurso, no el primero.</li>
            <li>Combínalo casi siempre con <code>class</code> para poder identificarlo y darle estilo después.</li>
            <li>No abuses de los <code>&lt;div&gt;</code> anidados — demasiados niveles hacen tu código difícil de leer ("div-itis" es como se le conoce a este problema en la industria).</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — agrupar un título y texto</div>
            <pre><code>&lt;div&gt;
  &lt;h2&gt;Sobre mí&lt;/h2&gt;
  &lt;p&gt;Soy estudiante de Kodexa.&lt;/p&gt;
&lt;/div&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — con class para identificarlo</div>
            <pre><code>&lt;div class="tarjeta"&gt;
  &lt;h2&gt;Producto&lt;/h2&gt;
  &lt;p&gt;$199&lt;/p&gt;
&lt;/div&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tarjeta de producto en tienda)</div>
            <pre><code>&lt;div class="producto"&gt;
  &lt;img src="tenis.jpg" alt="Tenis rojos"&gt;
  &lt;h2&gt;Tenis Rojos&lt;/h2&gt;
  &lt;p&gt;$599&lt;/p&gt;
&lt;/div&gt;</code></pre>
            <p>Así se agrupa toda la información de un producto en una tienda en línea — imagen, nombre y precio, como un solo bloque.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes tener un <code>&lt;div&gt;</code> dentro de otro <code>&lt;div&gt;</code>? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, y es extremadamente común — se llama "anidar" divs. Una página real puede tener divs dentro de divs dentro de divs, varios niveles de profundidad, para crear estructuras complejas como una tienda con secciones, columnas y tarjetas.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un <code>&lt;div&gt;</code> con un <code>&lt;h2&gt;</code> "Noticia" y un <code>&lt;p&gt;</code> "¡Nuevo nivel!".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que AMBOS elementos (el <code>&lt;h2&gt;</code> y el <code>&lt;p&gt;</code>) estén dentro del mismo <code>&lt;div&gt;</code>. Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;div&gt;</code> es un contenedor genérico, sin significado propio — solo agrupa.</li>
              <li>Puede contener cualquier otra etiqueta, incluyendo otros divs anidados.</li>
              <li>Se combina casi siempre con <code>class</code> para identificarlo y darle estilo.</li>
              <li>No cambia nada visualmente por sí solo — su poder aparece con CSS.</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            ✏️ En el próximo y último nivel básico aprenderás <strong>&lt;span&gt;</strong> — el "div" de línea, para agrupar texto sin crear un bloque nuevo.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "div > p",
          content: "¡Nuevo nivel!"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Aprendiste a agrupar contenido.</p>`,
          errorHint: `Asegúrate de que ambos estén dentro del <code>&lt;div&gt;</code>.`
        }
      },
      {
        id: 10,
        language: "html",
        title: "Nivel 10: Texto en Línea (Span)",
        instructionsQuick: `
          <p><code>&lt;span&gt;</code> es como un <code>&lt;div&gt;</code>, pero para TEXTO dentro de una línea, sin crear un bloque nuevo ni salto de línea. Sirve para resaltar una parte específica de una oración.</p>
          <pre><code>&lt;p&gt;El ganador es &lt;span&gt;¡Tú!&lt;/span&gt;&lt;/p&gt;</code></pre>
          <p>⚠️ <code>&lt;div&gt;</code> agrupa BLOQUES (con salto de línea); <code>&lt;span&gt;</code> agrupa texto DENTRO de una línea, sin cortarla.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe un párrafo con "El ganador es" y un <code>&lt;span&gt;</code> con "¡Tú!".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender <code>&lt;span&gt;</code>, el "primo" de <code>&lt;div&gt;</code> — pero para texto dentro de una línea, en vez de bloques completos. Con esto terminas las bases de HTML.</p>
          <p>El objetivo de hoy: entender la diferencia entre elementos "de bloque" y "en línea".</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces no quieres agrupar un párrafo entero — solo UNA PARTE de él. Por ejemplo, quieres resaltar una sola palabra dentro de una oración, sin que eso rompa el flujo del texto ni cree un salto de línea nuevo.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Imagina que subrayas con marcador amarillo una sola palabra importante en medio de un párrafo de un libro — no arrancas la página ni haces un recuadro alrededor de todo el párrafo, solo resaltas esa palabra específica, y el resto del texto sigue fluyendo normal a su alrededor. Eso es <code>&lt;span&gt;</code>.
          </div>
          <p>Sin <code>&lt;span&gt;</code>, tu única opción para agrupar sería <code>&lt;div&gt;</code>, pero eso siempre crea un salto de línea — no sirve para resaltar solo una palabra en medio de una oración.</p>

          <h4>3. Explicación 📖</h4>
          <p>HTML tiene dos "categorías" de elementos:</p>
          <ul>
            <li><strong>De bloque</strong>: ocupan todo el ancho disponible y siempre empiezan en una línea nueva. Ejemplos: <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>, <code>&lt;div&gt;</code>, <code>&lt;ul&gt;</code>.</li>
            <li><strong>En línea</strong>: solo ocupan el espacio de su contenido, y NO crean salto de línea — fluyen junto al texto que los rodea. Ejemplos: <code>&lt;a&gt;</code>, <code>&lt;img&gt;</code>, y ahora <code>&lt;span&gt;</code>.</li>
          </ul>
          <p><code>&lt;span&gt;</code> es exactamente como <code>&lt;div&gt;</code> en propósito (agrupar sin significado propio), pero es "en línea" en vez de "de bloque" — por eso es perfecto para envolver una palabra o frase dentro de un párrafo más grande.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;p&gt;El ganador es &lt;span&gt;¡Tú!&lt;/span&gt;&lt;/p&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;p&gt;El ganador es </span>
            <span class="anatomy-explain">El párrafo normal empieza, con texto plano.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;span&gt;¡Tú!&lt;/span&gt;</span>
            <span class="anatomy-explain">Una porción de texto agrupada — sin crear salto de línea, sigue fluyendo junto al resto del párrafo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/p&gt;</span>
            <span class="anatomy-explain">Cierra el párrafo completo.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;p&gt;El ganador es &lt;span&gt;¡Tú!&lt;/span&gt;&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">El ganador es <span style="font-weight:700;">¡Tú!</span></div>
          </div>
          <p>Todo aparece en la MISMA línea, sin cortes — a diferencia de un <code>&lt;div&gt;</code>, que habría forzado a "¡Tú!" a su propia línea nueva. Igual que <code>&lt;div&gt;</code>, un <code>&lt;span&gt;</code> por sí solo no cambia el estilo visual — su poder aparece al combinarlo con <code>class</code> y CSS.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">
            Los sitios que "resaltan" automáticamente resultados de búsqueda en amarillo (como cuando usas Ctrl+F en una página) casi siempre usan <code>&lt;span&gt;</code> por dentro para envolver justo la palabra encontrada, sin afectar el resto del párrafo.
          </div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong">
              <span class="tag">❌ Incorrecto</span>
              <code>&lt;p&gt;El ganador es &lt;div&gt;¡Tú!&lt;/div&gt;&lt;/p&gt;</code>
            </div>
            <div class="error-compare-item right">
              <span class="tag">✅ Correcto</span>
              <code>&lt;p&gt;El ganador es &lt;span&gt;¡Tú!&lt;/span&gt;&lt;/p&gt;</code>
            </div>
          </div>
          <p>Usar <code>&lt;div&gt;</code> dentro de un párrafo para resaltar solo una palabra es un error común — como <code>&lt;div&gt;</code> es "de bloque", rompería el flujo del texto de forma extraña. Para texto dentro de una línea, siempre <code>&lt;span&gt;</code>.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa <code>&lt;span&gt;</code> para resaltar palabras o frases sueltas DENTRO de un bloque de texto ya existente.</li>
            <li>Usa <code>&lt;div&gt;</code> para agrupar bloques completos que deben empezar en su propia línea.</li>
            <li>Combina <code>&lt;span&gt;</code> con <code>class</code> para poder darle color, negritas, u otro estilo específico después con CSS.</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — resaltar un precio</div>
            <pre><code>&lt;p&gt;Precio: &lt;span&gt;$299&lt;/span&gt;&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — con class para dar estilo después</div>
            <pre><code>&lt;p&gt;Estado: &lt;span class="activo"&gt;En línea&lt;/span&gt;&lt;/p&gt;</code></pre>
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (etiqueta de "nuevo" en un producto)</div>
            <pre><code>&lt;p&gt;Tenis deportivos &lt;span class="etiqueta-nuevo"&gt;NUEVO&lt;/span&gt;&lt;/p&gt;</code></pre>
            <p>Así se marca un producto como "nuevo" dentro del mismo texto, sin romper el diseño de la tarjeta.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes tener varios <code>&lt;span&gt;</code> diferentes dentro del mismo párrafo? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, sin ningún problema — puedes tener tantos <code>&lt;span&gt;</code> como necesites en un mismo párrafo, cada uno con su propia <code>class</code> si quieres darles estilos distintos, como resaltar varias palabras clave de colores diferentes.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Escribe un párrafo con "El ganador es" y un <code>&lt;span&gt;</code> con "¡Tú!".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa que el <code>&lt;span&gt;</code> esté DENTRO del <code>&lt;p&gt;</code>, no fuera. Si te quedas atorado, usa "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box">
            <ul>
              <li><code>&lt;span&gt;</code> agrupa texto "en línea", sin crear salto de línea.</li>
              <li>Es el equivalente de <code>&lt;div&gt;</code> pero para porciones de texto, no bloques completos.</li>
              <li>Perfecto para resaltar palabras o frases dentro de un párrafo más grande.</li>
              <li>¡Con esto ya conoces las 10 etiquetas básicas de HTML! 🎉</li>
            </ul>
          </div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">
            🏗️ ¡Terminaste el nivel básico de HTML! En el siguiente nivel (intermedio) empezarás con etiquetas <strong>semánticas</strong> — header, main, footer — para estructurar páginas completas de verdad.
          </div>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "p > span",
          content: "¡Tú!"
        },
        aiMentor: {
          success: `<p>¡Excelente! Completaste las bases de HTML.</p>`,
          errorHint: `Asegúrate de tener un <code>&lt;span&gt;</code> dentro del <code>&lt;p&gt;</code>.`
        }
      },

      {
        id: 31,
        language: "html",
        title: "Nivel 31: Etiquetas Semánticas",
        instructionsQuick: `
          <p>Las etiquetas semánticas describen el <strong>significado</strong> de una sección, no solo su apariencia. &lt;header&gt;, &lt;main&gt; y &lt;footer&gt; reemplazan divs genéricos.</p>
          <pre><code>&lt;header&gt;Encabezado&lt;/header&gt;
&lt;main&gt;Contenido&lt;/main&gt;
&lt;footer&gt;Pie&lt;/footer&gt;</code></pre>
          <p>⚠️ Debería haber solo UNO de cada uno por página.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;header&gt; con el texto "Mi Sitio Web", un &lt;main&gt; con "Contenido principal" y un &lt;footer&gt; con "Derechos reservados".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender las etiquetas <strong>semánticas</strong>: header, main y footer — para estructurar una página completa con significado real, no solo divs sueltos.</p>
          <p>El objetivo de hoy: reemplazar divs genéricos por etiquetas que describen su propósito.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Con puros &lt;div&gt;, el navegador (y los buscadores) no tienen forma de saber cuál sección es el encabezado, cuál el contenido principal, y cuál el pie de página.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una casa: no todos los cuartos son iguales — hay una entrada, una sala principal, un patio trasero. Las etiquetas semánticas son esos nombres de cuartos para tu página web, en vez de decir simplemente "cuarto 1, cuarto 2, cuarto 3".
          </div>
          <p>Google y los lectores de pantalla usan estas etiquetas para entender la estructura de tu página mucho mejor que con divs genéricos.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>&lt;header&gt;</code> es el encabezado (usualmente logo y navegación), <code>&lt;main&gt;</code> es el contenido principal y único de la página, y <code>&lt;footer&gt;</code> es el pie (derechos, contacto, enlaces legales). Los tres funcionan como bloques normales — solo que ahora tienen significado.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;header&gt;Mi Sitio&lt;/header&gt;
&lt;main&gt;Contenido&lt;/main&gt;
&lt;footer&gt;© 2026&lt;/footer&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;header&gt;</span>
            <span class="anatomy-explain">El encabezado de la página — típicamente logo y menú.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;main&gt;</span>
            <span class="anatomy-explain">El contenido único y principal — debería haber solo un &lt;main&gt; por página.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;footer&gt;</span>
            <span class="anatomy-explain">El pie de página — información de cierre, como derechos de autor.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;header&gt;Mi Sitio Web&lt;/header&gt;
&lt;main&gt;Contenido principal&lt;/main&gt;
&lt;footer&gt;Derechos reservados&lt;/footer&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><div style="font-weight:700;">Mi Sitio Web</div><div style="margin:0.5rem 0;">Contenido principal</div><div style="font-size:0.8rem;color:#666;">Derechos reservados</div></div>
          </div>
          <p>Visualmente se ven como bloques normales apilados — el cambio real no es de apariencia, sino de significado para el navegador y los buscadores.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Antes de HTML5 (2014), TODAS las páginas usaban &lt;div class="header"&gt; en vez de &lt;header&gt; real — funciona igual visualmente, pero perdías todo el beneficio semántico.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;div&gt;Mi Sitio&lt;/div&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;header&gt;Mi Sitio&lt;/header&gt;</code></div>
          </div>
          <p>Seguir usando divs genéricos cuando existe una etiqueta semántica específica es un error común — pierdes toda la claridad extra que te dan las etiquetas modernas.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa solo UN &lt;header&gt;, UN &lt;main&gt; y UN &lt;footer&gt; por página.</li><li>El &lt;main&gt; debe contener el contenido que hace única a esa página específica.</li><li>Reserva &lt;div&gt; solo para cuando ninguna etiqueta semántica tenga sentido.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — encabezado con título</div>
            <pre><code>&lt;header&gt;&lt;h1&gt;Blog de Ana&lt;/h1&gt;&lt;/header&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — pie con contacto</div>
            <pre><code>&lt;footer&gt;&lt;p&gt;Contacto: ana@mail.com&lt;/p&gt;&lt;/footer&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — página completa</div>
            <pre><code>&lt;header&gt;Tienda XYZ&lt;/header&gt;
&lt;main&gt;Catálogo de productos&lt;/main&gt;
&lt;footer&gt;© 2026 Tienda XYZ&lt;/footer&gt;</code></pre>
            <p>Así se estructura una página real de principio a fin.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puede una página tener más de un &lt;header&gt;? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, aunque no es lo más común — un &lt;article&gt; o &lt;section&gt; individual también puede tener su propio &lt;header&gt; interno. Pero a nivel de página completa, generalmente hay uno solo.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;header&gt; con el texto "Mi Sitio Web", un &lt;main&gt; con "Contenido principal" y un &lt;footer&gt; con "Derechos reservados".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;header&gt;, &lt;main&gt; y &lt;footer&gt; dan significado real a las secciones de tu página.</li><li>Reemplazan a los divs genéricos cuando su propósito coincide.</li><li>Ayudan a buscadores y lectores de pantalla a entender tu estructura.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📋 En el próximo nivel construirás tu primer formulario con &lt;input&gt; y &lt;label&gt;.</div>
        `,
        startCode: "",
        validation: [
          { type: "querySelector", selector: "header", content: "Mi Sitio Web" },
          { type: "querySelector", selector: "main", content: "Contenido principal" },
          { type: "querySelector", selector: "footer", content: "Derechos reservados" }
        ],
        aiMentor: {
          success: `<p>¡Así se organiza una página de verdad! Las etiquetas semánticas ayudan a los lectores de pantalla y a los buscadores a entender tu contenido.</p>`,
          errorHint: `Necesitas los tres: <code>&lt;header&gt;Mi Sitio Web&lt;/header&gt;</code>, <code>&lt;main&gt;Contenido principal&lt;/main&gt;</code> y <code>&lt;footer&gt;Derechos reservados&lt;/footer&gt;</code>.`
        }
      },
      {
        id: 32,
        language: "html",
        title: "Nivel 32: Formularios (Input y Label)",
        instructionsQuick: `
          <p>Un &lt;input&gt; es el campo, un &lt;label&gt; es su etiqueta. Se conectan con <code>for</code> (en label) e <code>id</code> (en input), que deben coincidir.</p>
          <pre><code>&lt;label for="correo"&gt;Correo&lt;/label&gt;
&lt;input type="email" id="correo"&gt;</code></pre>
          <p>⚠️ for e id deben ser exactamente iguales.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;label&gt; con texto "Nombre" que apunte (for) a un &lt;input type="text"&gt; con id="nombre".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a crear campos de formulario con &lt;input&gt; y a conectarlos correctamente con &lt;label&gt;.</p>
          <p>El objetivo de hoy: un input funcional y accesible, con su etiqueta correctamente enlazada.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Los formularios recogen información del usuario — sin ellos, no podrías construir un registro, un login, ni un formulario de contacto.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un &lt;label&gt; sin conectar a su &lt;input&gt; es como un letrero apuntando a la nada — un &lt;label&gt; conectado es como un letrero de "Caja 3" pegado justo en la caja correcta del supermercado: sabes exactamente a qué corresponde.
          </div>
          <p>Conectar label con input (usando for/id) permite que al hacer clic en el texto, el cursor vaya al campo — y es esencial para lectores de pantalla.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;input&gt; crea un campo (sin cierre, como &lt;img&gt;). Su atributo <code>type</code> decide qué tipo de dato pide (texto, email, etc). &lt;label&gt; es su etiqueta descriptiva — se conecta usando <code>for</code> (en el label) apuntando al <code>id</code> (en el input), y ambos deben coincidir exactamente.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;label for="nombre"&gt;Nombre&lt;/label&gt;
&lt;input type="text" id="nombre"&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">for="nombre"</span>
            <span class="anatomy-explain">En el label: dice a qué input apunta.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">id="nombre"</span>
            <span class="anatomy-explain">En el input: su identificador único, debe coincidir con el for.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">type="text"</span>
            <span class="anatomy-explain">Le dice al navegador qué tipo de campo mostrar.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;label for="nombre"&gt;Nombre&lt;/label&gt;
&lt;input type="text" id="nombre"&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">Nombre <input type="text" style="border:1px solid #999;padding:0.2rem;" disabled></div>
          </div>
          <p>El texto y el campo aparecen juntos — al hacer clic en "Nombre", el cursor salta automáticamente al input, gracias a la conexión for/id.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Sin el atributo for/id, hacer clic en el texto del label simplemente no hace nada — un detalle pequeño que muchos formularios reales en internet todavía se olvidan de implementar.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;label&gt;Nombre&lt;/label&gt; &lt;input type="text" id="nombre"&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;label for="nombre"&gt;Nombre&lt;/label&gt; &lt;input type="text" id="nombre"&gt;</code></div>
          </div>
          <p>Sin el atributo for en el label, visualmente se ve igual, pero pierdes la conexión funcional y de accesibilidad entre ambos.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>El valor de for y de id siempre debe coincidir exactamente (mismas mayúsculas incluidas).</li><li>Usa id únicos — nunca repitas el mismo id dos veces en la misma página.</li><li>Elige el type correcto (email, text, password) para ayudar al navegador a validar.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — campo de correo</div>
            <pre><code>&lt;label for="correo"&gt;Correo&lt;/label&gt;
&lt;input type="email" id="correo"&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — campo de contraseña</div>
            <pre><code>&lt;label for="clave"&gt;Contraseña&lt;/label&gt;
&lt;input type="password" id="clave"&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (formulario de registro)</div>
            <pre><code>&lt;label for="edad"&gt;Edad&lt;/label&gt;
&lt;input type="number" id="edad"&gt;</code></pre>
            <p>type="number" solo permite escribir dígitos.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si dos inputs distintos tienen el mismo id? Piénsalo antes de ver la respuesta...</summary>
            <p>Es un error de HTML — los ids deben ser únicos en toda la página. Si se repiten, el label solo se conectará correctamente con el PRIMER input que tenga ese id, causando comportamientos confusos.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;label&gt; con texto "Nombre" que apunte (for) a un &lt;input type="text"&gt; con id="nombre".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;input&gt; crea campos de formulario, sin etiqueta de cierre.</li><li>&lt;label for="x"&gt; se conecta con &lt;input id="x"&gt; — deben coincidir exactamente.</li><li>El type del input decide qué tipo de dato acepta.</li><li>Conectar label e input mejora la usabilidad y accesibilidad.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔽 En el próximo nivel aprenderás &lt;select&gt;, para listas desplegables.</div>
        `,
        startCode: "",
        validation: [
          { type: "querySelector", selector: "label", content: "Nombre" },
          { type: "hasAttribute", selector: "label", attribute: "for", value: "nombre" },
          { type: "hasAttribute", selector: "input", attribute: "type", value: "text" }
        ],
        aiMentor: {
          success: `<p>¡Perfecto! Conectaste correctamente el label con su input.</p>`,
          errorHint: `Necesitas <code>&lt;label for="nombre"&gt;Nombre&lt;/label&gt;</code> y <code>&lt;input type="text" id="nombre"&gt;</code>.`
        }
      },
      {
        id: 33,
        language: "html",
        title: "Nivel 33: Listas Desplegables (Select)",
        instructionsQuick: `
          <p>&lt;select&gt; crea una lista desplegable. Cada &lt;option&gt; tiene un value (dato interno) y un texto visible.</p>
          <pre><code>&lt;select&gt;
  &lt;option value="mx"&gt;México&lt;/option&gt;
&lt;/select&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;select&gt; con una &lt;option&gt; cuyo value sea "mx" y cuyo texto sea "México".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender &lt;select&gt; y &lt;option&gt;, para crear listas desplegables donde el usuario elige UNA opción entre varias.</p>
          <p>El objetivo de hoy: crear un select funcional con al menos una opción.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Cuando hay muchas opciones posibles (países, estados, categorías), escribirlas todas como checkboxes ocuparía demasiado espacio.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un &lt;select&gt; es como el menú desplegable de un restaurante para elegir bebida: no ves las 20 opciones todas a la vez ocupando la mesa, las ves solo al abrir el menú, y eliges una.
          </div>
          <p>Ahorra espacio en pantalla y organiza mejor listas largas de opciones donde solo se puede elegir una.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;select&gt; es el contenedor del menú desplegable. Cada opción posible va en su propio &lt;option&gt;, dentro del select. Cada &lt;option&gt; tiene un <code>value</code> (lo que se envía si se procesa el formulario) y un texto visible (lo que ve el usuario) — pueden ser iguales o distintos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;select&gt;
  &lt;option value="mx"&gt;México&lt;/option&gt;
&lt;/select&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;select&gt;</span>
            <span class="anatomy-explain">El contenedor del menú desplegable completo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">value="mx"</span>
            <span class="anatomy-explain">El valor interno — lo que se envía si procesas el formulario.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">México</span>
            <span class="anatomy-explain">El texto visible que ve el usuario en el menú.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;select&gt;
  &lt;option value="mx"&gt;México&lt;/option&gt;
  &lt;option value="es"&gt;España&lt;/option&gt;
&lt;/select&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><select disabled style="padding:0.3rem;border:1px solid #999;"><option>México</option><option>España</option></select></div>
          </div>
          <p>El navegador dibuja automáticamente un menú desplegable nativo — su apariencia exacta varía un poco entre sistemas operativos, pero siempre funciona igual.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes marcar una opción como seleccionada por defecto agregándole el atributo <code>selected</code> — así el menú no empieza vacío sino con una opción preelegida.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;select&gt;México&lt;/select&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;select&gt;&lt;option value="mx"&gt;México&lt;/option&gt;&lt;/select&gt;</code></div>
          </div>
          <p>El texto no puede ir directo dentro de &lt;select&gt; — siempre debe estar envuelto en al menos un &lt;option&gt;.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa value cortos y sin espacios (como códigos), y el texto visible para el nombre completo legible.</li><li>Agrega una primera opción tipo "Selecciona una opción" con value vacío, para formularios reales.</li><li>No uses select para menos de 4-5 opciones — ahí unos radio buttons son más rápidos de usar.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — una sola opción</div>
            <pre><code>&lt;select&gt;
  &lt;option value="mx"&gt;México&lt;/option&gt;
&lt;/select&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — tallas de ropa</div>
            <pre><code>&lt;select&gt;
  &lt;option value="s"&gt;Pequeña&lt;/option&gt;
  &lt;option value="m"&gt;Mediana&lt;/option&gt;
&lt;/select&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (con label conectado)</div>
            <pre><code>&lt;label for="pais"&gt;País&lt;/label&gt;
&lt;select id="pais"&gt;
  &lt;option value="mx"&gt;México&lt;/option&gt;
&lt;/select&gt;</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puede un &lt;select&gt; permitir elegir VARIAS opciones a la vez, no solo una? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — agregando el atributo <code>multiple</code> al &lt;select&gt;, el usuario puede elegir más de una opción (usualmente con Ctrl+clic). No es tan común como el select de una sola opción, pero existe.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;select&gt; con una &lt;option&gt; cuyo value sea "mx" y cuyo texto sea "México".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;select&gt; crea un menú desplegable; &lt;option&gt; define cada opción.</li><li>value es el dato interno, el texto visible es lo que ve el usuario.</li><li>selected marca una opción por defecto.</li><li>multiple permite elegir varias opciones a la vez.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">☑️ En el próximo nivel aprenderás casillas de verificación con &lt;input type="checkbox"&gt;.</div>
        `,
        startCode: "",
        validation: [
          { type: "querySelector", selector: "option", content: "México" },
          { type: "hasAttribute", selector: "option", attribute: "value", value: "mx" }
        ],
        aiMentor: {
          success: `<p>¡Bien hecho! Ya sabes crear listas desplegables.</p>`,
          errorHint: `Necesitas <code>&lt;select&gt;&lt;option value="mx"&gt;México&lt;/option&gt;&lt;/select&gt;</code>.`
        }
      },
      {
        id: 34,
        language: "html",
        title: "Nivel 34: Casillas de Verificación",
        instructionsQuick: `
          <p>&lt;input type="checkbox"&gt; permite marcar/desmarcar una opción — perfecto para aceptar términos o marcar tareas.</p>
          <pre><code>&lt;input type="checkbox" id="opt"&gt;
&lt;label for="opt"&gt;Opción&lt;/label&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;input type="checkbox"&gt; con id="acepto", y un &lt;label&gt; (con for="acepto") que diga "Acepto los términos".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender &lt;input type="checkbox"&gt;, para opciones que se pueden marcar y desmarcar — como aceptar términos o marcar tareas.</p>
          <p>El objetivo de hoy: un checkbox correctamente conectado con su label.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas una opción de sí/no independiente — no elegir de una lista, sino simplemente marcar algo como activo o no.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un checkbox es como la casilla de verificación en una lista de pendientes en papel: la marcas cuando algo está hecho o aceptado, y la dejas vacía si no.
          </div>
          <p>Es el estándar universal para "aceptar términos y condiciones", listas de tareas, y cualquier opción binaria independiente.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;input type="checkbox"&gt; crea una casilla marcable. Igual que los demás inputs, no lleva cierre. Se conecta con su &lt;label&gt; exactamente igual que un input de texto: for apuntando al id.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;input type="checkbox" id="acepto"&gt;
&lt;label for="acepto"&gt;Acepto&lt;/label&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">type="checkbox"</span>
            <span class="anatomy-explain">Convierte el input en una casilla marcable, en vez de un campo de texto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">id="acepto"</span>
            <span class="anatomy-explain">Su identificador, para conectarlo con el label.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;label for="acepto"&gt;</span>
            <span class="anatomy-explain">Al hacer clic en este texto, también se marca/desmarca la casilla.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;input type="checkbox" id="acepto"&gt;
&lt;label for="acepto"&gt;Acepto los términos&lt;/label&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><input type="checkbox" disabled> Acepto los términos</div>
          </div>
          <p>Un cuadro pequeño clickeable, seguido del texto — hacer clic en cualquiera de los dos (gracias a la conexión for/id) marca o desmarca la casilla.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El atributo <code>checked</code> (sin valor) marca la casilla por defecto desde que carga la página — muy usado en formularios donde una opción debería venir pre-aceptada.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;input type="checkbox"&gt; Acepto</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;input type="checkbox" id="a"&gt;&lt;label for="a"&gt;Acepto&lt;/label&gt;</code></div>
          </div>
          <p>Poner el texto suelto junto al checkbox (sin label conectado) funciona visualmente, pero pierde la posibilidad de hacer clic en el texto para marcar la casilla.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre conecta el checkbox con un label real, no solo texto suelto al lado.</li><li>Usa checkbox para opciones independientes (sí/no) — no para elegir una entre varias (eso son radio buttons).</li><li>El texto del label debe describir claramente qué se está aceptando o marcando.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — lista de tareas</div>
            <pre><code>&lt;input type="checkbox" id="t"&gt;&lt;label for="t"&gt;Tarea completada&lt;/label&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — pre-marcado con checked</div>
            <pre><code>&lt;input type="checkbox" id="n" checked&gt;&lt;label for="n"&gt;Recibir noticias&lt;/label&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (registro)</div>
            <pre><code>&lt;input type="checkbox" id="tc"&gt;&lt;label for="tc"&gt;Acepto los Términos y Condiciones&lt;/label&gt;</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes tener varios checkboxes independientes en el mismo formulario? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, sin límite — cada checkbox es completamente independiente de los demás, a diferencia de los radio buttons donde elegir uno desmarca los otros del mismo grupo.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;input type="checkbox"&gt; con id="acepto", y un &lt;label&gt; (con for="acepto") que diga "Acepto los términos".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>type="checkbox" crea una casilla marcable, sin cierre.</li><li>Se conecta con su label igual que cualquier otro input, vía for/id.</li><li>checked la marca por defecto.</li><li>Cada checkbox es independiente de los demás.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📊 En el próximo nivel construirás tablas con &lt;table&gt;, &lt;tr&gt; y &lt;td&gt;.</div>
        `,
        startCode: "",
        validation: [
          { type: "hasAttribute", selector: "input", attribute: "type", value: "checkbox" },
          { type: "hasAttribute", selector: "input", attribute: "id", value: "acepto" },
          { type: "querySelector", selector: "label", content: "Acepto los términos" }
        ],
        aiMentor: {
          success: `<p>¡Excelente! Los checkbox son clave en formularios de registro.</p>`,
          errorHint: `Necesitas <code>&lt;input type="checkbox" id="acepto"&gt;</code> y <code>&lt;label for="acepto"&gt;Acepto los términos&lt;/label&gt;</code>.`
        }
      },
      {
        id: 35,
        language: "html",
        title: "Nivel 35: Tablas",
        instructionsQuick: `
          <p>&lt;table&gt; contiene &lt;tr&gt; (filas), y cada fila contiene &lt;td&gt; (celdas).</p>
          <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;td&gt;Celda 1&lt;/td&gt;
    &lt;td&gt;Celda 2&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una tabla con una fila y dos celdas: "Producto" y "Precio".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a construir tablas con &lt;table&gt;, &lt;tr&gt; y &lt;td&gt;, para mostrar datos organizados en filas y columnas.</p>
          <p>El objetivo de hoy: una tabla con al menos una fila y dos celdas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Algunos datos son naturalmente tabulares — precios, horarios, comparaciones — y forzarlos en párrafos o listas los haría confusos de leer.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Una tabla HTML es exactamente como una hoja de cálculo simple: filas horizontales, columnas verticales, y cada dato en su celda correspondiente.
          </div>
          <p>Es la única forma correcta y accesible de mostrar datos tabulares reales — usar divs con CSS para simular una tabla confunde a lectores de pantalla.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;table&gt; es el contenedor de toda la tabla. Cada fila es un &lt;tr&gt; ("table row"). Dentro de cada fila, cada celda es un &lt;td&gt; ("table data"). Una tabla de 2 filas y 3 columnas tendría 2 &lt;tr&gt;, cada uno con 3 &lt;td&gt; adentro.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;td&gt;Producto&lt;/td&gt;
    &lt;td&gt;Precio&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;table&gt;</span>
            <span class="anatomy-explain">El contenedor de toda la tabla.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;tr&gt;</span>
            <span class="anatomy-explain">Una fila completa ("table row").</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;td&gt;</span>
            <span class="anatomy-explain">Una celda individual dentro de la fila ("table data").</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;table&gt;
  &lt;tr&gt;&lt;td&gt;Producto&lt;/td&gt;&lt;td&gt;Precio&lt;/td&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Café&lt;/td&gt;&lt;td&gt;$50&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <table style="font-family:sans-serif;border-collapse:collapse;"><tr><td style="border:1px solid #999;padding:0.3rem;">Producto</td><td style="border:1px solid #999;padding:0.3rem;">Precio</td></tr><tr><td style="border:1px solid #999;padding:0.3rem;">Café</td><td style="border:1px solid #999;padding:0.3rem;">$50</td></tr></table>
          </div>
          <p>Sin CSS, las tablas se ven sin bordes visibles por defecto en muchos navegadores — pero la estructura de filas y columnas ya existe, lista para estilizarse.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe una etiqueta &lt;th&gt; ("table header") especial para celdas de encabezado — el navegador las muestra en negritas y centradas automáticamente, y son semánticamente distintas de &lt;td&gt;.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;table&gt;&lt;td&gt;Producto&lt;/td&gt;&lt;/table&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;table&gt;&lt;tr&gt;&lt;td&gt;Producto&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></div>
          </div>
          <p>Un &lt;td&gt; nunca debe ir directo dentro de &lt;table&gt; — siempre debe estar envuelto en un &lt;tr&gt; primero, igual que un &lt;li&gt; necesita un &lt;ul&gt;.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa &lt;th&gt; para encabezados de columna, &lt;td&gt; para datos normales.</li><li>Cada fila debe tener el mismo número de celdas para que la tabla se vea alineada.</li><li>No uses tablas para maquetar el diseño general de una página — solo para datos tabulares reales.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — tabla mínima de 1 celda</div>
            <pre><code>&lt;table&gt;&lt;tr&gt;&lt;td&gt;A&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — con encabezados th</div>
            <pre><code>&lt;table&gt;&lt;tr&gt;&lt;th&gt;Nombre&lt;/th&gt;&lt;th&gt;Edad&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Ana&lt;/td&gt;&lt;td&gt;25&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (menú de cafetería)</div>
            <pre><code>&lt;table&gt;&lt;tr&gt;&lt;th&gt;Producto&lt;/th&gt;&lt;th&gt;Precio&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Café&lt;/td&gt;&lt;td&gt;$50&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Té&lt;/td&gt;&lt;td&gt;$40&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code></pre>
            <p>Así se ve una lista de precios real en una tabla.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si una fila tiene 3 celdas y otra solo 2? Piénsalo antes de ver la respuesta...</summary>
            <p>El navegador la muestra de todos modos, pero se ve desalineada — la columna faltante en esa fila queda vacía visualmente. Por eso es una buena práctica mantener el mismo número de celdas en cada fila.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una tabla con una fila y dos celdas: "Producto" y "Precio".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;table&gt; contiene &lt;tr&gt; (filas), que contienen &lt;td&gt; (celdas).</li><li>&lt;th&gt; es una celda de encabezado, con estilo especial automático.</li><li>Cada fila debería tener el mismo número de celdas.</li><li>Las tablas son solo para datos tabulares, no para maquetar diseño.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎵 En el próximo nivel agregarás sonido a tu página con &lt;audio&gt;.</div>
        `,
        startCode: "",
        validation: [
          { type: "nestedSelector", selector: "table tr td:nth-child(1)", content: "Producto" },
          { type: "nestedSelector", selector: "table tr td:nth-child(2)", content: "Precio" }
        ],
        aiMentor: {
          success: `<p>¡Genial! Las tablas son ideales para mostrar datos organizados.</p>`,
          errorHint: `Necesitas <code>&lt;table&gt;&lt;tr&gt;&lt;td&gt;Producto&lt;/td&gt;&lt;td&gt;Precio&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;</code>.`
        }
      },
      {
        id: 36,
        language: "html",
        title: "Nivel 36: Audio",
        instructionsQuick: `
          <p>La etiqueta &lt;audio&gt; reproduce sonido. controls muestra los botones, src indica el archivo.</p>
          <pre><code>&lt;audio controls src="cancion.mp3"&gt;&lt;/audio&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;audio&gt; con controls y src="cancion.mp3".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender &lt;audio&gt;, para reproducir sonido directamente en tu página, sin necesitar programas externos.</p>
          <p>El objetivo de hoy: un reproductor de audio funcional con controles visibles.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Podcasts, música de fondo, efectos de sonido — la web necesita una forma nativa de reproducir audio sin plugins externos como antes se hacía con Flash.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            &lt;audio&gt; es como insertar un reproductor de CD directo en tu página — tú le dices qué "disco" poner (src) y aparecen los controles de reproducción listos para usarse.
          </div>
          <p>Antes de HTML5, reproducir audio en una web requería plugins como Flash, que eran lentos, inseguros, y no funcionaban en todos los dispositivos.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;audio&gt; SÍ lleva etiqueta de cierre (a diferencia de &lt;img&gt;), aunque frecuentemente se usa sin contenido adentro. El atributo <code>controls</code> (sin valor) muestra los botones de reproducción, volumen y progreso. <code>src</code> apunta al archivo de audio.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;audio controls src="cancion.mp3"&gt;&lt;/audio&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;audio</span>
            <span class="anatomy-explain">Abre el reproductor de audio.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">controls</span>
            <span class="anatomy-explain">Atributo booleano (sin valor) — muestra los botones de reproducción.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">src="cancion.mp3"</span>
            <span class="anatomy-explain">El archivo de audio a reproducir.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;audio controls src="cancion.mp3"&gt;&lt;/audio&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;padding:0.5rem;background:#f1f1f1;border-radius:6px;display:inline-flex;align-items:center;gap:0.5rem;font-size:0.8rem;">▶️ ━━━●───── 0:00 / 3:24 🔊</div>
          </div>
          <p>El navegador dibuja automáticamente un reproductor con botón de play, barra de progreso y volumen — no necesitas construir nada de eso tú mismo.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes poner varios &lt;source&gt; dentro de &lt;audio&gt; en vez de un solo src, ofreciendo el mismo audio en distintos formatos (mp3, ogg) — el navegador elige automáticamente el que soporte.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;audio src="cancion.mp3"&gt;&lt;/audio&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;audio controls src="cancion.mp3"&gt;&lt;/audio&gt;</code></div>
          </div>
          <p>Sin el atributo controls, el audio existe pero NO aparece ningún botón visible para reproducirlo — el usuario no tendría forma de interactuar con él.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre incluye controls, salvo que quieras reproducción automática controlada por JavaScript.</li><li>Evita autoplay (reproducción automática sin interacción) — es una mala experiencia para el usuario y muchos navegadores lo bloquean de todos modos.</li><li>Verifica que el formato de audio (mp3, wav, ogg) sea compatible con los navegadores que te interesan.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — efecto de sonido corto</div>
            <pre><code>&lt;audio controls src="efecto.mp3"&gt;&lt;/audio&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — episodio de podcast</div>
            <pre><code>&lt;audio controls src="podcast-episodio1.mp3"&gt;&lt;/audio&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (página de podcast)</div>
            <pre><code>&lt;h2&gt;Episodio 1: Introducción&lt;/h2&gt;
&lt;audio controls src="ep1.mp3"&gt;&lt;/audio&gt;</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si el archivo de audio en src no existe? Piénsalo antes de ver la respuesta...</summary>
            <p>Igual que con las imágenes rotas, el navegador simplemente muestra el reproductor sin poder cargar nada (o un mensaje de error dentro del reproductor mismo) — el resto de la página sigue funcionando con normalidad.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;audio&gt; con controls y src="cancion.mp3".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;audio&gt; reproduce sonido nativo en el navegador, sin plugins.</li><li>controls muestra los botones de reproducción.</li><li>src indica el archivo de audio.</li><li>Se pueden ofrecer varios formatos con múltiples &lt;source&gt;.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🏷️ En el próximo nivel aprenderás atributos data-*, para guardar información personalizada.</div>
        `,
        startCode: "",
        validation: [
          { type: "hasAttribute", selector: "audio", attribute: "src", value: "cancion.mp3" }
        ],
        aiMentor: {
          success: `<p>¡Así se agrega sonido a una página web!</p>`,
          errorHint: `Necesitas <code>&lt;audio controls src="cancion.mp3"&gt;&lt;/audio&gt;</code>.`
        }
      },
      {
        id: 37,
        language: "html",
        title: "Nivel 37: Atributos Data",
        instructionsQuick: `
          <p>Los atributos data-* guardan información personalizada en un elemento, útil para que JavaScript la lea después.</p>
          <pre><code>&lt;div data-user="admin"&gt;Perfil&lt;/div&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;div&gt; con data-user="admin" y el texto "Perfil".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender los atributos data-*, para guardar información personalizada en un elemento, pensada para que JavaScript la use después.</p>
          <p>El objetivo de hoy: un elemento con un atributo data personalizado.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas guardar información extra sobre un elemento que no es visible ni es un atributo HTML estándar — como un ID de base de datos o una categoría.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un atributo data-* es como una etiqueta adhesiva invisible pegada en la parte de atrás de un producto en una tienda — el cliente no la ve, pero el sistema de inventario sí la lee para saber de qué se trata.
          </div>
          <p>JavaScript puede leer estos atributos fácilmente para tomar decisiones — es la forma estándar y correcta de guardar datos personalizados en HTML.</p>

          <h4>3. Explicación 📖</h4>
          <p>Cualquier atributo que empiece con <code>data-</code> es válido en HTML, y tú decides el nombre después del guion: <code>data-user</code>, <code>data-precio</code>, <code>data-id</code>. Es como crear tu propio atributo personalizado, siguiendo esta convención oficial.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;div data-user="admin"&gt;Perfil&lt;/div&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">data-user</span>
            <span class="anatomy-explain">El nombre del atributo personalizado — tú eliges qué va después de "data-".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">="admin"</span>
            <span class="anatomy-explain">El valor que guardas — cualquier texto que necesites.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;div data-user="admin"&gt;Perfil&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">Perfil</div>
          </div>
          <p>Visualmente NO cambia nada — data-user es completamente invisible para el usuario. Solo aparece si inspeccionas el código, o si JavaScript lo lee.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Los atributos data-* existen oficialmente desde HTML5 (2014) — antes de eso, los desarrolladores "abusaban" de otros atributos (como class o rel) para guardar datos personalizados, lo cual era una mala práctica.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;div user="admin"&gt;Perfil&lt;/div&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;div data-user="admin"&gt;Perfil&lt;/div&gt;</code></div>
          </div>
          <p>Inventar un atributo sin el prefijo data- (como "user" solo) no es válido en HTML estándar — siempre usa el prefijo data- para atributos personalizados.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa nombres descriptivos después de data-: data-precio, no data-p.</li><li>Resérvalos para información que JavaScript va a leer, no para reemplazar atributos HTML que ya existen.</li><li>Puedes tener varios data-* en el mismo elemento: data-id, data-categoria, etc.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — guardar un ID</div>
            <pre><code>&lt;div data-id="42"&gt;Producto&lt;/div&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — guardar una acción para JS</div>
            <pre><code>&lt;button data-accion="eliminar"&gt;Borrar&lt;/button&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tienda en línea)</div>
            <pre><code>&lt;div data-categoria="electronica" data-precio="599"&gt;Audífonos&lt;/div&gt;</code></pre>
            <p>Varios data-* juntos, listos para que JavaScript filtre productos por categoría o precio.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes leer el valor de un data-* con JavaScript? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — se accede con element.dataset.nombrePropiedad (sin el prefijo data-). Por ejemplo, data-user se lee como element.dataset.user. Lo verás en la ruta de JavaScript.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;div&gt; con data-user="admin" y el texto "Perfil".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los atributos data-* guardan información personalizada, invisible para el usuario.</li><li>El nombre después de "data-" lo eliges tú.</li><li>JavaScript los lee fácilmente con .dataset.</li><li>Es la forma correcta y estándar de guardar datos extra en HTML.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📝 En el próximo nivel combinarás &lt;textarea&gt; y &lt;button&gt; para mensajes largos.</div>
        `,
        startCode: "",
        validation: [
          { type: "hasAttribute", selector: "div", attribute: "data-user", value: "admin" },
          { type: "querySelector", selector: "div", content: "Perfil" }
        ],
        aiMentor: {
          success: `<p>¡Perfecto! Los atributos data-* son muy usados junto con JavaScript.</p>`,
          errorHint: `Necesitas <code>&lt;div data-user="admin"&gt;Perfil&lt;/div&gt;</code>.`
        }
      },
      {
        id: 38,
        language: "html",
        title: "Nivel 38: Textarea y Botón",
        instructionsQuick: `
          <p>&lt;textarea&gt; es un campo de texto de varias líneas. &lt;button&gt; crea un botón presionable.</p>
          <pre><code>&lt;textarea placeholder="Escribe..."&gt;&lt;/textarea&gt;
&lt;button&gt;Enviar&lt;/button&gt;</code></pre>
          <p>⚠️ textarea SÍ necesita etiqueta de cierre.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;textarea&gt; con placeholder="Escribe tu mensaje" y un &lt;button&gt; con el texto "Enviar".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender &lt;textarea&gt; (campo de texto largo) y &lt;button&gt; (botón presionable) — la base de cualquier formulario de contacto.</p>
          <p>El objetivo de hoy: un textarea con placeholder y un botón funcional.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Un &lt;input type="text"&gt; normal es de una sola línea — no sirve para mensajes largos, comentarios, o descripciones.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si &lt;input&gt; es como la línea de asunto de un correo, &lt;textarea&gt; es como el cuerpo completo del mensaje — mucho más espacio para escribir libremente en varias líneas.
          </div>
          <p>Todo formulario de contacto, comentario, o reseña necesita un campo de texto de varias líneas para que el usuario se explaye.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;textarea&gt; SÍ lleva cierre (a diferencia de input), y crece en varias líneas. Su atributo <code>placeholder</code> muestra un texto de ejemplo gris que desaparece al escribir. &lt;button&gt; crea un botón presionable — el texto entre apertura y cierre es lo que se muestra en el botón.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;textarea placeholder="Escribe..."&gt;&lt;/textarea&gt;
&lt;button&gt;Enviar&lt;/button&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;textarea placeholder="..."&gt;</span>
            <span class="anatomy-explain">Abre el campo de texto largo, con un texto de ejemplo gris.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/textarea&gt;</span>
            <span class="anatomy-explain">Cierra el campo — sí necesita cierre, a diferencia de input.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;button&gt;Enviar&lt;/button&gt;</span>
            <span class="anatomy-explain">Un botón clickeable con el texto "Enviar".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;textarea placeholder="Escribe tu mensaje"&gt;&lt;/textarea&gt;
&lt;button&gt;Enviar&lt;/button&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><textarea placeholder="Escribe tu mensaje" disabled style="border:1px solid #999;padding:0.3rem;width:180px;height:50px;"></textarea><br><button disabled style="margin-top:0.4rem;padding:0.3rem 0.8rem;">Enviar</button></div>
          </div>
          <p>El textarea aparece como una caja rectangular de varias líneas, con el placeholder en gris tenue — y debajo, un botón clickeable con estilo nativo del navegador.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes controlar si el usuario puede cambiar el tamaño del textarea arrastrando su esquina, usando CSS (resize: none para bloquearlo) — por defecto, la mayoría de navegadores SÍ lo permiten.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;textarea placeholder="Escribe..."&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;textarea placeholder="Escribe..."&gt;&lt;/textarea&gt;</code></div>
          </div>
          <p>Olvidar el cierre de textarea es un error común porque se parece a input (que no lleva cierre) — pero textarea SÍ necesita &lt;/textarea&gt;.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa placeholder para dar un ejemplo, pero no como reemplazo de un label real.</li><li>El texto del botón debe describir la acción: "Enviar", "Guardar", no solo "OK".</li><li>Para formularios reales, agrega también type="submit" al botón (lo verás en niveles avanzados).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — campo de comentario</div>
            <pre><code>&lt;textarea placeholder="Tu comentario"&gt;&lt;/textarea&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — botón de acción</div>
            <pre><code>&lt;button&gt;Guardar cambios&lt;/button&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (formulario de contacto)</div>
            <pre><code>&lt;label for="msj"&gt;Mensaje&lt;/label&gt;
&lt;textarea id="msj" placeholder="Escribe aquí"&gt;&lt;/textarea&gt;
&lt;button&gt;Enviar&lt;/button&gt;</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Se puede poner texto YA escrito dentro de un textarea, no solo como placeholder? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — cualquier texto que pongas ENTRE &lt;textarea&gt; y &lt;/textarea&gt; aparece ya escrito y editable desde que carga la página, a diferencia del placeholder que es solo una sugerencia gris que desaparece al escribir.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;textarea&gt; con placeholder="Escribe tu mensaje" y un &lt;button&gt; con el texto "Enviar".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;textarea&gt; es un campo de texto de varias líneas, y SÍ lleva cierre.</li><li>placeholder muestra un texto de ejemplo gris.</li><li>&lt;button&gt; crea un botón presionable con el texto que le pongas.</li><li>Juntos son la base de cualquier formulario de contacto.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🖼️ En el próximo nivel aprenderás &lt;figure&gt; y &lt;figcaption&gt;, para describir imágenes con contexto.</div>
        `,
        startCode: "",
        validation: [
          { type: "hasAttribute", selector: "textarea", attribute: "placeholder", value: "Escribe tu mensaje" },
          { type: "querySelector", selector: "button", content: "Enviar" }
        ],
        aiMentor: {
          success: `<p>¡Muy bien! Ya puedes construir la parte central de cualquier formulario de contacto.</p>`,
          errorHint: `Necesitas <code>&lt;textarea placeholder="Escribe tu mensaje"&gt;&lt;/textarea&gt;</code> y <code>&lt;button&gt;Enviar&lt;/button&gt;</code>.`
        }
      },
      {
        id: 39,
        language: "html",
        title: "Nivel 39: Figure y Figcaption",
        instructionsQuick: `
          <p>&lt;figure&gt; agrupa una imagen con su &lt;figcaption&gt; (descripción) — más semántico que un div suelto.</p>
          <pre><code>&lt;figure&gt;
  &lt;img src="foto.jpg" alt="Mi foto"&gt;
  &lt;figcaption&gt;Una descripción&lt;/figcaption&gt;
&lt;/figure&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;figure&gt; con una &lt;img&gt; (src="foto.jpg", alt="Mi foto") y un &lt;figcaption&gt; con "Una descripción".</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender &lt;figure&gt; y &lt;figcaption&gt;, para agrupar una imagen junto con su descripción de forma semántica.</p>
          <p>El objetivo de hoy: una figura completa con imagen y descripción conectadas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Un &lt;img&gt; junto a un &lt;p&gt; suelto no deja claro que ese párrafo es la LEYENDA de esa imagen específica — podrían ser dos cosas sin relación.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            En un museo, cada cuadro tiene una placa pequeña debajo con su descripción, pegada específicamente a ESE cuadro — no una lista de descripciones en otra pared. &lt;figure&gt; agrupa la imagen y su placa como una sola unidad.
          </div>
          <p>Es la forma semánticamente correcta de mostrar una imagen con su descripción — mejor que solo un img y un p sueltos.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;figure&gt; es el contenedor que agrupa una imagen (u otro contenido) junto con &lt;figcaption&gt;, que es específicamente su descripción o leyenda. Ambos van dentro del mismo &lt;figure&gt;.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;figure&gt;
  &lt;img src="foto.jpg" alt="Mi foto"&gt;
  &lt;figcaption&gt;Una descripción&lt;/figcaption&gt;
&lt;/figure&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;figure&gt;</span>
            <span class="anatomy-explain">Agrupa la imagen y su descripción como una sola unidad.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;img ...&gt;</span>
            <span class="anatomy-explain">La imagen en sí, con su propio src y alt.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;figcaption&gt;</span>
            <span class="anatomy-explain">La descripción/leyenda específica de esa imagen.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;figure&gt;
  &lt;img src="gato.jpg" alt="Un gato"&gt;
  &lt;figcaption&gt;Mi gato Michi&lt;/figcaption&gt;
&lt;/figure&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;text-align:center;"><div style="width:100px;height:70px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:0.7rem;margin:0 auto;">🖼️</div><div style="font-size:0.8rem;color:#555;margin-top:0.3rem;">Mi gato Michi</div></div>
          </div>
          <p>La imagen y su descripción aparecen agrupadas visualmente, con la leyenda justo debajo — el navegador no les da un estilo especial dramático, pero semánticamente están conectadas.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">&lt;figure&gt; no está limitado a imágenes — también puedes usarlo para agrupar un video, una gráfica, o incluso un bloque de código con su descripción.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;img src="foto.jpg" alt="Mi foto"&gt;
&lt;p&gt;Una descripción&lt;/p&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;figure&gt;&lt;img src="foto.jpg" alt="Mi foto"&gt;&lt;figcaption&gt;Una descripción&lt;/figcaption&gt;&lt;/figure&gt;</code></div>
          </div>
          <p>Un &lt;p&gt; suelto junto a una imagen no comunica que ES la descripción de esa imagen — &lt;figcaption&gt; dentro de &lt;figure&gt; sí lo hace explícito.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa figcaption para describir el CONTEXTO de la imagen, mientras que alt describe su CONTENIDO visual — son complementarios.</li><li>Un &lt;figure&gt; puede contener más de una imagen si están relacionadas, con un solo figcaption para el grupo.</li><li>No abuses de figure para imágenes decorativas sin leyenda real — en ese caso, un img normal basta.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — foto con descripción</div>
            <pre><code>&lt;figure&gt;&lt;img src="a.jpg" alt="Atardecer"&gt;&lt;figcaption&gt;Atardecer en la playa&lt;/figcaption&gt;&lt;/figure&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — gráfica con contexto</div>
            <pre><code>&lt;figure&gt;&lt;img src="g.jpg" alt="Gráfica"&gt;&lt;figcaption&gt;Ventas del primer trimestre&lt;/figcaption&gt;&lt;/figure&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (ficha de producto)</div>
            <pre><code>&lt;figure&gt;&lt;img src="producto.jpg" alt="Reloj plateado"&gt;&lt;figcaption&gt;Reloj Modelo X200 — $1,299&lt;/figcaption&gt;&lt;/figure&gt;</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿figcaption puede ir ANTES de la imagen, en vez de después? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, el orden es flexible — figcaption puede ir antes o después del contenido dentro de figure, y el navegador lo sigue mostrando correctamente según el orden que tú definas en el código.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;figure&gt; con una &lt;img&gt; (src="foto.jpg", alt="Mi foto") y un &lt;figcaption&gt; con "Una descripción".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;figure&gt; agrupa una imagen (u otro contenido) con su descripción.</li><li>&lt;figcaption&gt; es la leyenda específica, dentro del mismo figure.</li><li>alt describe el contenido visual; figcaption da contexto adicional.</li><li>figure no está limitado solo a imágenes.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📋 En el último nivel intermedio construirás un formulario completo, combinando todo lo aprendido.</div>
        `,
        startCode: "",
        validation: [
          { type: "hasAttribute", selector: "img", attribute: "alt", value: "Mi foto" },
          { type: "nestedSelector", selector: "figure > figcaption", content: "Una descripción" }
        ],
        aiMentor: {
          success: `<p>¡Excelente! Así se describen imágenes de forma accesible y semántica.</p>`,
          errorHint: `Necesitas <code>&lt;figure&gt;&lt;img src="foto.jpg" alt="Mi foto"&gt;&lt;figcaption&gt;Una descripción&lt;/figcaption&gt;&lt;/figure&gt;</code>.`
        }
      },
      {
        id: 40,
        language: "html",
        title: "Nivel 40: Formulario Completo",
        instructionsQuick: `
          <p>&lt;form&gt; agrupa un formulario completo. type="submit" en el botón dispara el envío.</p>
          <pre><code>&lt;form&gt;
  &lt;label for="e"&gt;Correo&lt;/label&gt;
  &lt;input type="email" id="e"&gt;
  &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un &lt;form&gt; con un &lt;label&gt; ("Correo"), un &lt;input type="email"&gt;, y un &lt;button&gt; con texto "Enviar". ¡Con esto terminas HTML Intermedio!</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Es hora de juntar todo lo aprendido: vas a construir un &lt;form&gt; completo, combinando label, input y button en un solo formulario funcional.</p>
          <p>El objetivo de hoy: un formulario real, con todas sus piezas correctamente conectadas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Hasta ahora has creado inputs y botones sueltos — pero un formulario de verdad los agrupa todos dentro de &lt;form&gt;, lo que permite enviarlos juntos como una unidad.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si cada input es un ingrediente individual, &lt;form&gt; es la receta completa que los junta a todos en un solo platillo listo para "servir" (enviar) de una vez.
          </div>
          <p>Sin &lt;form&gt; envolviendo tus campos, no hay forma de enviar toda la información junta a un servidor — cada campo estaría aislado.</p>

          <h4>3. Explicación 📖</h4>
          <p>&lt;form&gt; es el contenedor que agrupa todos los campos relacionados. Dentro puedes poner cuantos label, input, select, textarea y button necesites — todos se consideran parte del mismo formulario, listos para procesarse juntos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;form&gt;
  &lt;label for="e"&gt;Correo&lt;/label&gt;
  &lt;input type="email" id="e"&gt;
  &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;form&gt;</span>
            <span class="anatomy-explain">El contenedor de todo el formulario.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;label for="e"&gt;...&lt;input id="e"&gt;</span>
            <span class="anatomy-explain">El campo, correctamente conectado con su etiqueta.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;button type="submit"&gt;</span>
            <span class="anatomy-explain">El botón que envía el formulario — type="submit" es especial para esto.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;form&gt;
  &lt;label for="e"&gt;Correo&lt;/label&gt;
  &lt;input type="email" id="e"&gt;
  &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">Correo <input type="email" disabled style="border:1px solid #999;padding:0.2rem;"> <button disabled style="padding:0.2rem 0.7rem;">Enviar</button></div>
          </div>
          <p>Visualmente se ve como los campos individuales que ya conoces, pero ahora funcionan como UN formulario — al presionar Enviar (con type="submit"), todos los datos se procesan juntos.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El atributo type="submit" en un botón es especial: dentro de un &lt;form&gt;, automáticamente dispara el envío del formulario completo sin necesitar JavaScript adicional — es un comportamiento nativo del navegador.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>&lt;label for="e"&gt;Correo&lt;/label&gt;
&lt;input type="email" id="e"&gt;
&lt;button&gt;Enviar&lt;/button&gt;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>&lt;form&gt;&lt;label for="e"&gt;Correo&lt;/label&gt;&lt;input type="email" id="e"&gt;&lt;button type="submit"&gt;Enviar&lt;/button&gt;&lt;/form&gt;</code></div>
          </div>
          <p>Sin envolver todo en &lt;form&gt;, los campos existen pero no hay forma de "enviarlos juntos" como una unidad — cada uno estaría aislado sin ninguna acción de envío real.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Envuelve SIEMPRE tus campos relacionados dentro de un solo &lt;form&gt;.</li><li>Usa type="submit" en el botón que envía el formulario.</li><li>Conecta cada input con su label correspondiente — no lo olvides ni siquiera dentro de un form grande.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — formulario mínimo</div>
            <pre><code>&lt;form&gt;&lt;input type="text"&gt;&lt;button type="submit"&gt;OK&lt;/button&gt;&lt;/form&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — formulario de registro</div>
            <pre><code>&lt;form&gt;
  &lt;label for="n"&gt;Nombre&lt;/label&gt;&lt;input id="n"&gt;
  &lt;label for="e"&gt;Correo&lt;/label&gt;&lt;input type="email" id="e"&gt;
  &lt;button type="submit"&gt;Registrarme&lt;/button&gt;
&lt;/form&gt;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (formulario de contacto)</div>
            <pre><code>&lt;form&gt;
  &lt;label for="msj"&gt;Mensaje&lt;/label&gt;
  &lt;textarea id="msj"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Enviar mensaje&lt;/button&gt;
&lt;/form&gt;</code></pre>
            <p>Así se ve un formulario de contacto real y completo.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes tener varios botones dentro de un mismo form (por ejemplo, "Enviar" y "Cancelar")? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — pero solo el botón con type="submit" dispara el envío. Un botón con type="button" (o sin type dentro de un form, que a veces se comporta distinto) puede usarse para otras acciones como "Cancelar", usualmente controlado con JavaScript.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un &lt;form&gt; con un &lt;label&gt; ("Correo"), un &lt;input type="email"&gt;, y un &lt;button&gt; con texto "Enviar". ¡Con esto terminas HTML Intermedio!</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>&lt;form&gt; agrupa todos los campos relacionados como una unidad enviable.</li><li>type="submit" en un botón dispara el envío del formulario.</li><li>Cada campo debe seguir conectado correctamente con su label.</li><li>¡Completaste HTML Intermedio! Ya sabes construir formularios, tablas y estructuras semánticas completas.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎨 ¡Termina HTML! El siguiente gran paso es CSS — donde aprenderás a darle estilo real a todo lo que construiste.</div>
        `,
        startCode: "",
        validation: [
          { type: "querySelector", selector: "label", content: "Correo" },
          { type: "hasAttribute", selector: "input", attribute: "type", value: "email" },
          { type: "querySelector", selector: "button", content: "Enviar" }
        ],
        aiMentor: {
          success: `<p>🎉 ¡Felicidades! Completaste HTML Intermedio. Ya sabes construir formularios, tablas y estructuras semánticas completas.</p>`,
          errorHint: `Necesitas los tres: <code>&lt;label&gt;Correo&lt;/label&gt;</code>, <code>&lt;input type="email"&gt;</code> y <code>&lt;button&gt;Enviar&lt;/button&gt;</code>, todos dentro de un <code>&lt;form&gt;</code>.`
        }
      }
    ]
  },

  "css": {
    title: "CSS",
    dependsOn: "html",
    lessons: [
      {
        id: 11,
        language: "css",
        title: "Nivel 11: Tu Primer CSS",
        instructionsQuick: `
          <p>Usamos &lt;style&gt; para aplicar estilos, con la forma selector { propiedad: valor; }.</p>
          <pre><code>&lt;style&gt; h1 { color: red; } &lt;/style&gt;</code></pre>
          <p>⚠️ No olvides el punto y coma al final de cada propiedad.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Haz que el &lt;h1&gt; sea rojo.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a usar CSS por primera vez: la etiqueta &lt;style&gt; y tu primera propiedad, color.</p>
          <p>El objetivo de hoy: cambiar el color de un texto usando CSS real.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>HTML solo describe la ESTRUCTURA de una página (qué es un título, qué es un párrafo) — no dice nada sobre colores, tamaños ni diseño. Para eso existe CSS.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si HTML es el esqueleto de una casa (paredes, puertas, ventanas en su lugar), CSS es la pintura, los muebles y la decoración — la misma estructura puede verse completamente distinta según cómo la decores.
          </div>
          <p>Sin CSS, toda la web se vería como texto negro plano sobre fondo blanco — CSS es lo que hace que cada sitio tenga su propia identidad visual.</p>

          <h4>3. Explicación 📖</h4>
          <p>CSS (Cascading Style Sheets) se escribe dentro de una etiqueta &lt;style&gt;, generalmente en el &lt;head&gt; de tu documento. Ahí escribes reglas con esta forma: <code>selector { propiedad: valor; }</code>. El selector dice A QUÉ elemento aplicar el estilo, y dentro de las llaves defines qué cambiar.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;style&gt;
  h1 { color: red; }
&lt;/style&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">h1</span>
            <span class="anatomy-explain">El selector — a qué elemento se aplica esta regla.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">color: red;</span>
            <span class="anatomy-explain">La propiedad (color) y su valor (red) — cambia el color del texto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">{ }</span>
            <span class="anatomy-explain">Las llaves envuelven todas las propiedades que quieras aplicar a ese selector.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  h1 { color: red; }
&lt;/style&gt;
&lt;h1&gt;Hola CSS&lt;/h1&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-size:1.8rem;font-weight:700;color:red;font-family:sans-serif;">Hola CSS</div>
          </div>
          <p>El h1 ahora aparece en rojo, en vez del negro por defecto — la regla CSS se aplicó automáticamente a TODOS los h1 de la página.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">CSS existe desde 1996 — antes de eso, los estilos se mezclaban directamente con el HTML usando atributos como &lt;font color="red"&gt;, una práctica hoy considerada obsoleta y mala práctica.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>h1 { color: red }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>h1 { color: red; }</code></div>
          </div>
          <p>Olvidar el punto y coma al final de cada propiedad es un error muy común — CSS suele perdonarlo en la ÚLTIMA propiedad de una regla, pero es buena práctica ponerlo siempre.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Pon siempre punto y coma después de cada propiedad, incluso la última.</li><li>Usa nombres de color estándar (red, blue) mientras aprendes; luego usarás códigos hexadecimales.</li><li>Escribe una propiedad por línea para que tu CSS sea fácil de leer.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — párrafos azules</div>
            <pre><code>p { color: blue; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — subtítulos verdes</div>
            <pre><code>h2 { color: green; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (título oscuro, texto gris)</div>
            <pre><code>h1 { color: darkred; }
p { color: gray; }</code></pre>
            <p>Combinación típica de un blog o artículo.</p>
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si escribes dos reglas para el mismo selector (dos veces "h1")? Piénsalo antes de ver la respuesta...</summary>
            <p>CSS aplica ambas, pero si definen la MISMA propiedad con valores distintos, gana la que aparece más abajo en el código — de ahí viene la "C" de CSS (Cascading, en cascada).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Haz que el &lt;h1&gt; sea rojo.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>CSS va dentro de &lt;style&gt;, con la forma selector { propiedad: valor; }.</li><li>El selector decide A QUÉ elemento aplica la regla.</li><li>Siempre termina cada propiedad con punto y coma.</li><li>CSS se aplica en cascada — reglas posteriores pueden sobreescribir anteriores.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🏷️ En el próximo nivel usarás class para aplicar estilos a elementos específicos.</div>
        `,
        startCode: `<h1>Hola CSS</h1>`,
        validation: {
          type: "hasCssProperty",
          selector: "h1",
          property: "color",
          value: "rgb(255, 0, 0)"
        },
        aiMentor: {
          success: `<p>¡SÍ! Ese es tu primer estilo CSS.</p>`,
          errorHint: `Usa <code>&lt;style&gt; h1 { color: red; } &lt;/style&gt;</code>.`
        }
      },
      {
        id: 12,
        language: "css",
        title: "Nivel 12: El Poder de las Clases",
        instructionsQuick: `
          <p>Los selectores de clase usan un punto: .nombre { ... }. Solo aplican a elementos con esa class en HTML.</p>
          <pre><code>.importante { background-color: yellow; }</code></pre>
          <p>⚠️ No olvides el punto antes del nombre de la clase.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Haz que el elemento con class="importante" tenga background-color: yellow.</p>
        `,
        instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a usar selectores de clase (con un punto) para aplicar estilo solo a elementos específicos, no a TODOS los de un tipo.</p>
          <p>El objetivo de hoy: darle estilo a un elemento usando su class, no su etiqueta.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Un selector como "p" aplica a TODOS los párrafos de la página — pero a veces solo quieres estilizar algunos, no todos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si seleccionar por etiqueta ("todos los párrafos") es como anunciar algo por altavoz a todo un edificio, seleccionar por clase es como tocar la puerta de un departamento específico — solo le hablas a quien tiene esa "etiqueta" puesta.
          </div>
          <p>Las clases son la forma más común y flexible de aplicar estilos específicos — las usarás en casi cada proyecto real.</p>

          <h4>3. Explicación 📖</h4>
          <p>En HTML le pones <code>class="nombre"</code> a un elemento (ya lo aprendiste en HTML). En CSS, para seleccionar por clase usas un PUNTO antes del nombre: <code>.nombre { ... }</code>. Solo los elementos con esa clase exacta reciben el estilo.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.importante {
  background-color: yellow;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">.importante</span>
            <span class="anatomy-explain">El punto indica "selecciona por clase", seguido del nombre exacto de la clase.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">background-color: yellow;</span>
            <span class="anatomy-explain">La propiedad que cambia el color de FONDO (no del texto).</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .importante { background-color: yellow; }
&lt;/style&gt;
&lt;p class="importante"&gt;Este texto es importante.&lt;/p&gt;
&lt;p&gt;Este no.&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><p style="background:yellow;display:inline-block;padding:0.2rem;">Este texto es importante.</p><p>Este no.</p></div>
          </div>
          <p>Solo el párrafo CON class="importante" recibe el fondo amarillo — el segundo párrafo, sin esa clase, se queda sin cambios.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes reutilizar la misma clase en CUALQUIER etiqueta — .importante funcionaría igual en un &lt;p&gt;, un &lt;div&gt;, o un &lt;h2&gt;. Las clases no están ligadas a un tipo de etiqueta específico.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>importante { background-color: yellow; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.importante { background-color: yellow; }</code></div>
          </div>
          <p>Olvidar el punto antes del nombre de clase es un error muy común — sin él, CSS busca una ETIQUETA llamada "importante" (que no existe), no una clase.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa nombres de clase descriptivos: .alerta-error es mejor que .rojo1.</li><li>Una clase puede reutilizarse en muchos elementos distintos de tu página.</li><li>No confundas selector de etiqueta (p) con selector de clase (.p) — son completamente distintos.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — resaltar con fondo</div>
            <pre><code>.destacado { background-color: yellow; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — texto de error en rojo</div>
            <pre><code>.error { color: red; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tarjeta en tienda en línea)</div>
            <pre><code>.tarjeta-producto { background-color: white; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puede un mismo elemento tener varias clases a la vez, cada una con su propio estilo CSS? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — recuerda que en HTML puedes escribir class="clase1 clase2" con espacio entre ellas. CSS aplicará los estilos de AMBAS clases a ese mismo elemento.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Haz que el elemento con class="importante" tenga background-color: yellow.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los selectores de clase usan un punto antes del nombre: .nombre.</li><li>Solo afectan a elementos que tengan exactamente esa clase en HTML.</li><li>Una clase se puede reutilizar en muchos elementos distintos.</li><li>Un elemento puede tener varias clases a la vez.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🆔 En el próximo nivel aprenderás selectores por ID, para un elemento único.</div>
        `,
        startCode: `<p class="importante">Este texto es importante.</p>`,
        validation: {
          type: "hasCssProperty",
          selector: ".importante",
          property: "background-color",
          value: "rgb(255, 255, 0)"
        },
        aiMentor: {
          success: `<p>¡PERFECTO! Conectaste HTML y CSS.</p>`,
          errorHint: `Asegúrate de escribir <code>.importante { background-color: yellow; }</code>.`
        }
       
      }
       , // <-- No olvides esta coma después de la Lección 12
            {
                id: 13,
                language: "css",
                title: "Nivel 13: Selectores por ID",
                instructionsQuick: `
          <p>Los selectores de id usan #: #nombre { ... }. Solo hay UN elemento con ese id en toda la página.</p>
          <pre><code>#aviso { background-color: orange; }</code></pre>
          <p>⚠️ Nunca repitas el mismo id dos veces en una página.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Haz que el elemento con id="aviso" tenga background-color: orange.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender selectores por ID (con un símbolo #), para aplicar estilo a un ÚNICO elemento específico en toda la página.</p>
          <p>El objetivo de hoy: seleccionar y estilizar un elemento por su id.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas estilizar UN elemento único de la página — no un grupo (como con class), sino ese uno en particular.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si class es como el nombre de un equipo deportivo (varios jugadores lo comparten), id es como el número de cédula de una sola persona — único, sin duplicados en toda la página.
          </div>
          <p>Los ids son perfectos para elementos que solo existen una vez, como un encabezado principal o una barra de navegación específica.</p>

          <h4>3. Explicación 📖</h4>
          <p>En HTML le pones <code>id="nombre"</code> a un elemento (nunca repitas el mismo id dos veces en una página). En CSS, seleccionas por id usando un SÍMBOLO NUMERAL (#) antes del nombre: <code>#nombre { ... }</code>.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>#aviso {
  background-color: orange;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">#aviso</span>
            <span class="anatomy-explain">El símbolo # indica "selecciona por id", seguido del nombre exacto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">background-color: orange;</span>
            <span class="anatomy-explain">El color de fondo que se aplicará solo a ESE elemento único.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  #aviso { background-color: orange; }
&lt;/style&gt;
&lt;p id="aviso"&gt;¡Atención!&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><p style="background:orange;display:inline-block;padding:0.2rem;">¡Atención!</p></div>
          </div>
          <p>Solo el elemento con ese id exacto recibe el estilo — como solo puede haber UNO con ese id en toda la página, el selector es muy específico.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Los ids también sirven para crear enlaces internos dentro de una misma página ("anclas"): un enlace &lt;a href="#aviso"&gt; salta directo a ese elemento — una técnica muy usada en menús de una sola página.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>aviso { background-color: orange; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>#aviso { background-color: orange; }</code></div>
          </div>
          <p>Olvidar el símbolo # antes del nombre hace que CSS busque una etiqueta HTML llamada "aviso", que no existe.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa id solo para elementos verdaderamente únicos en la página — nunca lo repitas.</li><li>Para grupos de elementos similares, usa class en vez de id.</li><li>Los ids también sirven para anclas de navegación interna con #.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — el logo único de la página</div>
            <pre><code>#logo { color: blue; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — la barra de navegación</div>
            <pre><code>#menu-principal { background-color: black; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (footer único de un sitio)</div>
            <pre><code>#pie-pagina { color: gray; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si por error usas el mismo id en dos elementos distintos? Piénsalo antes de ver la respuesta...</summary>
            <p>HTML técnicamente lo permite sin dar error, pero es inválido según el estándar — el navegador aplicará el CSS a AMBOS elementos (rompiendo la idea de "único"), y JavaScript solo encontrará el primero al buscar por ese id, causando bugs confusos.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Haz que el elemento con id="aviso" tenga background-color: orange.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los selectores de id usan #: #nombre { ... }.</li><li>Un id debe ser único — nunca se repite en la misma página.</li><li>class es para grupos; id es para un elemento único.</li><li>Los ids también funcionan como anclas de navegación interna.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📦 En el próximo nivel aprenderás el Modelo de Caja: padding, border y margin.</div>
        `,
                startCode: `<p id="aviso">¡Atención!</p>
`,
                validation: {
                    type: "hasCssProperty",
                    selector: "#aviso", // ¡Seleccionamos por ID!
                    property: "background-color",
                    value: "rgb(255, 165, 0)" // "orange" en RGB
                },
                aiMentor: {
                    success: `<p>¡Exacto! Usas <code>#</code> para IDs, <code>.</code> para clases y el nombre de la etiqueta para todas las etiquetas de ese tipo.</p>
                              <p>Recuerda: ¡Solo puede haber <strong>un</strong> elemento con el mismo ID en toda la página!</p>`,
                    errorHint: `Asegúrate de tener un elemento con <code>id="aviso"</code> y que en tu <code>&lt;style&gt;</code> tengas <code>#aviso { background-color: orange; }</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 13
            {
                id: 14,
                language: "css",
                title: "Nivel 14: Modelo de Caja",
                instructionsQuick: `
          <p>Todo elemento es una "caja": padding (espacio interno), border (borde), margin (espacio externo).</p>
          <pre><code>.tarjeta {
  padding: 10px;
  border: 1px solid gray;
}</code></pre>
          <p>⚠️ Siempre incluye la unidad (px) junto a los números.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .tarjeta un padding de 10px en los 4 lados, y un border de 1px solid gray.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 6 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender el Modelo de Caja de CSS: padding, border y margin — la base de todo el espaciado en CSS.</p>
          <p>El objetivo de hoy: entender las 3 capas de espacio alrededor de cualquier elemento.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Todo elemento en una página necesita espacio — interno (entre el borde y el contenido) y externo (entre él y sus vecinos). CSS necesita un sistema claro para controlar ambos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en un cuadro enmarcado en una pared: el padding es el espacio entre la foto y el marco, el border es el marco mismo, y el margin es el espacio entre ese cuadro y el siguiente cuadro en la pared.
          </div>
          <p>El Modelo de Caja es LA base de todo el diseño visual en CSS — cada elemento de cada página web sigue este mismo modelo, sin excepción.</p>

          <h4>3. Explicación 📖</h4>
          <p>Todo elemento HTML es, para CSS, una "caja" con 3 capas configurables: <code>padding</code> (espacio interno, entre el contenido y el borde), <code>border</code> (el borde visible), y <code>margin</code> (espacio externo, entre este elemento y sus vecinos). Puedes controlar cada lado por separado: -top, -right, -bottom, -left.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.tarjeta {
  padding: 10px;
  border: 1px solid gray;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">padding: 10px;</span>
            <span class="anatomy-explain">Espacio interno — separa el contenido del borde, en los 4 lados.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">border: 1px solid gray;</span>
            <span class="anatomy-explain">El borde visible: grosor, estilo (solid = sólido) y color, los tres juntos.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .tarjeta { padding: 10px; border: 1px solid gray; }
&lt;/style&gt;
&lt;div class="tarjeta"&gt;Soy una tarjeta.&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;padding:10px;border:1px solid gray;display:inline-block;">Soy una tarjeta.</div>
          </div>
          <p>El texto ya no está pegado al borde — hay 10px de "aire" entre el texto y la línea gris que lo rodea, gracias al padding.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">border es en realidad un "atajo" (shorthand) que define grosor, estilo y color en una sola línea — por dentro, CSS lo separa en propiedades individuales como border-top-width, border-top-style, etc., que es justo lo que revisa el validador de esta lección.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>padding: 10;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>padding: 10px;</code></div>
          </div>
          <p>Olvidar la unidad (px) es un error común — CSS casi siempre requiere una unidad junto al número (px, %, rem), salvo casos especiales como 0 o line-height.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa padding para dar "aire" interno a botones, tarjetas y contenedores.</li><li>border siempre necesita 3 valores: grosor, estilo y color, en ese orden.</li><li>Sé consistente con las unidades que usas (px, rem) en todo tu proyecto.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — aire interno en un botón</div>
            <pre><code>.boton { padding: 8px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — borde grueso negro</div>
            <pre><code>.caja { border: 2px solid black; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tarjeta de producto en tienda)</div>
            <pre><code>.tarjeta-producto { padding: 15px; border: 1px solid #ddd; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿padding: 10px afecta los 4 lados por igual, o solo uno? Piénsalo antes de ver la respuesta...</summary>
            <p>Un solo valor afecta los 4 lados por igual. Si quisieras valores distintos por lado, usarías padding-top, padding-right, padding-bottom, padding-left por separado, o la forma corta "padding: 10px 20px;" (vertical horizontal).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .tarjeta un padding de 10px en los 4 lados, y un border de 1px solid gray.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Todo elemento es una "caja": padding (interno), border (borde), margin (externo).</li><li>Un solo valor de padding afecta los 4 lados por igual.</li><li>border necesita grosor + estilo + color juntos.</li><li>Es la base de TODO el espaciado en CSS.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎨 En el próximo nivel profundizarás en dar color a texto y fondos.</div>
        `,
                startCode: `<div class="tarjeta">Soy una tarjeta.</div>`,
                validation: [ // <-- ¡ARRAY DE REGLAS!
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-top", value: "10px", errorHint: `Revisa el padding.` }, // Revisa padding top
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-right", value: "10px", errorHint: `Revisa el padding.` }, // Revisa padding right etc.
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-bottom", value: "10px", errorHint: `Revisa el padding.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-left", value: "10px", errorHint: `Revisa el padding.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-width", value: "1px", errorHint: `El grosor del borde debe ser 1px.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-style", value: "solid", errorHint: `El estilo del borde debe ser solid.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-color", value: "rgb(128,128,128)", errorHint: `El color del borde debe ser gray.` }
                ],
                aiMentor: {
                    success: `<p>¡Excelente! Controlaste padding y border.</p>`,
                    errorHint: `Asegúrate de tener <code>padding: 10px;</code> Y <code>border: 1px solid gray;</code> en <code>.tarjeta</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 14
            {
                id: 15,
                language: "css",
                title: "Nivel 15: Dando Color",
                instructionsQuick: `
          <p>color cambia el texto, background-color cambia el fondo — son propiedades independientes.</p>
          <pre><code>h2 {
  color: white;
  background-color: blue;
}</code></pre>
          <p>⚠️ No las confundas — son dos propiedades distintas.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale al &lt;h2&gt; color: white y background-color: blue.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a profundizar en dar color: color (texto) vs background-color (fondo) — dos propiedades distintas que se confunden fácilmente.</p>
          <p>El objetivo de hoy: aplicar ambos tipos de color correctamente en un mismo elemento.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Un principiante fácilmente confunde "cambiar el color" con una sola propiedad — pero CSS distingue claramente entre el color del TEXTO y el color del FONDO.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en una playera: el color de la tela (background-color) y el color del texto estampado encima (color) son dos decisiones de diseño completamente independientes.
          </div>
          <p>Diferenciar ambas propiedades es esencial para crear contraste legible — texto blanco sobre fondo blanco sería invisible.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>color</code> cambia el color del TEXTO de un elemento. <code>background-color</code> cambia el color de FONDO de ese mismo elemento. Son completamente independientes — puedes usar una, la otra, o ambas juntas.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>h2 {
  color: white;
  background-color: blue;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">color: white;</span>
            <span class="anatomy-explain">El texto del h2 se vuelve blanco.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">background-color: blue;</span>
            <span class="anatomy-explain">El fondo detrás del h2 se vuelve azul — propiedad totalmente distinta.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  h2 { color: white; background-color: blue; }
&lt;/style&gt;
&lt;h2&gt;¡Hola Color!&lt;/h2&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="color:white;background-color:blue;font-size:1.3rem;font-weight:700;font-family:sans-serif;padding:0.4rem;display:inline-block;">¡Hola Color!</div>
          </div>
          <p>El texto blanco sobre fondo azul crea un buen contraste, fácil de leer — justo la combinación de ambas propiedades trabajando juntas.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existen más de 140 nombres de colores estándar en CSS (red, blue, tomato, cornflowerblue...) — pero en proyectos reales casi siempre se usan códigos hexadecimales (#FF0000) para tener control exacto del tono.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>h2 { text-color: white; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>h2 { color: white; }</code></div>
          </div>
          <p>La propiedad se llama simplemente "color", no "text-color" — un error común al asumir el nombre en vez de recordarlo.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre verifica que haya suficiente contraste entre color y background-color para que el texto sea legible.</li><li>No confundas color (texto) con background-color (fondo) — son propiedades distintas con nombres parecidos.</li><li>En proyectos reales, define una paleta de 3-4 colores consistente en vez de usar colores al azar.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — solo color de texto</div>
            <pre><code>p { color: darkblue; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — solo color de fondo</div>
            <pre><code>.alerta { background-color: yellow; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (botón de acción principal)</div>
            <pre><code>.boton-primario { color: white; background-color: #2563eb; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si defines color pero NO background-color? Piénsalo antes de ver la respuesta...</summary>
            <p>El fondo simplemente se queda transparente (o el color de fondo heredado del elemento padre) — no es obligatorio definir ambas propiedades juntas, cada una funciona independientemente.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale al &lt;h2&gt; color: white y background-color: blue.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>color cambia el color del TEXTO.</li><li>background-color cambia el color del FONDO.</li><li>Son propiedades independientes, se pueden usar juntas o por separado.</li><li>El contraste entre ambas es clave para la legibilidad.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔤 En el próximo nivel trabajarás con texto y fuentes: alineación y negritas.</div>
        `,
                startCode: `<h2>¡Hola Color!</h2>
`,
                validation: [ // Array porque validamos dos propiedades
                    {
                        type: "hasCssProperty",
                        selector: "h2",
                        property: "color",
                        value: "rgb(255, 255, 255)", // "white" en RGB
                        errorHint: `El color del texto (<code>color</code>) debe ser 'white'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: "h2",
                        property: "background-color",
                        value: "rgb(0, 0, 255)", // "blue" en RGB
                        errorHint: `El color de fondo (<code>background-color</code>) debe ser 'blue'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! Has dominado <code>color</code> y <code>background-color</code>.</p>
                              <p>Experimenta con diferentes valores: nombres, HEX (<code>#1a2b3c</code>) o RGB (<code>rgb(10, 20, 30)</code>).</p>`,
                    errorHint: `Revisa que tu selector <code>h2</code> tenga las propiedades <code>color: white;</code> y <code>background-color: blue;</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 15
            {
                id: 16,
                language: "css",
                title: "Nivel 16: Texto y Fuentes",
                instructionsQuick: `
          <p>text-align controla la alineación horizontal (left, center, right). font-weight controla el grosor (normal, bold).</p>
          <pre><code>p {
  text-align: center;
  font-weight: bold;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale al &lt;p&gt; text-align: center y font-weight: bold.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a controlar texto: text-align para alineación, y font-weight para negritas.</p>
          <p>El objetivo de hoy: centrar un párrafo y ponerlo en negritas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>El texto por defecto siempre está alineado a la izquierda y en peso normal — necesitas CSS para centrar títulos, resaltar texto importante, o justificar contenido.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            text-align es como decidir en qué parte de una hoja de papel escribes (izquierda, centro, derecha); font-weight es como decidir si escribes con lápiz normal o remarcas más fuerte para resaltar.
          </div>
          <p>La alineación y el peso del texto son de las decisiones de diseño más básicas y usadas en cualquier página — títulos centrados, texto importante en negritas.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>text-align</code> controla la alineación horizontal: left (izquierda, por defecto), center (centro), right (derecha), justify (justificado). <code>font-weight</code> controla el grosor: normal (400) o bold (700, negritas) — también acepta números directos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>p {
  text-align: center;
  font-weight: bold;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">text-align: center;</span>
            <span class="anatomy-explain">Centra el texto horizontalmente dentro de su contenedor.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">font-weight: bold;</span>
            <span class="anatomy-explain">Vuelve el texto más grueso/negrita — internamente equivale a 700.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  p { text-align: center; font-weight: bold; }
&lt;/style&gt;
&lt;p&gt;Centrado&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="text-align:center;font-weight:bold;font-family:sans-serif;">Centrado</div>
          </div>
          <p>El texto ahora aparece en el centro horizontal de su contenedor, y con trazo más grueso que el texto normal.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">font-weight acepta valores numéricos de 100 a 900 (en pasos de 100) para fuentes que soportan múltiples grosores — 400 es normal, 700 es bold, y algunas fuentes modernas hasta tienen 100 (ultra delgado) o 900 (ultra negrita).</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>p { align: center; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>p { text-align: center; }</code></div>
          </div>
          <p>La propiedad se llama "text-align", no solo "align" — un nombre parecido pero distinto que confunde a principiantes.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa text-align: center con moderación — la mayoría del texto de lectura larga se ve mejor alineado a la izquierda.</li><li>Usa font-weight: bold para resaltar texto importante, no para todo el contenido.</li><li>justify puede crear espacios raros entre palabras — úsalo con cuidado.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — título centrado</div>
            <pre><code>h1 { text-align: center; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — negritas extra gruesas</div>
            <pre><code>strong { font-weight: 900; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (precio alineado a la derecha en una tabla)</div>
            <pre><code>.precio { font-weight: bold; text-align: right; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿font-weight: bold y font-weight: 700 hacen exactamente lo mismo? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — "bold" es literalmente un alias que equivale al valor numérico 700. Ambas formas son válidas y producen el mismo resultado.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale al &lt;p&gt; text-align: center y font-weight: bold.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>text-align controla la alineación horizontal: left, center, right, justify.</li><li>font-weight controla el grosor: normal (400) o bold (700), o valores numéricos.</li><li>bold y 700 son equivalentes.</li><li>Úsalos con moderación para mantener buena legibilidad.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📏 En el próximo nivel controlarás padding y margin lado por lado, no solo los 4 juntos.</div>
        `,
                startCode: `<p>Centrado</p>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: "p",
                        property: "text-align",
                        value: "center",
                        errorHint: `La propiedad <code>text-align</code> debe ser 'center'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: "p",
                        property: "font-weight",
                        // "bold" suele ser reportado como 700 por el navegador
                        value: "700",
                        errorHint: `La propiedad <code>font-weight</code> debe ser 'bold'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! Has controlado el estilo básico del texto.</p>
                              <p>Hay muchas más propiedades como <code>font-family</code> (tipo de letra), <code>line-height</code> (espacio entre líneas), etc.</p>`,
                    errorHint: `Revisa que tu selector <code>p</code> tenga <code>text-align: center;</code> y <code>font-weight: bold;</code>.`
                }
            },
            {
                id: 17,
                language: "css",
                title: "Nivel 17: Padding/Margin Específico",
                instructionsQuick: `
          <p>padding-left, margin-top, etc. controlan un solo lado a la vez, independiente de los demás.</p>
          <pre><code>.alerta {
  padding-left: 25px;
  margin-top: 30px;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .alerta un padding-left de 25px y un margin-top de 30px.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a controlar padding y margin lado por lado, no solo los 4 a la vez.</p>
          <p>El objetivo de hoy: aplicar espaciado distinto en lados específicos.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas más espacio de un solo lado — por ejemplo, más separación arriba que a los costados — y un solo valor de padding no permite esa diferencia.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como decorar un cuarto: quizás quieres más espacio libre cerca de la puerta (un lado) que cerca de la ventana (otro lado) — no siempre quieres la misma distancia en las 4 direcciones.
          </div>
          <p>El control fino por lado es clave para maquetados precisos — es raro que un diseño real necesite exactamente el mismo espacio en los 4 lados de cada elemento.</p>

          <h4>3. Explicación 📖</h4>
          <p>Tanto padding como margin aceptan versiones específicas por lado: <code>padding-left</code>, <code>padding-top</code>, <code>margin-top</code>, <code>margin-bottom</code>, etc. Cada una controla SOLO ese lado, independiente de los demás.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.alerta {
  padding-left: 25px;
  margin-top: 30px;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">padding-left: 25px;</span>
            <span class="anatomy-explain">Espacio interno SOLO del lado izquierdo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">margin-top: 30px;</span>
            <span class="anatomy-explain">Espacio externo SOLO en la parte de arriba.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .alerta { padding-left: 25px; margin-top: 30px; background:#eee; }
&lt;/style&gt;
&lt;div class="alerta"&gt;¡Cuidado!&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;padding-top:30px;"><div style="padding-left:25px;background:#eee;display:inline-block;">¡Cuidado!</div></div>
          </div>
          <p>El texto está empujado hacia la derecha (por el padding-left) y todo el bloque tiene espacio extra arriba (por el margin-top) — cada propiedad afecta solo su lado específico.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe una forma abreviada para los 4 lados a la vez en un orden específico: margin: 10px 20px 30px 40px; (arriba derecha abajo izquierda, en el sentido de las manecillas del reloj) — mucho más rápido que escribir 4 propiedades separadas.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>padding-left: 25;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>padding-left: 25px;</code></div>
          </div>
          <p>Como en toda propiedad de espaciado, olvidar la unidad (px) es un error muy común.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa las versiones -top/-right/-bottom/-left cuando necesites valores distintos por lado.</li><li>Para los 4 lados iguales, el atajo simple (padding: 10px;) es más corto y legible.</li><li>Aprende el orden de la forma abreviada: arriba, derecha, abajo, izquierda (sentido del reloj).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — espacio solo abajo, entre tarjetas</div>
            <pre><code>.tarjeta { margin-bottom: 20px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — espacio solo a la derecha</div>
            <pre><code>.texto { padding-right: 15px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (notificación con ícono a la izquierda)</div>
            <pre><code>.notificacion { padding-left: 20px; margin-top: 10px; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿padding-left afecta también el lado derecho? Piénsalo antes de ver la respuesta...</summary>
            <p>No — cada propiedad con sufijo de lado (-left, -right, -top, -bottom) es completamente independiente. Si quieres cambiar varios lados, necesitas varias propiedades, o usar el atajo con 2 o 4 valores.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .alerta un padding-left de 25px y un margin-top de 30px.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>padding-top/right/bottom/left y margin-top/right/bottom/left controlan cada lado por separado.</li><li>Son independientes entre sí.</li><li>El atajo con 4 valores sigue el orden: arriba, derecha, abajo, izquierda.</li><li>Dan control preciso para maquetados reales.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎯 En el próximo nivel aplicarás el mismo estilo a varios selectores a la vez.</div>
        `,
                startCode: `<div class="alerta">¡Cuidado!</div>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: ".alerta",
                        property: "padding-left",
                        value: "25px",
                        errorHint: `El <code>padding-left</code> debe ser '25px'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: ".alerta",
                        property: "margin-top",
                        value: "30px",
                        errorHint: `El <code>margin-top</code> debe ser '30px'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Perfecto! Ahora tienes control total sobre los espacios alrededor y dentro de tus elementos.</p>
                              <p>También existen atajos como <code>padding: 10px 20px;</code> (arriba/abajo 10px, izq/der 20px).</p>`,
                    errorHint: `Revisa que tu selector <code>.alerta</code> tenga <code>padding-left: 25px;</code> y <code>margin-top: 30px;</code>.`
                }
            },
            {
                id: 18,
                language: "css",
                title: "Nivel 18: Selectores Múltiples",
                instructionsQuick: `
          <p>Los selectores separados por coma reciben el mismo estilo: selector1, selector2 { ... }.</p>
          <pre><code>h1, p {
  text-align: right;
}</code></pre>
          <p>⚠️ No confundas "h1, p" (ambos) con "h1 p" (p dentro de h1) — la coma importa.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Alinea a la derecha (text-align: right) tanto el &lt;h1&gt; como el &lt;p&gt;.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a aplicar el mismo estilo a VARIOS selectores a la vez, separándolos con comas.</p>
          <p>El objetivo de hoy: escribir una sola regla que afecte a dos etiquetas distintas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin este truco, tendrías que repetir la misma propiedad en reglas separadas para cada selector — mucho código duplicado innecesario.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como enviar el mismo mensaje de WhatsApp a varios contactos a la vez, en vez de escribirlo uno por uno, repitiendo el mismo texto cada vez.
          </div>
          <p>Agrupar selectores hace tu CSS más corto, más fácil de mantener, y evita que olvides actualizar alguna copia duplicada.</p>

          <h4>3. Explicación 📖</h4>
          <p>Puedes escribir varios selectores separados por comas antes de las llaves: <code>selector1, selector2 { propiedad: valor; }</code>. CSS aplica exactamente el mismo bloque de estilos a TODOS los selectores listados.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>h1, p {
  text-align: right;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">h1, p</span>
            <span class="anatomy-explain">Dos selectores separados por coma — ambos reciben el mismo estilo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">text-align: right;</span>
            <span class="anatomy-explain">Se aplica tanto a TODOS los h1 como a TODOS los p de la página.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  h1, p { text-align: right; }
&lt;/style&gt;
&lt;h1&gt;Título&lt;/h1&gt;
&lt;p&gt;Párrafo&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;text-align:right;"><div style="font-size:1.4rem;font-weight:700;">Título</div><div>Párrafo</div></div>
          </div>
          <p>Ambos elementos, aunque son etiquetas distintas (h1 y p), quedan alineados a la derecha con una sola regla CSS.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">No hay límite de cuántos selectores puedes agrupar con comas — es común ver reglas con 5 o más selectores agrupados para aplicar un reset básico de estilos a toda una página.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>h1 p { text-align: right; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>h1, p { text-align: right; }</code></div>
          </div>
          <p>Sin la coma, "h1 p" significa algo completamente distinto: "todo p que esté DENTRO de un h1" (selector descendiente) — no "h1 Y p por separado".</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa selectores agrupados cuando varios elementos distintos comparten exactamente el mismo estilo.</li><li>No abuses de agrupar selectores muy distintos solo para ahorrar líneas — a veces es más claro separarlos.</li><li>Recuerda: coma = "y también"; espacio = "dentro de" (selector descendiente, próxima lección).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — todos los títulos en negrita</div>
            <pre><code>h1, h2, h3 { font-weight: bold; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — dos clases distintas, mismo color</div>
            <pre><code>.error, .alerta { color: red; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (mismo padding para todos los campos de un formulario)</div>
            <pre><code>input, textarea, select { padding: 8px; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes combinar selectores de etiqueta, clase e id todos juntos con comas? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — por ejemplo: h1, .destacado, #logo { color: blue; } es perfectamente válido, mezclando los tres tipos de selectores en una sola regla agrupada.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Alinea a la derecha (text-align: right) tanto el &lt;h1&gt; como el &lt;p&gt;.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los selectores separados por coma reciben el mismo bloque de estilos.</li><li>Ahorra código duplicado.</li><li>No confundir con espacio (selector descendiente), que significa algo distinto.</li><li>Se pueden mezclar etiquetas, clases e ids en el mismo grupo.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎯 En el próximo nivel aprenderás selectores descendientes: seleccionar algo DENTRO de otra cosa.</div>
        `,
                startCode: `<h1>Título</h1>
<p>Párrafo</p>
`,
                validation: [
                     {
                        type: "hasCssProperty",
                        selector: "h1", // Revisa el H1
                        property: "text-align",
                        value: "right",
                        errorHint: `El <code>h1</code> no está alineado a la derecha.`
                    },
                     {
                        type: "hasCssProperty",
                        selector: "p", // Revisa el P
                        property: "text-align",
                        value: "right",
                        errorHint: `El <code>p</code> no está alineado a la derecha.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Correcto! Agrupar selectores con comas (<code>selector1, selector2</code>) te ahorra escribir código repetido.</p>`,
                    errorHint: `Asegúrate de tener <code>h1, p { text-align: right; }</code> en tu <code>&lt;style&gt;</code>.`
                }
            },
            {
                id: 19,
                language: "css",
                title: "Nivel 19: Selectores Descendientes",
                instructionsQuick: `
          <p>Un espacio entre selectores significa "descendiente de": .noticia p selecciona p SOLO dentro de .noticia.</p>
          <pre><code>.noticia p {
  font-weight: bold;
}</code></pre>
          <p>⚠️ No confundir con la coma (selectores independientes).</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale font-weight: bold al párrafo que está dentro de .noticia (selector .noticia p).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender selectores descendientes: aplicar estilo a un elemento SOLO cuando está dentro de otro específico.</p>
          <p>El objetivo de hoy: estilizar un párrafo solo cuando está dentro de un div con cierta clase.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces quieres estilizar un párrafo de forma distinta según DÓNDE esté ubicado, no todos los párrafos de la página por igual.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como decir "solo los libros que están en el estante de la sala" en vez de "todos los libros de la casa" — el contexto (dónde están) es lo que decide cuáles se seleccionan.
          </div>
          <p>Es una de las herramientas más poderosas de CSS para estilizar contenido según su contexto, sin necesitar clases nuevas para cada caso.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un selector descendiente se escribe con un ESPACIO entre dos selectores: <code>.noticia p { ... }</code> significa "todo &lt;p&gt; que esté dentro de un elemento con class='noticia'", sin importar cuántos niveles de profundidad haya entre ellos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.noticia p {
  font-weight: bold;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">.noticia</span>
            <span class="anatomy-explain">El contenedor — un elemento con esta clase.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">(espacio)</span>
            <span class="anatomy-explain">El espacio significa "dentro de" — el elemento siguiente debe estar anidado dentro del primero.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">p</span>
            <span class="anatomy-explain">Solo los párrafos que estén DENTRO de .noticia reciben el estilo.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .noticia p { font-weight: bold; }
&lt;/style&gt;
&lt;div class="noticia"&gt;
  &lt;p&gt;Texto de la noticia&lt;/p&gt;
&lt;/div&gt;
&lt;p&gt;Otro texto&lt;/p&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><div style="font-weight:bold;">Texto de la noticia</div><div>Otro texto</div></div>
          </div>
          <p>El párrafo DENTRO del div.noticia aparece en negritas, pero el párrafo suelto fuera de ese div se queda con estilo normal — la ubicación determina si recibe el estilo.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El selector descendiente funciona sin importar cuántos niveles de anidación haya en medio — .noticia p también seleccionaría un p que esté dentro de un span, que esté dentro de .noticia.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.noticia, p { font-weight: bold; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.noticia p { font-weight: bold; }</code></div>
          </div>
          <p>Con coma, seleccionas AMBOS por separado (todo .noticia Y todo p). Sin coma, con solo espacio, seleccionas solo los p que estén DENTRO de .noticia. Son selectores completamente distintos.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa selectores descendientes para estilizar contenido según su contexto sin agregar clases nuevas.</li><li>No los anides demasiado profundo (3+ niveles) — se vuelve difícil de leer y mantener.</li><li>Recuerda: espacio = descendiente; coma = selectores independientes agrupados.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — enlaces solo dentro del nav</div>
            <pre><code>nav a { color: white; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — títulos solo dentro de tarjetas</div>
            <pre><code>.tarjeta h3 { color: darkblue; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (precio solo dentro de tarjetas de producto)</div>
            <pre><code>.producto .precio { font-weight: bold; color: green; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿".a .b" selecciona lo mismo que ".b .a"? Piénsalo antes de ver la respuesta...</summary>
            <p>No — el ORDEN importa. ".a .b" selecciona elementos con clase b que estén DENTRO de elementos con clase a. ".b .a" es exactamente lo contrario. Son selectores completamente diferentes.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale font-weight: bold al párrafo que está dentro de .noticia (selector .noticia p).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Un espacio entre selectores significa "descendiente de" (dentro de).</li><li>Funciona sin importar los niveles de anidación intermedios.</li><li>El orden de los selectores importa — no es lo mismo .a .b que .b .a.</li><li>Es distinto de la coma, que agrupa selectores independientes.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📐 En el último nivel básico de CSS aprenderás display: block vs inline.</div>
        `,
                startCode: `<div class="noticia">
  <p>Texto de la noticia</p>
</div>
<p>Otro texto</p>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: ".noticia p", // ¡Selector descendiente!
                        property: "font-weight",
                        value: "700", // bold
                        errorHint: `El párrafo dentro de <code>.noticia</code> no está en negrita.`
                    }
                    // Podríamos añadir otra regla para verificar que el OTRO <p> NO esté en negrita,
                    // pero nuestro Juez aún no soporta "validaciones negativas".
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! El selector descendiente (<code>ancestro descendiente</code>) es súper útil para aplicar estilos específicos sin afectar otras partes de la página.</p>`,
                    errorHint: `Usa el selector <code>.noticia p</code> en tu <code>&lt;style&gt;</code> para apuntar solo al párrafo interior.`
                }
            },
            {
                id: 20,
                language: "css",
                title: "Nivel 20: Display (Block vs Inline)",
                instructionsQuick: `
          <p>display: block ocupa todo el ancho con salto de línea; display: inline fluye sin cortar la línea.</p>
          <pre><code>a {
  display: block;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a las etiquetas &lt;a&gt; display: block. ¡Con esto terminas CSS Básico!</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender la propiedad display, y la diferencia fundamental entre elementos block e inline. Con esto terminas CSS Básico.</p>
          <p>El objetivo de hoy: cambiar el comportamiento de un elemento inline para que se comporte como bloque.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Ya viste en HTML que algunos elementos (como div) siempre empiezan en línea nueva, y otros (como a o span) no — eso es controlado por su display por defecto, y CSS te permite cambiarlo.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            display: block es como un párrafo en un libro, que siempre empieza en su propia línea. display: inline es como una palabra dentro de una oración, que fluye junto a las demás sin cortar la línea.
          </div>
          <p>Entender y controlar display es fundamental para maquetar cualquier diseño — es la propiedad que decide cómo fluye cada elemento respecto a los demás.</p>

          <h4>3. Explicación 📖</h4>
          <p>Cada etiqueta HTML tiene un display por defecto: div, p, h1 son block; a, span, img son inline. Con CSS puedes CAMBIAR ese comportamiento: <code>display: block;</code> fuerza a un elemento inline a comportarse como bloque (ocupa todo el ancho, salto de línea), y <code>display: inline;</code> hace lo contrario.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>a {
  display: block;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">a</span>
            <span class="anatomy-explain">Selector de etiqueta — normalmente los enlaces son inline por defecto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">display: block;</span>
            <span class="anatomy-explain">Fuerza a que ahora se comporten como bloque: ocupan todo el ancho y crean salto de línea.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  a { display: block; }
&lt;/style&gt;
&lt;a href="#"&gt;Enlace 1&lt;/a&gt;
&lt;a href="#"&gt;Enlace 2&lt;/a&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><div style="color:#2563eb;text-decoration:underline;">Enlace 1</div><div style="color:#2563eb;text-decoration:underline;">Enlace 2</div></div>
          </div>
          <p>Normalmente los enlaces &lt;a&gt; aparecerían uno junto al otro en la misma línea (inline) — pero con display: block, cada uno ahora ocupa su propia línea completa, como si fueran párrafos.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe un tercer valor muy usado, display: inline-block, que combina lo mejor de ambos: fluye en línea como inline, pero SÍ permite darle ancho y alto específicos, algo que un inline puro no permite.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>a { display: blocks; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>a { display: block; }</code></div>
          </div>
          <p>Los valores de propiedades CSS son palabras exactas predefinidas — "blocks" (con s) no es un valor válido, solo "block".</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Convierte enlaces en display: block cuando quieras que ocupen todo el ancho de un menú vertical, por ejemplo.</li><li>Usa inline-block cuando necesites que algo fluya en línea PERO también tenga ancho/alto definido.</li><li>Ten en cuenta que Flexbox y Grid (que verás en niveles intermedios) son formas más modernas y potentes de controlar el layout, más allá de block/inline básico.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — span forzado a comportarse como bloque</div>
            <pre><code>span { display: block; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — elementos de lista en línea (para un menú horizontal)</div>
            <pre><code>li { display: inline; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (menú de navegación vertical clickeable en toda su área)</div>
            <pre><code>nav a { display: block; padding: 10px; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Un elemento inline puede tener width y height definidos con CSS normal? Piénsalo antes de ver la respuesta...</summary>
            <p>No — los elementos inline puros IGNORAN width y height; solo toman el espacio de su contenido. Para poder definir ancho/alto necesitas cambiar su display a block o inline-block.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a las etiquetas &lt;a&gt; display: block. ¡Con esto terminas CSS Básico!</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>display: block ocupa todo el ancho y crea salto de línea.</li><li>display: inline fluye junto al contenido, sin salto de línea, e ignora width/height.</li><li>inline-block combina ambos comportamientos.</li><li>¡Has completado el módulo de CSS Básico! Los otros valores como flex y grid los aprenderás en CSS Intermedio.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">💪 En el siguiente nivel (CSS Intermedio) aprenderás Flexbox — la forma moderna de alinear elementos.</div>
        `,
                startCode: `<a href="#">Enlace 1</a>
<a href="#">Enlace 2</a>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: "a", // Apunta a todas las etiquetas <a>
                        property: "display",
                        value: "block",
                        errorHint: `Las etiquetas <code>&lt;a&gt;</code> no tienen 'display: block'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Perfecto! Entender <code>display: block</code> vs <code>display: inline</code> es crucial para maquetar páginas.</p>
                              <p>Hay otros valores como <code>inline-block</code> (mezcla de ambos) y los potentes <code>flex</code> y <code>grid</code> que aprenderás a continuación.</p>`,
                    errorHint: `Asegúrate de tener <code>a { display: block; }</code> en tu <code>&lt;style&gt;</code>.`
                }
            },
            {
                id: 41,
                language: "css",
                title: "Nivel 41: Flexbox Básico",
                instructionsQuick: `
          <p>display: flex convierte los hijos en una fila flexible. justify-content los alinea horizontalmente.</p>
          <pre><code>.contenedor {
  display: flex;
  justify-content: center;
}</code></pre>
          <p>⚠️ justify-content no funciona sin display: flex antes.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .contenedor display: flex y justify-content: center.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender Flexbox, la forma moderna y más usada de alinear elementos en CSS — empezando por centrar contenido.</p>
          <p>El objetivo de hoy: convertir un contenedor en flex y centrar su contenido.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Centrar elementos con el CSS "clásico" (margin, position) siempre fue complicado y poco intuitivo — Flexbox resolvió ese problema de raíz.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Piensa en Flexbox como una fila de sillas en un auditorio que se pueden reacomodar automáticamente: pídeles que se centren, se separen, o se peguen a un lado, y ellas se organizan solas sin que midas nada manualmente.
          </div>
          <p>Flexbox es, hoy en día, la herramienta más usada del mundo real para alinear elementos — casi cualquier sitio moderno lo usa en alguna parte.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>display: flex</code> convierte un contenedor en un "contexto flexible" — todos sus hijos directos se acomodan en una fila automáticamente. <code>justify-content</code> controla la alineación en el eje principal (horizontal, por defecto): center los centra, flex-start los pega al inicio, flex-end al final.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.contenedor {
  display: flex;
  justify-content: center;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">display: flex;</span>
            <span class="anatomy-explain">Activa Flexbox — los hijos directos ahora se acomodan en fila.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">justify-content: center;</span>
            <span class="anatomy-explain">Centra esos hijos horizontalmente dentro del contenedor.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .contenedor { display: flex; justify-content: center; }
&lt;/style&gt;
&lt;div class="contenedor"&gt;
  &lt;div&gt;1&lt;/div&gt;&lt;div&gt;2&lt;/div&gt;
&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="display:flex;justify-content:center;gap:8px;font-family:sans-serif;background:#eee;padding:10px;"><div style="background:white;padding:5px 10px;">1</div><div style="background:white;padding:5px 10px;">2</div></div>
          </div>
          <p>Las dos cajas, que normalmente se apilarían una debajo de otra (por ser divs), ahora están una junto a otra Y centradas horizontalmente — gracias a solo dos líneas de CSS.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Flexbox se estandarizó en 2017, después de casi una década de propuestas y cambios — antes de eso, centrar algo verticalmente en CSS era considerado casi una broma recurrente entre desarrolladores por lo complicado que era.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.contenedor { justify-content: center; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.contenedor { display: flex; justify-content: center; }</code></div>
          </div>
          <p>justify-content SOLO funciona si el contenedor ya tiene display: flex (o grid) — sin eso, la propiedad simplemente se ignora.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre agrega display: flex ANTES de usar justify-content o align-items — sin él, no hacen nada.</li><li>Usa Flexbox para layouts de una sola fila o columna; para cuadrículas complejas, usa Grid (próxima lección).</li><li>gap es una propiedad complementaria muy usada junto con flex, para separar los elementos sin usar márgenes.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — fila flexible básica</div>
            <pre><code>.fila { display: flex; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — contenido centrado</div>
            <pre><code>.centro { display: flex; justify-content: center; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (barra de navegación con logo a la izquierda y menú a la derecha)</div>
            <pre><code>.barra-nav { display: flex; justify-content: space-between; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿justify-content controla la alineación horizontal o vertical? Piénsalo antes de ver la respuesta...</summary>
            <p>Por defecto, horizontal — porque flex-direction por defecto es "row" (fila). Si cambias flex-direction a "column", justify-content pasa a controlar la alineación VERTICAL en su lugar (lo verás en la próxima lección).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .contenedor display: flex y justify-content: center.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>display: flex activa Flexbox en un contenedor.</li><li>justify-content alinea los hijos en el eje principal (horizontal por defecto).</li><li>Ambas propiedades trabajan juntas — justify-content no funciona sin display: flex.</li><li>Flexbox es la herramienta más usada para alinear elementos en la web moderna.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔄 En el próximo nivel controlarás la dirección y el segundo eje de Flexbox.</div>
        `,
                startCode: `<div class="contenedor">
  <div class="caja">1</div>
  <div class="caja">2</div>
</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".contenedor", property: "display", value: "flex" },
                    { type: "hasCssProperty", selector: ".contenedor", property: "justify-content", value: "center" }
                ],
                aiMentor: {
                    success: `<p>¡Bienvenido a Flexbox! Con estas dos líneas ya puedes centrar cualquier cosa.</p>`,
                    errorHint: `Necesitas <code>.contenedor { display: flex; justify-content: center; }</code>.`
                }
            },
            {
                id: 42,
                language: "css",
                title: "Nivel 42: Flexbox — Dirección y Alineación",
                instructionsQuick: `
          <p>flex-direction: column apila verticalmente. align-items alinea en el eje contrario a justify-content.</p>
          <pre><code>.contenedor {
  display: flex;
  flex-direction: column;
  align-items: center;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .contenedor display: flex, flex-direction: column y align-items: center.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a profundizar en Flexbox: flex-direction para cambiar la dirección, y align-items para el segundo eje.</p>
          <p>El objetivo de hoy: apilar elementos en columna y centrarlos también en ese eje.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces no quieres una fila horizontal, sino una columna vertical — y necesitas alinear en AMBOS ejes, no solo uno.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si justify-content es alinear sillas de izquierda a derecha en una fila, align-items es alinearlas de arriba a abajo — dos direcciones distintas, controladas por separado.
          </div>
          <p>Dominar ambos ejes de Flexbox te da control total para centrar CUALQUIER cosa, en cualquier dirección — el problema histórico de CSS finalmente resuelto.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>flex-direction: column</code> cambia el eje principal de horizontal a vertical — ahora los hijos se apilan de arriba a abajo. Cuando cambias la dirección, <code>align-items</code> pasa a controlar el eje CONTRARIO al de justify-content — por eso ambos, combinados, dan control total.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.contenedor {
  display: flex;
  flex-direction: column;
  align-items: center;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">flex-direction: column;</span>
            <span class="anatomy-explain">Cambia el eje principal a vertical — los hijos se apilan de arriba a abajo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">align-items: center;</span>
            <span class="anatomy-explain">Centra los hijos en el eje CONTRARIO (ahora horizontal, porque el principal es vertical).</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .contenedor { display: flex; flex-direction: column; align-items: center; }
&lt;/style&gt;
&lt;div class="contenedor"&gt;
  &lt;div&gt;1&lt;/div&gt;&lt;div&gt;2&lt;/div&gt;
&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;font-family:sans-serif;background:#eee;padding:10px;width:80px;"><div style="background:white;padding:5px 10px;">1</div><div style="background:white;padding:5px 10px;">2</div></div>
          </div>
          <p>Las cajas ahora se apilan verticalmente (una debajo de otra) en vez de en fila, y además quedan centradas horizontalmente dentro del contenedor.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe una forma abreviada, flex-flow, que combina flex-direction y flex-wrap en una sola propiedad — poco usada por principiantes, pero común en código profesional avanzado.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.contenedor { display: flex; align-items: center; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.contenedor { display: flex; flex-direction: column; align-items: center; }</code></div>
          </div>
          <p>Sin flex-direction: column, align-items centraría VERTICALMENTE (el eje contrario al horizontal por defecto) — el resultado sería distinto al esperado si tu intención era una columna centrada horizontalmente.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Recuerda: justify-content siempre controla el eje PRINCIPAL; align-items, el eje CONTRARIO.</li><li>flex-direction: column es muy común para tarjetas, formularios verticales y menús laterales.</li><li>Combina ambas propiedades para centrar perfectamente en las dos direcciones a la vez.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — apilar en columna</div>
            <pre><code>.columna { display: flex; flex-direction: column; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — centrado perfecto en ambos ejes</div>
            <pre><code>.centrado-total { display: flex; justify-content: center; align-items: center; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tarjeta con contenido centrado verticalmente)</div>
            <pre><code>.tarjeta { display: flex; flex-direction: column; align-items: center; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si usas justify-content: center Y align-items: center juntos, SIN cambiar flex-direction? Piénsalo antes de ver la respuesta...</summary>
            <p>Obtienes centrado perfecto en AMBAS direcciones (horizontal y vertical) — es, de hecho, el truco más famoso y usado de Flexbox para centrar cualquier cosa dentro de un contenedor, en cualquier dirección, sin trucos raros.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .contenedor display: flex, flex-direction: column y align-items: center.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>flex-direction: column cambia el eje principal a vertical.</li><li>align-items controla el eje CONTRARIO a justify-content.</li><li>Juntos dan control total sobre ambos ejes.</li><li>justify-content + align-items en center es el truco clásico para centrado perfecto.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔲 En el próximo nivel conocerás CSS Grid, para maquetados en cuadrícula.</div>
        `,
                startCode: `<div class="contenedor">
  <div class="caja">1</div>
  <div class="caja">2</div>
</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".contenedor", property: "display", value: "flex" },
                    { type: "hasCssProperty", selector: ".contenedor", property: "flex-direction", value: "column" },
                    { type: "hasCssProperty", selector: ".contenedor", property: "align-items", value: "center" }
                ],
                aiMentor: {
                    success: `<p>¡Excelente! Ya dominas los dos ejes de Flexbox: principal y transversal.</p>`,
                    errorHint: `Necesitas <code>display: flex; flex-direction: column; align-items: center;</code> en <code>.contenedor</code>.`
                }
            },
            {
                id: 43,
                language: "css",
                title: "Nivel 43: CSS Grid Básico",
                instructionsQuick: `
          <p>display: grid organiza en filas y columnas. gap define el espacio entre celdas.</p>
          <pre><code>.grid {
  display: grid;
  gap: 10px;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .grid display: grid y gap: 10px.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender CSS Grid, el sistema para organizar contenido en filas Y columnas al mismo tiempo — algo que Flexbox no hace bien.</p>
          <p>El objetivo de hoy: activar Grid en un contenedor y darle espacio entre celdas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Flexbox es genial para una sola dirección (fila o columna), pero para verdaderas cuadrículas (como una galería de fotos) necesitas algo más potente.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si Flexbox es como acomodar sillas en una sola fila, Grid es como acomodar mesas en un salón de eventos completo — filas Y columnas organizadas juntas, como una hoja de cálculo visual.
          </div>
          <p>Grid es ideal para layouts de página completa: galerías, dashboards, y cualquier diseño que necesite verdadera organización bidimensional.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>display: grid</code> activa el sistema de cuadrícula en un contenedor. <code>gap</code> define el espacio entre TODAS las celdas de la cuadrícula, tanto horizontal como verticalmente, en una sola propiedad.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.grid {
  display: grid;
  gap: 10px;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">display: grid;</span>
            <span class="anatomy-explain">Activa el sistema de cuadrícula para los hijos directos.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">gap: 10px;</span>
            <span class="anatomy-explain">Espacio entre cada celda de la cuadrícula, en todas direcciones.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .grid { display: grid; gap: 10px; grid-template-columns: 1fr 1fr 1fr; }
&lt;/style&gt;
&lt;div class="grid"&gt;
  &lt;div&gt;A&lt;/div&gt;&lt;div&gt;B&lt;/div&gt;&lt;div&gt;C&lt;/div&gt;
&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;font-family:sans-serif;background:#eee;padding:10px;"><div style="background:white;padding:8px;text-align:center;">A</div><div style="background:white;padding:8px;text-align:center;">B</div><div style="background:white;padding:8px;text-align:center;">C</div></div>
          </div>
          <p>Los tres elementos se organizan en columnas iguales, con espacio uniforme entre ellos — perfecto para galerías o tarjetas de producto.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">grid-template-columns (que verás pronto en profundidad) usa una unidad especial llamada "fr" (fracción) — 1fr 1fr 1fr crea tres columnas de ancho exactamente igual, sin necesitar calcular porcentajes manualmente.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.grid { gap: 10px; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.grid { display: grid; gap: 10px; }</code></div>
          </div>
          <p>Igual que con Flexbox, gap solo tiene efecto real dentro de un contenedor con display: grid (o flex) — sin eso, no hace nada visible.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa Grid para verdaderas cuadrículas de 2 dimensiones; usa Flexbox para una sola fila o columna.</li><li>gap es más limpio que usar margin en cada celda individual para separar contenido.</li><li>Combina Grid con grid-template-columns para definir exactamente cuántas columnas quieres.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — galería de fotos</div>
            <pre><code>.galeria { display: grid; gap: 5px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — panel de estadísticas</div>
            <pre><code>.dashboard { display: grid; gap: 20px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (catálogo de tienda en 2 columnas)</div>
            <pre><code>.productos { display: grid; gap: 15px; grid-template-columns: 1fr 1fr; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes usar Grid y Flexbox en la misma página, en contenedores distintos? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, sin ningún problema — es más, es extremadamente común combinar ambos: Grid para el layout general de la página, y Flexbox dentro de cada sección individual para alinear su contenido interno.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .grid display: grid y gap: 10px.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>display: grid activa el sistema de cuadrícula bidimensional.</li><li>gap define el espacio entre celdas, en ambas direcciones.</li><li>Grid es ideal para layouts de página completa; Flexbox para una sola dirección.</li><li>Ambos sistemas se pueden combinar en el mismo proyecto.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📍 En el próximo nivel aprenderás posicionamiento con position: relative y absolute.</div>
        `,
                startCode: `<div class="grid">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".grid", property: "display", value: "grid" },
                    { type: "hasCssProperty", selector: ".grid", property: "gap", value: "10px" }
                ],
                aiMentor: {
                    success: `<p>¡Así empieza CSS Grid! Es ideal para maquetados en cuadrícula, como galerías o dashboards.</p>`,
                    errorHint: `Necesitas <code>.grid { display: grid; gap: 10px; }</code>.`
                }
            },
            {
                id: 44,
                language: "css",
                title: "Nivel 44: Posicionamiento",
                instructionsQuick: `
          <p>position: relative en el padre crea un punto de referencia. position: absolute en el hijo lo saca del flujo y lo posiciona con precisión.</p>
          <pre><code>.padre { position: relative; }
.hijo { position: absolute; top: 0; }</code></pre>
          <p>⚠️ absolute necesita un padre con relative para funcionar como se espera.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .padre position: relative, y a .hijo position: absolute con top: 0.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 6 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender position: relative y absolute — el combo clásico para colocar elementos con precisión exacta, como insignias o tooltips.</p>
          <p>El objetivo de hoy: posicionar un elemento hijo de forma exacta dentro de su padre.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas colocar un elemento en un punto EXACTO (como una insignia de notificación en la esquina de un ícono), y ni Flexbox ni Grid están hechos para ese tipo de precisión.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            position: relative en el padre es como pegar una hoja en blanco en la pared, marcando ese punto como "el origen". position: absolute en el hijo es como pegar una nota adhesiva EXACTAMENTE a cierta distancia de esa esquina de la hoja — sin importar qué más haya en la pared.
          </div>
          <p>Es el mecanismo detrás de casi cualquier insignia de notificación, tooltip, o menú desplegable que hayas visto en apps reales.</p>

          <h4>3. Explicación 📖</h4>
          <p>Por defecto, todos los elementos tienen <code>position: static</code> (sin posicionamiento especial). <code>position: relative</code> en un elemento lo convierte en "punto de referencia" para sus hijos, SIN moverlo de su lugar normal. <code>position: absolute</code> en un hijo lo saca completamente del flujo normal, y lo posiciona respecto al padre relative más cercano, usando top/right/bottom/left.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.padre {
  position: relative;
}
.hijo {
  position: absolute;
  top: 0;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">position: relative;</span>
            <span class="anatomy-explain">En el padre — lo convierte en punto de referencia, sin moverlo.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">position: absolute;</span>
            <span class="anatomy-explain">En el hijo — lo saca del flujo normal, listo para posicionarse con precisión.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">top: 0;</span>
            <span class="anatomy-explain">Pega al hijo al borde SUPERIOR de su padre relative.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .padre { position: relative; width: 150px; height: 80px; background: #eee; }
  .hijo { position: absolute; top: 0; right: 0; background: red; color: white; padding: 3px 6px; }
&lt;/style&gt;
&lt;div class="padre"&gt;
  &lt;div class="hijo"&gt;3&lt;/div&gt;
&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="position:relative;width:150px;height:80px;background:#eee;font-family:sans-serif;"><div style="position:absolute;top:0;right:0;background:red;color:white;padding:3px 6px;font-size:0.75rem;">3</div></div>
          </div>
          <p>El "3" rojo queda pegado exactamente en la esquina superior derecha del contenedor gris — así es como funcionan las insignias de notificación en cualquier app.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">position: fixed es un pariente cercano de absolute, pero se posiciona respecto a toda la PANTALLA (no a un padre relative) y se queda fijo incluso al hacer scroll — así funcionan los botones flotantes de "volver arriba".</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.hijo { position: absolute; top: 0; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.padre { position: relative; }
.hijo { position: absolute; top: 0; }</code></div>
          </div>
          <p>Sin position: relative en el padre, el elemento absolute buscará el siguiente ancestro posicionado más cercano (que podría ser toda la página) — el resultado sería una posición inesperada, no relativa a donde tú querías.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre agrega position: relative al padre ANTES de usar absolute en el hijo.</li><li>Usa este combo para insignias, tooltips, y elementos flotantes pequeños — no para maquetar layouts completos (para eso, Flexbox o Grid).</li><li>position: fixed es distinto — se posiciona respecto a toda la pantalla, no a un padre.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — etiqueta "Nuevo" en tarjeta de producto</div>
            <pre><code>.tarjeta { position: relative; }
.etiqueta { position: absolute; top: 5px; left: 5px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — indicador de "en línea"</div>
            <pre><code>.avatar { position: relative; }
.punto-verde { position: absolute; bottom: 0; right: 0; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (botón de cerrar en una ventana modal)</div>
            <pre><code>.contenedor { position: relative; }
.boton-cerrar { position: absolute; top: 10px; right: 10px; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Un elemento con position: absolute sigue ocupando espacio en el flujo normal del documento? Piénsalo antes de ver la respuesta...</summary>
            <p>No — se saca COMPLETAMENTE del flujo normal, como si "flotara" por encima de todo lo demás. Los elementos que estarían debajo de él en el HTML se acomodan como si el elemento absolute no existiera en absoluto.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .padre position: relative, y a .hijo position: absolute con top: 0.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>position: relative en el padre lo convierte en punto de referencia, sin moverlo.</li><li>position: absolute en el hijo lo saca del flujo normal y lo posiciona con precisión.</li><li>Se usan top/right/bottom/left para definir la posición exacta.</li><li>El combo relative+absolute es la base de insignias, tooltips y elementos flotantes.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🖱️ En el próximo nivel darás retroalimentación visual con cursor: pointer.</div>
        `,
                startCode: `<div class="padre">
  <div class="hijo">Hijo</div>
</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".padre", property: "position", value: "relative" },
                    { type: "hasCssProperty", selector: ".hijo", property: "position", value: "absolute" },
                    { type: "hasCssProperty", selector: ".hijo", property: "top", value: "0px" }
                ],
                aiMentor: {
                    success: `<p>¡Perfecto! relative + absolute es el combo clásico para insignias, tooltips y elementos flotantes.</p>`,
                    errorHint: `Necesitas <code>.padre { position: relative; }</code> y <code>.hijo { position: absolute; top: 0; }</code>.`
                }
            },
            {
                id: 45,
                language: "css",
                title: "Nivel 45: Cursor Interactivo",
                instructionsQuick: `
          <p>cursor: pointer muestra la manita clickeable al pasar el mouse — señal visual de interactividad.</p>
          <pre><code>.boton {
  cursor: pointer;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .boton cursor: pointer.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender cursor: pointer, un pequeño detalle que mejora mucho la experiencia de usuario en elementos clickeables.</p>
          <p>El objetivo de hoy: darle a un elemento el cursor de "manita" al pasar el mouse.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Algunos elementos clickeables (como un div con onclick, o un enlace mal estilizado) no muestran ninguna señal visual de que se puede interactuar con ellos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como la diferencia entre una puerta con manija visible (obviamente se puede abrir) y una puerta sin ninguna manija visible (¿empujo? ¿jalo? ¿es una pared?) — cursor: pointer es la "manija visible" que le dice al usuario "esto se puede presionar".
          </div>
          <p>Es una señal universal reconocida por todos los usuarios de internet — sin ella, algunos elementos clickeables pasan desapercibidos.</p>

          <h4>3. Explicación 📖</h4>
          <p>La propiedad <code>cursor</code> cambia el ícono del mouse al pasar sobre un elemento. <code>pointer</code> es el valor que muestra la clásica "manita" — la misma que ves sobre cualquier enlace &lt;a&gt; por defecto.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.boton {
  cursor: pointer;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">cursor: pointer;</span>
            <span class="anatomy-explain">Cambia el ícono del mouse a una manita al pasar sobre este elemento.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .boton { cursor: pointer; background: #2563eb; color: white; padding: 8px 16px; display: inline-block; }
&lt;/style&gt;
&lt;a class="boton" href="#"&gt;Haz clic aquí&lt;/a&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><span style="cursor:pointer;background:#2563eb;color:white;padding:8px 16px;border-radius:4px;display:inline-block;">Haz clic aquí 👆</span></div>
          </div>
          <p>Al pasar el mouse sobre el botón (en un navegador real), el cursor cambia de flecha normal a una manita — una señal instantánea de que ahí se puede hacer clic.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">cursor acepta muchos más valores además de pointer: "wait" (reloj de espera), "not-allowed" (prohibido), "grab" (para arrastrar) — cada uno comunica una acción distinta disponible.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.boton { cursor: hand; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.boton { cursor: pointer; }</code></div>
          </div>
          <p>"hand" era un valor antiguo de versiones muy viejas de Internet Explorer, ya no válido — el valor estándar moderno correcto es "pointer".</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Agrega cursor: pointer a cualquier elemento clickeable que NO sea un &lt;a&gt; o &lt;button&gt; nativo (que ya lo traen por defecto).</li><li>No abuses de cursores especiales (grab, wait) sin una razón real — pueden confundir más que ayudar.</li><li>Combínalo con :hover (que verás en niveles avanzados) para dar aún más retroalimentación visual, como cambiar el color de fondo.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — tarjeta completa clickeable</div>
            <pre><code>.tarjeta-clickeable { cursor: pointer; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — ícono de cerrar ventana</div>
            <pre><code>.icono-cerrar { cursor: pointer; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (fila de tabla que abre detalles al hacer clic)</div>
            <pre><code>.fila-tabla { cursor: pointer; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿&lt;a&gt; y &lt;button&gt; ya tienen cursor: pointer por defecto, sin que tú lo agregues? Piénsalo antes de ver la respuesta...</summary>
            <p>&lt;a&gt; sí, por defecto. Pero sorprendentemente, &lt;button&gt; en algunos navegadores NO trae pointer automático — muchos desarrolladores lo agregan explícitamente a los botones por consistencia.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .boton cursor: pointer.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>cursor: pointer muestra la manita clickeable al pasar el mouse.</li><li>Es una señal visual universal de "esto es interactivo".</li><li>Útil especialmente en elementos que no son &lt;a&gt; o &lt;button&gt; nativos.</li><li>cursor acepta muchos otros valores para distintas señales (wait, grab, not-allowed).</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">⭕ En el próximo nivel redondearás esquinas con border-radius, para crear avatares circulares.</div>
        `,
                startCode: `<a class="boton" href="#">Haz clic aquí</a>`,
                validation: [
                    { type: "hasCssProperty", selector: ".boton", property: "cursor", value: "pointer" }
                ],
                aiMentor: {
                    success: `<p>¡Bien! Este pequeño detalle mejora mucho la experiencia de usuario. Normalmente se combina con <code>:hover</code> para cambiar colores al pasar el mouse.</p>`,
                    errorHint: `Necesitas <code>.boton { cursor: pointer; }</code>.`
                }
            },
            {
                id: 46,
                language: "css",
                title: "Nivel 46: Bordes Redondeados",
                instructionsQuick: `
          <p>border-radius redondea esquinas. Con 50% en un elemento cuadrado, se vuelve un círculo perfecto.</p>
          <pre><code>.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}</code></pre>
          <p>⚠️ Para un círculo real, width y height deben ser iguales.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .avatar border-radius: 50%.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender border-radius, para redondear esquinas — desde bordes suaves hasta círculos perfectos.</p>
          <p>El objetivo de hoy: convertir un cuadrado en un círculo perfecto.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Por defecto, todos los elementos HTML tienen esquinas 100% cuadradas — pero el diseño moderno usa mucho las esquinas suaves y los avatares circulares.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            border-radius es como lijar las esquinas filosas de una mesa de madera — entre más "lijes" (mayor el valor), más redondeada queda la esquina, hasta volverse un círculo completo.
          </div>
          <p>Los avatares circulares, botones con esquinas suaves, y tarjetas redondeadas son un estándar visual en casi cualquier app o sitio moderno.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>border-radius</code> redondea las 4 esquinas de un elemento. Un valor en píxeles (como 8px) da esquinas suavemente redondeadas. Un valor de <code>50%</code> en un elemento perfectamente cuadrado (mismo width y height) lo convierte en un círculo perfecto.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">width: 60px; height: 60px;</span>
            <span class="anatomy-explain">Ancho y alto IGUALES — necesario para que 50% forme un círculo perfecto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">border-radius: 50%;</span>
            <span class="anatomy-explain">Redondea las esquinas al máximo posible — con un cuadrado perfecto, resulta en un círculo.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .avatar { width: 60px; height: 60px; background: #2563eb; border-radius: 50%; }
&lt;/style&gt;
&lt;div class="avatar"&gt;&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="width:60px;height:60px;background:#2563eb;border-radius:50%;"></div>
          </div>
          <p>El cuadrado azul se convirtió en un círculo perfecto — exactamente el tipo de avatar que ves en cualquier red social o app de mensajería.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">border-radius puede tomar hasta 4 valores distintos, uno por esquina, en el orden superior-izquierda, superior-derecha, inferior-derecha, inferior-izquierda — permitiendo formas asimétricas interesantes, como una "gota" de agua.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.avatar { width: 60px; height: 40px; border-radius: 50%; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.avatar { width: 60px; height: 60px; border-radius: 50%; }</code></div>
          </div>
          <p>Si width y height NO son iguales, border-radius: 50% crea un ÓVALO, no un círculo perfecto — para un círculo real, ambas dimensiones deben coincidir exactamente.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Para círculos perfectos, siempre usa el mismo valor en width y height.</li><li>Usa valores pequeños en px (4px-12px) para esquinas suavemente redondeadas en botones y tarjetas.</li><li>50% es el valor específico para círculos/óvalos completos — valores menores solo redondean parcialmente.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — esquinas suaves en botón</div>
            <pre><code>.boton { border-radius: 6px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — avatar circular pequeño</div>
            <pre><code>.avatar { width: 40px; height: 40px; border-radius: 50%; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (tarjeta de producto con esquinas redondeadas)</div>
            <pre><code>.tarjeta-producto { border-radius: 12px; overflow: hidden; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿border-radius: 50% en un RECTÁNGULO (no cuadrado) crea un círculo? Piénsalo antes de ver la respuesta...</summary>
            <p>No — crea un ÓVALO/elipse, con la forma proporcional al rectángulo original. Para un círculo perfecto necesitas específicamente un cuadrado (width igual a height).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .avatar border-radius: 50%.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>border-radius redondea las esquinas de cualquier elemento.</li><li>Valores en px dan esquinas suaves; 50% en un cuadrado da un círculo perfecto.</li><li>Width y height deben ser iguales para lograr un círculo, no un óvalo.</li><li>Se pueden usar hasta 4 valores para redondear cada esquina distinto.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🌊 En el próximo nivel darás vida a tus elementos con transiciones suaves.</div>
        `,
                startCode: `<div class="avatar"></div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".avatar", property: "border-radius", value: "50%" }
                ],
                aiMentor: {
                    success: `<p>¡Así se hacen los avatares circulares que ves en cualquier app!</p>`,
                    errorHint: `Necesitas <code>.avatar { border-radius: 50%; }</code>.`
                }
            },
            {
                id: 47,
                language: "css",
                title: "Nivel 47: Transiciones",
                instructionsQuick: `
          <p>transition hace que los cambios de estilo (como en :hover) ocurran de forma suave y animada.</p>
          <pre><code>.caja {
  transition-duration: 0.3s;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .caja transition-duration: 0.3s.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender transition, para que los cambios de estilo ocurran de forma suave y animada, en vez de instantánea.</p>
          <p>El objetivo de hoy: darle a un elemento una duración de transición.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin transiciones, cualquier cambio de estilo (como al pasar el mouse) ocurre de golpe, instantáneo — se siente brusco y poco pulido.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es la diferencia entre encender una luz con un interruptor normal (instantáneo, de golpe) y uno regulable que se enciende gradualmente (suave, agradable a la vista).
          </div>
          <p>Las transiciones son el primer paso hacia interfaces que se sienten "vivas" y modernas — casi cualquier botón o tarjeta interactiva de calidad las usa.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>transition-duration</code> define cuánto tiempo tarda un cambio de propiedad CSS en completarse — en vez de cambiar instantáneamente, el navegador anima gradualmente el cambio durante ese tiempo. Se combina normalmente con estados como :hover (que verás pronto) para que el cambio se dispare al interactuar.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.caja {
  transition-duration: 0.3s;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">transition-duration: 0.3s;</span>
            <span class="anatomy-explain">Define que cualquier cambio de propiedad en este elemento tarde 0.3 segundos en completarse, de forma animada.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .caja { background: #2563eb; color: white; padding: 15px; transition-duration: 0.3s; }
&lt;/style&gt;
&lt;div class="caja"&gt;Pasa el mouse&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="background:#2563eb;color:white;padding:15px;font-family:sans-serif;display:inline-block;">Pasa el mouse (anímalo tú al pasar el mouse en el navegador real)</div>
          </div>
          <p>Por sí sola, esta propiedad no se ve diferente en una captura estática — su efecto se nota en MOVIMIENTO, cuando algo más (como :hover) cambia una propiedad y la transición la suaviza.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">transition es en realidad un atajo (shorthand) que combina 4 propiedades: qué propiedad animar, cuánto dura, qué "curva" de aceleración usar, y si hay retraso — transition-duration es solo una pieza de ese sistema completo.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.caja { transition-duration: 300; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.caja { transition-duration: 0.3s; }</code></div>
          </div>
          <p>Como con casi toda medida en CSS, falta la unidad — puede ser "s" (segundos) o "ms" (milisegundos), pero siempre debe llevar una.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa duraciones cortas (0.2s - 0.4s) para que las transiciones se sientan responsivas, no lentas.</li><li>Combina transition con :hover para crear efectos interactivos suaves.</li><li>No apliques transiciones a TODO indiscriminadamente — puede hacer la interfaz sentirse lenta.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — transición rápida en botón</div>
            <pre><code>.boton { transition-duration: 0.2s; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — transición más lenta y notoria</div>
            <pre><code>.tarjeta { transition-duration: 0.5s; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (transición sutil en enlaces de menú)</div>
            <pre><code>.enlace-nav { transition-duration: 0.15s; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿transition-duration por sí sola hace que algo se mueva o cambie automáticamente? Piénsalo antes de ver la respuesta...</summary>
            <p>No — transition-duration solo define CUÁNTO TARDA un cambio en completarse, si es que ocurre un cambio. Necesitas algo más (como :hover cambiando una propiedad) para que realmente haya una transición visible.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .caja transition-duration: 0.3s.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>transition-duration hace que los cambios de propiedad sean animados, no instantáneos.</li><li>Se mide en segundos (s) o milisegundos (ms).</li><li>Por sí sola no anima nada — necesita un disparador, como :hover.</li><li>Duraciones cortas (0.2-0.4s) suelen sentirse mejor que las largas.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">👻 En el próximo nivel controlarás la transparencia con opacity.</div>
        `,
                startCode: `<div class="caja">Pasa el mouse</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".caja", property: "transition-duration", value: "0.3s" }
                ],
                aiMentor: {
                    success: `<p>¡Las transiciones son el primer paso hacia interfaces que se sienten vivas!</p>`,
                    errorHint: `Necesitas <code>.caja { transition-duration: 0.3s; }</code>.`
                }
            },
            {
                id: 48,
                language: "css",
                title: "Nivel 48: Opacidad",
                instructionsQuick: `
          <p>opacity controla la transparencia, de 0 (invisible) a 1 (totalmente visible).</p>
          <pre><code>.tenue {
  opacity: 0.5;
}</code></pre>
          <p>⚠️ Es un número decimal (0.5), no un porcentaje.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a .tenue opacity: 0.5.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 3 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender opacity, para controlar qué tan transparente es un elemento.</p>
          <p>El objetivo de hoy: hacer un elemento semi-transparente.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces necesitas que un elemento se vea "apagado" o tenue — como un botón deshabilitado, o una imagen de fondo sutil detrás de texto.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            opacity es como un vidrio esmerilado: en 1 (100%) ves perfectamente claro; en 0 es como vidrio completamente opaco/invisible; y en algo como 0.5, ves "a través", pero tenue.
          </div>
          <p>Es la forma estándar de indicar visualmente que algo está deshabilitado, inactivo, o es puramente decorativo de fondo.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>opacity</code> acepta valores de 0 (completamente invisible) a 1 (completamente visible/normal). Valores intermedios como 0.5 hacen que el elemento (incluyendo TODO su contenido) se vea semi-transparente.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>.tenue {
  opacity: 0.5;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">opacity: 0.5;</span>
            <span class="anatomy-explain">50% de opacidad — el elemento se ve a la mitad de su intensidad normal.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  .tenue { opacity: 0.5; background: #2563eb; color: white; padding: 15px; }
&lt;/style&gt;
&lt;div class="tenue"&gt;Texto semi-transparente&lt;/div&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="opacity:0.5;background:#2563eb;color:white;padding:15px;font-family:sans-serif;display:inline-block;">Texto semi-transparente</div>
          </div>
          <p>El bloque azul se ve notablemente más tenue de lo normal — tanto el fondo como el texto se vuelven semi-transparentes juntos, como una unidad.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">opacity afecta a TODO el elemento como conjunto (fondo, texto, bordes, todo junto) — si solo quisieras que el FONDO fuera transparente pero el texto sólido, necesitarías usar rgba() en el color en vez de opacity, una técnica más avanzada.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>.tenue { opacity: 50%; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>.tenue { opacity: 0.5; }</code></div>
          </div>
          <p>A diferencia de otras propiedades, opacity NO usa porcentaje con el símbolo % — usa un número decimal entre 0 y 1.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa opacity para indicar elementos deshabilitados o inactivos (usualmente junto con cursor: not-allowed).</li><li>Recuerda que afecta TODO el elemento junto, incluyendo su contenido de texto.</li><li>Para transparencias solo en el fondo (dejando el texto sólido), investiga rgba() más adelante.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — botón deshabilitado</div>
            <pre><code>.deshabilitado { opacity: 0.4; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — imagen de fondo muy sutil</div>
            <pre><code>.fondo-decorativo { opacity: 0.15; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (producto agotado en una tienda en línea)</div>
            <pre><code>.producto-agotado { opacity: 0.5; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿opacity: 0 hace que un elemento desaparezca completamente, igual que display: none? Piénsalo antes de ver la respuesta...</summary>
            <p>No exactamente — opacity: 0 lo vuelve invisible visualmente, pero SIGUE ocupando su espacio en la página, y sigue siendo clickeable en algunos casos. display: none, en cambio, lo elimina por completo del flujo visual, como si no existiera.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a .tenue opacity: 0.5.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>opacity controla la transparencia, de 0 (invisible) a 1 (normal).</li><li>Se usa como número decimal, NO como porcentaje.</li><li>Afecta a TODO el elemento como conjunto.</li><li>opacity: 0 sigue ocupando espacio, a diferencia de display: none.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔢 En el próximo nivel seleccionarás elementos por su posición con nth-child.</div>
        `,
                startCode: `<div class="tenue">Texto semi-transparente</div>`,
                validation: [
                    { type: "hasCssProperty", selector: ".tenue", property: "opacity", value: "0.5" }
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! opacity se usa mucho para elementos deshabilitados o superposiciones.</p>`,
                    errorHint: `Necesitas <code>.tenue { opacity: 0.5; }</code>.`
                }
            },
            {
                id: 49,
                language: "css",
                title: "Nivel 49: Selector nth-child",
                instructionsQuick: `
          <p>:nth-child(n) selecciona un elemento según su posición entre sus hermanos.</p>
          <pre><code>li:nth-child(2) {
  color: blue;
}</code></pre>
          <p>⚠️ El número va sin comillas.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale color: blue específicamente al segundo &lt;li&gt; de la lista, usando li:nth-child(2).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender :nth-child(), para seleccionar un elemento según su POSICIÓN entre sus hermanos, sin necesitar agregarle una clase.</p>
          <p>El objetivo de hoy: estilizar específicamente el segundo elemento de una lista.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces quieres estilizar "el tercer elemento" o "cada elemento par" de una lista, sin tener que agregar clases manualmente a cada uno.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como decir "la tercera persona en la fila" en vez de darle a esa persona un gafete con su nombre — el CSS los cuenta automáticamente por su posición, sin que tú tengas que marcarlos uno por uno.
          </div>
          <p>Ahorra tener que agregar clases extra en tu HTML solo para diferenciar elementos por posición — CSS ya sabe contarlos solo.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>:nth-child(n)</code> selecciona el elemento que ocupa la posición "n" entre sus hermanos del mismo tipo. <code>:nth-child(2)</code> selecciona específicamente el SEGUNDO hijo. También acepta fórmulas como "2n" (todos los pares) o "odd"/"even" como atajos.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>li:nth-child(2) {
  color: blue;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">li</span>
            <span class="anatomy-explain">El tipo de elemento a seleccionar.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">:nth-child(2)</span>
            <span class="anatomy-explain">Solo el que ocupa la posición 2 entre sus hermanos.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  li:nth-child(2) { color: blue; font-weight: bold; }
&lt;/style&gt;
&lt;ul&gt;
  &lt;li&gt;Primero&lt;/li&gt;&lt;li&gt;Segundo&lt;/li&gt;&lt;li&gt;Tercero&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <ul style="font-family:sans-serif;margin-left:1.2rem;"><li>Primero</li><li style="color:blue;font-weight:bold;">Segundo</li><li>Tercero</li></ul>
          </div>
          <p>Solo "Segundo" aparece en azul y negritas — los otros dos elementos de la misma lista quedan sin cambios, aunque ninguno tiene una clase especial.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">:nth-child(odd) y :nth-child(even) son atajos muy usados para "zebra striping" — alternar colores de fondo en filas de tabla para hacerlas más fáciles de leer, una técnica común en tablas de datos reales.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>li:nth-child("2") { color: blue; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>li:nth-child(2) { color: blue; }</code></div>
          </div>
          <p>El número dentro de nth-child() va SIN comillas — es una fórmula/posición, no un texto.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa nth-child cuando el patrón sea puramente por posición — si necesitas marcar un elemento específico sin importar su posición, mejor usa una clase.</li><li>odd y even son más legibles que 2n y 2n+1 para alternar filas.</li><li>Recuerda que cuenta TODOS los hermanos, no solo los de su mismo tipo, salvo que uses nth-of-type (una variante más específica).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — filas alternas en tabla</div>
            <pre><code>tr:nth-child(odd) { background: #f5f5f5; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — primer elemento en negritas</div>
            <pre><code>li:nth-child(1) { font-weight: bold; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (quitar margen cada 3 productos en una cuadrícula)</div>
            <pre><code>.producto:nth-child(3n) { margin-right: 0; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿:nth-child(1) es lo mismo que :first-child? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, son equivalentes — :first-child es solo un atajo más legible para :nth-child(1). De la misma forma, :last-child es un atajo para seleccionar el último hijo, sin importar cuántos haya.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale color: blue específicamente al segundo &lt;li&gt; de la lista, usando li:nth-child(2).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>:nth-child(n) selecciona un elemento por su posición entre sus hermanos.</li><li>Acepta números específicos, fórmulas (2n), o atajos (odd, even).</li><li>Muy usado para alternar colores en filas de tabla.</li><li>:first-child y :last-child son atajos comunes relacionados.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🏷️ En el último nivel intermedio de CSS usarás selectores de atributo.</div>
        `,
                startCode: `<ul>
  <li>Primero</li>
  <li>Segundo</li>
  <li>Tercero</li>
</ul>`,
                validation: [
                    { type: "hasCssProperty", selector: "li:nth-child(2)", property: "color", value: "rgb(0, 0, 255)" }
                ],
                aiMentor: {
                    success: `<p>¡Excelente! nth-child evita agregar clases innecesarias solo para estilizar por posición.</p>`,
                    errorHint: `Necesitas <code>li:nth-child(2) { color: blue; }</code>.`
                }
            },
            {
                id: 50,
                language: "css",
                title: "Nivel 50: Selector de Atributo",
                instructionsQuick: `
          <p>Los selectores de atributo apuntan a elementos según un atributo específico, sin necesitar clases.</p>
          <pre><code>input[type="text"] {
  border: 2px solid gray;
}</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Dale a input[type="text"] un border de 2px solid gray (esto NO debe afectar al input de tipo email). ¡Con esto terminas CSS Intermedio!</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender selectores de atributo, para apuntar a elementos según un atributo HTML específico, sin necesitar clases. Con esto terminas CSS Intermedio.</p>
          <p>El objetivo de hoy: estilizar solo los inputs de un tipo específico.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>A veces tienes varios &lt;input&gt; de distintos tipos (text, email, checkbox) y quieres estilizar solo uno de esos tipos, sin agregar una clase a cada uno.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como decir "todas las cajas que digan FRÁGIL en la etiqueta" en vez de "la caja 1, la caja 5 y la caja 8" — seleccionas por una característica que ya existe (el atributo), no por una marca extra que tendrías que agregar tú.
          </div>
          <p>Ahorra agregar clases redundantes cuando el HTML ya tiene la información que necesitas (como el atributo type) para diferenciar elementos.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un selector de atributo se escribe entre corchetes: <code>input[type="text"]</code> selecciona SOLO los &lt;input&gt; cuyo atributo type valga exactamente "text" — ignorando los de type="email", type="checkbox", etc.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>input[type="text"] {
  border: 2px solid gray;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">input</span>
            <span class="anatomy-explain">El tipo de etiqueta base a seleccionar.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">[type="text"]</span>
            <span class="anatomy-explain">El filtro: solo aquellos cuyo atributo type valga exactamente "text".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;style&gt;
  input[type="text"] { border: 2px solid gray; }
&lt;/style&gt;
&lt;input type="text" placeholder="Texto"&gt;
&lt;input type="email" placeholder="Correo"&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><input type="text" placeholder="Texto" disabled style="border:2px solid gray;padding:0.2rem;margin-right:0.4rem;"><input type="email" placeholder="Correo" disabled style="border:1px solid #ccc;padding:0.2rem;"></div>
          </div>
          <p>Solo el input de type="text" recibe el borde grueso gris — el de type="email", aunque es la misma etiqueta &lt;input&gt;, se queda con su borde normal por defecto.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Los selectores de atributo tienen variantes avanzadas: [href^="https"] selecciona enlaces que EMPIEZAN con "https", y [src$=".png"] selecciona imágenes que TERMINAN en ".png" — muy útiles para casos específicos sin JavaScript.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>input[type=text] { border: 2px solid gray; }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>input[type="text"] { border: 2px solid gray; }</code></div>
          </div>
          <p>Aunque algunos navegadores lo perdonan, el valor dentro de los corchetes debería llevar comillas — es una buena práctica constante en CSS, igual que en HTML.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa selectores de atributo cuando el HTML ya distingue elementos por un atributo existente (como type), sin necesitar clases extra.</li><li>Combínalos con selectores de etiqueta para mayor precisión: input[type="text"] es mejor que solo [type="text"] si aplica a otras etiquetas también.</li><li>Para casos avanzados, explora ^= (empieza con), $= (termina con), y *= (contiene).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — estilo solo para checkboxes</div>
            <pre><code>input[type="checkbox"] { margin-right: 5px; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — enlaces que abren en pestaña nueva</div>
            <pre><code>a[target="_blank"] { color: purple; }</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (marcar campos obligatorios de un formulario)</div>
            <pre><code>input[required] { border-left: 3px solid red; }</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes seleccionar un elemento que simplemente TENGA un atributo, sin importar su valor? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — [required] sin especificar valor selecciona cualquier elemento que tenga ese atributo presente, sin importar qué valor tenga (o incluso si no tiene valor, como los atributos booleanos que ya conoces de HTML).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Dale a input[type="text"] un border de 2px solid gray (esto NO debe afectar al input de tipo email). ¡Con esto terminas CSS Intermedio!</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los selectores de atributo usan corchetes: [atributo="valor"].</li><li>Permiten seleccionar sin necesitar clases extra, usando atributos HTML existentes.</li><li>Tienen variantes avanzadas: ^= (empieza con), $= (termina con), *= (contiene).</li><li>¡Completaste CSS Intermedio! Ya dominas Flexbox, Grid, posicionamiento y selectores avanzados.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">⚡ ¡Termina CSS! El siguiente gran paso es JavaScript — donde tu página empezará a REACCIONAR de verdad.</div>
        `,
                startCode: `<input type="text" placeholder="Texto">
<input type="email" placeholder="Correo">`,
                validation: [
                    { type: "hasCssProperty", selector: 'input[type="text"]', property: "border-top-width", value: "2px" },
                    { type: "hasCssProperty", selector: 'input[type="text"]', property: "border-top-style", value: "solid" },
                    { type: "hasCssProperty", selector: 'input[type="text"]', property: "border-top-color", value: "rgb(128,128,128)" }
                ],
                aiMentor: {
                    success: `<p>🎉 ¡Felicidades! Completaste CSS Intermedio: Flexbox, Grid, posicionamiento y selectores avanzados. Ya tienes las herramientas para maquetar cualquier interfaz.</p>`,
                    errorHint: `Necesitas <code>input[type="text"] { border: 2px solid gray; }</code> (esto NO debe afectar al input de tipo email).`
                }
            }
        ]
    } // Fin del módulo CSS
//////// javaScript básico - pendiente de agregar más lecciones ////////
, // <-- No olvides esta coma!

    "javascript": {
        title: "JavaScript",
        dependsOn: "css", // Depende de CSS
        lessons: [
            // --- ¡NUEVA LECCIÓN 21! ---
            {
                id: 21,
                language: "javascript",
                title: "Nivel 21: Tu Primer Script",
                instructionsQuick: `
          <p>El código JavaScript va dentro de &lt;script&gt;. console.log() imprime mensajes en la consola del navegador (F12).</p>
          <pre><code>&lt;script&gt;
  console.log("Code Zone JS");
&lt;/script&gt;</code></pre>
          <p>⚠️ El texto siempre va entre comillas.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe console.log("Code Zone JS"); dentro del &lt;script&gt;.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a escribir tu primer código JavaScript real, dentro de la etiqueta &lt;script&gt;, y a usar console.log para ver resultados.</p>
          <p>El objetivo de hoy: imprimir tu primer mensaje en la consola del navegador.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>HTML estructura y CSS decora, pero ninguno de los dos puede REACCIONAR ni tomar decisiones — para eso existe JavaScript, el lenguaje de programación real de la web.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si HTML es el esqueleto y CSS la ropa, JavaScript es el sistema nervioso — es lo que hace que las cosas se MUEVAN, reaccionen y piensen.
          </div>
          <p>JavaScript es el único lenguaje de programación que corre nativamente en TODOS los navegadores del mundo, sin excepción — es la base de la web interactiva.</p>

          <h4>3. Explicación 📖</h4>
          <p>El código JavaScript va dentro de la etiqueta &lt;script&gt;, en cualquier parte del HTML (usualmente antes de cerrar &lt;/body&gt;). <code>console.log()</code> es la forma más básica de "imprimir" un mensaje — no lo ves en la página, sino en la <strong>consola del navegador</strong> (se abre con F12).</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>&lt;script&gt;
  console.log("Code Zone JS");
&lt;/script&gt;</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;script&gt;</span>
            <span class="anatomy-explain">Abre el bloque de código JavaScript.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">console.log("...")</span>
            <span class="anatomy-explain">Imprime el texto entre paréntesis en la consola del navegador.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">&lt;/script&gt;</span>
            <span class="anatomy-explain">Cierra el bloque de JavaScript.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  console.log("Code Zone JS");
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Code Zone JS</div>
          </div>
          <p>Este mensaje NO aparece en la página visual — aparece en la consola del navegador (F12 → pestaña Console), la herramienta que todo programador usa constantemente para revisar su código.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">console.log() no solo imprime texto — también puede mostrar números, objetos completos, arrays, e incluso darles formato con colores usando trucos especiales. Es una de las herramientas de depuración (debugging) más usadas del mundo.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>console.log(Code Zone JS);</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>console.log("Code Zone JS");</code></div>
          </div>
          <p>El texto debe ir entre comillas — sin ellas, JavaScript intenta interpretar "Code", "Zone" y "JS" como código real (variables), no como texto, y da un error.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa console.log() constantemente mientras aprendes, para verificar qué está pasando en tu código.</li><li>Las comillas pueden ser dobles o simples ('...' o "..."), pero sé consistente.</li><li>Antes de publicar un proyecto real, es buena práctica quitar los console.log de prueba que ya no necesites.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — mensaje simple</div>
            <pre><code>console.log("Hola");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — también funciona con números</div>
            <pre><code>console.log(42);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (confirmar que algo funcionó)</div>
            <pre><code>console.log("La app cargó correctamente");</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes usar console.log() varias veces en el mismo script? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, sin límite — cada console.log() imprime su propia línea en la consola, en el orden en que aparecen en tu código. Es común usar varios para ir revisando el progreso de tu programa paso a paso.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Escribe console.log("Code Zone JS"); dentro del &lt;script&gt;.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>El código JavaScript va dentro de &lt;script&gt;.</li><li>console.log() imprime mensajes en la consola del navegador (F12), no en la página visual.</li><li>El texto siempre va entre comillas.</li><li>Es la herramienta más básica para revisar qué hace tu código.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📦 En el próximo nivel aprenderás variables, para guardar información.</div>
        `,
                startCode: `<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body>
  <p>Revisa la consola (F12)</p>

  <script>
    
  </script>

</body>
</html>
`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Code Zone JS"
                },
                aiMentor: {
                    success: `<p>¡Perfecto! Ejecutaste tu primer código JavaScript.</p>`,
                    errorHint: `Asegúrate de escribir <code>console.log("Code Zone JS");</code> dentro de la etiqueta &lt;script&gt;.`
                }
            },
            {
                id: 22,
                language: "javascript",
                title: "Nivel 22: Variables",
                instructionsQuick: `
          <p>let crea una variable para guardar un valor. Para usarla después, escribes su nombre SIN comillas.</p>
          <pre><code>let mensaje = "Aprendiendo JS";
console.log(mensaje);</code></pre>
          <p>⚠️ No pongas comillas al nombre de la variable cuando la usas.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una variable llamada mensaje con el valor "Aprendiendo JS", e imprímela en la consola.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender las variables, la forma de GUARDAR información en la memoria para usarla después.</p>
          <p>El objetivo de hoy: crear tu primera variable e imprimir su valor.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin variables, cada dato tendría que escribirse literalmente cada vez que lo necesitas — no podrías guardar el nombre de un usuario, un contador, ni ningún dato que cambie.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Una variable es como una caja etiquetada donde guardas algo — le pones un nombre a la caja ("mensaje"), guardas algo adentro ("Aprendiendo JS"), y después puedes abrir esa caja usando su nombre cuando quieras.
          </div>
          <p>Las variables son el concepto más fundamental de CUALQUIER lenguaje de programación — todo lo demás se construye sobre esta idea de "guardar y reutilizar datos".</p>

          <h4>3. Explicación 📖</h4>
          <p>Para crear una variable usas la palabra <code>let</code> (o <code>const</code> si nunca va a cambiar), seguida de un nombre que tú eliges, el signo igual, y el valor. Después puedes usar ese nombre en cualquier parte del código para acceder al valor guardado.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let mensaje = "Aprendiendo JS";
console.log(mensaje);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">let</span>
            <span class="anatomy-explain">Declara una nueva variable — su valor podrá cambiar después.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">mensaje</span>
            <span class="anatomy-explain">El nombre que TÚ eliges para esta variable.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">= "Aprendiendo JS"</span>
            <span class="anatomy-explain">Asigna el valor inicial a la variable.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">console.log(mensaje)</span>
            <span class="anatomy-explain">Imprime el VALOR guardado en la variable — nota que no lleva comillas, porque es el nombre de la variable, no texto.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let mensaje = "Aprendiendo JS";
  console.log(mensaje);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Aprendiendo JS</div>
          </div>
          <p>Aunque escribiste console.log(mensaje) SIN comillas, la consola imprime el VALOR que guardaste dentro — "Aprendiendo JS" — porque mensaje es el nombre de la variable, no texto literal.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Antes de 2015, JavaScript solo tenía "var" para crear variables — let y const se agregaron después para corregir varios problemas confusos de var, y hoy son la forma recomendada y estándar de escribir JavaScript moderno.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>console.log("mensaje");</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>console.log(mensaje);</code></div>
          </div>
          <p>Poner comillas alrededor de "mensaje" en el console.log hace que imprima literalmente la palabra "mensaje", en vez del VALOR guardado en la variable — un error muy común al empezar.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul>
            <li>Usa nombres de variable descriptivos: "nombreUsuario" es mejor que "x" o "a1".</li>
            <li>Usa let para valores que van a cambiar, y const para valores que nunca cambiarán.</li>
            <li>Nunca pongas comillas alrededor del nombre de una variable cuando la estás USANDO (solo cuando defines texto literal).</li>
          </ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card"><div class="example-num">Ejemplo 1 — guardar un nombre</div><pre><code>let nombre = "Ana";
console.log(nombre);</code></pre></div>
          <div class="example-card"><div class="example-num">Ejemplo 2 — guardar un número</div><pre><code>let edad = 25;
console.log(edad);</code></pre></div>
          <div class="example-card"><div class="example-num">Ejemplo 3 — uso real (combinar texto con una variable)</div><pre><code>let ciudad = "CDMX";
console.log("Vivo en " + ciudad);</code></pre></div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes cambiar el valor de una variable creada con let después de declararla? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — eso es exactamente para lo que sirve let: mensaje = "Nuevo valor"; (sin volver a escribir let) cambia el contenido de la caja, reemplazando lo que había antes. const, en cambio, NO permite reasignar su valor una vez definido.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una variable llamada mensaje con el valor "Aprendiendo JS", e imprímela en la consola.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul>
            <li>let declara una variable cuyo valor puede cambiar.</li>
            <li>Le das un nombre y le asignas un valor con el signo igual.</li>
            <li>Para USAR la variable, escribes su nombre SIN comillas.</li>
            <li>const es para valores que nunca cambiarán.</li>
          </ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔢 En el próximo nivel aprenderás los distintos tipos de datos que existen en JavaScript.</div>
        `,
                startCode: `<!DOCTYPE html>
<html>
<body>
  <p>Revisa la consola (F12)</p>
  <script>
    // Tu código aquí

    
    // Imprime la variable aquí
    
  </script>
</body>
</html>
`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Aprendiendo JS"
                },
                aiMentor: {
                    success: `<p>¡Excelente! Has declarado y usado tu primera variable.</p>
                              <p>Recuerda: usa <code>const</code> por defecto, y solo usa <code>let</code> si sabes que el valor necesitará cambiar.</p>`,
                    errorHint: `Asegúrate de tener <code>let mensaje = "Aprendiendo JS";</code> y luego <code>console.log(mensaje);</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 22
            {
                id: 23,
                language: "javascript",
                title: "Nivel 23: Tipos de Datos",
                instructionsQuick: `
          <p>Los 3 tipos básicos: string (texto), number (números), boolean (true/false). typeof revela el tipo de un valor.</p>
          <pre><code>let activo = true;
console.log(typeof activo);</code></pre>
          <p>⚠️ No pongas comillas a números ni a true/false.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una variable booleana llamada activo con valor true, e imprime su typeof.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender los tipos de datos básicos de JavaScript: texto (string), número (number) y verdadero/falso (boolean).</p>
          <p>El objetivo de hoy: usar typeof para descubrir el tipo de un valor.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>JavaScript necesita distinguir entre distintos tipos de información — no puedes "sumar" dos palabras como sumas dos números, por ejemplo.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como diferenciar entre una caja con ropa, una con comida y una con herramientas — todas son cajas, pero tratas su contenido de forma completamente distinta según qué tipo de cosa sea.
          </div>
          <p>Entender los tipos de datos evita errores comunes de principiante y es la base para escribir lógica correcta más adelante.</p>

          <h4>3. Explicación 📖</h4>
          <p>Los 3 tipos básicos son: <strong>string</strong> (texto, siempre entre comillas: "hola"), <strong>number</strong> (números, sin comillas: 42), y <strong>boolean</strong> (solo puede ser true o false). <code>typeof</code> es un operador especial que te dice qué tipo es un valor.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let activo = true;
console.log(typeof activo);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">let activo = true;</span>
            <span class="anatomy-explain">Crea una variable con un valor booleano (true o false).</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">typeof activo</span>
            <span class="anatomy-explain">Devuelve el tipo del valor guardado, como texto: "boolean".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let activo = true;
  console.log(typeof activo);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; boolean</div>
          </div>
          <p>typeof examina el valor guardado en "activo" (true) y responde con el nombre de su tipo: "boolean" — así puedes verificar programáticamente qué tipo de dato tienes.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">JavaScript es un lenguaje de "tipado dinámico" — la MISMA variable puede cambiar de tipo durante la ejecución (por ejemplo, de number a string), algo que otros lenguajes de programación no permiten tan libremente.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>let activo = "true";</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>let activo = true;</code></div>
          </div>
          <p>Poner comillas alrededor de true lo convierte en un STRING (la palabra "true" como texto), no en un boolean real — typeof devolvería "string", no "boolean".</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa comillas SOLO para texto (strings) — nunca para números ni booleans.</li><li>true y false van siempre en minúsculas, sin comillas.</li><li>Usa typeof cuando tengas dudas sobre qué tipo de dato estás manejando, especialmente al depurar errores.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — resultado: string</div>
            <pre><code>console.log(typeof "hola");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — resultado: number</div>
            <pre><code>console.log(typeof 42);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (verificar estado de disponibilidad de un producto)</div>
            <pre><code>let disponible = false;
console.log(typeof disponible);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué tipo devuelve typeof para un array, como [1, 2, 3]? Piénsalo antes de ver la respuesta...</summary>
            <p>Sorprendentemente, devuelve "object" — los arrays técnicamente son un tipo especial de objeto en JavaScript, aunque se comporten y usen de forma distinta (lo verás en niveles intermedios).</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una variable booleana llamada activo con valor true, e imprime su typeof.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>string es texto (con comillas), number son números, boolean es true/false.</li><li>typeof devuelve el tipo de un valor como texto.</li><li>Nunca pongas comillas a números ni booleans — eso los convertiría en strings.</li><li>JavaScript permite que una variable cambie de tipo durante la ejecución.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">➕ En el próximo nivel usarás operadores para hacer cálculos matemáticos.</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Tu código aquí


  // Imprime el tipo aquí

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "boolean" // Esperamos que imprima el TIPO
                },
                aiMentor: {
                    success: `<p>¡Correcto! Entender los tipos de datos es crucial.</p><p>JavaScript tiene otros tipos como <code>null</code>, <code>undefined</code>, <code>object</code> y <code>symbol</code> que verás más adelante.</p>`,
                    errorHint: `Asegúrate de tener <code>const estaCompletado = true;</code> y luego <code>console.log(typeof estaCompletado);</code>.`
                }
            },
            {
                id: 24,
                language: "javascript",
                title: "Nivel 24: Operadores Básicos",
                instructionsQuick: `
          <p>JavaScript usa +, -, *, / para cálculos matemáticos, igual que una calculadora.</p>
          <pre><code>let num1 = 60;
let num2 = 40;
let resultado = num1 + num2;
console.log(resultado);</code></pre>
          <p>⚠️ No pongas comillas alrededor de una operación matemática.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Declara num1 y num2, calcula su suma en una variable resultado, e imprímela (usa valores que sumen 100).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender los operadores básicos: +, -, *, / para hacer cálculos matemáticos con variables.</p>
          <p>El objetivo de hoy: sumar dos variables numéricas e imprimir el resultado.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>La programación constantemente necesita hacer cálculos — totales de compra, promedios, contadores — y JavaScript necesita símbolos claros para eso.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Los operadores matemáticos en JavaScript funcionan EXACTAMENTE como en la calculadora que usabas en la escuela: los mismos símbolos, el mismo resultado esperado.
          </div>
          <p>Casi cualquier programa real hace cálculos en algún momento — desde un carrito de compras hasta un juego que cuenta puntos.</p>

          <h4>3. Explicación 📖</h4>
          <p>JavaScript usa los operadores estándar: <code>+</code> (suma), <code>-</code> (resta), <code>*</code> (multiplicación), <code>/</code> (división). Puedes usarlos directamente entre números, o entre variables que contengan números.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let num1 = 60;
let num2 = 40;
let resultado = num1 + num2;
console.log(resultado);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">let num1 = 60;</span>
            <span class="anatomy-explain">Primera variable numérica.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">let num2 = 40;</span>
            <span class="anatomy-explain">Segunda variable numérica.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">num1 + num2</span>
            <span class="anatomy-explain">Suma los VALORES guardados en ambas variables.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">let resultado = ...</span>
            <span class="anatomy-explain">Guarda el resultado del cálculo en una nueva variable.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let num1 = 60;
  let num2 = 40;
  let resultado = num1 + num2;
  console.log(resultado);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 100</div>
          </div>
          <p>JavaScript calculó 60 + 40 y guardó el resultado (100) en la variable "resultado", que luego se imprimió en la consola.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El operador + tiene un comportamiento especial con strings: "5" + "3" da como resultado "53" (concatenación de texto), no 8 — mezclar tipos con + es una fuente muy común de bugs para principiantes.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>let resultado = "num1 + num2";</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>let resultado = num1 + num2;</code></div>
          </div>
          <p>Poner comillas alrededor de "num1 + num2" lo convierte en texto literal (la frase completa), en vez de realizar el cálculo real con los valores de las variables.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Nunca pongas comillas alrededor de una operación matemática — eso la convierte en texto.</li><li>Guarda resultados de cálculos en variables descriptivas (total, promedio) para reutilizarlos después.</li><li>Ten cuidado al combinar + con strings y numbers — puede dar resultados inesperados.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — multiplicación simple</div>
            <pre><code>let total = 10 * 3;
console.log(total);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — división simple</div>
            <pre><code>let mitad = 50 / 2;
console.log(mitad);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (calcular precio final con descuento)</div>
            <pre><code>let precio = 200;
let descuento = 50;
console.log(precio - descuento);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué resultado da "5" + 3 en JavaScript (un string más un número)? Piénsalo antes de ver la respuesta...</summary>
            <p>Da "53" — JavaScript convierte el número 3 a texto y lo CONCATENA (pega) al string "5", en vez de sumarlos matemáticamente. Es uno de los comportamientos más confusos de JavaScript para quienes empiezan.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Declara num1 y num2, calcula su suma en una variable resultado, e imprímela (usa valores que sumen 100).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los operadores +, -, *, / hacen cálculos matemáticos, igual que en una calculadora.</li><li>Funcionan entre números literales o variables que contengan números.</li><li>+ con strings concatena texto en vez de sumar — cuidado al mezclar tipos.</li><li>Los resultados se pueden guardar en nuevas variables.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">⚙️ En el próximo nivel crearás tus propias funciones reutilizables.</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Declara num1 y num2
  
  
  // Calcula resultado
  
  
  // Imprime resultado
  
</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    // Como JS convierte a string, esperamos "100"
                    expectedOutput: "100"
                },
                aiMentor: {
                    success: `<p>¡Bien hecho! Los operadores son el corazón de la lógica.</p><p>Es importante usar <code>===</code> para comparar, ya que compara valor Y tipo (<code>5 === "5"</code> es falso).</p>`,
                    errorHint: `Asegúrate de tener <code>let num1 = 20;</code>, <code>let num2 = 5;</code>, <code>let resultado = num1 * num2;</code> y <code>console.log(resultado);</code>.`
                }
            },
            {
                id: 25,
                language: "javascript",
                title: "Nivel 25: Funciones",
                instructionsQuick: `
          <p>function nombre() {...} declara una función. nombre(); la ejecuta — sin llamarla, el código de adentro nunca corre.</p>
          <pre><code>function saludar() {
  console.log("¡Función ejecutada!");
}
saludar();</code></pre>
          <p>⚠️ No olvides LLAMAR la función después de declararla.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Declara una función llamada saludar que imprima "¡Función ejecutada!", y llámala.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a crear funciones, bloques de código reutilizables que puedes "llamar" cuantas veces necesites.</p>
          <p>El objetivo de hoy: crear tu primera función y llamarla.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin funciones, tendrías que copiar y pegar el mismo código cada vez que necesitas repetir una acción — un desastre de mantener.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Una función es como una receta de cocina escrita una sola vez: la guardas con un nombre ("Hacer café"), y cada vez que la necesitas, solo dices "Hacer café" en vez de reescribir todos los pasos de nuevo.
          </div>
          <p>Las funciones son uno de los pilares de la programación — permiten organizar, reutilizar y mantener código de forma ordenada.</p>

          <h4>3. Explicación 📖</h4>
          <p>Para CREAR (declarar) una función usas <code>function nombre() { ... }</code> — el código adentro de las llaves NO se ejecuta todavía. Para EJECUTARLA (llamarla), escribes su nombre seguido de paréntesis: <code>nombre();</code> — ahí sí corre el código.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>function saludar() {
  console.log("¡Función ejecutada!");
}

saludar();</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">function saludar()</span>
            <span class="anatomy-explain">Declara una función llamada "saludar" — solo la define, no la ejecuta.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">{ console.log(...) }</span>
            <span class="anatomy-explain">El código que se ejecutará CADA VEZ que llames a la función.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">saludar();</span>
            <span class="anatomy-explain">Llama/ejecuta la función — AQUÍ es cuando realmente corre el código de adentro.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  function saludar() {
    console.log("¡Función ejecutada!");
  }
  saludar();
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; ¡Función ejecutada!</div>
          </div>
          <p>El mensaje solo aparece DESPUÉS de llamar saludar() — si solo hubieras declarado la función sin llamarla, no habría pasado nada visible.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes llamar la MISMA función tantas veces como quieras: saludar(); saludar(); saludar(); ejecutaría el mismo código 3 veces seguidas — la reutilización es justo el punto de las funciones.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>function saludar() {
  console.log("¡Función ejecutada!");
}</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>function saludar() {
  console.log("¡Función ejecutada!");
}
saludar();</code></div>
          </div>
          <p>Un error muy común es DECLARAR la función pero olvidar LLAMARLA — sin la línea saludar();, el código de adentro nunca se ejecuta, aunque esté correctamente escrito.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Dale a tus funciones nombres que describan claramente qué hacen: calcularTotal(), no funcion1().</li><li>No olvides los paréntesis () al llamar una función — sin ellos, no se ejecuta.</li><li>Una función puede llamarse tantas veces como necesites, desde cualquier parte del código posterior a su declaración.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — función simple</div>
            <pre><code>function despedir() {
  console.log("Adiós");
}
despedir();</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — otra función de ejemplo</div>
            <pre><code>function mostrarHora() {
  console.log("Son las 10am");
}
mostrarHora();</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (función de inicialización de una app)</div>
            <pre><code>function iniciarApp() {
  console.log("App iniciada correctamente");
}
iniciarApp();</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si llamas a una función ANTES de declararla en el código? Piénsalo antes de ver la respuesta...</summary>
            <p>Con "function nombre() {}" (declaración clásica, como en esta lección), sorprendentemente SÍ funciona, gracias a un comportamiento de JavaScript llamado "hoisting" — pero es una buena práctica de todos modos declarar primero y llamar después, para que tu código sea más fácil de leer.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Declara una función llamada saludar que imprima "¡Función ejecutada!", y llámala.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>function nombre() { ... } declara una función, sin ejecutarla todavía.</li><li>nombre(); la ejecuta/llama — ahí corre el código de adentro.</li><li>Las funciones se pueden llamar tantas veces como necesites.</li><li>Es fácil olvidar llamar la función después de declararla — revisa siempre ambos pasos.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔀 En el próximo nivel tomarás decisiones en tu código con if/else.</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Declara la función aquí


  
  // Llama a la función aquí

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "¡Función ejecutada!"
                },
                aiMentor: {
                    success: `<p>¡Excelente! Las funciones son esenciales para organizar tu código y no repetir tareas.</p><p>También pueden devolver valores usando la palabra clave <code>return</code>.</p>`,
                    errorHint: `Asegúrate de tener <code>function mostrarMensaje() { console.log("¡Función ejecutada!"); }</code> y luego <code>mostrarMensaje();</code>.`
                }
            },
            {
                id: 26,
                language: "javascript",
                title: "Nivel 26: Condicionales (if/else)",
                instructionsQuick: `
          <p>if (condición) {...} ejecuta un bloque si es true. else {...} ejecuta si es false.</p>
          <pre><code>if (temperatura &gt; 20) {
  console.log("Hace calor");
} else {
  console.log("Hace frío");
}</code></pre>
          <p>⚠️ Usa === para comparar, no un solo =.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con temperatura = 25, escribe un if/else que imprima "Hace calor" si es mayor a 20.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender if/else, la forma en que tu código toma DECISIONES según una condición.</p>
          <p>El objetivo de hoy: escribir tu primera decisión condicional.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin condicionales, tu programa siempre haría exactamente lo mismo, sin importar la situación — no podría reaccionar de forma distinta según los datos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            if/else es exactamente como decidir qué ropa ponerte: "SI hace frío, uso chamarra; SI NO, uso playera" — tu código toma la misma clase de decisión, basada en una condición verdadera o falsa.
          </div>
          <p>Los condicionales son el mecanismo fundamental que hace que un programa pueda REACCIONAR distinto según la situación — la base de toda lógica real.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>if (condición) { ... }</code> ejecuta ese bloque SOLO si la condición es true. <code>else { ... }</code> (opcional) ejecuta su bloque SOLO si la condición fue false. Las condiciones típicamente usan comparadores como <code>&gt;</code>, <code>&lt;</code>, <code>===</code> (igual exacto).</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let temperatura = 25;

if (temperatura &gt; 20) {
  console.log("Hace calor");
} else {
  console.log("Hace frío");
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">if (temperatura &gt; 20)</span>
            <span class="anatomy-explain">La condición: ¿temperatura es MAYOR a 20?</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">{ console.log("Hace calor"); }</span>
            <span class="anatomy-explain">Se ejecuta SOLO si la condición fue true.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">else { ... }</span>
            <span class="anatomy-explain">Se ejecuta SOLO si la condición fue false.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let temperatura = 25;
  if (temperatura &gt; 20) {
    console.log("Hace calor");
  } else {
    console.log("Hace frío");
  }
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Hace calor</div>
          </div>
          <p>Como 25 SÍ es mayor a 20, la condición fue true, así que se ejecutó el bloque del if — el bloque del else nunca corrió, porque ambos son mutuamente excluyentes.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe "else if" para encadenar múltiples condiciones seguidas: if (a) {...} else if (b) {...} else {...} — útil cuando hay más de dos posibles caminos, no solo dos.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>if (temperatura = 20) { ... }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>if (temperatura == 20) { ... } // o mejor: === </code></div>
          </div>
          <p>Un solo signo igual (=) es ASIGNACIÓN (cambia el valor), no comparación — dentro de un if necesitas == o (mejor) === para COMPARAR sin cambiar el valor.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa === (triple igual) para comparar, en vez de == — evita conversiones de tipo inesperadas.</li><li>else es opcional — puedes tener un if solo, sin necesidad de un else.</li><li>Para más de 2 caminos posibles, usa else if encadenados.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — if simple, sin else</div>
            <pre><code>if (edad &gt;= 18) {
  console.log("Adulto");
}</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — if/else para disponibilidad</div>
            <pre><code>if (stock &gt; 0) {
  console.log("Disponible");
} else {
  console.log("Agotado");
}</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (lógica de un juego simple)</div>
            <pre><code>if (puntos &gt;= 100) {
  console.log("¡Ganaste!");
} else {
  console.log("Sigue intentando");
}</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes tener un if SIN ningún else? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí, completamente válido — el else es opcional. Si la condición es false y no hay else, simplemente no se ejecuta nada y el programa sigue con la siguiente línea de código.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con temperatura = 25, escribe un if/else que imprima "Hace calor" si es mayor a 20.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>if (condición) ejecuta un bloque solo si la condición es true.</li><li>else ejecuta su bloque solo si la condición fue false (opcional).</li><li>Usa === para comparar, no un solo =.</li><li>else if permite encadenar múltiples condiciones.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📚 En el próximo nivel aprenderás arrays, para guardar varios valores juntos.</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  let temperatura = 25;

  // Escribe tu if/else aquí


</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Hace calor"
                },
                aiMentor: {
                    success: `<p>¡Perfecto! Los condicionales <code>if/else</code> son la base de la lógica de programación.</p><p>Puedes anidar más condiciones con <code>else if (...)</code>.</p>`,
                    errorHint: `Asegúrate de tener la estructura <code>if (temperatura > 20) { console.log("Hace calor"); } else { console.log("Hace frío"); }</code>.`
                }
            },
            {
                id: 27,
                language: "javascript",
                title: "Nivel 27: Arrays",
                instructionsQuick: `
          <p>Un array guarda varios valores: [a, b, c]. Se accede por índice, empezando en 0: array[0] es el primero.</p>
          <pre><code>let colores = ["rojo", "verde", "azul"];
console.log(colores[1]);</code></pre>
          <p>⚠️ El primer elemento es índice 0, no 1.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un array colores con "rojo", "verde" y "azul", e imprime el segundo color (índice 1).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender arrays, la forma de guardar VARIOS valores juntos en una sola variable.</p>
          <p>El objetivo de hoy: crear un array y acceder a uno de sus elementos por posición.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Una variable normal guarda UN solo valor — pero necesitas formas de guardar listas completas: colores, nombres, productos.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un array es como un tren con varios vagones numerados: el vagón 0 (sí, empiezan en 0, no en 1) tiene un pasajero, el vagón 1 tiene otro, y así — puedes acceder a cualquier vagón por su número.
          </div>
          <p>Los arrays son fundamentales para manejar colecciones de datos — casi cualquier programa real trabaja con listas de algo.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un array se crea con corchetes <code>[ ]</code>, con los valores separados por comas. Para acceder a un elemento específico, usas corchetes con su ÍNDICE (posición) — pero <strong>el primer elemento es índice 0</strong>, no 1.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let colores = ["rojo", "verde", "azul"];
console.log(colores[1]);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">["rojo", "verde", "azul"]</span>
            <span class="anatomy-explain">El array: rojo está en índice 0, verde en índice 1, azul en índice 2.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">colores[1]</span>
            <span class="anatomy-explain">Accede al elemento en la posición 1 — que es "verde", NO el segundo por conteo humano normal.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let colores = ["rojo", "verde", "azul"];
  console.log(colores[1]);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; verde</div>
          </div>
          <p>colores[1] imprime "verde", porque los índices empiezan en 0: colores[0] es "rojo", colores[1] es "verde", colores[2] es "azul".</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Casi todos los lenguajes de programación modernos (JavaScript, Python, Java) empiezan a contar arrays desde 0, no desde 1 — una convención heredada de cómo funciona la memoria de las computadoras a bajo nivel, y una fuente eterna de confusión para principiantes.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>console.log(colores[2]); // esperando "verde"</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>console.log(colores[1]); // "verde" está en índice 1</code></div>
          </div>
          <p>Un error MUY común es olvidar que el conteo empieza en 0 — pensar "el segundo elemento es índice 2" en vez de índice 1.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Recuerda siempre: el primer elemento es índice 0, no 1.</li><li>Usa nombres de variable en plural para arrays: colores, productos, usuarios.</li><li>array.length te dice cuántos elementos tiene, útil para saber el último índice válido (length - 1).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — acceder al primer elemento</div>
            <pre><code>let frutas = ["manzana", "pera"];
console.log(frutas[0]);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — acceder al último elemento</div>
            <pre><code>let numeros = [10, 20, 30];
console.log(numeros[2]);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (catálogo de productos)</div>
            <pre><code>let productos = ["Playera", "Pantalón", "Zapatos"];
console.log(productos[1]);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si intentas acceder a un índice que no existe, como colores[10]? Piénsalo antes de ver la respuesta...</summary>
            <p>JavaScript no da un error — devuelve un valor especial llamado "undefined", indicando que ahí no hay nada guardado. Es una diferencia importante con otros lenguajes que sí lanzarían un error al acceder fuera de rango.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un array colores con "rojo", "verde" y "azul", e imprime el segundo color (índice 1).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Un array guarda varios valores juntos, entre corchetes [ ].</li><li>Se accede a cada elemento por su índice, empezando en 0.</li><li>El primer elemento es índice 0, no 1 — un error muy común.</li><li>array.length dice cuántos elementos hay.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔁 En el próximo nivel repetirás código automáticamente con bucles for.</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Crea el array colores


  // Imprime el segundo color

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "verde"
                },
                aiMentor: {
                    success: `<p>¡Muy bien! Los arrays son súper útiles para guardar colecciones de datos.</p><p>Recuerda: ¡el primer elemento siempre es el índice 0!</p>`,
                    errorHint: `Asegúrate de tener <code>const colores = ["rojo", "verde", "azul"];</code> y luego <code>console.log(colores[1]);</code> (índice 1 para el segundo elemento).`
                }
            },
            {
                id: 28,
                language: "javascript",
                title: "Nivel 28: Bucles (for)",
                instructionsQuick: `
          <p>for (inicio; condición; incremento) {...} repite código mientras la condición sea true.</p>
          <pre><code>for (let i = 1; i &lt;= 3; i++) {
  console.log(i);
}</code></pre>
          <p>⚠️ Olvidar el incremento causa un bucle infinito.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Usa un bucle for para imprimir los números 1, 2 y 3, cada uno en su propia línea.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender el bucle for, para repetir código automáticamente sin copiar y pegar líneas.</p>
          <p>El objetivo de hoy: imprimir los números 1, 2 y 3 usando un solo bucle.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Sin bucles, repetir una acción varias veces significaría copiar y pegar el mismo código una y otra vez — imagina hacerlo 100 veces.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un bucle for es como darle instrucciones a alguien: "repite esto 3 veces" — en vez de decirle "haz esto, luego haz esto, luego haz esto" tres veces por separado.
          </div>
          <p>Los bucles son esenciales para procesar listas, repetir animaciones, o cualquier tarea que se repita un número determinado (o indeterminado) de veces.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un bucle for tiene 3 partes entre paréntesis, separadas por punto y coma: <code>for (inicio; condición; incremento) { ... }</code>. Inicio define dónde empezar, condición dice cuándo seguir repitiendo, e incremento cambia el contador en cada vuelta.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>for (let i = 1; i &lt;= 3; i++) {
  console.log(i);
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">let i = 1</span>
            <span class="anatomy-explain">Inicio: crea un contador "i" que empieza en 1.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">i &lt;= 3</span>
            <span class="anatomy-explain">Condición: sigue repitiendo MIENTRAS i sea menor o igual a 3.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">i++</span>
            <span class="anatomy-explain">Incremento: aumenta i en 1, después de cada vuelta.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  for (let i = 1; i &lt;= 3; i++) {
    console.log(i);
  }
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 1<br>&gt; 2<br>&gt; 3</div>
          </div>
          <p>El bucle imprimió 1, luego 2, luego 3 — automáticamente, sin que tuvieras que escribir console.log() tres veces por separado.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El símbolo "i++" es un atajo para "i = i + 1" — existe desde los primeros lenguajes de programación en los años 70, y su nombre (incremento) le dio origen al nombre del lenguaje C++ ("C, incrementado").</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>for (let i = 1; i &lt;= 3;) { console.log(i); }</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>for (let i = 1; i &lt;= 3; i++) { console.log(i); }</code></div>
          </div>
          <p>Olvidar el incremento (i++) crea un BUCLE INFINITO — i nunca cambia, la condición siempre es true, y el navegador se congela repitiendo para siempre.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre verifica que tu bucle tenga las 3 partes: inicio, condición e incremento.</li><li>"i" es el nombre convencional para el contador, pero puedes usar cualquier nombre.</li><li>Cuidado con bucles infinitos — si tu navegador se congela, probablemente falta el incremento o la condición nunca se vuelve false.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — contar de 0 a 4</div>
            <pre><code>for (let i = 0; i &lt; 5; i++) {
  console.log(i);
}</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — cuenta regresiva</div>
            <pre><code>for (let i = 10; i &gt; 0; i--) {
  console.log(i);
}</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (recorrer un array completo)</div>
            <pre><code>let frutas = ["manzana", "pera"];
for (let i = 0; i &lt; frutas.length; i++) {
  console.log(frutas[i]);
}</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si olvidas por completo la condición del bucle for? Piénsalo antes de ver la respuesta...</summary>
            <p>Sin condición, JavaScript la trata como siempre true — resultando también en un bucle infinito, igual que olvidar el incremento. Las 3 partes trabajan juntas para que el bucle eventualmente termine.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Usa un bucle for para imprimir los números 1, 2 y 3, cada uno en su propia línea.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>for (inicio; condición; incremento) { ... } repite código automáticamente.</li><li>Sigue repitiendo MIENTRAS la condición sea true.</li><li>Olvidar el incremento o la condición causa un bucle infinito.</li><li>Es ideal para recorrer arrays completos.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎯 En el próximo nivel seleccionarás elementos HTML reales con JavaScript (el DOM).</div>
        `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Escribe tu bucle for aquí


</script></body></html>`,
                validation: {
                    type: "multipleConsole",
                    expectedOutput: ["1", "2", "3"]
                },
                aiMentor: {
                    success: `<p>¡Correcto! Los bucles <code>for</code> son esenciales para automatizar tareas repetitivas.</p><p>Existen otros bucles como <code>while</code> y <code>for...of</code> que son útiles en diferentes situaciones.</p>`,
                    errorHint: `Una forma es: <code>for (let i = 1; i <= 3; i++) { console.log(i); }</code>. Asegúrate que la consola muestre al menos el '3'.`
                }
            },
            {
                id: 29,
                language: "javascript",
                title: "Nivel 29: Seleccionar Elementos (DOM)",
                instructionsQuick: `
          <p>document.getElementById("id") selecciona un elemento HTML por su id exacto.</p>
          <pre><code>let titulo = document.getElementById("titulo");
console.log(titulo.id);</code></pre>
          <p>⚠️ El id va entre comillas.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Selecciona el &lt;h1&gt; con id="titulo" y guárdalo en una variable, luego imprime su .id.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a seleccionar elementos HTML reales desde JavaScript, usando document.getElementById — tu primer contacto con el DOM.</p>
          <p>El objetivo de hoy: seleccionar un elemento HTML por su id.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Hasta ahora, JavaScript y HTML han estado separados — pero el verdadero poder de JavaScript es poder MODIFICAR la página HTML en tiempo real.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            El DOM (Document Object Model) es como un mapa de tu página que JavaScript puede leer — document.getElementById es como decir "dame el edificio marcado con esta dirección exacta" en ese mapa.
          </div>
          <p>Seleccionar elementos es el primer paso OBLIGATORIO antes de poder cambiar cualquier cosa en una página con JavaScript — sin selección, no hay manipulación.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>document</code> representa toda la página HTML. <code>document.getElementById("id")</code> busca y devuelve el elemento HTML que tenga exactamente ese id — el mismo id que aprendiste a usar en HTML y CSS.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let titulo = document.getElementById("titulo");
console.log(titulo.id);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">document</span>
            <span class="anatomy-explain">Representa toda la página HTML cargada.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">getElementById("titulo")</span>
            <span class="anatomy-explain">Busca el elemento con id="titulo" exacto.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">titulo.id</span>
            <span class="anatomy-explain">Accede a la propiedad id del elemento ya seleccionado.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;h1 id="titulo"&gt;Título Principal&lt;/h1&gt;
&lt;script&gt;
  let titulo = document.getElementById("titulo");
  console.log(titulo.id);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; titulo</div>
          </div>
          <p>JavaScript encontró el &lt;h1&gt; con id="titulo" en la página HTML, y accedió a su propiedad .id, confirmando que sí seleccionó el elemento correcto.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existen otras formas de seleccionar elementos, como document.querySelector(".clase") que usa selectores CSS — pero getElementById sigue siendo la forma más rápida cuando ya sabes el id exacto.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>let titulo = document.getElementById(titulo);</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>let titulo = document.getElementById("titulo");</code></div>
          </div>
          <p>El id debe ir entre comillas, como texto — sin ellas, JavaScript busca una VARIABLE llamada "titulo" (que no existe todavía), no el string "titulo".</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Verifica que el id en tu JavaScript coincida EXACTO (mayúsculas incluidas) con el id en tu HTML.</li><li>Guarda el elemento seleccionado en una variable si lo vas a usar varias veces, en vez de seleccionarlo cada vez.</li><li>getElementById es más rápido que otros métodos, pero solo funciona con id (no con class).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — seleccionar un botón</div>
            <pre><code>let boton = document.getElementById("miBoton");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — seleccionar e imprimir un párrafo</div>
            <pre><code>let parrafo = document.getElementById("intro");
console.log(parrafo);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (seleccionar un formulario para procesarlo después)</div>
            <pre><code>let formulario = document.getElementById("form-contacto");</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué devuelve document.getElementById() si NO existe ningún elemento con ese id? Piénsalo antes de ver la respuesta...</summary>
            <p>Devuelve "null" (nada) — no da un error inmediato, pero si intentas usar ese resultado como si fuera un elemento real (por ejemplo, cambiando su texto), ahí SÍ obtendrás un error, porque estás intentando modificar "nada".</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Selecciona el &lt;h1&gt; con id="titulo" y guárdalo en una variable, luego imprime su .id.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>document representa toda la página HTML cargada.</li><li>document.getElementById("id") selecciona un elemento por su id exacto.</li><li>El id va entre comillas, como texto.</li><li>Es el primer paso antes de poder modificar cualquier elemento con JavaScript.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">✏️ En el último nivel básico de JS cambiarás el contenido de un elemento seleccionado.</div>
        `,
                startCode: `<!DOCTYPE html><html><body>
  <h1 id="titulo">Título Principal</h1>
  <script>
    // Selecciona el H1


    // Imprime la variable

  </script>
</body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "titulo"
                },
                aiMentor: {
                    success: { type: "dynamic", topic: "dom-selection" },
                    errorHint: `Asegúrate de tener <code>const miTitulo = document.getElementById("titulo");</code> y luego <code>console.log(miTitulo.id);</code> para imprimir su ID.`
                }
            },
            {
                id: 30,
                language: "javascript",
                title: "Nivel 30: Cambiar Contenido (DOM)",
                instructionsQuick: `
          <p>.textContent representa el texto visible de un elemento. Se le asigna un nuevo valor para cambiarlo.</p>
          <pre><code>let status = document.getElementById("status");
status.textContent = "¡Listo!";</code></pre>
          <p>⚠️ Es una propiedad (con =), no una función (con paréntesis).</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Selecciona el párrafo con id="status" y cambia su .textContent a "¡Listo!". ¡Con esto terminas JavaScript Básico!</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender a CAMBIAR el contenido de un elemento HTML con JavaScript, usando .textContent. Con esto terminas JavaScript Básico.</p>
          <p>El objetivo de hoy: seleccionar un elemento y cambiar su texto dinámicamente.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Seleccionar un elemento (lección anterior) es el primer paso, pero el verdadero poder está en poder MODIFICARLO — cambiar su texto, su estilo, o su contenido.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si getElementById es encontrar la pizarra correcta en un salón, .textContent es el marcador con el que borras lo que había escrito y escribes algo nuevo encima.
          </div>
          <p>Cambiar contenido dinámicamente es la base de CUALQUIER página interactiva real — contadores, mensajes de confirmación, actualizaciones en vivo.</p>

          <h4>3. Explicación 📖</h4>
          <p>Después de seleccionar un elemento con getElementById, puedes acceder a su propiedad <code>.textContent</code> y ASIGNARLE un nuevo valor con el signo igual — esto reemplaza inmediatamente el texto visible en la página.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let status = document.getElementById("status");
status.textContent = "¡Listo!";</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">document.getElementById("status")</span>
            <span class="anatomy-explain">Selecciona el elemento con ese id.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">.textContent</span>
            <span class="anatomy-explain">La propiedad que representa el texto visible del elemento.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">= "¡Listo!"</span>
            <span class="anatomy-explain">Asigna el nuevo texto — esto CAMBIA lo que se ve en la página, en tiempo real.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;p id="status"&gt;Cargando...&lt;/p&gt;
&lt;script&gt;
  let status = document.getElementById("status");
  status.textContent = "¡Listo!";
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;">¡Listo!</div>
          </div>
          <p>Aunque el HTML original decía "Cargando...", JavaScript cambió el texto a "¡Listo!" al ejecutarse — el usuario nunca ve "Cargando..." en pantalla porque el cambio ocurre casi instantáneamente al cargar la página.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe una propiedad hermana, .innerHTML, que además de texto permite insertar HTML completo (con etiquetas) — muy potente, pero requiere más cuidado, porque insertar HTML de fuentes no confiables puede ser un riesgo de seguridad.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>status.textContent("¡Listo!");</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>status.textContent = "¡Listo!";</code></div>
          </div>
          <p>.textContent es una PROPIEDAD, no una función — se le asigna un valor con el signo igual, no se "llama" con paréntesis como si fuera una función.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa .textContent para texto simple y seguro; usa .innerHTML solo cuando realmente necesites insertar HTML con etiquetas.</li><li>Guarda el elemento en una variable antes de modificarlo, para no repetir getElementById varias veces.</li><li>Combina selección + modificación como el patrón más común de JavaScript básico: seleccionar, luego actuar.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — cambiar en una sola línea</div>
            <pre><code>document.getElementById("saludo").textContent = "Hola!";</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — actualizar un contador</div>
            <pre><code>let contador = document.getElementById("contador");
contador.textContent = "5";</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (mensaje de confirmación tras una compra)</div>
            <pre><code>let mensaje = document.getElementById("confirmacion");
mensaje.textContent = "Pedido enviado con éxito";</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes cambiar .textContent varias veces seguidas en el mismo script? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — cada vez que le asignas un nuevo valor, se sobreescribe el anterior. Solo el ÚLTIMO valor asignado es el que finalmente se ve en pantalla, ya que ocurren casi instantáneamente uno tras otro.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Selecciona el párrafo con id="status" y cambia su .textContent a "¡Listo!". ¡Con esto terminas JavaScript Básico!</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>.textContent representa el texto visible de un elemento.</li><li>Se le asigna un nuevo valor con el signo igual, no se llama como función.</li><li>El cambio ocurre inmediatamente, actualizando lo que ve el usuario.</li><li>¡Completaste JavaScript Básico! Ya sabes variables, funciones, condicionales, arrays, bucles y manipulación básica del DOM.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🚀 En JavaScript Intermedio profundizarás en objetos, eventos, y mucho más para crear interactividad real.</div>
        `,
                startCode: `<!DOCTYPE html><html><body>
  <p id="status">Cargando...</p>
  <script>
    // Selecciona el párrafo


    // Cambia su texto

  </script>
</body></html>`,
                validation: [
                    {
                        type: "querySelector",
                        selector: "#status",
                        content: "¡Listo!"
                    }
                ],
                aiMentor: {
                    success: { type: "dynamic", topic: "dom-manipulation" },
                    errorHint: `Asegúrate de tener: <code>document.getElementById("status").textContent = "¡Listo!";</code>`
                }
            },
            {
                id: 51,
                language: "javascript",
                title: "Nivel 51: Objetos",
                instructionsQuick: `
          <p>Un objeto agrupa datos con nombre: { propiedad: valor }. Se accede con un punto: objeto.propiedad.</p>
          <pre><code>let persona = { nombre: "Luis", edad: 30 };
console.log(persona.nombre);</code></pre>
          <p>⚠️ Se accede con punto (.), no con corchetes como los arrays.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un objeto persona con nombre: "Luis" y otra propiedad que quieras, e imprime persona.nombre.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender los objetos, la forma de agrupar varios datos RELACIONADOS bajo un solo nombre, cada uno con su propia etiqueta.</p>
          <p>El objetivo de hoy: crear un objeto con propiedades y acceder a una de ellas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Un array guarda una lista simple, pero no te dice qué representa cada valor. Para datos con "nombre" (nombre, edad, ciudad), necesitas algo más descriptivo.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un objeto es como una ficha de identificación: no es solo una lista de datos sueltos, cada dato tiene una etiqueta clara — "Nombre: Luis", "Edad: 30" — en vez de solo "Luis, 30" sin saber qué es qué.
          </div>
          <p>Los objetos son la forma más común de representar "cosas del mundo real" en código: un usuario, un producto, un carro — cada uno con sus propias características con nombre.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un objeto se crea con llaves <code>{ }</code>, con pares de "propiedad: valor" separados por comas. Para acceder a una propiedad, usas un punto: <code>objeto.propiedad</code>.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let persona = {
  nombre: "Luis",
  edad: 30
};
console.log(persona.nombre);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">{ nombre: "Luis", edad: 30 }</span>
            <span class="anatomy-explain">El objeto: dos propiedades, cada una con su nombre y valor.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">persona.nombre</span>
            <span class="anatomy-explain">Accede a la propiedad "nombre" usando un punto — devuelve "Luis".</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let persona = { nombre: "Luis", edad: 30 };
  console.log(persona.nombre);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Luis</div>
          </div>
          <p>persona.nombre accede específicamente a esa propiedad del objeto, devolviendo su valor: "Luis" — mucho más claro que recordar una posición numérica como en los arrays.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes tener objetos DENTRO de objetos, y arrays dentro de objetos, y objetos dentro de arrays — esta capacidad de anidar libremente es la razón por la que JSON (el formato que usan casi todas las APIs de internet) está basado directamente en la sintaxis de objetos de JavaScript.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>console.log(persona[nombre]);</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>console.log(persona.nombre);</code></div>
          </div>
          <p>Para acceder a propiedades de un objeto por su nombre conocido, usa un punto (persona.nombre), no corchetes como en los arrays — los corchetes con nombre de propiedad se usan en casos especiales que verás más adelante.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa nombres de propiedad descriptivos y en minúsculas: nombre, edad, no N, E.</li><li>Agrupa en un objeto datos que están relacionados entre sí (todos describiendo la misma "cosa").</li><li>Para varias "cosas" del mismo tipo, usa un array de objetos (lo verás en niveles avanzados).</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — objeto libro</div>
            <pre><code>let libro = { titulo: "Cien años de soledad", paginas: 400 };
console.log(libro.titulo);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — objeto auto</div>
            <pre><code>let auto = { marca: "Toyota", año: 2023 };
console.log(auto.marca);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (producto de una tienda en línea)</div>
            <pre><code>let producto = { nombre: "Tenis", precio: 599 };
console.log(producto.precio);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes cambiar el valor de una propiedad después de crear el objeto? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — persona.edad = 31; cambia esa propiedad específica, sin afectar las demás. Es tan fácil como cambiar el valor de una variable normal, solo que accedes a ella con punto.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea un objeto persona con nombre: "Luis" y otra propiedad que quieras, e imprime persona.nombre.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Un objeto agrupa datos relacionados con { propiedad: valor }.</li><li>Se accede a cada propiedad con un punto: objeto.propiedad.</li><li>Es más descriptivo que un array cuando cada dato tiene un "nombre" claro.</li><li>Los objetos pueden anidarse dentro de otros objetos o arrays.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">➕ En el próximo nivel agregarás elementos a un array con .push().</div>
        `,
                startCode: `<script>
  // Crea el objeto persona


  // Imprime persona.nombre

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Luis"
                },
                aiMentor: {
                    success: `<p>¡Los objetos son la base de casi toda la programación moderna! Los usarás constantemente.</p>`,
                    errorHint: `Necesitas: <code>const persona = { nombre: "Luis", edad: 25 }; console.log(persona.nombre);</code>`
                }
            },
            {
                id: 52,
                language: "javascript",
                title: "Nivel 52: Arrays — Agregar Elementos",
                instructionsQuick: `
          <p>array.push(valor) agrega un elemento al final del array, y aumenta su .length.</p>
          <pre><code>const frutas = ["manzana", "pera"];
frutas.push("uva");
console.log(frutas.length);</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con frutas = ["manzana", "pera"], agrega "uva" con .push() e imprime frutas.length (debe dar 3).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender .push(), el método para agregar nuevos elementos al FINAL de un array existente.</p>
          <p>El objetivo de hoy: agregar un elemento a un array y verificar su nuevo tamaño.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Los arrays que has visto hasta ahora se crean ya completos — pero en un programa real, necesitas AGREGAR elementos mientras el programa corre (un carrito de compras que crece, una lista de tareas).</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            .push() es como agregar un vagón nuevo al final de un tren en movimiento — el tren (array) sigue siendo el mismo, solo que ahora tiene un vagón más.
          </div>
          <p>Es uno de los métodos de array más usados en la programación real — cualquier lista que crece dinámicamente lo usa constantemente.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>array.push(valor)</code> agrega "valor" al FINAL del array, y automáticamente aumenta su <code>.length</code> (tamaño) en 1. Modifica el array ORIGINAL directamente, no crea uno nuevo.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const frutas = ["manzana", "pera"];
frutas.push("uva");
console.log(frutas.length);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">frutas.push("uva")</span>
            <span class="anatomy-explain">Agrega "uva" al final del array frutas.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">frutas.length</span>
            <span class="anatomy-explain">El nuevo tamaño del array — ahora 3, porque se agregó un elemento.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  const frutas = ["manzana", "pera"];
  frutas.push("uva");
  console.log(frutas.length);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 3</div>
          </div>
          <p>El array empezó con 2 elementos, se le agregó uno más con push(), y ahora .length devuelve 3 — confirmando que el array realmente creció.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Aunque frutas se declaró con const (que no permite REASIGNAR la variable completa), sí puedes modificar su CONTENIDO con push() — const protege la "caja" en sí, no lo que hay adentro de un array u objeto.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>frutas.push("uva", "length");</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>frutas.push("uva");</code></div>
          </div>
          <p>push() solo necesita el valor que quieres agregar — no relaciones con .length en la misma llamada, esa es una propiedad separada que consultas después.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa push() para agregar al FINAL — para agregar al principio existe unshift() (más avanzado).</li><li>Puedes hacer push() de varios valores a la vez separados por coma: array.push(a, b, c).</li><li>Recuerda que const no impide modificar el contenido de arrays/objetos, solo evita reasignar la variable completa.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — lista de tareas creciendo</div>
            <pre><code>let tareas = ["Comprar leche"];
tareas.push("Lavar el carro");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — carrito de compras vacío que crece</div>
            <pre><code>let carrito = [];
carrito.push("Playera");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (sistema de comentarios)</div>
            <pre><code>let comentarios = ["Buen producto"];
comentarios.push("Excelente servicio");
console.log(comentarios.length);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿push() devuelve el array completo, o algo más? Piénsalo antes de ver la respuesta...</summary>
            <p>push() devuelve el NUEVO LENGTH del array (un número), no el array en sí — por eso muchas veces ves código como "let nuevoTamaño = array.push(valor);" para capturar ese número directamente.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con frutas = ["manzana", "pera"], agrega "uva" con .push() e imprime frutas.length (debe dar 3).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>.push(valor) agrega un elemento al FINAL de un array.</li><li>Modifica el array original y actualiza su .length automáticamente.</li><li>const no impide modificar el contenido de un array, solo evita reasignarlo.</li><li>Se pueden agregar varios valores a la vez.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔁 En el próximo nivel recorrerás arrays completos con forEach.</div>
        `,
                startCode: `<script>
  const frutas = ["manzana", "pera"];

  // Agrega "uva" con .push()


  // Imprime frutas.length

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "3"
                },
                aiMentor: {
                    success: `<p>¡Perfecto! push() es uno de los métodos de array más usados.</p>`,
                    errorHint: `Necesitas: <code>frutas.push("uva"); console.log(frutas.length);</code>`
                }
            },
            {
                id: 53,
                language: "javascript",
                title: "Nivel 53: Recorrer Arrays (forEach)",
                instructionsQuick: `
          <p>array.forEach(función) ejecuta la función una vez por cada elemento, pasándoselo automáticamente.</p>
          <pre><code>const numeros = [10, 20, 30];
numeros.forEach(function(n) {
  console.log(n * 2);
});</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con numeros = [10, 20, 30], usa forEach para imprimir cada número multiplicado por 2 (20, 40, 60).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender forEach, el método moderno para recorrer TODOS los elementos de un array, uno por uno.</p>
          <p>El objetivo de hoy: usar forEach para procesar cada elemento de un array.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Ya sabes recorrer arrays con un bucle for, pero forEach ofrece una forma más corta y legible, diseñada específicamente para arrays.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            forEach es como decirle a un asistente "por cada carta en esta pila, haz esto" — le das UNA instrucción (una función) y él la aplica automáticamente a cada carta, una por una.
          </div>
          <p>forEach es uno de los métodos de array más usados en JavaScript moderno — mucho más común que el bucle for clásico para simplemente recorrer datos.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>array.forEach(function(elemento) { ... })</code> ejecuta la función que le des UNA VEZ POR CADA elemento del array, pasándole automáticamente ese elemento como parámetro. No necesitas manejar índices ni condiciones manualmente.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const numeros = [10, 20, 30];
numeros.forEach(function(n) {
  console.log(n * 2);
});</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">numeros.forEach(</span>
            <span class="anatomy-explain">Llama a forEach sobre el array — se ejecutará una vez por cada elemento.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">function(n) { ... }</span>
            <span class="anatomy-explain">La función que se ejecuta para cada elemento — "n" recibe automáticamente el valor actual.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">console.log(n * 2)</span>
            <span class="anatomy-explain">Lo que haces con cada elemento — aquí, multiplicarlo por 2 e imprimirlo.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  const numeros = [10, 20, 30];
  numeros.forEach(function(n) {
    console.log(n * 2);
  });
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 20<br>&gt; 40<br>&gt; 60</div>
          </div>
          <p>forEach ejecutó la función 3 veces (una por cada número), cada vez con un valor distinto de "n" (10, luego 20, luego 30), imprimiendo cada uno multiplicado por 2.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">forEach es un "método de orden superior" — recibe una función como argumento, algo que en JavaScript es completamente normal porque las funciones se tratan como cualquier otro valor (puedes pasarlas, guardarlas en variables, etc.).</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>numeros.forEach(n => n * 2);
// (sin console.log, no imprime nada)</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>numeros.forEach(n => console.log(n * 2));</code></div>
          </div>
          <p>forEach no imprime nada automáticamente ni devuelve resultados — solo EJECUTA la función que le des. Si quieres ver algo en consola, tu función debe incluir console.log explícitamente.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa forEach cuando solo necesitas RECORRER y hacer algo con cada elemento (como imprimir), sin crear un array nuevo.</li><li>Si necesitas transformar un array en uno nuevo, investiga .map() más adelante — es un pariente cercano de forEach.</li><li>El nombre del parámetro (n, elemento, item) lo eliges tú — no tiene que llamarse igual que el array.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — imprimir cada nombre</div>
            <pre><code>const nombres = ["Ana", "Luis"];
nombres.forEach(n => console.log(n));</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — agregar texto a cada valor</div>
            <pre><code>const precios = [10, 20, 30];
precios.forEach(p => console.log(p + " pesos"));</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (imprimir una lista con formato)</div>
            <pre><code>const productos = ["Playera", "Pantalón"];
productos.forEach(p => console.log("- " + p));</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿forEach puede detenerse a la mitad, como con un break en un bucle for? Piénsalo antes de ver la respuesta...</summary>
            <p>No — a diferencia de for, forEach SIEMPRE recorre el array completo, no hay forma de "romper" el ciclo a la mitad. Si necesitas esa capacidad, un bucle for tradicional (o un método como .find()) es más apropiado.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con numeros = [10, 20, 30], usa forEach para imprimir cada número multiplicado por 2 (20, 40, 60).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>forEach ejecuta una función una vez por cada elemento del array.</li><li>Recibe automáticamente el elemento actual como parámetro.</li><li>No se puede detener a la mitad, siempre recorre todo el array.</li><li>Es más legible que un bucle for para simplemente recorrer datos.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🖱️ En el próximo nivel reaccionarás a clics del usuario con eventos.</div>
        `,
                startCode: `<script>
  const numeros = [10, 20, 30];

  // Usa forEach para imprimir cada número multiplicado por 2

</script>`,
                validation: {
                    type: "multipleConsole",
                    expectedOutput: ["20", "40", "60"]
                },
                aiMentor: {
                    success: `<p>¡Excelente! forEach es la forma más común de recorrer arrays en JavaScript moderno.</p>`,
                    errorHint: `Necesitas: <code>numeros.forEach(n => console.log(n * 2));</code>`
                }
            },
            {
                id: 54,
                language: "javascript",
                title: "Nivel 54: Eventos — Click",
                instructionsQuick: `
          <p>elemento.addEventListener("click", función) ejecuta la función cuando el usuario hace clic en el elemento.</p>
          <pre><code>const boton = document.getElementById("btn");
boton.addEventListener("click", function() {
  console.log("¡Clic detectado!");
});</code></pre>
          <p>⚠️ El tipo de evento va entre comillas: "click".</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con un &lt;button id="btn"&gt;, agrega un addEventListener de "click" que imprima "¡Clic detectado!".</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender addEventListener, la forma de hacer que tu página REACCIONE cuando el usuario hace clic en algo.</p>
          <p>El objetivo de hoy: detectar un clic en un botón y reaccionar a él.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Todo lo que has hecho hasta ahora corre automáticamente al cargar la página — pero las páginas reales necesitan reaccionar a ACCIONES del usuario: clics, escritura, movimientos del mouse.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            addEventListener es como contratar a alguien para que esté "escuchando" un timbre — no hace nada hasta que alguien lo presiona, pero en el momento en que pasa, reacciona inmediatamente.
          </div>
          <p>Es el mecanismo fundamental detrás de TODA interactividad web — botones, formularios, menús, juegos, todo se basa en escuchar eventos del usuario.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>elemento.addEventListener("click", función)</code> le dice al navegador: "cuando hagan clic en este elemento, ejecuta esta función". El código dentro de la función NO se ejecuta hasta que realmente ocurre el clic.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const boton = document.getElementById("btn");
boton.addEventListener("click", function() {
  console.log("¡Clic detectado!");
});</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">addEventListener(</span>
            <span class="anatomy-explain">Registra un "escuchador" de eventos en el elemento.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">"click"</span>
            <span class="anatomy-explain">El TIPO de evento a escuchar — clic del mouse.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">function() { ... }</span>
            <span class="anatomy-explain">La función que se ejecutará SOLO cuando ocurra ese evento.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;button id="btn"&gt;Haz clic&lt;/button&gt;
&lt;script&gt;
  document.getElementById("btn").addEventListener("click", function() {
    console.log("¡Clic detectado!");
  });
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><button style="padding:0.4rem 0.9rem;">Haz clic</button></div>
          </div>
          <p>Nada aparece en consola hasta que alguien REALMENTE hace clic en el botón — el código está "esperando" ese momento, en vez de ejecutarse de inmediato al cargar la página.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Puedes agregar múltiples addEventListener al MISMO elemento, incluso para el mismo tipo de evento — todos se ejecutarán, uno tras otro, cuando ocurra el evento, sin que se reemplacen entre sí.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>boton.addEventListener(click, function() { ... });</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>boton.addEventListener("click", function() { ... });</code></div>
          </div>
          <p>El tipo de evento ("click") debe ir entre comillas, como texto — sin ellas, JavaScript buscaría una variable llamada "click" que no existe.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre selecciona el elemento primero (getElementById) antes de agregarle el listener.</li><li>Usa nombres descriptivos para tus funciones de manejo de eventos si las declaras aparte.</li><li>"click" es el evento más común, pero existen muchos más: "mouseover", "keydown", "submit", etc.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — botón de "me gusta"</div>
            <pre><code>document.getElementById("like").addEventListener("click", function() {
  console.log("¡Te gusta esto!");
});</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — botón de cerrar</div>
            <pre><code>document.getElementById("cerrar").addEventListener("click", function() {
  console.log("Ventana cerrada");
});</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (botón de compra en tienda en línea)</div>
            <pre><code>document.getElementById("agregar-carrito").addEventListener("click", function() {
  console.log("Producto agregado al carrito");
});</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si el elemento con el id que buscas NO existe cuando intentas agregarle addEventListener? Piénsalo antes de ver la respuesta...</summary>
            <p>Obtendrías un error, porque getElementById devolvería "null", y null no tiene el método addEventListener — es un error muy común cuando el script se ejecuta ANTES de que el elemento exista en la página.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con un &lt;button id="btn"&gt;, agrega un addEventListener de "click" que imprima "¡Clic detectado!".</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>addEventListener("tipo", función) reacciona a eventos del usuario.</li><li>El código dentro de la función solo corre cuando ocurre el evento.</li><li>"click" detecta clics del mouse; hay muchos otros tipos de evento.</li><li>Puedes agregar varios listeners al mismo elemento.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">📝 En el próximo nivel escribirás texto dinámico con template literals.</div>
        `,
                startCode: `<button id="btn">Haz clic</button>
<script>
  // Agrega tu listener aquí


  // No borres esta línea (simula el clic para probar tu código):
  document.getElementById("btn").click();
</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "¡Clic detectado!"
                },
                aiMentor: {
                    success: `<p>¡Así es como cualquier botón en la web cobra vida! Los eventos son el puente entre el usuario y tu código.</p>`,
                    errorHint: `Necesitas: <code>document.getElementById("btn").addEventListener("click", () => { console.log("¡Clic detectado!"); });</code> ANTES de la línea que simula el clic.`
                }
            },
            {
                id: 55,
                language: "javascript",
                title: "Nivel 55: Template Literals",
instructionsQuick: `
          <p>Los template literals usan backticks: \`texto \${variable}\` inserta el valor directamente, sin necesitar +.</p>
          <pre><code>let nombre = "Ana";
console.log(\`Hola, \${nombre}\`);</code></pre>
          <p>⚠️ Solo funciona con comillas invertidas (backticks), no con comillas normales.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una variable nombre = "Ana" e imprime \`Hola, \${nombre}\` usando un template literal (debe imprimir "Hola, Ana").</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender los template literals, la forma moderna de combinar texto y variables sin tantos signos de + incómodos.</p>
          <p>El objetivo de hoy: crear un saludo dinámico usando template literals.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Combinar texto y variables con + (como "Hola, " + nombre) funciona, pero se vuelve difícil de leer cuando hay muchas variables mezcladas con texto.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como llenar los espacios en blanco de una carta modelo: en vez de cortar y pegar pedazos de papel (concatenar con +), simplemente escribes el nombre directo en el espacio marcado dentro de la plantilla.
          </div>
          <p>Los template literals son la forma estándar y preferida en JavaScript moderno para construir texto dinámico — mucho más legible que concatenar con +.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un template literal usa comillas invertidas (backticks) <code>\\\`...\\\`</code> en vez de comillas normales. Dentro, puedes insertar el valor de una variable directamente con <code>\${variable}</code> — sin necesidad de + ni comillas adicionales.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let nombre = "Ana";
console.log(\`Hola, \${nombre}\`);</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">\` \`</span>
            <span class="anatomy-explain">Comillas invertidas (backtick) — así se abre y cierra un template literal.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">\${nombre}</span>
            <span class="anatomy-explain">Inserta el VALOR de la variable directamente dentro del texto.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let nombre = "Ana";
  console.log(\`Hola, \${nombre}\`);
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Hola, Ana</div>
          </div>
          <p>El template literal combinó el texto fijo "Hola, " con el valor de la variable nombre ("Ana"), produciendo "Hola, Ana" — sin necesitar el operador +.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Los template literals también permiten texto de VARIAS LÍNEAS directamente, sin necesitar el carácter especial 
 — simplemente presionas Enter dentro de las comillas invertidas y funciona.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>console.log("Hola, \${nombre}");</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>console.log(\`Hola, \${nombre}\`);</code></div>
          </div>
          <p>La sintaxis \${variable} SOLO funciona dentro de comillas invertidas (backticks) — con comillas normales (" o '), JavaScript lo trata como texto literal, no como una variable a insertar.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa template literals (backticks) siempre que necesites combinar texto con variables.</li><li>Reserva las comillas normales para texto simple sin variables.</li><li>Puedes poner cualquier expresión dentro de \${ }, no solo variables simples, como \${precio * 2}.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — combinar con un número</div>
            <pre><code>let edad = 25;
console.log(\`Tengo \${edad} años\`);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — combinar dos variables</div>
            <pre><code>let producto = "Playera";
let precio = 299;
console.log(\`\${producto}: $\${precio}\`);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (mensaje de bienvenida personalizado)</div>
            <pre><code>let usuario = "Carlos";
console.log(\`Bienvenido de nuevo, \${usuario}!\`);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Puedes poner una operación matemática dentro de \${ }, no solo una variable simple? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — \${ } acepta cualquier expresión de JavaScript válida, no solo el nombre de una variable. Por ejemplo, \`Total: $\${precio * cantidad}\` calcularía y mostraría el resultado directamente.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una variable nombre = "Ana" e imprime \`Hola, \${nombre}\` usando un template literal (debe imprimir "Hola, Ana").</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los template literals usan comillas invertidas (backticks), no comillas normales.</li><li>\${variable} inserta el valor de una variable directamente en el texto.</li><li>Permiten texto de varias líneas sin necesitar 
.</li><li>Son la forma moderna preferida sobre concatenar con +.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">❓ En el próximo nivel escribirás decisiones cortas con el operador ternario.</div>
        `,
                startCode: `<script>
  // Crea la variable nombre


  // Imprime el saludo con template literal

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Hola, Ana"
                },
                aiMentor: {
                    success: `<p>¡Los template literals hacen tu código mucho más legible que concatenar con +!</p>`,
                    errorHint: `Necesitas: <code>const nombre = "Ana"; console.log(\`Hola, \${nombre}\`);</code>`
                }
            },
            {
                id: 56,
                language: "javascript",
                title: "Nivel 56: Operador Ternario",
instructionsQuick: `
          <p>condición ? valorSiTrue : valorSiFalse es una forma corta de escribir un if/else de una línea.</p>
          <pre><code>let edad = 20;
console.log(edad >= 18 ? "Adulto" : "Menor");</code></pre>
          <p>⚠️ El separador es dos puntos (:), no coma.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con edad = 20, imprime "Adulto" o "Menor" usando el operador ternario según si edad >= 18.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender el operador ternario, una forma corta de escribir un if/else simple en una sola línea.</p>
          <p>El objetivo de hoy: escribir una decisión condicional corta con el operador ternario.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Para decisiones simples de dos caminos, escribir un if/else completo con llaves puede sentirse repetitivo cuando solo necesitas elegir entre dos valores.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como responder "¿lloverá?" con un simple "sí o no" en vez de escribir un párrafo completo explicando las condiciones climáticas — el ternario da la misma decisión, mucho más compacta.
          </div>
          <p>Es extremadamente común en JavaScript moderno para asignar valores condicionalmente en una sola línea, especialmente dentro de template literals.</p>

          <h4>3. Explicación 📖</h4>
          <p>La sintaxis es: <code>condición ? valorSiTrue : valorSiFalse</code>. Se lee como "si la condición es verdadera, usa el primer valor; si no, usa el segundo" — todo en una sola expresión, sin necesitar llaves.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let edad = 20;
console.log(edad &gt;= 18 ? "Adulto" : "Menor");</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">edad &gt;= 18</span>
            <span class="anatomy-explain">La condición a evaluar.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">? "Adulto"</span>
            <span class="anatomy-explain">El valor a usar SI la condición es true.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">: "Menor"</span>
            <span class="anatomy-explain">El valor a usar SI la condición es false.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let edad = 20;
  console.log(edad &gt;= 18 ? "Adulto" : "Menor");
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; Adulto</div>
          </div>
          <p>Como 20 SÍ es mayor o igual a 18, la condición es true, así que se usó el primer valor: "Adulto" — todo evaluado y resuelto en una sola línea de código.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El operador ternario es el ÚNICO operador en JavaScript que usa TRES partes (condición, ?, :) — de ahí su nombre "ternario" (de "tres"), a diferencia de la mayoría de operadores que usan una o dos partes.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>let resultado = edad &gt;= 18 ? "Adulto", "Menor";</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>let resultado = edad >= 18 ? "Adulto" : "Menor";</code></div>
          </div>
          <p>El separador entre las dos opciones es DOS PUNTOS (:), no una coma — un error común al confundirlo con la sintaxis de listas o parámetros de función.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa el ternario SOLO para decisiones simples de dos caminos — para lógica más compleja, usa if/else normal.</li><li>Es ideal dentro de template literals: \`Eres \${edad >= 18 ? "adulto" : "menor"}\`.</li><li>No anides demasiados ternarios juntos — se vuelve difícil de leer rápidamente.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — disponibilidad de producto</div>
            <pre><code>let stock = 0;
console.log(stock &gt; 0 ? "Disponible" : "Agotado");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — resultado de un juego</div>
            <pre><code>let puntos = 100;
console.log(puntos &gt;= 100 ? "¡Ganaste!" : "Sigue intentando");</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (estado de conexión de usuario)</div>
            <pre><code>let activo = true;
console.log(\`Estado: \${activo ? "En línea" : "Desconectado"}\`);</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿El operador ternario puede reemplazar CUALQUIER if/else, sin importar qué tan complejo sea? Piénsalo antes de ver la respuesta...</summary>
            <p>No es lo ideal — funciona bien para decisiones SIMPLES de dos caminos con un solo valor cada uno, pero si necesitas ejecutar varias líneas de código en cada camino (no solo devolver un valor), un if/else normal sigue siendo más claro y apropiado.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con edad = 20, imprime "Adulto" o "Menor" usando el operador ternario según si edad >= 18.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>condición ? valorSiTrue : valorSiFalse es la sintaxis del ternario.</li><li>Es una forma corta de un if/else simple, en una sola línea.</li><li>El separador entre valores es dos puntos (:), no coma.</li><li>Ideal para decisiones simples, especialmente dentro de template literals.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔄 En el próximo nivel repetirás código con el bucle while.</div>
        `,
                startCode: `<script>
  let edad = 20;

  // Imprime "Adulto" o "Menor" con el operador ternario

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Adulto"
                },
                aiMentor: {
                    success: `<p>¡El operador ternario es súper útil para decisiones simples de una sola línea!</p>`,
                    errorHint: `Necesitas: <code>console.log(edad >= 18 ? "Adulto" : "Menor");</code>`
                }
            },
            {
                id: 57,
                language: "javascript",
                title: "Nivel 57: Bucle While",
                instructionsQuick: `
          <p>while (condición) {...} repite mientras la condición sea true — debes incrementar manualmente dentro del bloque.</p>
          <pre><code>let i = 1;
while (i &lt;= 3) {
  console.log(i);
  i++;
}</code></pre>
          <p>⚠️ Olvidar el incremento causa un bucle infinito.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Usa un bucle while para imprimir los números 1, 2 y 3.</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender el bucle while, otra forma de repetir código, distinta del for, útil cuando no sabes de antemano cuántas veces se repetirá.</p>
          <p>El objetivo de hoy: escribir un bucle while que cuente hasta 3.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>El bucle for es ideal cuando sabes exactamente cuántas veces repetir algo — pero a veces necesitas repetir "hasta que algo pase", sin saber el número exacto de antemano.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Un bucle for es como decir "da exactamente 10 pasos". Un bucle while es como decir "sigue caminando MIENTRAS haya camino" — repites sin un número fijo, solo hasta que la condición ya no se cumpla.
          </div>
          <p>while es esencial para situaciones donde el número de repeticiones depende de datos que cambian dinámicamente, no de un contador fijo conocido de antemano.</p>

          <h4>3. Explicación 📖</h4>
          <p><code>while (condición) { ... }</code> repite el bloque de código MIENTRAS la condición sea true. A diferencia de for, no tiene una sintaxis especial para inicializar o incrementar — tú debes hacerlo manualmente dentro del bloque.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>let i = 1;
while (i &lt;= 3) {
  console.log(i);
  i++;
}</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">let i = 1;</span>
            <span class="anatomy-explain">Inicializas el contador ANTES del while — a diferencia de for, esto va fuera.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">while (i &lt;= 3)</span>
            <span class="anatomy-explain">La condición — sigue repitiendo mientras sea true.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">i++;</span>
            <span class="anatomy-explain">Debes incrementar manualmente DENTRO del bloque, o el bucle nunca terminaría.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  let i = 1;
  while (i &lt;= 3) {
    console.log(i);
    i++;
  }
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 1<br>&gt; 2<br>&gt; 3</div>
          </div>
          <p>El bucle while imprimió 1, 2 y 3 — exactamente el mismo resultado que un bucle for equivalente, pero con la inicialización y el incremento escritos por separado, no en una sola línea.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existe una variante, do...while, que ejecuta el bloque AL MENOS una vez, incluso si la condición es false desde el principio — mientras que while normal podría no ejecutarse ni una sola vez si la condición ya es false al llegar.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>let i = 1;
while (i &lt;= 3) {
  console.log(i);
}</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>let i = 1;
while (i &lt;= 3) {
  console.log(i);
  i++;
}</code></div>
          </div>
          <p>Olvidar el incremento (i++) dentro del bloque crea un BUCLE INFINITO — i nunca cambia, la condición siempre es true, y el navegador se congela. Es el error más común con while.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>SIEMPRE verifica que algo dentro del bloque eventualmente haga que la condición se vuelva false.</li><li>Usa while cuando no sabes de antemano cuántas repeticiones necesitas; usa for cuando sí lo sabes.</li><li>Ten mucho cuidado con bucles infinitos — si tu página se congela, revisa primero tus bucles while.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — cuenta regresiva</div>
            <pre><code>let contador = 5;
while (contador &gt; 0) {
  console.log(contador);
  contador--;
}</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — restar hasta llegar a 0</div>
            <pre><code>let saldo = 100;
while (saldo &gt; 0) {
  saldo -= 25;
}
console.log(saldo);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (reintentar una acción hasta 3 veces)</div>
            <pre><code>let intentos = 0;
let exito = false;
while (!exito &amp;&amp; intentos &lt; 3) {
  intentos++;
}</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Qué pasa si la condición del while es false desde el principio? Piénsalo antes de ver la respuesta...</summary>
            <p>El bloque de código NUNCA se ejecuta, ni una sola vez — while revisa la condición ANTES de cada vuelta, incluyendo la primera. Si necesitas que se ejecute al menos una vez sin importar la condición, existe do...while.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Usa un bucle while para imprimir los números 1, 2 y 3.</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>while (condición) { ... } repite mientras la condición sea true.</li><li>A diferencia de for, la inicialización e incremento van por separado.</li><li>Olvidar el incremento causa un bucle infinito — el error más común.</li><li>Úsalo cuando no sabes de antemano cuántas repeticiones necesitas.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🏹 En el próximo nivel escribirás funciones más cortas con funciones flecha.</div>
        `,
                startCode: `<script>
  // Escribe tu bucle while aquí

</script>`,
                validation: {
                    type: "multipleConsole",
                    expectedOutput: ["1", "2", "3"]
                },
                aiMentor: {
                    success: `<p>¡Bien hecho! while es perfecto cuando no sabes de antemano cuántas veces vas a repetir algo.</p>`,
                    errorHint: `Necesitas algo como: <code>let i = 1; while (i <= 3) { console.log(i); i++; }</code>`
                }
            },
            {
                id: 58,
                language: "javascript",
                title: "Nivel 58: Funciones Flecha",
instructionsQuick: `
          <p>(parámetros) => código es la forma corta de escribir una función.</p>
          <pre><code>const sumar = (a, b) =&gt; {
  return a + b;
};
console.log(sumar(2, 3));</code></pre>
          
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea una función flecha llamada sumar que reciba dos parámetros y los sume, e imprime sumar(2, 3) (debe dar 5).</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 5 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender las funciones flecha (arrow functions), una forma más corta y moderna de escribir funciones.</p>
          <p>El objetivo de hoy: crear una función flecha y usarla.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>La sintaxis "function nombre() {}" que ya conoces funciona bien, pero JavaScript moderno ofrece una forma más compacta, muy usada en código profesional actual.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Si "function" es escribir una carta formal completa, una función flecha es como un mensaje de texto directo — dice lo mismo, con menos palabras de por medio.
          </div>
          <p>Las funciones flecha son extremadamente comunes en JavaScript moderno — las verás en casi cualquier código profesional actual, especialmente con forEach, map y otros métodos.</p>

          <h4>3. Explicación 📖</h4>
          <p>Una función flecha se escribe como <code>(parámetros) =&gt; { código }</code>. Si el cuerpo es una sola línea que solo devuelve un valor, puedes omitir las llaves y la palabra return: <code>(parámetros) =&gt; expresión</code>.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const sumar = (a, b) =&gt; {
  return a + b;
};
console.log(sumar(2, 3));</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">const sumar =</span>
            <span class="anatomy-explain">Guarda la función en una variable, en vez de usar la palabra "function".</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">(a, b) =&gt;</span>
            <span class="anatomy-explain">Los parámetros, seguidos de la "flecha" — así se identifica una función flecha.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">{ return a + b; }</span>
            <span class="anatomy-explain">El cuerpo de la función, igual que antes.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  const sumar = (a, b) =&gt; {
    return a + b;
  };
  console.log(sumar(2, 3));
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; 5</div>
          </div>
          <p>sumar(2, 3) ejecuta la función flecha con a=2 y b=3, devolviendo 5 — funciona exactamente igual que una función normal, solo con sintaxis distinta.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Cuando una función flecha tiene un solo parámetro, puedes omitir los paréntesis alrededor de él: n =&gt; n * 2 — pero con 0 o 2+ parámetros, los paréntesis son obligatorios.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>const sumar = (a, b) =&gt; return a + b;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>const sumar = (a, b) =&gt; a + b; // sin llaves ni return, para una sola expresión</code></div>
          </div>
          <p>Si usas la forma corta (sin llaves), NO puedes usar la palabra "return" — se asume automáticamente. Si necesitas "return" explícito, entonces sí necesitas las llaves alrededor.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Usa la forma corta (sin llaves) para funciones de una sola línea que solo devuelven un valor.</li><li>Usa la forma con llaves cuando necesites varias líneas de código o lógica más compleja.</li><li>Las funciones flecha son muy comunes como argumento de forEach, map, y otros métodos de array.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — forma corta, un parámetro</div>
            <pre><code>const doble = n =&gt; n * 2;
console.log(doble(5));</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — sin parámetros</div>
            <pre><code>const saludar = () =&gt; console.log("Hola");
saludar();</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (combinada con forEach)</div>
            <pre><code>const nombres = ["Ana", "Luis"];
nombres.forEach(n =&gt; console.log(n));</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Una función flecha con CERO parámetros necesita paréntesis vacíos de todos modos? Piénsalo antes de ver la respuesta...</summary>
            <p>Sí — con cero parámetros, los paréntesis vacíos () son obligatorios: () =&gt; console.log("Hola"). Solo se pueden omitir los paréntesis cuando hay EXACTAMENTE un parámetro.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Crea una función flecha llamada sumar que reciba dos parámetros y los sume, e imprime sumar(2, 3) (debe dar 5).</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>(parámetros) =&gt; { código } es la sintaxis de una función flecha.</li><li>Se puede omitir llaves y return para una sola expresión.</li><li>Son muy comunes en JavaScript moderno, especialmente con métodos de array.</li><li>Un solo parámetro permite omitir los paréntesis; cero o varios, los requieren.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🔤 En el próximo nivel usarás métodos de string como .toUpperCase().</div>
        `,
                startCode: `<script>
  // Crea la función flecha sumar


  // Imprime sumar(2, 3)

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "5"
                },
                aiMentor: {
                    success: `<p>¡Las funciones flecha son el estándar moderno para escribir funciones cortas!</p>`,
                    errorHint: `Necesitas: <code>const sumar = (a, b) => a + b; console.log(sumar(2, 3));</code>`
                }
            },
            {
                id: 59,
                language: "javascript",
                title: "Nivel 59: Métodos de String",
                instructionsQuick: `
          <p>Los métodos de string (texto.metodo()) transforman texto. .toUpperCase() convierte a mayúsculas.</p>
          <pre><code>const texto = "Hola Mundo";
console.log(texto.toUpperCase());</code></pre>
          <p>⚠️ No modifican el original — los strings son inmutables.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con texto = "Hola Mundo", imprime texto.toUpperCase() (debe dar "HOLA MUNDO").</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 4 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Vas a aprender métodos de string, funciones ya incluidas en JavaScript para transformar texto — empezando por .toUpperCase().</p>
          <p>El objetivo de hoy: convertir un texto a mayúsculas.</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Constantemente necesitas transformar texto: convertirlo a mayúsculas, buscar dentro de él, cortarlo en partes — hacerlo manualmente sería tedioso.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Los métodos de string son como herramientas ya incluidas en una caja de herramientas — no tienes que fabricar tu propio destornillador (función) para cada tarea común, ya viene incluido y listo para usar.
          </div>
          <p>Vas a usar métodos de string constantemente en cualquier proyecto real — validar formularios, mostrar texto formateado, buscar palabras clave.</p>

          <h4>3. Explicación 📖</h4>
          <p>Un método de string se llama con un punto después del texto o variable: <code>texto.metodo()</code>. <code>.toUpperCase()</code> devuelve el texto completo en mayúsculas, sin modificar el original (los strings son "inmutables" en JavaScript).</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const texto = "Hola Mundo";
console.log(texto.toUpperCase());</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">texto.toUpperCase()</span>
            <span class="anatomy-explain">Llama al método — devuelve una NUEVA versión en mayúsculas, sin cambiar la variable "texto" original.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;script&gt;
  const texto = "Hola Mundo";
  console.log(texto.toUpperCase());
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:monospace;background:#1e1e1e;color:#9cdcfe;padding:10px;border-radius:6px;font-size:0.85rem;">&gt; HOLA MUNDO</div>
          </div>
          <p>"Hola Mundo" se convirtió en "HOLA MUNDO" — pero si imprimieras "texto" de nuevo después, seguiría diciendo "Hola Mundo", porque .toUpperCase() no modifica el original, solo devuelve una copia transformada.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">Existen decenas de métodos de string útiles: .toLowerCase() (minúsculas), .trim() (quita espacios extra), .includes() (busca si contiene cierto texto), .slice() (corta una parte) — todos siguen el mismo patrón de "texto.metodo()".</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>texto.toUpperCase;</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>texto.toUpperCase();</code></div>
          </div>
          <p>Olvidar los paréntesis () es un error común — sin ellos, JavaScript no EJECUTA el método, solo hace referencia a él sin usarlo.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Recuerda que los métodos de string NO modifican el original — si quieres guardar el resultado, asígnalo a una nueva variable.</li><li>Encadena métodos cuando sea útil: texto.trim().toUpperCase() ejecuta ambos en orden.</li><li>Explora la documentación de MDN cuando necesites un método específico que no conozcas todavía.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — mayúsculas</div>
            <pre><code>const nombre = "ana";
console.log(nombre.toUpperCase());</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — minúsculas</div>
            <pre><code>const grito = "HOLA";
console.log(grito.toLowerCase());</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (quitar espacios de un campo de formulario)</div>
            <pre><code>const correo = "  ana@mail.com  ";
console.log(correo.trim());</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿.toUpperCase() modifica la variable original, o crea una copia nueva? Piénsalo antes de ver la respuesta...</summary>
            <p>Crea una copia nueva — los strings en JavaScript son "inmutables" (no se pueden cambiar directamente). Si quieres "guardar" el resultado, necesitas asignarlo: texto = texto.toUpperCase();</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con texto = "Hola Mundo", imprime texto.toUpperCase() (debe dar "HOLA MUNDO").</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>Los métodos de string se llaman con texto.metodo().</li><li>.toUpperCase() convierte a mayúsculas, sin modificar el original.</li><li>Los strings son inmutables — los métodos devuelven copias nuevas.</li><li>Existen muchos métodos útiles: toLowerCase, trim, includes, slice.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🏗️ ¡Último nivel! Construirás un mini proyecto combinando formulario y evento.</div>
        `,
                startCode: `<script>
  const texto = "Hola Mundo";

  // Imprime texto en mayúsculas

</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "HOLA MUNDO"
                },
                aiMentor: {
                    success: `<p>¡Los métodos de string ahorran muchísimo código manual!</p>`,
                    errorHint: `Necesitas: <code>console.log(texto.toUpperCase());</code>`
                }
            },
            {
                id: 60,
                language: "javascript",
                title: "Nivel 60: Formulario + Evento (Proyecto Final Mini)",
instructionsQuick: `
          <p>.value lee lo que el usuario escribió en un input. Combínalo con addEventListener y template literals.</p>
          <pre><code>const boton = document.getElementById("btn");
boton.addEventListener("click", function() {
  const nombre = document.getElementById("nombre").value;
  console.log(\`Hola, \${nombre}\`);
});</code></pre>
          <p>⚠️ No olvides .value, o obtendrás el elemento completo en vez del texto.</p>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Con un input id="nombre" (value="Carlos") y un botón id="btn", agrega un listener que al hacer clic imprima \`Hola, \${nombre}\` usando el valor del input. ¡Felicidades, completaste JavaScript Intermedio — y con eso, TODO el programa de Kodexa!</p>
        `,
                instructions: `
          <div class="lesson-meta-row">⏱️ Tiempo estimado de lectura: 6 minutos</div>

          <h4>1. ¿Qué aprenderás? 🎯</h4>
          <p>Es hora del proyecto final mini: vas a combinar TODO lo aprendido — seleccionar elementos, eventos, y template literals — en un ejemplo real y funcional.</p>
          <p>El objetivo de hoy: leer el valor de un input y usarlo al hacer clic en un botón. ¡Con esto terminas JavaScript Intermedio!</p>

          <h4>2. ¿Por qué existe? 🤔</h4>
          <p>Hasta ahora has practicado cada concepto por separado — pero los proyectos reales siempre combinan varias piezas trabajando juntas al mismo tiempo.</p>
          <div class="analogy-box">
            <strong>Analogía</strong>
            Es como cocinar tu primer platillo completo después de haber practicado cada técnica por separado (cortar, sazonar, cocinar) — ahora las combinas todas para lograr algo real y útil.
          </div>
          <p>Esta combinación (leer un input + reaccionar a un evento + mostrar el resultado) es literalmente el patrón detrás de la mayoría de la interactividad web: formularios de login, buscadores, calculadoras.</p>

          <h4>3. Explicación 📖</h4>
          <p>Vas a combinar 3 cosas: seleccionar un &lt;input&gt; con getElementById, leer su valor actual con <code>.value</code>, y usar ese valor dentro de un mensaje con template literals — todo disparado por un evento de clic.</p>

          <h4>4. Anatomía 🔬</h4>
          <pre><code>const boton = document.getElementById("btn");
boton.addEventListener("click", function() {
  const nombre = document.getElementById("nombre").value;
  console.log(\`Hola, \${nombre}\`);
});</code></pre>
          <div class="anatomy-item">
            <span class="anatomy-code">document.getElementById("nombre").value</span>
            <span class="anatomy-explain">Lee el TEXTO ACTUAL escrito dentro del input — .value es la propiedad que lo contiene.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">addEventListener("click", ...)</span>
            <span class="anatomy-explain">Todo el código de adentro se ejecuta SOLO cuando se hace clic en el botón.</span>
          </div>
          <div class="anatomy-item">
            <span class="anatomy-code">\`Hola, \${nombre}\`</span>
            <span class="anatomy-explain">El template literal combina el saludo fijo con el valor leído del input.</span>
          </div>

          <h4>5. Visualización 👀</h4>
          <pre><code>&lt;input id="nombre" value="Carlos"&gt;
&lt;button id="btn"&gt;Saludar&lt;/button&gt;
&lt;script&gt;
  document.getElementById("btn").addEventListener("click", function() {
    const nombre = document.getElementById("nombre").value;
    console.log(\`Hola, \${nombre}\`);
  });
&lt;/script&gt;</code></pre>
          <div class="visual-result-box">
            <div class="visual-result-label">Resultado en pantalla</div>
            <div style="font-family:sans-serif;"><input value="Carlos" disabled style="border:1px solid #999;padding:0.3rem;margin-right:0.4rem;"><button disabled style="padding:0.3rem 0.8rem;">Saludar</button></div>
          </div>
          <p>Al hacer clic en "Saludar", el código lee lo que hay escrito en el input ("Carlos") y arma el mensaje "Hola, Carlos" — exactamente el tipo de interacción que ves en formularios reales.</p>

          <h4>6. Curiosidad ✨</h4>
          <div class="curiosity-box">El patrón que acabas de aprender — leer .value de un input al hacer clic en un botón — es literalmente la base de CUALQUIER formulario interactivo en internet, desde un buscador de Google hasta un formulario de registro completo.</div>

          <h4>7. Error común ⚠️</h4>
          <div class="error-compare">
            <div class="error-compare-item wrong"><span class="tag">❌ Incorrecto</span><code>const nombre = document.getElementById("nombre");
console.log(\`Hola, \${nombre}\`);</code></div>
            <div class="error-compare-item right"><span class="tag">✅ Correcto</span><code>const nombre = document.getElementById("nombre").value;
console.log(\`Hola, \${nombre}\`);</code></div>
          </div>
          <p>Olvidar .value es un error muy común — sin él, "nombre" sería el ELEMENTO completo del input (un objeto complejo), no el texto que el usuario escribió adentro.</p>

          <h4>8. Buenas prácticas ✅</h4>
          <ul><li>Siempre agrega .value cuando necesites leer lo que el usuario escribió en un input.</li><li>Lee el valor DENTRO del event listener, para que siempre capture lo más reciente, no un valor viejo.</li><li>Combina selección + evento + template literal como el patrón base de cualquier interacción de formulario.</li></ul>

          <h4>9. Ejemplos 📝</h4>
          <div class="example-card">
            <div class="example-num">Ejemplo 1 — leer un campo de correo</div>
            <pre><code>const email = document.getElementById("correo").value;</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 2 — leer un campo de búsqueda</div>
            <pre><code>const busqueda = document.getElementById("buscador").value;
console.log(\`Buscando: \${busqueda}\`);</code></pre>
            
          </div>
          <div class="example-card">
            <div class="example-num">Ejemplo 3 — uso real (formulario de mensaje con función flecha)</div>
            <pre><code>boton.addEventListener("click", () =&gt; {
  const msj = document.getElementById("mensaje").value;
  console.log(\`Enviando: \${msj}\`);
});</code></pre>
            
          </div>

          <h4>10. Mini reto 💭</h4>
          <details class="mini-challenge">
            <summary>¿Por qué es importante leer .value DENTRO del event listener, y no fuera, antes del clic? Piénsalo antes de ver la respuesta...</summary>
            <p>Porque si lo lees fuera (antes del clic), capturarías el valor que tenía el input en el momento en que CARGÓ la página, no lo que el usuario haya escrito después. Leerlo dentro del listener garantiza que siempre tengas el valor más actual, justo en el momento del clic.</p>
          </details>

          <h4>11. Ejercicio 👇</h4>
          <p>Con un input id="nombre" (value="Carlos") y un botón id="btn", agrega un listener que al hacer clic imprima \`Hola, \${nombre}\` usando el valor del input. ¡Felicidades, completaste JavaScript Intermedio — y con eso, TODO el programa de Kodexa!</p>

          <h4>12. Retroalimentación inteligente 🤖</h4>
          <p>Si tu código no pasa, revisa la pista del error. Si te quedas atorado, usa el botón "Pídele ayuda a la IA".</p>

          <h4>13. Resumen 📌</h4>
          <div class="summary-box"><ul><li>.value lee el texto actual escrito dentro de un input.</li><li>Combinar selección + evento + template literal es el patrón base de formularios interactivos.</li><li>Siempre lee .value DENTRO del event listener para capturar el valor más reciente.</li><li>¡Completaste las 60 lecciones de Kodexa! HTML, CSS y JavaScript, de básico a intermedio.</li></ul></div>

          <h4>14. Siguiente lección ➡️</h4>
          <div class="next-lesson-box">🎉 ¡Termina el programa completo! Ahora puedes construir tu Proyecto Final guiado, o explorar la Ruta Full Stack completa.</div>
        `,
                startCode: `<input id="nombre" value="Carlos">
<button id="btn">Saludar</button>
<script>
  // Agrega tu listener aquí


  // No borres esta línea (simula el clic para probar tu código):
  document.getElementById("btn").click();
</script>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Hola, Carlos"
                },
                aiMentor: {
                    success: `<p>🎉 ¡Felicidades! Completaste JavaScript Intermedio. Ya sabes combinar objetos, arrays, eventos y el DOM — las piezas fundamentales de cualquier aplicación web interactiva.</p>`,
                    errorHint: `Necesitas: <code>document.getElementById("btn").addEventListener("click", () => { console.log("Hola, " + document.getElementById("nombre").value); });</code>`
                }
            }
        ]
    } // Fin del módulo Javascript

}; // Fin de lessonMo

// --- Crear lista plana de todas las lecciones ---
const allLessonsFlat = Object.values(lessonModules)
  .flatMap(module => module.lessons);