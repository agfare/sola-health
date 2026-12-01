// Long-form page content for /tests/wsas/. See phq-9.mjs for the format.
export default {
  intro:
    'The Work and Social Adjustment Scale (WSAS) is a 5-question test of how much your current difficulties affect your daily life: work, home, free time and relationships. You get a score from 0 to 40. It takes about 2 minutes, and you see your result right away.',

  lastUpdated: '2026-12-01',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the WSAS?',
      html: `<p>The Work and Social Adjustment Scale was published by James Mundt, Isaac Marks and colleagues in 2002. Instead of measuring symptoms, it measures impairment: how much a problem gets in the way of living your life.</p>
<p>That makes it useful alongside symptom questionnaires like the <a href="../phq-9/">PHQ-9</a> for depression or the <a href="../gad-7/">GAD-7</a> for anxiety. Two people can have similar symptoms but very different effects on their daily lives. The WSAS is widely used in talking therapy services, including NHS Talking Therapies in England, to track progress during treatment.</p>
<p>The "difficulty" can be anything you are dealing with, such as low mood, anxiety, stress, a physical health problem or something else.</p>`,
    },
    {
      id: 'areas',
      title: 'The five areas it asks about',
      html: `<ul>
  <li><strong>Work:</strong> your ability to work or study.</li>
  <li><strong>Home management:</strong> cleaning, shopping, cooking, looking after your home or family, paying bills.</li>
  <li><strong>Social leisure:</strong> activities with other people, such as going out, seeing friends or visiting.</li>
  <li><strong>Private leisure:</strong> things you do alone, such as reading, walking or hobbies.</li>
  <li><strong>Close relationships:</strong> forming and keeping close relationships, including with people you live with.</li>
</ul>
<p>If you don't work or study for reasons unrelated to your difficulty, for example because you are retired, answer the work question with 0.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the WSAS is scored',
      html: `<p>You rate each area from 0 (not at all impaired) to 8 (very severely impaired). Your total is the sum of the five ratings, from 0 to 40. The authors described three levels:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your WSAS score means',
      html: `<p><strong>0–9, minimal.</strong> Your difficulties have little effect on daily life right now.</p>
<p><strong>10–20, significant.</strong> Your difficulties are getting in the way in one or more areas. This is a common range for people who seek help, and it is a good time to think about support.</p>
<p><strong>21–40, severe.</strong> Several areas of life are hard to manage. Talking to a doctor or a mental health professional is recommended.</p>
<p>It also helps to look at your individual answers. The area you rated highest is often a good place to focus first, both on your own and with a professional.</p>`,
    },
    {
      id: 'next-steps',
      title: 'What to do after the test',
      html: `<ul>
  <li><strong>Note your score and the date,</strong> and retake the test in about a month to see whether daily life is getting easier.</li>
  <li><strong>Combine it with a symptom test.</strong> If your difficulty is low mood or worry, the PHQ-9 and GAD-7 show how strong the symptoms are, while the WSAS shows how much they affect you.</li>
  <li><strong>Talk to a professional</strong> if your score is 10 or higher, or if you are struggling at any score.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What is a high WSAS score?',
      a: 'Scores above 20 suggest moderately severe or worse impairment. Scores from 10 to 20 suggest significant impairment, and scores below 10 suggest minimal impairment.',
    },
    {
      q: 'What counts as my "current difficulty"?',
      a: 'Whatever problem you are dealing with now, such as low mood, anxiety, stress or a health condition. Answer each question about how much that problem affects the area of life.',
    },
    {
      q: 'What if I don\'t work?',
      a: 'If you are not working for reasons that have nothing to do with your difficulty, for example because you are retired, answer the work question with 0.',
    },
    {
      q: 'How is the WSAS different from the PHQ-9 or GAD-7?',
      a: 'The PHQ-9 and GAD-7 measure symptoms of depression and anxiety. The WSAS measures how much your difficulties affect work, home, leisure and relationships. Using them together gives a fuller picture.',
    },
    {
      q: 'What does a WSAS score of 15 mean?',
      a: 'A score of 15 is in the 10 to 20 range. The authors linked this range to significant impairment: your difficulties are noticeably affecting at least one area of daily life, even if the symptoms themselves are not severe. It is a good time to think about support.',
    },
    {
      q: 'Is the WSAS a reliable test?',
      a: "Yes. In the original study, the WSAS showed good reliability and agreed well with clinicians' ratings of how severe a problem was. It also changes when people improve, which is why therapy services use it to track progress.",
    },
    {
      q: 'Is this test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [],
};
