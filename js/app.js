/* Jyotish Saheli: view components, state and event wiring. No framework. */
(function (JS) {
  'use strict';
  const { i18n, art, api, content } = JS;
  const { t, pick } = i18n;
  const { QUESTIONS, PATTERNS, FOCUS, THEME_LABEL, REPORT_SECTIONS } = content;
  const TOTAL = QUESTIONS.length;
  const LANG_KEY = 'jyotish-saheli-lang';

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const todayISO = () => {
    const d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage may be unavailable */ } }
  };

  /* ---------- state ---------- */
  const state = {
    view: 'lang',
    qi: 0,
    dir: 'fwd',
    answers: {},
    birth: { name: '', dob: '', tob: '', unknownTime: false, approx: '', place: '', consent: false },
    errors: {},
    steps: ['wait', 'wait', 'wait', 'wait'],
    analysisDone: false,
    chart: null,
    modal: false
  };
  let analysisToken = 0;
  let lastTrigger = null;

  /* ---------- components ---------- */
  const Button = (label, action, kind, extra) =>
    `<button type="button" class="btn btn-${kind || 'primary'}" data-action="${action}" ${extra || ''}>${label}</button>`;

  const Divider = () => `<div class="divider" aria-hidden="true"><span>॥</span></div>`;

  function Header() {
    return `<header class="hdr">
      <button type="button" class="brand" data-action="home" aria-label="${t('nav.home')}">${art.mark(34)}<span class="brand-name">${t('brand')}</span></button>
      <button type="button" class="langsw" data-action="switch-lang" aria-label="${t('nav.switchLabel')}">${art.icon.globe}<span>${t('nav.switch')}</span></button>
    </header>`;
  }

  function ReportList(locked) {
    return `<ol class="rlist">${REPORT_SECTIONS.map((s, i) => `<li>
      <span class="${locked ? 'lk' : 'rn'}">${locked ? art.icon.lock : pad(i + 1)}</span>
      <div><strong>${pick(s.t)}</strong><span>${pick(s.d)}</span></div></li>`).join('')}</ol>`;
  }

  /* ---------- views ---------- */
  function LangView() {
    return `<main class="langscreen">
      <div class="lang-inner">
        ${art.mark(64)}
        <p class="lang-brand"><span lang="hi">ज्योतिष सहेली</span><span class="lang-brand-en">Jyotish Saheli</span></p>
        <h1 class="lang-title"><span lang="hi">भाषा चुनें</span> <i aria-hidden="true">·</i> <span lang="en">Choose your language</span></h1>
        <div class="lang-cards">
          <button type="button" class="lang-card" data-action="pick-lang" data-lang="hi" lang="hi">
            <span class="lc-name">हिन्दी</span>
            <span class="lc-sub">आगे बढ़ें हिंदी में</span>
            <span class="lc-go">${art.icon.arrow}</span>
          </button>
          <button type="button" class="lang-card" data-action="pick-lang" data-lang="en" lang="en">
            <span class="lc-name">English</span>
            <span class="lc-sub">Continue in English</span>
            <span class="lc-go">${art.icon.arrow}</span>
          </button>
        </div>
        <p class="lang-note">आप बाद में भाषा बदल सकते हैं · You can change the language later</p>
      </div>
    </main>`;
  }

  function HomeView() {
    const steps = [1, 2, 3].map(n => `<li class="step"><span class="step-n">${pad(n)}</span><h3>${t('how.' + n + '.t')}</h3><p>${t('how.' + n + '.b')}</p></li>`).join('');
    const topics = [1, 2, 3, 4, 5, 6, 7].map(n => `<li><span>${pad(n)}</span>${t('topic.' + n)}</li>`).join('');
    const freeItems = [1, 2, 3, 4].map(n => `<li>${art.icon.check}<span>${t('rep.free.' + n)}</span></li>`).join('');
    const trust = [1, 2, 3, 4, 5].map(n => `<li><h3>${t('trust.' + n + '.t')}</h3><p>${t('trust.' + n + '.b')}</p></li>`).join('');
    return `<main class="home">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">${t('hero.eyebrow')}</p>
          <h1 data-focus tabindex="-1">${t('hero.h1')}</h1>
          <p class="lede">${t('hero.sub')}</p>
          ${Button(t('cta.start') + art.icon.arrow, 'start', 'primary', 'data-big="1"')}
          <p class="hero-note">${t('hero.note')}</p>
        </div>
        <figure class="hero-art">${art.hero()}<figcaption>${t('hero.caption')}</figcaption></figure>
      </section>

      <section class="sec" aria-labelledby="how-h">
        ${Divider()}
        <h2 id="how-h" class="sec-title">${t('how.title')}</h2>
        <ol class="steps">${steps}</ol>
        <p class="topics-label">${t('how.topics')}</p>
        <ol class="topics">${topics}</ol>
      </section>

      <section class="sec" aria-labelledby="rep-h">
        ${Divider()}
        <h2 id="rep-h" class="sec-title">${t('rep.title')}</h2>
        <div class="rep-grid">
          <div class="panel">
            <h3 class="panel-h">${t('rep.free')}</h3>
            <ul class="ticks-list">${freeItems}</ul>
          </div>
          <div class="pothi">
            <span class="hole l" aria-hidden="true"></span><span class="hole r" aria-hidden="true"></span>
            <p class="pothi-price">₹199</p>
            <h3 class="pothi-h">${t('rep.full')}</h3>
            <p class="pothi-sub">${t('rep.full.sub')}</p>
            ${ReportList(false)}
          </div>
        </div>
      </section>

      <section class="sec" aria-labelledby="trust-h">
        ${Divider()}
        <h2 id="trust-h" class="sec-title">${t('trust.title')}</h2>
        <ul class="trust">${trust}</ul>
        <p class="proto">${t('proto.notice')}</p>
      </section>

      <section class="sec final">
        <h2 class="sec-title">${t('final.title')}</h2>
        ${Button(t('cta.start') + art.icon.arrow, 'start', 'primary')}
      </section>

      <footer class="foot">
        <button type="button" class="langsw" data-action="switch-lang" aria-label="${t('nav.switchLabel')}">${art.icon.globe}<span>${t('nav.switch')}</span></button>
        <p>${t('footer.disc')}</p>
        <p class="copy">${t('footer.copy')}</p>
      </footer>
    </main>`;
  }

  function QuizView() {
    const q = QUESTIONS[state.qi];
    const chosen = state.answers[q.id];
    const segs = QUESTIONS.map((_, i) => `<span class="${i < state.qi ? 'done' : i === state.qi ? 'cur' : ''}"></span>`).join('');
    const opts = q.options.map((o, i) => `<label class="opt${chosen === o.id ? ' on' : ''}" for="${q.id}-${o.id}">
        <input class="sr" type="radio" name="${q.id}" id="${q.id}-${o.id}" value="${o.id}" ${chosen === o.id ? 'checked' : ''}>
        <span class="opt-mark" aria-hidden="true">${art.icon.check}</span>
        <span class="opt-text">${pick(o.l)}</span>
      </label>`).join('');
    const last = state.qi === TOTAL - 1;
    return `<main class="quiz">
      <div class="qwrap ${state.dir}">
        <div class="qprog" role="img" aria-label="${t('quiz.q')} ${t('quiz.of', { n: state.qi + 1, total: TOTAL })}">
          <span class="qnum">${pad(state.qi + 1)}<small>/${pad(TOTAL)}</small></span>
          <div class="segs">${segs}</div>
        </div>
        <h2 class="qtitle" id="qtitle" data-focus tabindex="-1">${pick(q.q)}</h2>
        <p class="qhint">${t('quiz.hint')}</p>
        <div class="opts" role="radiogroup" aria-labelledby="qtitle">${opts}</div>
      </div>
      <div class="bar">
        ${Button(t('btn.back'), 'prev', 'ghost')}
        <button type="button" id="nextBtn" class="btn btn-primary" data-action="next" ${chosen ? '' : 'disabled'}>${last ? t('btn.toBirth') : t('btn.continue')}${art.icon.arrow}</button>
      </div>
    </main>`;
  }

  function Field(id, label, control, hint) {
    const err = state.errors[id];
    return `<div class="field${err ? ' bad' : ''}" data-field="${id}">
      <label for="${id}">${label}</label>
      ${control}
      ${hint ? `<p class="fhint">${hint}</p>` : ''}
      <p class="ferr" id="err-${id}" role="alert">${err ? t(err) : ''}</p>
    </div>`;
  }

  function BirthView() {
    const b = state.birth, e = state.errors;
    const bad = k => (e[k] ? ' aria-invalid="true" aria-describedby="err-' + k + '"' : '');
    const approxOpts = ['none', 'morning', 'afternoon', 'evening', 'night']
      .map(k => `<option value="${k === 'none' ? '' : k}"${(b.approx || '') === (k === 'none' ? '' : k) ? ' selected' : ''}>${t('approx.' + k)}</option>`).join('');
    const hasErr = Object.keys(e).length > 0;
    return `<main class="birth">
      <div class="narrow">
        <p class="eyebrow">${t('quiz.q')} ${pad(TOTAL)} ✓</p>
        <h1 class="page-title" data-focus tabindex="-1">${t('birth.title')}</h1>
        <p class="lede sm">${t('birth.intro')}</p>
        <form id="birthForm" novalidate>
          ${hasErr ? `<p class="form-err" role="alert">${t('err.summary')}</p>` : ''}
          ${Field('name', t('f.name'), `<input id="name" name="name" type="text" autocomplete="name" placeholder="${t('f.name.ph')}" value="${esc(b.name)}"${bad('name')}>`)}
          ${Field('dob', t('f.dob'), `<input id="dob" name="dob" type="date" min="1900-01-01" max="${todayISO()}" value="${esc(b.dob)}"${bad('dob')}>`)}
          <div class="tob-block">
            <div id="tobField" ${b.unknownTime ? 'hidden' : ''}>
              ${Field('tob', t('f.tob'), `<input id="tob" name="tob" type="time" value="${esc(b.tob)}"${bad('tob')}>`, t('f.tob.hint'))}
            </div>
            <label class="check" for="unknownTime">
              <input class="sr" type="checkbox" id="unknownTime" ${b.unknownTime ? 'checked' : ''}>
              <span class="box" aria-hidden="true">${art.icon.check}</span>
              <span>${t('f.unknown')}</span>
            </label>
            <div id="limits" class="limits" ${b.unknownTime ? '' : 'hidden'}>
              <div class="field">
                <label for="approx">${t('f.approx')}</label>
                <select id="approx" name="approx">${approxOpts}</select>
              </div>
              <h3>${t('limits.title')}</h3>
              <p>${t('limits.body')}</p>
            </div>
          </div>
          ${Field('place', t('f.place'), `<input id="place" name="place" type="text" autocomplete="off" placeholder="${t('f.place.ph')}" value="${esc(b.place)}"${bad('place')}>`, t('f.place.hint'))}
          <aside class="why">
            <h3>${t('why.title')}</h3>
            <ul><li>${t('why.1')}</li><li>${t('why.2')}</li><li>${t('why.3')}</li></ul>
          </aside>
          <div class="field${e.consent ? ' bad' : ''}" data-field="consent">
            <label class="check" for="consent">
              <input class="sr" type="checkbox" id="consent" ${b.consent ? 'checked' : ''}${bad('consent')}>
              <span class="box" aria-hidden="true">${art.icon.check}</span>
              <span>${t('f.consent')}</span>
            </label>
            <p class="ferr" id="err-consent" role="alert">${e.consent ? t(e.consent) : ''}</p>
          </div>
          <div class="bar inline">
            ${Button(t('btn.back'), 'prev', 'ghost')}
            <button type="submit" class="btn btn-primary">${t('btn.prepare')}${art.icon.arrow}</button>
          </div>
        </form>
      </div>
    </main>`;
  }

  function AnalysisView() {
    const label = { done: 'an.st.done', server: 'an.st.server', run: 'an.st.run', wait: 'an.st.wait' };
    const list = [1, 2, 3, 4].map((n, i) => {
      const s = state.steps[i];
      const ic = s === 'done' ? art.icon.check : s === 'server' ? art.icon.dash : '';
      return `<li class="astep ${s}"><span class="ai" aria-hidden="true">${s === 'run' ? '<i class="spinner"></i>' : ic}</span>
        <span class="at">${t('an.' + n)}</span><span class="as">${t(label[s])}</span></li>`;
    }).join('');
    return `<main class="analysis">
      <div class="narrow center">
        <div class="an-art">${art.mark(84)}</div>
        <h1 class="page-title" data-focus tabindex="-1">${t('an.title')}</h1>
        <ol class="asteps" aria-live="polite">${list}</ol>
        <p class="an-note">${t('an.note')}</p>
        ${state.analysisDone ? Button(t('btn.viewReading') + art.icon.arrow, 'view-result', 'primary') : ''}
      </div>
    </main>`;
  }

  function ChartCard() {
    const c = state.chart;
    const rows = [
      ['chart.lagna', c && c.lagna],
      ['chart.moon', c && c.moon && (c.moon.sign + ' · ' + c.moon.nakshatra)],
      ['chart.venus', c && c.venus && c.venus.sign],
      ['chart.h7', c && c.h7 && c.h7.sign]
    ].map(r => `<div class="crow"><dt>${t(r[0])}</dt><dd class="${r[1] ? '' : 'na'}">${r[1] ? esc(r[1]) : '—'}</dd></div>`).join('');
    return `<section class="card chart">
      <div class="card-head"><h2>${t('chart.title')}</h2><span class="pill ${c ? 'on' : 'off'}">${t(c ? 'chart.pill.on' : 'chart.pill.off')}</span></div>
      <dl class="cgrid">${rows}</dl>
      ${c ? '' : `<p class="muted">${t('chart.off')}</p>`}
      ${state.birth.unknownTime ? `<p class="muted warn">${t('chart.noTime')}</p>` : ''}
    </section>`;
  }

  function ResultView() {
    const sum = content.summarize(state.answers);
    const P = PATTERNS[sum.top];
    const first = esc(state.birth.name.trim().split(/\s+/)[0] || '');
    const echo = ['q1', 'q3', 'q4'].map(id => {
      const q = QUESTIONS.find(x => x.id === id);
      const o = q.options.find(x => x.id === state.answers[id]);
      return o ? `<li><span class="eh">${t('res.a' + id.slice(1))}</span><span class="ev">${pick(o.l)}</span></li>` : '';
    }).join('');
    const bars = sum.mix.map(m => `<li class="${m.k === sum.top ? 'top' : ''}">
        <span class="bl">${pick(THEME_LABEL[m.k])}</span>
        <span class="bt" aria-hidden="true"><span class="bf" style="width:${Math.max(6, Math.round(m.ratio * 100))}%"></span></span></li>`).join('');
    const f = FOCUS[state.answers.q7];
    const fq = QUESTIONS[6].options.find(o => o.id === state.answers.q7);
    return `<main class="result">
      <div class="narrow">
        <p class="eyebrow">${t('res.eyebrow')}</p>
        <h1 class="page-title" data-focus tabindex="-1">${t('res.title', { name: first })}</h1>

        <section class="card hero-card">
          <h2 class="pname">${pick(P.name)}</h2>
          <p>${pick(P.summary)}</p>
          ${sum.second ? `<p class="second">${t('res.second', { short: pick(PATTERNS[sum.second].short) })}</p>` : ''}
          <p class="trad"><span class="tag">${t('res.trad')}</span>${pick(P.trad)}</p>
        </section>

        <section class="card">
          <h2>${t('res.answers')}</h2>
          <ul class="echo">${echo}</ul>
        </section>

        <section class="card">
          <h2>${t('res.mix')}</h2>
          <p class="muted">${t('res.mix.sub')}</p>
          <ul class="bars">${bars}</ul>
        </section>

        <section class="card duo">
          <div><h2>${t('res.reflect')}</h2><p class="quote">${pick(P.reflect)}</p></div>
          <div><h2>${t('res.practice')}</h2><p>${pick(P.practice)}</p></div>
        </section>

        ${ChartCard()}

        ${f ? `<section class="card">
          <h2>${t('focus.title')}</h2>
          <p class="chose"><span>${t('focus.chose')}</span> ${fq ? pick(fq.l) : ''}</p>
          <h3 class="ftitle">${pick(f.title)}</h3>
          <p>${pick(f.body)}</p>
        </section>` : ''}

        <section class="pothi unlock">
          <span class="hole l" aria-hidden="true"></span><span class="hole r" aria-hidden="true"></span>
          <p class="pothi-price">₹199</p>
          <h2 class="pothi-h">${t('full.title')}</h2>
          <p class="pothi-sub">${t('full.sub')}</p>
          ${ReportList(true)}
          <button type="button" class="btn btn-kumkum" data-action="open-modal">${t('cta.full')}</button>
          <p class="demo-note">${t('cta.demoNote')}</p>
        </section>

        <div class="res-actions">
          ${Button(t('btn.edit'), 'edit', 'ghost')}
          ${Button(t('btn.restart'), 'restart', 'ghost')}
        </div>
        <p class="disc">${t('res.disc')}</p>
      </div>
    </main>`;
  }

  function Modal() {
    if (!state.modal) return '';
    const flow = [1, 2, 3, 4, 5, 6].map(n => `<li>${t('modal.f' + n)}</li>`).join('');
    return `<div class="scrim" data-action="close-modal">
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="mt" tabindex="-1">
        <h2 id="mt">${t('modal.title')}</h2>
        <p>${t('modal.body')}</p>
        <h3>${t('modal.flow')}</h3>
        <ol>${flow}</ol>
        ${Button(t('modal.close'), 'close-modal', 'primary', 'data-initial="1"')}
      </div>
    </div>`;
  }

  const VIEWS = { lang: LangView, home: HomeView, quiz: QuizView, birth: BirthView, analysis: AnalysisView, result: ResultView };

  /* ---------- render ---------- */
  function render(o) {
    o = o || {};
    const app = $('#app');
    $('#hdr').innerHTML = state.view === 'lang' ? '' : Header();
    app.innerHTML = VIEWS[state.view]();
    app.dataset.view = state.view;
    app.classList.toggle('enter', !!o.enter);
    $('#modal').innerHTML = Modal();
    document.body.classList.toggle('noscroll', state.modal);
    if (!o.keepScroll) window.scrollTo(0, 0);
    if (state.modal) {
      const s = $('.sheet'); if (s) s.focus();
    } else if (!o.keepScroll) {
      const h = $('[data-focus]'); if (h) h.focus({ preventScroll: true });
    }
  }

  function go(view, o) { state.view = view; render(Object.assign({ enter: true }, o)); }

  /* ---------- analysis (local steps are real; server steps report honestly) ---------- */
  async function runAnalysis() {
    const token = ++analysisToken;
    const set = (i, s) => {
      if (token !== analysisToken) return false;
      state.steps[i] = s;
      if (state.view === 'analysis') render({ keepScroll: true });
      return true;
    };
    state.steps = ['wait', 'wait', 'wait', 'wait'];
    state.analysisDone = false;
    state.chart = null;
    set(0, 'run'); await wait(1100); if (!set(0, 'done')) return;
    set(1, 'run'); await wait(1100);
    try {
      state.chart = await api.calculateChart(state.birth, i18n.lang);
      set(1, 'done'); set(2, 'done');
    } catch (err) {
      if (!(err instanceof api.NotConnectedError)) console.error(err);
      state.chart = null;
      set(1, 'server'); set(2, 'run'); await wait(900); if (!set(2, 'server')) return;
    }
    set(3, 'run'); await wait(1000); if (!set(3, 'done')) return;
    state.analysisDone = true;
    if (state.view === 'analysis') render({ keepScroll: true });
  }

  /* ---------- form helpers ---------- */
  function readBirthForm() {
    const f = $('#birthForm'); if (!f) return;
    const b = state.birth;
    b.name = f.name.value; b.dob = f.dob.value; b.place = f.place.value;
    b.tob = f.tob ? f.tob.value : b.tob;
    b.unknownTime = $('#unknownTime').checked;
    b.approx = $('#approx').value;
    b.consent = $('#consent').checked;
  }

  /* ---------- actions ---------- */
  const actions = {
    'pick-lang'(el) { setLang(el.dataset.lang); go('home'); },
    'switch-lang'() { state.dir = 'none'; setLang(i18n.lang === 'hi' ? 'en' : 'hi'); render({ keepScroll: true }); },
    home() { go('home'); },
    start() { state.qi = 0; state.dir = 'fwd'; go('quiz'); },
    next() {
      if (!state.answers[QUESTIONS[state.qi].id]) return;
      state.dir = 'fwd';
      if (state.qi < TOTAL - 1) { state.qi++; render({ enter: false }); } else { go('birth'); }
    },
    prev() {
      state.dir = 'back';
      if (state.view === 'birth') { state.qi = TOTAL - 1; go('quiz'); return; }
      if (state.qi > 0) { state.qi--; render(); } else { go('home'); }
    },
    'view-result'() { go('result'); },
    edit() { state.qi = 0; state.dir = 'back'; go('quiz'); },
    restart() {
      analysisToken++;
      state.answers = {}; state.qi = 0; state.chart = null; state.errors = {};
      state.birth = { name: '', dob: '', tob: '', unknownTime: false, approx: '', place: '', consent: false };
      go('home');
    },
    'open-modal'(el) { lastTrigger = el; state.modal = true; render({ keepScroll: true }); },
    'close-modal'() {
      state.modal = false; render({ keepScroll: true });
      if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
      else { const b = $('[data-action="open-modal"]'); if (b) b.focus({ preventScroll: true }); }
    }
  };

  function setLang(l) {
    if (state.view === 'birth') readBirthForm();
    i18n.setLang(l);
    store.set(LANG_KEY, l);
    document.title = t('brand') + (l === 'hi' ? ' · वैदिक ज्योतिष' : ' · Vedic astrology');
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    if (el.classList.contains('scrim') && e.target !== el) return;
    const fn = actions[el.dataset.action];
    if (fn) fn(el, e);
  });

  document.addEventListener('change', e => {
    const x = e.target;
    if (x.matches('.opts input[type=radio]')) {
      state.answers[x.name] = x.value;
      document.querySelectorAll('.opt').forEach(l => l.classList.toggle('on', l.contains(x) && x.checked));
      const nb = $('#nextBtn'); if (nb) nb.disabled = false;
    } else if (x.id === 'unknownTime') {
      state.birth.unknownTime = x.checked;
      $('#tobField').hidden = x.checked;
      $('#limits').hidden = !x.checked;
    }
  });

  document.addEventListener('input', e => {
    const f = e.target.closest('.field');
    if (!f || !f.dataset.field) return;
    const key = f.dataset.field;
    if (state.errors[key]) {
      delete state.errors[key];
      f.classList.remove('bad');
      e.target.removeAttribute('aria-invalid');
      const p = $('#err-' + key); if (p) p.textContent = '';
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'birthForm') return;
    e.preventDefault();
    readBirthForm();
    state.errors = content.validateBirth(state.birth, todayISO());
    if (Object.keys(state.errors).length) {
      render({ keepScroll: true });
      const first = $('[aria-invalid="true"]'); if (first) first.focus();
      return;
    }
    go('analysis');
    runAnalysis();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state.modal) actions['close-modal']();
  });

  /* ---------- boot ---------- */
  function boot() {
    const saved = store.get(LANG_KEY);
    if (saved === 'hi' || saved === 'en') { setLang(saved); state.view = 'home'; }
    render({ enter: true, keepScroll: true });
  }
  boot();

})(window.JS);
