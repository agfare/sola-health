// Long-form page content for /tests/scoff/. See phq-9.mjs for the format.
export default {
  intro:
    'The SCOFF is a short eating disorder screening test with 5 yes-or-no questions. It was designed to help doctors spot signs of anorexia and bulimia early. It takes about a minute, and you see your result right away.',

  lastUpdated: '2026-12-01',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the SCOFF questionnaire?',
      html: `<p>The SCOFF was developed by John Morgan, Fiona Reid and Hubert Lacey and published in the BMJ in 1999. It was made to be quick and easy to use in everyday healthcare, so that possible eating disorders could be noticed and assessed sooner.</p>
<p>The name comes from the key word in each question:</p>
<ul>
  <li><strong>S</strong>ick: making yourself sick because you feel uncomfortably full</li>
  <li><strong>C</strong>ontrol: worrying that you have lost control over how much you eat</li>
  <li><strong>O</strong>ne stone: losing more than one stone (14 lb / 6.35 kg) in 3 months</li>
  <li><strong>F</strong>at: believing you are fat when others say you are too thin</li>
  <li><strong>F</strong>ood: feeling that food dominates your life</li>
</ul>`,
    },
    {
      id: 'scoring',
      title: 'How the SCOFF is scored',
      html: `<p>Each "yes" answer scores 1 point, so your total is between 0 and 5. Two or more "yes" answers is the screening threshold that suggests a possible eating disorder and a reason to talk to a doctor:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your SCOFF result means',
      html: `<p><strong>0–1, below the threshold.</strong> Your answers don't suggest an eating disorder right now. If you still feel worried about food, eating or your body, that worry is worth taking seriously, and you can talk to a doctor at any time.</p>
<p><strong>2–5, positive screening result.</strong> Your answers suggest that food, weight or body image may be causing you distress. This is not a diagnosis, but it is a good reason to see a doctor. Eating disorders are serious, and they respond best to treatment when support starts early.</p>`,
    },
    {
      id: 'accuracy',
      title: 'How accurate is the SCOFF?',
      html: `<p>In the original study, the SCOFF picked up all the patients with anorexia or bulimia, although it also flagged some people who did not have an eating disorder. That makes it good at not missing possible cases, which is what a first screening step needs.</p>
<p>The SCOFF has limits. It was designed around anorexia and bulimia, so it can miss other eating problems, such as binge eating disorder or avoidant/restrictive food intake disorder (ARFID). A low score does not rule out an eating disorder. If you are concerned, trust that feeling and talk to a professional.</p>`,
    },
    {
      id: 'next-steps',
      title: 'What to do after the test',
      html: `<ul>
  <li><strong>Talk to a doctor</strong> if you scored 2 or more, or if you are worried at any score. You can show them your answers to start the conversation.</li>
  <li><strong>Tell someone you trust.</strong> Eating disorders often grow in secrecy, and sharing what you are going through can make the next step easier.</li>
  <li><strong>Look for specialist support.</strong> Many countries have eating disorder charities and helplines. You can find services near you through <a href="https://findahelpline.com" rel="noopener">findahelpline.com</a>.</li>
  <li><strong>Get urgent help</strong> if you feel faint, have chest pain or feel unsafe. Call your local emergency number.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What SCOFF score indicates an eating disorder?',
      a: 'Two or more "yes" answers is the screening threshold. It suggests a possible eating disorder and is a reason to see a doctor, but it is not a diagnosis.',
    },
    {
      q: 'What does SCOFF stand for?',
      a: 'It stands for the key words of the five questions: Sick, Control, One stone, Fat and Food.',
    },
    {
      q: 'Can the SCOFF detect binge eating disorder?',
      a: 'Not reliably. It was designed to screen for anorexia and bulimia, so it can miss binge eating disorder and other eating problems. If you are worried, talk to a doctor even if your score is low.',
    },
    {
      q: 'What is one stone in kilograms?',
      a: 'One stone is 14 pounds, or about 6.35 kilograms.',
    },
    {
      q: 'Can the SCOFF screen for ARFID?',
      a: 'No. ARFID (avoidant/restrictive food intake disorder) means avoiding or restricting food because of sensory sensitivity, fear of choking or being sick, or low interest in eating, not because of weight or body shape. The SCOFF asks mostly about weight and shape, so it often misses ARFID. Separate questionnaires exist for it, such as the Nine Item ARFID Screen (NIAS). If you are worried, talk to a doctor.',
    },
    {
      q: 'What does a SCOFF score of 1 mean?',
      a: 'One "yes" answer is below the screening threshold of 2. It does not suggest an eating disorder on its own, but it does not rule one out either. If that answer reflects something that worries you, it is worth mentioning to a doctor.',
    },
    {
      q: 'Is this eating disorder test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [
    {
      label: 'NHS. Eating disorders',
      url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/',
    },
  ],
};
