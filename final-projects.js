// --- Kodexa: Proyectos Finales Guiados ---
// Un "brief" (encargo) por curso, con una checklist de requisitos que se
// autoevalúa en el cliente contra el código del estudiante. Esto NO es un
// validador estricto como el de las lecciones (no bloquea nada ni da
// puntos) — es una guía de autoevaluación: "¿ya cumplo esto?". El
// estudiante decide cuándo está listo para guardarlo y publicarlo en su
// portafolio (ver proyectos.html).
//
// Cada requisito tiene un `check(code)` que recibe el código COMBINADO
// (HTML + CSS + JS, tal como lo escribe el estudiante en un solo editor,
// igual que en las lecciones) y devuelve true/false. Son heurísticas con
// expresiones regulares — simples a propósito, para no fallar por
// variaciones de formato de código válidas.

const FINAL_PROJECTS = {
  html: {
    course: 'html',
    title: 'Proyecto Final: Página Web Completa',
    tagline: 'Construye una página de una sola pantalla que muestre todo lo que aprendiste en la ruta de HTML.',
    brief: `
      <p>Vas a construir una <strong>página web completa de una sola pantalla</strong> (una landing page personal, un perfil, o el tema que prefieras) que demuestre todo lo que aprendiste en HTML: estructura semántica, formularios, tablas, listas e imágenes.</p>
      <p>No hay una única forma "correcta" — usa tu creatividad. La checklist de abajo es una guía, no un examen: márcala tú mismo conforme vayas construyendo.</p>
    `,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi Proyecto Final — HTML</title>
</head>
<body>
  <header>
    <h1>Tu título aquí</h1>
  </header>

  <main>
    <!-- Construye aquí el contenido principal de tu página -->

  </main>

  <footer>
    <p>Tu nombre © 2026</p>
  </footer>
</body>
</html>`,
    requirements: [
      { id: 'semantic', text: 'Usa al menos 3 etiquetas semánticas distintas (header, nav, main, footer, section, article)',
        check: code => ['header','nav','main','footer','section','article'].filter(tag => new RegExp(`<${tag}[\\s>]`, 'i').test(code)).length >= 3 },
      { id: 'form', text: 'Incluye un formulario con al menos 2 campos (input, select o textarea)',
        check: code => /<form/i.test(code) && (code.match(/<input|<select|<textarea/gi) || []).length >= 2 },
      { id: 'list-or-table', text: 'Incluye una tabla (table) o una lista (ul/ol) con contenido real',
        check: code => /<table/i.test(code) || /<(ul|ol)[\s>][\s\S]*?<li/i.test(code) },
      { id: 'image', text: 'Incluye al menos una imagen con atributo alt descriptivo',
        check: code => /<img[^>]*\balt\s*=\s*["'][^"']+["']/i.test(code) },
      { id: 'paragraphs', text: 'Tiene al menos 5 bloques de texto (párrafos, encabezados, etc.)',
        check: code => (code.match(/<(p|h[1-6])[\s>]/gi) || []).length >= 5 }
    ]
  },

  css: {
    course: 'css',
    title: 'Proyecto Final: Landing Page Profesional',
    tagline: 'Dale estilo real a una landing page: layout moderno, colores propios, y un toque de interactividad visual.',
    brief: `
      <p>Vas a construir una <strong>landing page con estilo profesional</strong> — piensa en la página de inicio de un producto, servicio o portafolio. El HTML puede ser simple; el foco aquí es tu CSS.</p>
      <p>La checklist de abajo es una guía, no un examen: márcala tú mismo conforme vayas construyendo.</p>
    `,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi Proyecto Final — CSS</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: sans-serif; }

    /* Escribe tu CSS aquí */

  </style>
</head>
<body>
  <header class="hero">
    <h1>Tu producto o servicio</h1>
    <p>Una frase que lo describa</p>
    <button class="cta">Empezar</button>
  </header>

  <section class="features">
    <div class="feature-card">Característica 1</div>
    <div class="feature-card">Característica 2</div>
    <div class="feature-card">Característica 3</div>
  </section>
</body>
</html>`,
    requirements: [
      { id: 'layout', text: 'Usa Flexbox o Grid para organizar el layout (display: flex o display: grid)',
        check: code => /display\s*:\s*(flex|grid)/i.test(code) },
      { id: 'transition', text: 'Define al menos una transición o animación (transition o animation)',
        check: code => /(transition|animation)\s*:/i.test(code) },
      { id: 'colors', text: 'Usa al menos 3 colores personalizados (hex, rgb o nombre, más allá de negro/blanco)',
        check: code => {
          const matches = code.match(/#[0-9a-f]{3,6}\b|rgb\([^)]+\)/gi) || [];
          const unique = new Set(matches.map(m => m.toLowerCase()));
          return unique.size >= 3;
        } },
      { id: 'responsive', text: 'Es responsive: usa al menos una media query (@media)',
        check: code => /@media/i.test(code) },
      { id: 'visual-detail', text: 'Usa border-radius o box-shadow en algún elemento',
        check: code => /(border-radius|box-shadow)\s*:/i.test(code) }
    ]
  },

  javascript: {
    course: 'javascript',
    title: 'Proyecto Final: Aplicación Interactiva',
    tagline: 'Construye una mini-aplicación funcional: algo con lo que el usuario pueda interactuar de verdad.',
    brief: `
      <p>Vas a construir una <strong>mini-aplicación interactiva</strong> — una lista de tareas, una calculadora, un juego simple, un generador de algo. Lo que se te ocurra, mientras reaccione a lo que el usuario hace.</p>
      <p>La checklist de abajo es una guía, no un examen: márcala tú mismo conforme vayas construyendo.</p>
    `,
    starterCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Mi Proyecto Final — JavaScript</title>
  <style>
    body { font-family: sans-serif; padding: 2rem; }
  </style>
</head>
<body>
  <h1>Tu aplicación</h1>
  <div id="app"></div>

  <script>
    // Escribe tu JavaScript aquí

  </script>
</body>
</html>`,
    requirements: [
      { id: 'event', text: 'Usa al menos un event listener (addEventListener)',
        check: code => /addEventListener/.test(code) },
      { id: 'dom', text: 'Manipula el DOM: crea o modifica elementos (createElement, innerHTML, textContent...)',
        check: code => /createElement|\.innerHTML\s*=|\.textContent\s*=|\.append(Child)?\(/.test(code) },
      { id: 'array-method', text: 'Usa un array y al menos un método de array (push, map, filter, forEach...)',
        check: code => /\[\s*.*\]/.test(code) && /\.(push|pop|map|filter|forEach|find|includes|reduce)\s*\(/.test(code) },
      { id: 'arrow', text: 'Usa al menos una función flecha (=>)',
        check: code => /=>/.test(code) },
      { id: 'state', text: 'Guarda algún dato dinámico en una variable que cambia con el uso (let/const que se actualiza)',
        check: code => /\blet\s+\w+/.test(code) }
    ]
  }
};
