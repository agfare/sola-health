// Long-form page content for /tests/gad-7/. See phq-9.mjs for the format.
export default {
  intro:
    'The GAD-7 is a 7-question anxiety test used by doctors worldwide. It asks how often you have been bothered by common anxiety symptoms over the last 2 weeks and gives you a score from 0 to 21. It takes about 2 minutes, and you see your result right away.',

  lastUpdated: '2026-11-28',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the GAD-7?',
      html: `<p>The Generalized Anxiety Disorder 7-item scale (GAD-7) was developed by Robert Spitzer, Kurt Kroenke, Janet Williams and Bernd Löwe and published in 2006. It is one of the most common questionnaires for anxiety in primary care, mental health services and research.</p>
<p>The 7 questions cover the core signs of generalized anxiety: feeling nervous or on edge, not being able to stop worrying, worrying about many different things, trouble relaxing, restlessness, irritability and a sense that something awful might happen.</p>
<p>Although it was built for generalized anxiety disorder, later research showed that the GAD-7 also picks up other common anxiety problems, such as panic disorder, social anxiety and post-traumatic stress, reasonably well.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the GAD-7 is scored',
      html: `<p>For each question you choose how often the problem bothered you in the last 2 weeks:</p>
<ul>
  <li><strong>Not at all</strong>: 0 points</li>
  <li><strong>Several days</strong>: 1 point</li>
  <li><strong>More than half the days</strong>: 2 points</li>
  <li><strong>Nearly every day</strong>: 3 points</li>
</ul>
<p>Your total is the sum of all 7 answers, from 0 to 21. The authors described four levels of anxiety severity:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your GAD-7 score means',
      html: `<p><strong>0–4, minimal.</strong> Everyday worries are part of life, and this score suggests they are not taking over.</p>
<p><strong>5–9, mild.</strong> You may worry more than usual or find it a bit harder to relax, but it is probably not stopping you from doing what you need to do. Simple habits like regular sleep, exercise and less caffeine can help, and it is worth checking again in a few weeks.</p>
<p><strong>10–14, moderate.</strong> A score of 10 or more is the most common cutoff for a possible anxiety disorder. Worry at this level often affects sleep, focus or how comfortable you feel at work and with other people. Talking to a doctor or a mental health professional is a good next step.</p>
<p><strong>15–21, severe.</strong> Anxiety is likely having a strong effect on daily life. Professional support is recommended. Anxiety is very treatable, most often with talking therapies such as cognitive behavioural therapy (CBT), medication or both.</p>`,
    },
    {
      id: 'accuracy',
      title: 'How accurate is the GAD-7?',
      html: `<p>In the original study, a score of 10 or more correctly identified most people who had generalized anxiety disorder and correctly ruled out most people who did not. Large studies in the general population have since confirmed that the GAD-7 measures anxiety reliably across ages and genders.</p>
<p>The GAD-7 is a <strong>screening tool, not a diagnosis</strong>. Stress at work, poor sleep, too much caffeine, some medicines and physical conditions such as an overactive thyroid can all raise a score. A doctor or a mental health professional can work out what is behind your symptoms.</p>`,
    },
    {
      id: 'next-steps',
      title: 'What to do after the test',
      html: `<ul>
  <li><strong>Write down your score and the date</strong>, then retake the test in 2 to 4 weeks to see whether things are changing.</li>
  <li><strong>Talk to a professional</strong> if your score is 10 or higher, or if anxiety bothers you at any score. Bringing your GAD-7 result gives the conversation a clear starting point.</li>
  <li><strong>Try what helps with anxiety day to day:</strong> regular physical activity, steady sleep, cutting down on caffeine and alcohol, and slow breathing exercises when worry builds up.</li>
  <li><strong>If you feel panicky or unsafe,</strong> reach out to someone you trust, and call your local emergency number or a crisis line if you are in danger.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What GAD-7 score indicates anxiety?',
      a: 'A score of 10 or more is the most common cutoff for a possible anxiety disorder and a reason to talk to a professional. Scores of 5 to 9 suggest mild anxiety, 10 to 14 moderate and 15 to 21 severe.',
    },
    {
      q: 'Can the GAD-7 diagnose an anxiety disorder?',
      a: 'No. It is a screening questionnaire that shows how strong your anxiety symptoms are. Only a doctor or a mental health professional can diagnose an anxiety disorder.',
    },
    {
      q: 'Does the GAD-7 only measure generalized anxiety disorder?',
      a: 'It was designed for generalized anxiety disorder, but research shows it also detects panic disorder, social anxiety disorder and post-traumatic stress reasonably well. It cannot tell these conditions apart, though.',
    },
    {
      q: 'What is the GAD-2?',
      a: 'The GAD-2 uses only the first two questions of the GAD-7, about feeling nervous and not being able to stop worrying. A score of 3 or more is usually followed by the full GAD-7.',
    },
    {
      q: 'How often can I take the GAD-7?',
      a: 'The questions cover the last 2 weeks, so retaking it every 2 to 4 weeks is enough to see real changes, for example after starting therapy.',
    },
    {
      q: 'Is this anxiety test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [
    {
      label: 'Kroenke K, Spitzer RL, Williams JBW, Monahan PO, Löwe B, 2007',
      title: 'Anxiety disorders in primary care: prevalence, impairment, comorbidity, and detection. Ann Intern Med',
      url: 'https://doi.org/10.7326/0003-4819-146-5-200703060-00004',
    },
    {
      label: 'Löwe B, Decker O, Müller S, et al., 2008',
      title: 'Validation and standardization of the Generalized Anxiety Disorder Screener (GAD-7) in the general population. Med Care',
      url: 'https://doi.org/10.1097/MLR.0b013e318160d093',
    },
    {
      label: 'NHS. Generalised anxiety disorder in adults',
      url: 'https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder/overview/',
    },
  ],
};
