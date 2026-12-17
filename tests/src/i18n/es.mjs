// UI strings for Spanish pages (neutral Latin American Spanish, usted for test items, tú elsewhere).
// Crisis lines checked 2026-11-28: 988lifeline.org/es (press 2, text AYUDA), gob.mx/lineadelavida, sanidad.gob.es/linea024.
const crisisLines = `<li>México: Línea de la Vida, <a href="tel:8009112000">800 911 2000</a> (gratuita, 24 horas).</li>
    <li>Estados Unidos: llama al <a href="tel:988">988</a> y presiona 2, o envía AYUDA al 988 por mensaje de texto.</li>
    <li>España: llama al <a href="tel:024">024</a> (gratuito, 24 horas).</li>
    <li>Otros países: encuentra una línea de ayuda gratuita y confidencial en <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a>.</li>`;

export default {
  lang: 'es',
  ogLocale: 'es_MX',
  dateLocale: 'es-MX',
  languageName: 'Español',

  header: { getApp: 'Descargar la app', home: 'Tests', nav: { for: 'Para quién', how: 'Cómo funciona', tests: 'Tests', why: 'Por qué Sola', faq: 'Preguntas' } },
  footer: [
    'Estos tests son autoevaluaciones, no un diagnóstico. Si te preocupa tu salud mental, habla con un médico o un profesional de salud mental.',
    'Si estás en crisis o piensas en hacerte daño, llama al número de emergencias de tu país. En México, llama a la Línea de la Vida al <a href="tel:8009112000">800 911 2000</a>. En Estados Unidos, llama al <a href="tel:988">988</a> y presiona 2. En España, llama al <a href="tel:024">024</a>. En otros países, busca ayuda en <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a>.',
    'Tus respuestas se quedan en tu navegador y no se envían a ningún lado.',
  ],
  consent: {
    text: 'Usamos cookies para estadísticas de uso anónimas que nos ayudan a mejorar estos tests. Tus respuestas nunca se envían.',
    policy: 'Política de privacidad',
    decline: 'Rechazar',
    accept: 'Aceptar',
    label: 'Consentimiento de cookies',
  },
  index: {
    title: 'Tests de salud mental gratuitos: depresión y ansiedad | Sola',
    description:
      'Tests de salud mental gratuitos y validados: depresión (PHQ-9) y ansiedad (GAD-7). Resultado inmediato, sin registro.',
    eyebrow: 'Tests gratuitos',
    h1: 'Tómate un momento para ti',
    lead: 'Cuestionarios breves y validados que usan médicos e investigadores. Obtén tu resultado al instante y entiende qué significa. Sin registro, y tus respuestas se quedan en tu dispositivo.',
  },
  test: {
    questions: (n) => `${n} preguntas`,
    noSignup: 'Sin registro',
    answered: (n, total) => `${n} de ${total} respondidas`,
    submit: 'Ver mi resultado',
    progress: 'Tu progreso',
    scoring: 'Puntuación',
    asideNote: 'Tus respuestas se quedan en tu navegador.',
    asideAbout: 'Sobre este test',
    qrAsideTitle: 'Sigue tu evolución',
    qrAsideText: 'Repite el test cuando toque y registra tu estado de ánimo en Sola. Escanea para descargarla en tu iPhone (por ahora en inglés).',
    qrResultTitle: 'Escanea para descargar Sola',
    qrResultText: 'Apunta la cámara de tu iPhone al código para abrir Sola en la App Store. La app está en inglés por ahora.',
    qrLabel: 'Código QR para descargar Sola de la App Store',
    scoredTitle: (code) => `Cómo se calcula el ${code}`,
    scoredText:
      'Cada respuesta vale cierto número de puntos. Tu resultado es la suma de todas las respuestas. Los rangos son los que describen los autores de la escala.',
    rangeScore: 'Puntos',
    rangeMeaning: 'Qué sugiere',
    faq: 'Preguntas frecuentes',
    sources: 'Fuentes',
    others: 'Otros tests gratuitos',
    updated: 'Última actualización',
    reviewed: 'Revisado médicamente por',
  },
  runtime: {
    answered: '{n} de {total} respondidas',
    yourResult: 'Tu resultado',
    points: 'puntos',
    range: 'Rango {from}–{to}',
    whatHelps: 'Qué puede ayudar',
    whenRetake: 'Cuándo repetir el test',
    ctaTitle: 'Sigue cómo cambia con el tiempo',
    ctaText: 'Repite el {code} en Sola cuando toque y registra tu estado de ánimo con check-ins diarios. La app está en inglés por ahora.',
    ctaButton: 'Descargar Sola para iPhone',
    heroTitle: 'Guarda este resultado y mira cómo cambia',
    heroText: 'Sola guarda tus resultados del {code}, te avisa cuándo repetirlo y muestra la tendencia. La app está en inglés por ahora.',
    heroToday: 'Hoy',
    heroNext: 'Próxima vez',
    heroLater: 'Después',
    heroButton: 'Descargar Sola: 30 días gratis',
    heroNote: 'App para iPhone · Sin tarjeta',
    stickyText: 'Sigue tu {code} en Sola',
    stickyButton: 'Descargar',
    stickyClose: 'Ocultar',
    retakeButton: 'Recibe un recordatorio en Sola',
    crisisAppTitle: 'Para los momentos difíciles',
    crisisAppText: 'Prácticas cortas que puedes abrir cuando quieras y un check-in diario de 1 minuto. La app está en inglés por ahora.',
    crisisPractices: ['Box breathing', 'Grounding', 'Clear the fog'],
    crisisAppNote: 'Sola no es un servicio de crisis. Si estás en peligro, llama a los números de arriba.',
    retake: 'Hacer el test otra vez',
    crisis: `<div class="crisis" role="alert">
  <h3>No tienes que pasar por esto solo o sola</h3>
  <p>Indicaste que has pensado que estarías mejor muerto(a) o en lastimarte. Por favor, busca apoyo hoy mismo.</p>
  <ul>
    <li>Si estás en peligro inmediato, llama ahora al número de emergencias de tu país.</li>
    ${crisisLines}
  </ul>
  <p>También puede ayudar contarle a alguien de confianza cómo te sientes y hablar con un médico.</p>
</div>`,
  },
};
