// Long-form page content for /tests/phq-9/. Shown below the test; the FAQ also feeds FAQPage JSON-LD.
// Every factual claim should be backed by one of `extraSources` or the scale's own sources.
export default {
  /** Shown above the test, replaces the short app description. */
  intro:
    'The PHQ-9 is a 9-question depression test used by doctors around the world. It asks how often you have noticed common symptoms of depression over the last 2 weeks and gives you a score from 0 to 27. It takes about 3 minutes, and you get your result right away.',

  /** ISO date of the last content update; shown on the page and used as dateModified. */
  lastUpdated: '2026-11-28',

  /** Fill in only with a real, consenting reviewer, e.g. { name: 'Jane Doe', credentials: 'MD, psychiatrist' }. */
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the PHQ-9?',
      html: `<p>The Patient Health Questionnaire-9 (PHQ-9) is one of the most widely used questionnaires for depression. It was developed by Kurt Kroenke, Robert Spitzer and Janet Williams and published in 2001. Doctors, therapists and researchers use it to screen for depression and to track how symptoms change over time.</p>
<p>Each of the 9 questions matches one of the symptoms that clinicians look at when they assess depression: loss of interest, low mood, sleep problems, tiredness, appetite changes, feeling bad about yourself, trouble concentrating, moving slower or being restless, and thoughts of self-harm.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the PHQ-9 is scored',
      html: `<p>For each question you choose how often the problem bothered you in the last 2 weeks:</p>
<ul>
  <li><strong>Not at all</strong>: 0 points</li>
  <li><strong>Several days</strong>: 1 point</li>
  <li><strong>More than half the days</strong>: 2 points</li>
  <li><strong>Nearly every day</strong>: 3 points</li>
</ul>
<p>Your total is the sum of all 9 answers, from 0 to 27. The authors of the PHQ-9 grouped scores into five levels of symptom severity:</p>`,
      /** Renders the score ranges table right after this section. */
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your PHQ-9 score means',
      html: `<p><strong>0–4, minimal.</strong> Few or no symptoms of depression. Everyone has low days, and this score suggests they are not adding up to a pattern.</p>
<p><strong>5–9, mild.</strong> Some symptoms are there, such as low energy or poorer sleep, but they usually don't stop you from getting through the day. It's worth keeping an eye on how you feel and retaking the test in a few weeks.</p>
<p><strong>10–14, moderate.</strong> A score of 10 or more is the most common cutoff doctors use to decide that someone should be assessed further for depression. Symptoms at this level often affect work, relationships or motivation. Talking to a doctor or a mental health professional is a good next step.</p>
<p><strong>15–19, moderately severe.</strong> Symptoms are likely having a clear effect on daily life. Professional support is recommended, and treatments such as talking therapy, medication or both are known to help.</p>
<p><strong>20–27, severe.</strong> Symptoms are likely making everyday life very hard. Please contact a doctor or a mental health professional soon.</p>
<p>Whatever your total, question 9 matters on its own. If you have had any thoughts of being better off dead or of hurting yourself, please talk to someone today. You can find crisis lines at the bottom of this page.</p>`,
    },
    {
      id: 'accuracy',
      title: 'How accurate is the PHQ-9?',
      html: `<p>The PHQ-9 has been tested in hundreds of studies. A large 2019 analysis in the BMJ, which pooled individual data from dozens of studies, found that a score of 10 or more picked up most people who had major depression, while correctly ruling out most people who did not.</p>
<p>Still, no questionnaire is perfect. Some people with depression score below 10, and some people score high because of stress, grief, a physical illness or poor sleep. That is why the PHQ-9 is a <strong>screening tool, not a diagnosis</strong>. Only a qualified professional can diagnose depression, after talking with you about your symptoms and your situation.</p>`,
    },
    {
      id: 'next-steps',
      title: 'What to do after the test',
      html: `<ul>
  <li><strong>Note your score and the date.</strong> The PHQ-9 is most useful when you repeat it. Retaking it every 2 to 4 weeks shows whether things are getting better or worse.</li>
  <li><strong>Share it with a doctor.</strong> If your score is 10 or higher, or you are worried at any score, bring your result to a doctor or a mental health professional. Many clinicians use the PHQ-9 themselves, so the number gives them a quick, shared starting point.</li>
  <li><strong>Look after the basics.</strong> Regular sleep, daily movement, time outdoors and contact with people you trust don't replace treatment, but they support your mood at any level.</li>
  <li><strong>Get help right away if you feel unsafe.</strong> Call your local emergency number or a crisis line.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'Can the PHQ-9 tell me if I have depression?',
      a: 'No. The PHQ-9 is a screening questionnaire. It shows how strong your symptoms are and whether it makes sense to get a professional assessment, but only a doctor or a mental health professional can diagnose depression.',
    },
    {
      q: 'What PHQ-9 score is considered depression?',
      a: 'A score of 10 or more is the most common cutoff for possible major depression and a reason to talk to a professional. Scores of 5 to 9 suggest mild symptoms, and scores under 5 suggest minimal symptoms.',
    },
    {
      q: 'How often should I take the PHQ-9?',
      a: 'The questions cover the last 2 weeks, so taking it more often than every 2 weeks does not add much. Repeating it every 2 to 4 weeks is a common way to follow changes, for example after starting treatment.',
    },
    {
      q: 'What is the difference between the PHQ-9 and the GAD-7?',
      a: 'The PHQ-9 measures symptoms of depression, and the GAD-7 measures symptoms of anxiety. They were made by the same research group and are often used together, because depression and anxiety frequently occur at the same time.',
    },
    {
      q: 'Is this PHQ-9 test free and private?',
      a: 'Yes. The test is free and needs no sign-up. Your score is calculated in your browser, and your answers are not sent anywhere.',
    },
    {
      q: 'What is the PHQ-2?',
      a: 'The PHQ-2 is a shorter version that uses only the first two questions of the PHQ-9, about loss of interest and low mood. It is sometimes used as a quick first check, followed by the full PHQ-9 if the score is 3 or higher.',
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
  ],
};
