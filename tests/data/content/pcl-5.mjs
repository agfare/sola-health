// Long-form page content for /tests/pcl-5/. See phq-9.mjs for the format.
export default {
  intro:
    'The PCL-5 is a 20-question PTSD test developed by the U.S. National Center for PTSD. With your most stressful experience in mind, you rate how much each symptom has bothered you over the past month, and get a score from 0 to 80. It takes about 5–10 minutes, and you see your result right away.',

  lastUpdated: '2026-12-01',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the PCL-5?',
      html: `<p>The PTSD Checklist for DSM-5 (PCL-5) is a self-report questionnaire created by researchers at the National Center for PTSD, part of the U.S. Department of Veterans Affairs. It is widely used by clinicians and researchers to screen for post-traumatic stress disorder (PTSD) and to track symptoms during treatment.</p>
<p>Its 20 questions match the 20 symptoms of PTSD in the DSM-5, the diagnostic manual used by mental health professionals. They fall into four groups:</p>
<ul>
  <li><strong>Intrusions</strong> (questions 1–5): unwanted memories, nightmares, flashbacks and strong reactions to reminders.</li>
  <li><strong>Avoidance</strong> (questions 6–7): staying away from thoughts, feelings, people or places linked to the experience.</li>
  <li><strong>Negative changes in thoughts and mood</strong> (questions 8–14): blame, guilt, shame, feeling cut off from others, losing interest, trouble feeling positive emotions.</li>
  <li><strong>Changes in arousal and reactivity</strong> (questions 15–20): irritability, risky behaviour, being on guard, being easily startled, poor concentration and sleep problems.</li>
</ul>`,
    },
    {
      id: 'before',
      title: 'Before you start',
      html: `<p>The PCL-5 asks you to keep one experience in mind: the most stressful or upsetting event you have been through, such as an accident, an assault, combat, a disaster or the sudden loss of someone close. Some of the questions may bring up difficult memories. You can stop at any time, and it is fine to take a break.</p>
<p>If answering makes you feel very distressed, please reach out to someone you trust or a crisis line. You can find crisis lines at the bottom of this page.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the PCL-5 is scored',
      html: `<p>For each symptom you rate how much it bothered you in the past month:</p>
<ul>
  <li><strong>Not at all</strong>: 0 points</li>
  <li><strong>A little bit</strong>: 1 point</li>
  <li><strong>Moderately</strong>: 2 points</li>
  <li><strong>Quite a bit</strong>: 3 points</li>
  <li><strong>Extremely</strong>: 4 points</li>
</ul>
<p>Your total is the sum of all 20 answers, from 0 to 80. The National Center for PTSD describes a score of 31 to 33 as a reasonable cutoff for probable PTSD:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your PCL-5 score means',
      html: `<p><strong>Below 31.</strong> Your symptoms are below the usual screening cutoff. You may still have hard days or painful memories, and they deserve attention, but they do not form a strong pattern of PTSD right now.</p>
<p><strong>31 and above.</strong> Your answers are in the range where PTSD is likely. This does not mean you have PTSD, but it is a good reason to talk to a doctor or a mental health professional who can do a full assessment. PTSD is treatable. Trauma-focused talking therapies, such as trauma-focused CBT, cognitive processing therapy and EMDR, help many people.</p>
<p>The PCL-5 is also useful for tracking change. The National Center for PTSD suggests that a drop of 10 points or more is a sign of real improvement, for example during treatment.</p>`,
    },
    {
      id: 'accuracy',
      title: 'How accurate is the PCL-5?',
      html: `<p>Studies in veterans, students and other groups show that the PCL-5 measures PTSD symptoms reliably and agrees well with interviews done by clinicians. Still, it is a <strong>screening tool, not a diagnosis</strong>. A diagnosis of PTSD also depends on what happened, how long the symptoms have lasted and how much they affect your life, which a professional assesses in conversation with you.</p>`,
    },
    {
      id: 'next-steps',
      title: 'What to do after the test',
      html: `<ul>
  <li><strong>Note your score and the date.</strong> The questions cover the past month, so retaking the test monthly shows how your symptoms change.</li>
  <li><strong>Share your result with a professional</strong> if your score is 31 or higher, or if the experience still troubles you at any score.</li>
  <li><strong>Be gentle with yourself.</strong> Strong reactions after a traumatic event are common, and they are not a sign of weakness. Staying connected with people you trust, keeping a routine and limiting alcohol can help while you look for support.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What PCL-5 score indicates PTSD?',
      a: 'The National Center for PTSD suggests a cutoff of 31 to 33 for probable PTSD. A score at or above this range is a reason to get a full assessment from a professional, not a diagnosis by itself.',
    },
    {
      q: 'Can I have PTSD without a single big event?',
      a: 'PTSD is linked to a traumatic event, which can be one event or repeated experiences, such as ongoing abuse. If you are unsure which experience to choose for the questionnaire, pick the one that bothers you most now.',
    },
    {
      q: 'How long does the PCL-5 take?',
      a: 'Most people finish its 20 questions in 5 to 10 minutes.',
    },
    {
      q: 'How often should I take the PCL-5?',
      a: 'The questions ask about the past month, so taking it once a month is a good way to follow changes, for example during treatment.',
    },
    {
      q: 'Who created the PCL-5?',
      a: 'It was developed by researchers at the U.S. National Center for PTSD, part of the Department of Veterans Affairs, and updated for the DSM-5 in 2013.',
    },
    {
      q: 'What does a PCL-5 score of 33 mean?',
      a: 'A score of 33 is at the top of the 31 to 33 range that the National Center for PTSD suggests as a cutoff for probable PTSD. It does not confirm a diagnosis, but it is a clear reason to get a full assessment from a doctor or a mental health professional.',
    },
    {
      q: 'Can I take the PCL-5 if the trauma happened years ago?',
      a: 'Yes. The questions ask how much each problem has bothered you in the past month, not when the event happened. PTSD symptoms can last for years or appear long after the event, and they can still be treated.',
    },
    {
      q: 'Is this PTSD test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [
    {
      label: 'Bovin MJ, Marx BP, Weathers FW, et al., 2016',
      title: 'Psychometric properties of the PTSD Checklist for DSM-5 (PCL-5) in veterans. Psychol Assess',
      url: 'https://doi.org/10.1037/pas0000254',
    },
  ],
};
