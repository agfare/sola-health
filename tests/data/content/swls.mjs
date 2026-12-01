// Long-form page content for /tests/swls/. See phq-9.mjs for the format.
export default {
  intro:
    'The Satisfaction With Life Scale is a short, well-known test of how satisfied you are with your life as a whole. You rate 5 statements and get a score from 5 to 35. It takes about a minute, and you see your result right away.',

  lastUpdated: '2026-12-01',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the Satisfaction With Life Scale?',
      html: `<p>The Satisfaction With Life Scale (SWLS) was developed by psychologist Ed Diener and colleagues and published in 1985. It is one of the most widely used measures in the science of well-being.</p>
<p>The scale measures life satisfaction: your own overall judgement of how your life is going, compared with what you hope for. It does not ask about specific areas like work, money or health, and it does not measure your mood today. Instead, it lets you weigh what matters most to you.</p>
<p>Life satisfaction is not a mental health diagnosis. It is a useful way to check in with yourself and notice when something in your life may need attention.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the SWLS is scored',
      html: `<p>For each of the 5 statements you choose how much you agree, from 1 (strongly disagree) to 7 (strongly agree). Your total is the sum, from 5 to 35. A score of 20 is the neutral point, where you are about equally satisfied and dissatisfied.</p>
<p>The scale's authors describe seven detailed bands, from extremely dissatisfied (5–9) to extremely satisfied (31–35). We group them into three:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your life satisfaction score means',
      html: `<p><strong>5–14, dissatisfied.</strong> You may feel stuck or unfulfilled in important areas of life. A low score is not a judgement of you. It is a signal that something may need to change, whether that is a situation, a relationship or how you spend your time. If you also feel down most days, the <a href="../phq-9/">depression test (PHQ-9)</a> may help you understand what is going on.</p>
<p><strong>15–25, average.</strong> This covers slightly below to slightly above neutral. Many people score here: most things are going fine, while some areas feel less rewarding than you would like.</p>
<p><strong>26–35, satisfied.</strong> You feel good about your life and the direction it is taking, even with normal ups and downs.</p>`,
    },
    {
      id: 'improve',
      title: 'What can raise life satisfaction',
      html: `<p>Research on well-being points to a few things that matter for most people:</p>
<ul>
  <li><strong>Close relationships.</strong> Time with people you trust is one of the strongest links to life satisfaction.</li>
  <li><strong>Meaningful activity.</strong> Work, study, volunteering or hobbies that feel worthwhile to you.</li>
  <li><strong>Health habits.</strong> Sleep, movement and time outdoors support mood and energy.</li>
  <li><strong>Small, specific changes.</strong> Look at the statement you scored lowest and ask what one step could move it a little.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What is a good score on the Satisfaction With Life Scale?',
      a: 'Scores from 26 to 35 mean you are satisfied with your life. Scores from 21 to 25 are slightly above neutral, 20 is neutral, and scores below 15 suggest dissatisfaction.',
    },
    {
      q: 'Does a low SWLS score mean I am depressed?',
      a: 'Not necessarily. Life satisfaction is a judgement about your life overall, while depression involves symptoms such as low mood, loss of interest and tiredness. The two are related, so if you feel low most days, consider taking the PHQ-9 depression test too.',
    },
    {
      q: 'Why does the SWLS not ask about work or relationships?',
      a: 'The scale is intentionally general, so you can weigh the parts of life that matter most to you. Two people can be equally satisfied for very different reasons.',
    },
    {
      q: 'How often should I take it?',
      a: 'Life satisfaction is fairly stable, so comparing your score every few months gives a clearer picture than retaking it often.',
    },
    {
      q: 'What is the average SWLS score?',
      a: 'In most studies in economically developed countries, average scores fall between about 20 and 24. So most people are near neutral or slightly satisfied with their lives, and a score in this range is very common.',
    },
    {
      q: 'What does a score of 20 mean?',
      a: 'Twenty is the neutral point of the scale: you are neither satisfied nor dissatisfied with your life overall. Looking at which statements you rated lowest can show what feels least right at the moment.',
    },
    {
      q: 'Is this test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [
    {
      label: 'Pavot W, Diener E, 2008',
      title: 'The Satisfaction With Life Scale and the emerging construct of life satisfaction. J Posit Psychol',
      url: 'https://doi.org/10.1080/17439760701756946',
    },
  ],
};
