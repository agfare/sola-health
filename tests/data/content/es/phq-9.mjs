// Contenido largo para /tests/es/test-de-depresion-phq-9/. Mismo formato que data/content/phq-9.mjs.
export default {
  intro:
    'El PHQ-9 es un test de depresión de 9 preguntas que usan médicos en todo el mundo. Pregunta con qué frecuencia has notado síntomas comunes de depresión en las últimas 2 semanas y te da una puntuación de 0 a 27. Toma unos 3 minutos y ves tu resultado al instante.',

  lastUpdated: '2026-11-28',
  reviewedBy: null,

  sections: [
    {
      id: 'que-es',
      title: '¿Qué es el PHQ-9?',
      html: `<p>El Cuestionario sobre la Salud del Paciente-9 (PHQ-9) es uno de los cuestionarios de depresión más usados del mundo. Lo desarrollaron Kurt Kroenke, Robert Spitzer y Janet Williams, y se publicó en 2001. Médicos, terapeutas e investigadores lo usan para detectar la depresión y seguir cómo cambian los síntomas con el tiempo.</p>
<p>Cada una de sus 9 preguntas corresponde a uno de los síntomas que los profesionales revisan al evaluar la depresión: pérdida de interés, ánimo bajo, problemas de sueño, cansancio, cambios en el apetito, sentirse mal con uno mismo, dificultad para concentrarse, moverse más lento o estar inquieto, y pensamientos de hacerse daño.</p>
<p>En esta página usamos la versión oficial en español para México, publicada por los autores del cuestionario.</p>`,
    },
    {
      id: 'puntuacion',
      title: 'Cómo se calcula el PHQ-9',
      html: `<p>En cada pregunta eliges con qué frecuencia te afectó el problema en las últimas 2 semanas:</p>
<ul>
  <li><strong>Para nada</strong>: 0 puntos</li>
  <li><strong>Varios días</strong>: 1 punto</li>
  <li><strong>Más de la mitad de los días</strong>: 2 puntos</li>
  <li><strong>Casi todos los días</strong>: 3 puntos</li>
</ul>
<p>Tu total es la suma de las 9 respuestas, de 0 a 27. Los autores del PHQ-9 agruparon las puntuaciones en cinco niveles de intensidad:</p>`,
      rangesTable: true,
    },
    {
      id: 'significado',
      title: 'Qué significa tu puntuación del PHQ-9',
      html: `<p><strong>0–4, mínima.</strong> Pocos o ningún síntoma de depresión. Todos tenemos días bajos, y esta puntuación sugiere que no forman un patrón.</p>
<p><strong>5–9, leve.</strong> Hay algunos síntomas, como poca energía o peor sueño, pero normalmente no te impiden seguir con tu día. Vale la pena prestar atención a cómo te sientes y repetir el test en unas semanas.</p>
<p><strong>10–14, moderada.</strong> Una puntuación de 10 o más es el punto de corte más común que usan los médicos para recomendar una evaluación más completa. En este nivel, los síntomas suelen afectar el trabajo, las relaciones o la motivación. Hablar con un médico o un profesional de salud mental es un buen siguiente paso.</p>
<p><strong>15–19, moderadamente grave.</strong> Es probable que los síntomas estén afectando claramente tu vida diaria. Se recomienda buscar apoyo profesional. Tratamientos como la terapia psicológica, los medicamentos o ambos ayudan a muchas personas.</p>
<p><strong>20–27, grave.</strong> Es probable que los síntomas hagan muy difícil el día a día. Por favor, contacta pronto a un médico o a un profesional de salud mental.</p>
<p>Sea cual sea tu total, la pregunta 9 importa por sí sola. Si has tenido cualquier pensamiento de que estarías mejor muerto(a) o de hacerte daño, por favor habla con alguien hoy. Encontrarás líneas de crisis al final de esta página.</p>`,
    },
    {
      id: 'precision',
      title: '¿Qué tan preciso es el PHQ-9?',
      html: `<p>El PHQ-9 se ha estudiado en cientos de investigaciones. Un gran análisis publicado en el BMJ en 2019, que reunió datos individuales de decenas de estudios, encontró que una puntuación de 10 o más detectaba a la mayoría de las personas con depresión mayor y descartaba correctamente a la mayoría de las que no la tenían.</p>
<p>Aun así, ningún cuestionario es perfecto. Algunas personas con depresión puntúan por debajo de 10, y otras puntúan alto por estrés, duelo, una enfermedad física o falta de sueño. Por eso el PHQ-9 es una <strong>herramienta de detección, no un diagnóstico</strong>. Solo un profesional calificado puede diagnosticar la depresión, después de hablar contigo sobre tus síntomas y tu situación.</p>`,
    },
    {
      id: 'despues',
      title: 'Qué hacer después del test',
      html: `<ul>
  <li><strong>Anota tu puntuación y la fecha.</strong> El PHQ-9 es más útil cuando lo repites. Hacerlo cada 2 a 4 semanas muestra si las cosas mejoran o empeoran.</li>
  <li><strong>Compártela con un médico.</strong> Si tu puntuación es de 10 o más, o si te preocupa cualquier resultado, lleva tu puntuación a un médico o a un profesional de salud mental. Muchos usan el PHQ-9, así que el número les da un punto de partida rápido.</li>
  <li><strong>Cuida lo básico.</strong> Dormir con regularidad, moverte cada día, salir al aire libre y estar en contacto con personas de confianza no sustituyen un tratamiento, pero apoyan tu estado de ánimo en cualquier nivel.</li>
  <li><strong>Busca ayuda de inmediato si no te sientes a salvo.</strong> Llama al número de emergencias de tu país o a una línea de crisis.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: '¿El PHQ-9 puede decirme si tengo depresión?',
      a: 'No. El PHQ-9 es un cuestionario de detección. Muestra qué tan intensos son tus síntomas y si conviene una evaluación profesional, pero solo un médico o un profesional de salud mental puede diagnosticar la depresión.',
    },
    {
      q: '¿Qué puntuación del PHQ-9 se considera depresión?',
      a: 'Una puntuación de 10 o más es el punto de corte más común para una posible depresión mayor y un motivo para hablar con un profesional. De 5 a 9 sugiere síntomas leves, y menos de 5, síntomas mínimos.',
    },
    {
      q: '¿Cada cuánto debo hacer el PHQ-9?',
      a: 'Las preguntas cubren las últimas 2 semanas, así que hacerlo más de una vez cada 2 semanas no aporta mucho. Repetirlo cada 2 a 4 semanas es una forma común de seguir los cambios, por ejemplo al empezar un tratamiento.',
    },
    {
      q: '¿Cuál es la diferencia entre el PHQ-9 y el GAD-7?',
      a: 'El PHQ-9 mide síntomas de depresión y el GAD-7 mide síntomas de ansiedad. Los creó el mismo grupo de investigación y a menudo se usan juntos, porque la depresión y la ansiedad suelen aparecer al mismo tiempo.',
    },
    {
      q: '¿Este test del PHQ-9 es gratuito y privado?',
      a: 'Sí. Es gratuito y no necesitas registrarte. Tu puntuación se calcula en tu navegador y tus respuestas no se envían a ningún lado.',
    },
    {
      q: '¿Qué es el PHQ-2?',
      a: 'El PHQ-2 es una versión corta que usa solo las dos primeras preguntas del PHQ-9, sobre pérdida de interés y ánimo bajo. A veces se usa como primera revisión rápida, seguida del PHQ-9 completo si la puntuación es de 3 o más.',
    },
  ],

  extraSources: [
    {
      label: 'Levis B, Benedetti A, Thombs BD, 2019',
      title:
        'Accuracy of Patient Health Questionnaire-9 (PHQ-9) for screening to detect major depression: individual participant data meta-analysis. BMJ',
      url: 'https://doi.org/10.1136/bmj.l1476',
    },
    {
      label: 'Kroenke K, Spitzer RL, Williams JBW, 2003',
      title: 'The Patient Health Questionnaire-2: validity of a two-item depression screener. Med Care',
      url: 'https://doi.org/10.1097/01.MLR.0000093487.78664.3C',
    },
    {
      label: 'PHQ Screeners. PHQ-9, versión en español para México',
      url: 'https://www.phqscreeners.com/select-screener',
    },
  ],
};
