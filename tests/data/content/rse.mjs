// Long-form page content for /tests/rse/. See phq-9.mjs for the format.
export default {
  intro:
    'The Rosenberg Self-Esteem Scale is the most widely used self-esteem test in the world. You rate 10 statements about how you see yourself and get a score from 0 to 30. It takes about 3 minutes, and you see your result, with practical tips, right away.',

  lastUpdated: '2026-11-28',
  reviewedBy: null,

  sections: [
    {
      id: 'what-is',
      title: 'What is the Rosenberg Self-Esteem Scale?',
      html: `<p>The Rosenberg Self-Esteem Scale (RSE) was created by sociologist Morris Rosenberg and published in 1965. It measures global self-esteem: your overall sense of your own worth and how you feel about yourself as a person.</p>
<p>It has been translated into dozens of languages. In one of the largest studies of its kind, researchers gave the scale to thousands of people in 53 countries and found that it measured self-esteem in a similar way across cultures.</p>
<p>Self-esteem is not a diagnosis or a disorder. It is a normal part of who you are, and it can change over time and with practice.</p>`,
    },
    {
      id: 'scoring',
      title: 'How the Rosenberg scale is scored',
      html: `<p>You choose how much you agree with each statement: strongly agree, agree, disagree or strongly disagree. Five statements are positive (for example, "I feel that I have a number of good qualities") and five are negative (for example, "At times I think I am no good at all"). Negative statements are scored in reverse, so agreeing with them lowers your score.</p>
<p>Each answer is worth 0 to 3 points, and your total ranges from 0 to 30. Higher scores mean higher self-esteem. Scores between 15 and 25 are usually described as the typical range:</p>`,
      rangesTable: true,
    },
    {
      id: 'meaning',
      title: 'What your self-esteem score means',
      html: `<p><strong>0–14, low self-esteem.</strong> You may often doubt yourself, focus on your flaws or feel that you are not good enough. Low self-esteem can make it harder to try new things, set boundaries or enjoy relationships. The good news is that it can improve. The tips on your result page come from the NHS and are a good place to start.</p>
<p><strong>15–25, healthy self-esteem.</strong> Most people score in this range. It suggests a balanced view of yourself, with room for both strengths and things you would like to work on.</p>
<p><strong>26–30, high self-esteem.</strong> You feel confident and generally positive about yourself, which helps you handle setbacks and challenges.</p>
<p>Low self-esteem often goes hand in hand with low mood or anxiety. If you scored low and also feel down or worried most days, it may help to take the <a href="../phq-9/">depression test (PHQ-9)</a> or the <a href="../gad-7/">anxiety test (GAD-7)</a> as well.</p>`,
    },
    {
      id: 'improve',
      title: 'How to build self-esteem',
      html: `<ul>
  <li><strong>Challenge negative thoughts.</strong> When you notice a harsh thought about yourself, write it down, then write the evidence that it is not completely true.</li>
  <li><strong>Notice what you do well.</strong> Keep a short list of things you are good at or proud of, and add to it each week.</li>
  <li><strong>Talk to yourself like a friend.</strong> Ask what you would say to a friend in the same situation, and say that to yourself.</li>
  <li><strong>Practise saying no.</strong> Setting small boundaries and keeping them builds confidence over time.</li>
  <li><strong>Get support if it is affecting your life.</strong> Talking therapies such as cognitive behavioural therapy (CBT) are an effective way to work on low self-esteem.</li>
</ul>`,
    },
  ],

  faq: [
    {
      q: 'What is a good score on the Rosenberg Self-Esteem Scale?',
      a: 'Scores from 15 to 25 are considered the typical, healthy range. Scores below 15 suggest low self-esteem, and scores above 25 suggest high self-esteem.',
    },
    {
      q: 'Is low self-esteem a mental health condition?',
      a: 'No. Low self-esteem is not a diagnosis, but it is linked to a higher risk of depression and anxiety and can affect relationships and work. It can improve with practice and, if needed, therapy.',
    },
    {
      q: 'Why are some statements scored in reverse?',
      a: 'Half of the statements are worded negatively so that the test is not biased toward always agreeing. Agreeing with a negative statement, such as "I certainly feel useless at times", lowers your score.',
    },
    {
      q: 'How often should I retake the test?',
      a: 'Self-esteem changes slowly, so retaking the test every 2 to 3 months is enough to see a real difference.',
    },
    {
      q: 'Is this self-esteem test free and private?',
      a: 'Yes. It is free, needs no sign-up, and your score is calculated in your browser. Your answers are not sent anywhere.',
    },
  ],

  extraSources: [
    {
      label: 'Schmitt DP, Allik J, 2005',
      title:
        'Simultaneous administration of the Rosenberg Self-Esteem Scale in 53 nations: exploring the universal and culture-specific features of global self-esteem. J Pers Soc Psychol',
      url: 'https://doi.org/10.1037/0022-3514.89.4.623',
    },
  ],
};
