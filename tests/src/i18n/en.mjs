// UI strings for English pages. `runtime` is passed to app.js; the rest is used at build time.
const crisisLines = `<li>US: call or text <a href="tel:988">988</a> (Suicide &amp; Crisis Lifeline).</li>
    <li>UK and Ireland: call Samaritans on <a href="tel:116123">116 123</a>.</li>
    <li>Anywhere else: find a free, confidential helpline at <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a>.</li>`;

export default {
  lang: 'en',
  ogLocale: 'en_US',
  dateLocale: 'en-US',
  languageName: 'English',

  header: { getApp: 'Get the app', home: 'Tests', nav: { for: "Who it's for", how: 'How it works', tests: 'Free self-tests', why: 'Why Sola', faq: 'FAQ' } },
  footer: [
    'These tests are self-assessments, not a diagnosis. If you are worried about your mental health, talk to a doctor or a mental health professional.',
    'If you are in crisis or thinking about harming yourself, call your local emergency number. In the US, call or text <a href="tel:988">988</a>. In the UK and Ireland, call Samaritans on <a href="tel:116123">116 123</a>. Elsewhere, find a helpline at <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a>.',
    'Your answers stay in your browser and are not sent anywhere.',
  ],
  consent: {
    text: 'We use cookies for anonymous usage stats that help us improve these tests. Your answers are never sent anywhere.',
    policy: 'Privacy policy',
    decline: 'Decline',
    accept: 'Accept',
    label: 'Cookie consent',
  },
  index: {
    title: 'Free Mental Health Tests — Depression, Anxiety, PTSD and more | Sola',
    description:
      'Free, validated mental health self-tests: depression (PHQ-9), anxiety (GAD-7), PTSD (PCL-5), self-esteem and more. Instant results, no sign-up.',
    eyebrow: 'Free self-tests',
    h1: 'Check in with yourself',
    lead: 'Short, validated questionnaires used by doctors and researchers. Get your result instantly, with what it means. No sign-up, and your answers stay on your device.',
  },
  test: {
    questions: (n) => `${n} questions`,
    noSignup: 'No sign-up',
    answered: (n, total) => `${n} of ${total} answered`,
    submit: 'See my result',
    progress: 'Your progress',
    scoring: 'Scoring',
    asideNote: 'Your answers stay in your browser.',
    asideAbout: 'About this test',
    qrAsideTitle: 'Track it over time',
    qrAsideText: "Retake the test when it's due and log your mood daily in Sola. Scan to get it on your iPhone.",
    qrResultTitle: 'Scan to get Sola',
    qrResultText: 'Point your iPhone camera at the code to open Sola in the App Store.',
    qrLabel: 'QR code to download Sola from the App Store',
    scoredTitle: (code) => `How the ${code} is scored`,
    scoredText:
      'Each answer has a number of points. Your result is the sum of all answers. The ranges below are the ones described by the authors of the scale.',
    rangeScore: 'Score',
    rangeMeaning: 'What it suggests',
    faq: 'Frequently asked questions',
    sources: 'Sources',
    others: 'Other free tests',
    updated: 'Last updated',
    reviewed: 'Medically reviewed by',
  },
  runtime: {
    answered: '{n} of {total} answered',
    yourResult: 'Your result',
    points: 'points',
    range: 'Range {from}–{to}',
    whatHelps: 'What can help',
    whenRetake: 'When to retake',
    ctaTitle: 'Track how your score changes',
    ctaText:
      'One score is a snapshot. Sola keeps your {code} results in one place, shows when to retake it, and adds a 1-minute daily mood check-in. Free for 30 days.',
    ctaButton: 'Get Sola for iPhone',
    // Accent offer under a result without the crisis block.
    heroTitle: 'Save this score and see where it goes',
    heroText: 'Sola keeps your {code} results, reminds you when to retake it and shows the trend. Plus a 1-minute daily mood check-in.',
    heroToday: 'Today',
    heroNext: 'Next check',
    heroLater: 'After that',
    heroButton: 'Get Sola — free for 30 days',
    heroNote: 'iPhone app · No card needed',
    stickyText: 'Track your {code} score in Sola',
    stickyButton: 'Get the app',
    stickyClose: 'Hide',
    retakeButton: 'Get a retake reminder in Sola',
    // Calm offer right under the crisis block: practices, not score tracking.
    crisisAppTitle: 'For the hard moments in between',
    crisisAppText: 'Short practices you can open any time, plus a 1-minute daily check-in to see how you are doing.',
    crisisPractices: ['Box breathing', 'Grounding', 'Clear the fog'],
    crisisAppNote: "Sola isn't a crisis service. If you're in danger, call the numbers above.",
    retake: 'Take the test again',
    crisis: `<div class="crisis" role="alert">
  <h3>You don't have to go through this alone</h3>
  <p>You said you've had thoughts that you would be better off dead or of hurting yourself. Please reach out to someone today.</p>
  <ul>
    <li>If you are in immediate danger, call your local emergency number now.</li>
    ${crisisLines}
  </ul>
  <p>It can also help to tell someone you trust how you feel, and to talk to a doctor.</p>
</div>`,
  },
};
