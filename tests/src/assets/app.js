// Scores a Sola web test in the browser. Answers are never sent anywhere.
(() => {
  const dataEl = document.getElementById('test-data');
  const form = document.getElementById('test-form');
  const data = dataEl ? JSON.parse(dataEl.textContent) : null;

  const track = (event, props = {}) => {
    if (window.posthog && typeof window.posthog.capture === 'function') {
      window.posthog.capture(event, { test: data?.id ?? null, ...props });
    }
  };

  initConsent();

  if (!data || !form) {
    bindAppStoreClicks();
    return;
  }

  const result = document.getElementById('result');
  const submit = document.getElementById('submit');
  const fill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const asideProgress = document.getElementById('aside-progress');
  const t = data.t;
  const fmt = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  const asideFill = document.getElementById('aside-fill');
  const questions = [...form.querySelectorAll('.question')];
  let started = false;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  function answers() {
    const values = {};
    for (const q of questions) {
      const checked = q.querySelector('input:checked');
      if (checked) values[q.dataset.question] = Number(checked.value);
    }
    return values;
  }

  function updateProgress() {
    const count = Object.keys(answers()).length;
    fill.style.width = `${(count / data.questionCount) * 100}%`;
    progressText.textContent = fmt(t.answered, { n: count, total: data.questionCount });
    if (asideProgress) asideProgress.textContent = progressText.textContent;
    if (asideFill) asideFill.style.width = fill.style.width;
    submit.disabled = count !== data.questionCount;
  }

  form.addEventListener('change', (event) => {
    if (!started) {
      started = true;
      track('test_started');
    }
    const fieldset = event.target.closest('.question');
    fieldset?.classList.add('answered');
    updateProgress();

    // Move to the next unanswered question to keep the flow going on phones.
    const next = questions.find((q) => !q.querySelector('input:checked'));
    if (next && fieldset && questions.indexOf(next) > questions.indexOf(fieldset)) {
      next.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = answers();
    if (Object.keys(values).length !== data.questionCount) return;

    const score = Object.values(values).reduce((sum, v) => sum + v, 0);
    const range = data.ranges.find((r) => score >= r.from && score <= r.to);
    const selfHarm = data.selfHarmQuestion ? values[data.selfHarmQuestion] ?? 0 : 0;
    render(score, range, selfHarm > 0);
    track('test_completed', { score, range: `${range.from}-${range.to}`, critical: selfHarm > 0 });
  });

  function render(score, range, critical) {
    const crisis = critical ? t.crisis : '';

    const recs = range.recommendations.length
      ? `<h3>${esc(t.whatHelps)}</h3><ul class="recs">${range.recommendations.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`
      : '';

    const code = data.code;
    const storeLink = (placement, cls, label) =>
      `<a class="${cls}" href="${esc(data.appStore)}" target="_blank" rel="noopener" data-store="ios" data-placement="${placement}">${label}</a>`;
    const apple = `<svg class="apple" viewBox="0 0 17 20" aria-hidden="true"><path fill="currentColor" d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1.1 7.3c-1.8 3.2-.5 7.9 1.3 10.5.9 1.3 1.9 2.7 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.6-1-2.6-4.2ZM11.6 3C12.3 2.2 12.8 1 12.6 0c-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1.1 3 1.2.1 2.3-.6 3.1-1.5Z"/></svg>`;

    // With a crisis block the help stays first. Right under it, one calm card offers the app's
    // practices for hard moments (not score tracking, no trial pitch), and says plainly that Sola
    // is not a crisis service. No sticky bar and no second offer on these results.
    const crisisCta = `<div class="cta-crisis">
  <p class="cta-crisis-title">${esc(t.crisisAppTitle)}</p>
  <p class="cta-crisis-text">${esc(t.crisisAppText)}</p>
  <ul class="practice-chips">${t.crisisPractices.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  ${storeLink('crisis-practices', 'btn-primary btn-apple cta-button', `${apple}<span>${esc(t.ctaButton)}</span>`)}
  <div class="cta-qr"></div>
  <p class="cta-crisis-note">${esc(t.crisisAppNote)}</p>
</div>`;

    // Without one, the offer is the next thing after the score: today's score as the first point
    // of a timeline, so the app is the way to fill in the rest.
    const heroCta = `<div class="cta-hero" id="cta-hero">
  <p class="cta-hero-title">${esc(t.heroTitle)}</p>
  <ol class="timeline" aria-hidden="true">
    <li class="tl-now"><span class="tl-dot">${score}</span><span class="tl-label">${esc(t.heroToday)}</span></li>
    <li><span class="tl-dot">?</span><span class="tl-label">${esc(t.heroNext)}</span></li>
    <li><span class="tl-dot">?</span><span class="tl-label">${esc(t.heroLater)}</span></li>
  </ol>
  <p class="cta-hero-text">${esc(fmt(t.heroText, { code }))}</p>
  ${storeLink('result-top', 'btn-store cta-button', `${apple}<span>${esc(t.heroButton)}</span>`)}
  <p class="cta-hero-note">${esc(t.heroNote)}</p>
  <div class="cta-qr"></div>
</div>`;

    const retakeCta = critical ? '' : storeLink('retake', 'btn-outline cta-button', esc(t.retakeButton));

    result.innerHTML = `${crisis}
${critical ? crisisCta : ''}
<p class="result-label">${esc(t.yourResult)}</p>
<p class="score">${score} <span>${esc(t.points)}</span></p>
<p class="score-range">${esc(fmt(t.range, { from: range.from, to: range.to }))}</p>
<h2>${esc(range.title)}</h2>
<p>${esc(range.text)}</p>
${critical ? '' : heroCta}
${recs}
<h3>${esc(t.whenRetake)}</h3>
<p>${esc(data.retake)}</p>
${retakeCta}
<button type="button" class="btn-text" id="retake">${esc(t.retake)}</button>`;

    const qrTemplate = document.getElementById('qr-template');
    if (qrTemplate) result.querySelector('.cta-qr').append(qrTemplate.content.cloneNode(true));
    form.hidden = true;
    result.hidden = false;
    document.body.classList.add('has-result');
    document.body.classList.toggle('has-critical', critical);
    if (!critical) showSticky(storeLink);
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.getElementById('retake').addEventListener('click', reset);
    bindAppStoreClicks(result);
  }

  // Phone-only bar at the bottom of the screen. It shows whenever the offer under the score is out
  // of view (before it on a long result text, or after it), and stays hidden once closed.
  let stickyObserver = null;
  function showSticky(storeLink) {
    hideSticky();
    const hero = document.getElementById('cta-hero');
    if (!hero || !('IntersectionObserver' in window)) return;
    const bar = document.createElement('div');
    bar.className = 'sticky-cta';
    bar.id = 'sticky-cta';
    bar.hidden = true;
    bar.innerHTML = `<p>${esc(fmt(t.stickyText, { code: data.code }))}</p>
${storeLink('result-sticky', 'btn-primary sticky-button', esc(t.stickyButton))}
<button type="button" class="sticky-close" aria-label="${esc(t.stickyClose)}">×</button>`;
    document.body.append(bar);
    let closed = false;
    bar.querySelector('.sticky-close').addEventListener('click', () => {
      closed = true;
      bar.hidden = true;
    });
    stickyObserver = new IntersectionObserver(([entry]) => {
      bar.hidden = closed || entry.isIntersecting;
    });
    stickyObserver.observe(hero);
    bindAppStoreClicks(bar);
  }
  function hideSticky() {
    stickyObserver?.disconnect();
    stickyObserver = null;
    document.getElementById('sticky-cta')?.remove();
  }

  function reset() {
    hideSticky();
    document.body.classList.remove('has-critical');
    form.reset();
    questions.forEach((q) => q.classList.remove('answered'));
    result.hidden = true;
    result.innerHTML = '';
    form.hidden = false;
    document.body.classList.remove('has-result');
    updateProgress();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  bindAppStoreClicks();
  updateProgress();

  // Cookie banner. PostHog keeps its own record of the choice; this key only decides whether
  // to show the banner again. Storage can be unavailable (private mode), so every access is guarded.
  function initConsent() {
    const banner = document.getElementById('consent');
    if (!banner || !window.posthog) return;
    const KEY = 'sola_consent';
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved === 'accepted' || saved === 'declined') return;

    banner.hidden = false;
    banner.addEventListener('click', (event) => {
      const choice = event.target.closest('[data-consent]')?.dataset.consent;
      if (!choice) return;
      if (choice === 'accepted') window.posthog.opt_in_capturing();
      else window.posthog.opt_out_capturing();
      try {
        localStorage.setItem(KEY, choice);
      } catch {}
      banner.hidden = true;
    });
  }

  function bindAppStoreClicks(scope = document) {
    scope.querySelectorAll('[data-store]').forEach((a) => {
      if (a.dataset.bound) return;
      a.dataset.bound = '1';
      a.addEventListener('click', () => track('store_link_clicked', { store: a.dataset.store, placement: a.dataset.placement }));
    });
  }
})();
