// --- Kodexa: Funciones de IA reutilizables (mentor real vía API de Claude) ---
// Centraliza las 4 capacidades de IA de la plataforma:
//   1. Explicar errores  → explainError()
//   2. Revisar código     → reviewCode()
//   3. Generar ejercicios → generateExercise()
//   4. Recomendar temas   → recommendTopics()
// Todas devuelven texto/HTML simple listo para insertar en el DOM, o un
// objeto estructurado (generateExercise) cuando se necesita JSON.

const KodexaAI = (function () {
  const API_URL = "https://api.anthropic.com/v1/messages";
  const MODEL = "claude-sonnet-4-6";

  async function callClaude(system, userContent, maxTokens) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens || 1000,
        system,
        messages: [{ role: "user", content: userContent }]
      })
    });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    const data = await response.json();
    return data.content?.map(b => b.text || '').join('') || '';
  }

  // ─── 1. Explicar errores ───
  // Dado el mensaje de error (o la pista del validador) y el código del
  // estudiante, da una explicación simple de QUÉ está mal y POR QUÉ, sin
  // regalar la solución completa. Versión mejorada: reconoce lo que el
  // estudiante ya hizo bien (reduce la frustración), repasa brevemente el
  // concepto en juego, y da DOS pistas de dificultad creciente en vez de
  // una sola — así quien necesita solo un empujón no tiene que leer la
  // pista más reveladora, pero quien sigue atorado la tiene disponible.
  async function explainError(errorMessage, userCode, lessonTopic) {
    const system = `Eres un mentor de programación paciente para Kodexa, una plataforma educativa de código para principiantes hispanohablantes.
El estudiante se equivocó en un ejercicio. Tu tarea, en este orden:
1. Si algo de su código ya está bien encaminado, reconócelo brevemente en UNA frase (esto reduce la frustración) — pero sé honesto, si no hay nada rescatable, omite este paso.
2. Repasa en 1 frase MUY simple el concepto de programación en juego (no la solución, el concepto general).
3. Señala probablemente EN QUÉ PARTE de su código está el problema (cita una línea o fragmento corto con <code>).
4. Da DOS pistas de dificultad creciente, en una lista: la primera vaga (una idea general de qué revisar), la segunda más concreta (casi apuntando a la sintaxis exacta, pero SIN escribir la solución completa ni el código corregido entero).
Responde SOLO en HTML simple (<p>, <code>, <ul><li>, <pre><code>). Sin markdown, sin encabezados. Máximo 4 párrafos/elementos cortos en total. Tono: paciente, alentador, directo — nunca condescendiente.`;
    const userContent = `Tema: ${lessonTopic || 'programación web'}
Error/pista del validador: ${errorMessage}

Código del estudiante:
${userCode}

Ayúdame a entender qué está mal sin darme la respuesta completa.`;
    return callClaude(system, userContent, 750);
  }

  // ─── 2. Revisar código ───
  // Para el Playground: code review libre de un proyecto que el estudiante
  // está construyendo (no es una lección con respuesta "correcta"). Versión
  // mejorada: incluye un nivel general de un vistazo, revisa accesibilidad
  // y buenas prácticas básicas de seguridad (no solo estilo/legibilidad), y
  // siempre cierra con UN siguiente paso concreto y accionable — no solo
  // observaciones sueltas que dejan al estudiante sin saber qué hacer después.
  async function reviewCode(code, languageHint) {
    const system = `Eres un revisor de código (code reviewer) amigable para Kodexa, dirigido a estudiantes principiantes/intermedios hispanohablantes.
Revisa el código que te dan y responde EXACTAMENTE en este orden:
1. Un <p> que empiece con "<strong>Nivel general:</strong>" seguido de una palabra (Sólido / En progreso / Necesita trabajo) y una frase justificándolo.
2. Un resumen breve (1 frase) de qué hace el código.
3. 3-5 observaciones puntuales en sus propios <p>, cada una con un emoji al inicio: ✅ para buenas prácticas que ya aplica, 💡 para mejoras de legibilidad/organización, ⚠️ para problemas reales (incluye errores de sintaxis evidentes si los hay), y ♿ para accesibilidad o seguridad básica cuando aplique (alt en imágenes, labels en formularios, no usar innerHTML con datos de usuario sin sanitizar, etc. — solo si es relevante al código dado, no lo fuerces).
4. Un <p> final que empiece con "<strong>Siguiente paso:</strong>" con UNA acción concreta y específica que el estudiante puede hacer ahora mismo para mejorar el proyecto (no genérica).
Responde SOLO en HTML simple (<p>, <code>, <pre><code>, <ul><li>, <strong>). Sin markdown, sin encabezados h1-h6. Tono constructivo, nunca condescendiente. Máximo 7 elementos en total.`;
    const userContent = `Lenguaje principal: ${languageHint || 'HTML/CSS/JS combinados'}

Código a revisar:
${code}`;
    return callClaude(system, userContent, 1100);
  }

  // ─── 3. Generar ejercicios ───
  // Crea un mini-reto de práctica nuevo sobre un tema, para usar en el
  // Playground como punto de partida. Devuelve un OBJETO estructurado.
  async function generateExercise(topic, level) {
    const system = `Eres un diseñador de ejercicios de programación para Kodexa, una plataforma educativa hispanohablante para principiantes.
Genera UN ejercicio corto de práctica sobre el tema indicado, en el nivel solicitado.
Responde ÚNICAMENTE con un objeto JSON válido (sin texto antes ni después, sin markdown, sin \`\`\`), con esta forma exacta:
{
  "title": "Título corto del ejercicio",
  "instructions": "Instrucciones claras de 2-4 oraciones en HTML simple (<p>, <code>), explicando qué debe construir el estudiante",
  "starterCode": "Código HTML inicial (string), con comentarios <!-- --> guiando dónde escribir"
}`;
    const userContent = `Tema: ${topic}
Nivel: ${level || 'principiante'}

Genera el ejercicio en formato JSON tal como se indicó.`;
    const raw = await callClaude(system, userContent, 900);
    try {
      const cleaned = raw.replace(/```json|```/g, '').trim();
      return JSON.parse(cleaned);
    } catch (e) {
      console.error('No se pudo interpretar el ejercicio generado:', e, raw);
      return null;
    }
  }

  // ─── 4. Recomendar temas ───
  // Dado un resumen del progreso del estudiante, sugiere en qué enfocarse
  // a continuación. Devuelve HTML simple, pensado para una tarjeta del dashboard.
  async function recommendTopics(progressSummary) {
    const system = `Eres un consejero académico para Kodexa, una plataforma educativa de programación para principiantes hispanohablantes.
Con base en el resumen de progreso del estudiante, recomienda en qué debería enfocarse a continuación.
Responde con:
1. Una recomendación principal (1-2 oraciones) sobre el siguiente tema o ruta a reforzar.
2. Una razón breve basada en sus datos reales (no inventes datos que no te dieron).
Responde SOLO en HTML simple (<p>, <strong>). Máximo 2 párrafos cortos. Tono motivador y específico, no genérico.`;
    const userContent = `Resumen de progreso del estudiante:
${progressSummary}

Dame una recomendación personalizada de qué estudiar después.`;
    return callClaude(system, userContent, 400);
  }

  return { explainError, reviewCode, generateExercise, recommendTopics };
})();
