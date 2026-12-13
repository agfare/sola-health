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

    // Without a crisis block the app offer comes right after the score, where people still are.
    // With one, the crisis help stays first and the offer waits at the bottom.
    const cta = `<div class="cta${critical ? '' : ' cta-top'}">
  <p class="cta-title">${esc(t.ctaTitle)}</p>
  <p>${esc(fmt(t.ctaText, { code: data.code }))}</p>
  <a class="btn-primary cta-button" href="${esc(data.appStore)}" target="_blank" rel="noopener" data-store="ios" data-placement="${critical ? 'result' : 'result-top'}">${esc(t.ctaButton)}</a>
  <div class="cta-qr"></div>
</div>`;

    result.innerHTML = `${crisis}
<p class="result-label">${esc(t.yourResult)}</p>
<p class="score">${score} <span>${esc(t.points)}</span></p>
<p class="score-range">${esc(fmt(t.range, { from: range.from, to: range.to }))}</p>
<h2>${esc(range.title)}</h2>
<p>${esc(range.text)}</p>
${critical ? '' : cta}
${recs}
<h3>${esc(t.whenRetake)}</h3>
<p>${esc(data.retake)}</p>
${critical ? cta : ''}
<button type="button" class="btn-text" id="retake">${esc(t.retake)}</button>`;

    const qrTemplate = document.getElementById('qr-template');
    if (qrTemplate) result.querySelector('.cta-qr').append(qrTemplate.content.cloneNode(true));
    form.hidden = true;
    result.hidden = false;
    document.body.classList.add('has-result');
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.getElementById('retake').addEventListener('click', reset);
    bindAppStoreClicks(result);
  }

  function reset() {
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
