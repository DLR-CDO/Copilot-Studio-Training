/*
 * Design preview only. Not part of the production app and never built or deployed.
 * Holds Module 10's real content (copied from src/content/modules.ts) and the behaviour the
 * three concept pages share, so each concept differs only in layout and styling.
 */
;(function () {
  const IMG = '../public/images/'

  const TERMS = {
    monitor: {
      term: 'Monitor (Analytics)',
      def: 'The page that shows how a published agent is used: sessions, engagement, resolution, and escalation. Older screens call it Analytics. Chats in the test pane never appear here.',
    },
    escalation: {
      term: 'Escalation',
      def: "Handing a conversation off, for example through a system topic like fallback or escalate. It's one of the numbers analytics tracks, alongside sessions, engagement, and resolution.",
    },
    agent: {
      term: 'Agent',
      def: 'Built from a description, model, instructions, knowledge, tools, triggers, other agents (child agents), topics, and suggested prompts, and used through channels. Conversational agents chat with people; autonomous agents act on triggers.',
    },
    'analytics-viewer': {
      term: 'Agent viewer (previously Analytics viewer)',
      def: 'A sharing role that lets one person view an agent’s Analytics and Evaluation only. They can’t edit, configure, share, publish, or delete the agent. Only individuals can get it, not groups.',
    },
  }

  const kw = (text, id) =>
    `<button type="button" class="kw" data-term="${id}" aria-expanded="false">${text}</button>`
  const ui = (text) => `<span class="ui">${text}</span>`

  const ICONS = {
    check: '<path d="M4 10.5l4 4 8-9"/>',
    lock: '<rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M7 9V6.5a3 3 0 016 0V9"/>',
    search: '<circle cx="9" cy="9" r="5.5"/><path d="M13.5 13.5L17 17"/>',
    menu: '<path d="M3 6h14M3 10h14M3 14h14"/>',
    close: '<path d="M5 5l10 10M15 5L5 15"/>',
    right: '<path d="M4 10h12M11 5l5 5-5 5"/>',
    left: '<path d="M16 10H4M9 5l-5 5 5 5"/>',
    up: '<path d="M10 16V4M5 9l5-5 5 5"/>',
    down: '<path d="M10 4v12M5 11l5 5 5-5"/>',
    expand: '<path d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6"/>',
    external: '<path d="M8 4H4v12h12v-4M11 3h6v6M17 3l-8 8"/>',
    chevron: '<path d="M6 8l4 4 4-4"/>',
    print: '<path d="M6 7V3h8v4M6 14H3.5V8.5h13V14H14M6 12h8v5H6z"/>',
  }
  const icon = (name) =>
    `<svg class="ico" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`

  const M = {
    id: 10,
    title: 'Monitor & improve',
    why: "Publishing isn't the finish line. A 15-minute weekly review keeps a live agent healthy and improving.",
    minutes: '25 min',
    harness: 'Standard harness',
    freshness: 'Last reviewed: November 21, 2026 · Verified against Copilot Studio docs 2026-11',
    modules: [
      ['What is an agent?', '1 h'],
      ['Pick the right environment', '15 min'],
      ['Add knowledge', '40 min'],
      ['Build topics', '50 min'],
      ['Add tools', '35 min'],
      ['Work with multiple agents', '45 min'],
      ['Settings, orchestration & models', '25 min'],
      ['Test, activity & evaluation', '50 min'],
      ['Channels & publishing', '35 min'],
      ['Monitor & improve', '25 min'],
    ],
    sections: [
      ['concept', 'In plain words'],
      ['diagram', 'Diagram'],
      ['build', 'Build it'],
      ['tips', 'Tips'],
      ['try-it', 'Try it'],
      ['quiz', 'Knowledge check'],
      ['notes', 'My notes'],
      ['go-deeper', 'Go deeper'],
    ],
    pages: ['Home', 'Progress', 'My Certificate', 'Glossary', 'Cheat sheet', 'Resources', 'Help'],
    shots: {
      share: {
        src: IMG + '10-share-agent-viewer.png',
        w: 567,
        h: 330,
        alt: 'The Share window for an agent, with Agent viewer highlighted in the permissions list: it can view Analytics and Evaluation only, but not edit, configure, share, publish or delete the agent.',
        cap: 'The Share window. Agent viewer (previously called Analytics viewer) gives read-only access.',
      },
      range: {
        src: IMG + '10-date-range.png',
        w: 1024,
        h: 598,
        alt: 'The Monitor page with the date range picker open and Last 7 days selected.',
        cap: 'The date range picker on the Monitor page, set to Last 7 days.',
      },
      traffic: {
        src: IMG + '10-monitor-traffic.png',
        w: 1024,
        h: 604,
        alt: 'Monitor page showing summary cards and the Conversation outcomes chart',
        cap: 'This screenshot comes from an agent with real traffic. Your numbers will be different and may stay at 0 for up to an hour after your first conversations.',
      },
    },
    steps: [
      {
        html: 'Chat with the practice agent you published in Module 9 three or four times on the demo website, or ask your classmate to. Only real conversations count; test pane chats never show up. New conversations can take a while to appear, so if the numbers are empty, come back later.',
      },
      {
        html: `Check that the environment name in the bottom left corner shows ${ui('DEV')}. Then select ${ui('Agents')} in the left navigation, and select your practice agent.`,
      },
      {
        html: `Find ${ui('Monitor')} in the row of tabs along the top of the page (older screens call it Analytics). On a narrow screen it may be under the overflow menu at the right end.`,
      },
      { html: `Select ${ui('Monitor')}. The analytics summary opens.` },
      {
        html: 'Use the date range picker in the top left corner of the Monitor page to choose the last 7 days.',
        shot: 'range',
      },
      {
        html: 'Review the sessions and engagement in the summary cards, and the resolved and escalated conversations in the Conversation outcomes chart below them.',
        shot: 'traffic',
      },
      { html: 'Name one thing you would improve based on what you see.' },
      {
        html: `Finished? Close the demo website to everyone: select ${ui('Settings')}, then ${ui('Security')}, then ${ui('Authentication')}, choose ${ui('Authenticate with Microsoft')}, select ${ui('Save')}, and publish again. Sign-in changes only take effect after you publish.`,
      },
    ],
    tips: [
      "Publishing isn't the finish line. A 15-minute weekly review keeps a live agent healthy.",
      'New conversations can take up to an hour to appear on the Monitor page. Chats in the test pane don’t count toward Monitor numbers, so test on the demo website.',
    ],
    tryIt:
      "Chat with your published agent a few times on the demo website, open its Monitor page, and name one thing you'd improve based on what you see.",
    goDeeper: [
      ['analytics-summary', 'Analytics summary'],
      ['analytics-improve-agent-effectiveness', 'Improve conversational agent effectiveness'],
      ['analytics-improve-agent-health', 'Analyze autonomous agent health'],
      ['analytics-question-reaction-lists', 'User question and reaction lists'],
      ['analytics-transcripts-studio', 'Session transcripts'],
      [
        'admin-share-bots',
        'Share an agent’s analytics (Agent viewer, previously Analytics viewer)',
      ],
      ['analytics-custom-metrics', 'Custom metrics (preview)'],
    ],
  }

  const LEARN = 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/'

  /* Four of the module's questions, enough to show every question type and the graded state. */
  const QUIZ = [
    {
      type: 'mc',
      prompt: 'Which numbers does the Monitor page summary track?',
      options: [
        'Knowledge sources, connectors, and their error counts',
        'Licensing tier, Copilot Credits used, and remaining quota',
        'Sessions, engagement, resolution, and escalation',
        'Usage in DEV, Test, and Production, side by side',
      ],
      answer: 2,
      why: 'The Monitor page summary covers sessions, engagement, resolution, and escalation.',
      src: 'analytics-summary',
    },
    {
      type: 'tf',
      prompt: 'Publishing an agent is the finish line; no further review is needed.',
      answer: 1,
      why: "Publishing isn't the finish line. A 15-minute weekly review keeps a live agent healthy and improving.",
      src: 'analytics-improve-agent-effectiveness',
    },
    {
      type: 'mc',
      prompt: "Your agent's escalation rate jumped this week. What is a good first step?",
      options: [
        'Review the escalated conversations to see what is failing',
        'Switch to a preview model that escalates less often',
        'Turn off escalation so conversations stay with the agent',
        'Wait a month and see whether the rate settles by itself',
      ],
      answer: 0,
      why: 'Escalations show where the agent could not help. The conversations behind them tell you what to fix.',
      src: 'analytics-improve-agent-effectiveness',
    },
    {
      type: 'order',
      prompt: 'Put the steps of the weekly review in order.',
      options: [
        'Name one thing to improve',
        "Open the agent's Monitor page",
        'Read sessions, engagement, resolution, and escalation',
        'Set the date range to the last 7 days',
      ],
      answer: [1, 3, 2, 0],
      why: 'Open the Monitor page, set the week, read the numbers, then decide on one improvement.',
      src: 'analytics-summary',
    },
  ]
  const PASS = 80

  const S = {
    steps: [true, true, true, false, false, false, false, false],
    reflection: '',
    tryDone: false,
    notes: '',
    bad: false,
    complete: false,
    quiz: { phase: 'idle', answers: {}, order: [0, 1, 2, 3], results: null, best: 0, attempts: 0 },
  }

  /* ---------- pieces of the module, as plain HTML ---------- */

  function figure(key) {
    const s = M.shots[key]
    return `<figure class="shot">
      <img src="${s.src}" width="${s.w}" height="${s.h}" alt="${s.alt}" loading="lazy">
      <figcaption><span>${s.cap}</span>
        <button type="button" class="link-btn" data-full="${key}">${icon('expand')}View full size</button>
      </figcaption>
    </figure>`
  }

  function concept() {
    return `<p>${M.why}</p>
    <ul class="points">
      <li>Reading the ${kw('Monitor', 'monitor')} page summary: sessions, engagement, resolution, ${kw('escalation', 'escalation')}</li>
      <li>Turning analytics into fixes for conversational ${kw('agents', 'agent')}</li>
      <li>Autonomous ${kw('agent', 'agent')} health, where it applies</li>
      <li>A simple weekly ritual: what to check, what "bad" looks like, who to tell</li>
      <li>Analytics only count real conversations with a published agent. Chats in the test pane never show up</li>
    </ul>
    <p>To show the numbers to a manager or analyst, don’t make them an editor. Share the ${kw('agent', 'agent')} with the ${kw('Agent viewer', 'analytics-viewer')} role (previously called Analytics viewer) instead: open ${ui('Share')}, add the person, and select ${ui('Agent viewer')}. They can view Analytics and Evaluation only. They can’t edit, configure, share, publish, or delete the agent. Only the agent’s owner can give the role, and only to individuals, not groups.</p>
    ${figure('share')}
    <p>Agent viewer doesn’t include conversation transcripts. Opening the questions behind a metric, or downloading sessions, also needs the ${ui('Bot Transcript Viewer')} security role, which an admin grants for the environment. Transcripts are real user conversations, so ask for that role only when someone needs it.</p>`
  }

  function goodToKnow() {
    return `<details class="gtk">
      <summary>Good to know <span class="quiet">(not on the quiz)</span></summary>
      <ul class="points">
        <li>User question and reaction lists can be filtered and downloaded as a CSV file.</li>
        <li>Monitor keeps data for up to 360 days. Session details and transcripts are kept for the last 28 days, and times are shown in UTC.</li>
        <li>Someone who is an editor on any agent in an environment can’t also be an Agent viewer in that environment.</li>
        <li>Custom metrics (preview): describe a business outcome and Copilot Studio scores it.</li>
      </ul>
    </details>`
  }

  const WEEKS = [
    ['Week 1', 62, 60, 150, 30, 1],
    ['Week 2', 141, 150, 110, 70, 1],
    ['Week 3', 214, 240, 70, 110, 1],
    ['This week (so far)', 176, 330, 90, 90, 0.5],
  ]

  function diagram() {
    const bars = WEEKS.map(
      ([label, n, x, y, h, o], i) =>
        `<rect class="bar" data-week="${i}" x="${x}" y="${y}" width="70" height="${h}" rx="4" style="--o:${o}" tabindex="0" role="img" aria-label="${label}: ${n} sessions"/>`,
    ).join('')
    return `<figure class="diagram">
      <svg viewBox="0 0 640 210" role="img" aria-labelledby="dg-title">
        <title id="dg-title">Diagram: a simple analytics view showing sessions, resolution, and escalation</title>
        ${bars}
        <line class="axis" x1="40" y1="180" x2="430" y2="180"/>
        <text class="dg-small" x="235" y="202" text-anchor="middle">sessions per week</text>
        <rect class="dg-box dg-good" x="470" y="55" width="140" height="52" rx="6"/>
        <text class="dg-label" x="540" y="77" text-anchor="middle">Resolved</text>
        <text class="dg-small" x="540" y="95" text-anchor="middle">↑ good, keep going</text>
        <rect class="dg-box dg-watch" x="470" y="123" width="140" height="52" rx="6"/>
        <text class="dg-label" x="540" y="145" text-anchor="middle">Escalated</text>
        <text class="dg-small" x="540" y="163" text-anchor="middle">↑ investigate why</text>
      </svg>
      <p class="dg-status" role="status" aria-live="polite" data-dg-status>Hover or focus a bar to see its session count.</p>
      <label class="check"><input type="checkbox" data-bad-week> Simulate a bad week</label>
      <div class="note note-watch" data-bad-note hidden>
        <strong>Escalations spiked</strong>
        <p>This week's escalation rate is well above normal — investigate why. Check recent topic changes, knowledge gaps, or a model update before assuming it will pass.</p>
      </div>
      <figcaption>fig 10 · watch two numbers first: resolution and escalation</figcaption>
    </figure>`
  }

  function steps() {
    return `<ol class="steps">${M.steps
      .map(
        (s, i) => `<li class="step" data-step="${i}">
        <span class="step-n" aria-hidden="true">${i + 1}</span>
        <div class="step-body">
          <label class="step-label" for="step-${i}">${s.html}</label>
          ${s.shot ? figure(s.shot) : ''}
          <button type="button" class="btn btn-primary step-next" data-step-next="${i}">${i === M.steps.length - 1 ? 'Done' : 'Done, next step'}</button>
        </div>
        <input class="step-check" id="step-${i}" type="checkbox" data-step-check="${i}">
      </li>`,
      )
      .join('')}</ol>`
  }

  function stepsProgress() {
    return `<div class="meter" role="progressbar" aria-label="Build steps progress" aria-valuemin="0" aria-valuemax="${M.steps.length}" data-bind="steps-meter"><span data-bind="steps-bar"></span></div>`
  }

  function tips() {
    return `<ul class="points">${M.tips.map((t) => `<li>${t}</li>`).join('')}</ul>`
  }

  function tryIt() {
    return `<p>${M.tryIt}</p>
      <label class="field-label" for="reflection">What happened when you tried it?</label>
      <p class="hint" id="reflection-hint">A sentence or two, only you can see it. Don't paste confidential data.</p>
      <textarea id="reflection" rows="3" maxlength="600" aria-describedby="reflection-hint" placeholder="For example: it cited the right file for 4 of 5 questions." data-reflection></textarea>
      <label class="check"><input type="checkbox" data-try-done disabled aria-describedby="try-hint"> I did this</label>
      <p class="hint" id="try-hint" data-try-hint>Write what happened first, then tick this off.</p>`
  }

  function notes() {
    return `<label class="sr-only" for="notes">My notes</label>
      <textarea id="notes" rows="4" placeholder="Jot down tips while you work in Copilot Studio…" data-notes></textarea>`
  }

  function goDeeper() {
    return `<ul class="links">${M.goDeeper
      .map(
        ([slug, label]) =>
          `<li><a href="${LEARN}${slug}" target="_blank" rel="noreferrer">${label}${icon('external')}<span class="sr-only"> (opens Microsoft Learn in a new tab)</span></a></li>`,
      )
      .join('')}</ul>`
  }

  function harnessNote() {
    return `<strong>This course teaches agents on the standard harness.</strong> Copilot Studio also has the Microsoft Copilot and Customer Conversation harnesses, which look and work differently. <a href="${LEARN}harnesses-overview" target="_blank" rel="noreferrer">Compare the harnesses on Microsoft Learn</a>.`
  }

  function completeBar() {
    return `<ul class="reqs" data-reqs>
        <li data-req="steps">${icon('check')}<span>Tick all 8 build steps</span></li>
        <li data-req="try">${icon('check')}<span>Write what happened in Try it and tick I did this</span></li>
        <li data-req="quiz">${icon('check')}<span>Pass the knowledge check</span></li>
      </ul>
      <button type="button" class="btn btn-primary" data-complete aria-describedby="complete-msg">Mark module complete</button>
      <p class="hint" id="complete-msg" role="status" data-complete-msg></p>`
  }

  /* ---------- quiz ---------- */

  function quizHtml() {
    const q = S.quiz
    const record = q.attempts > 0 ? ` · best: ${q.best}% · attempts: ${q.attempts}` : ''
    const meta = `<p class="quiz-meta">10 questions drawn at random · pass mark ${PASS}%${record}</p>`
    if (q.phase === 'idle') {
      return `${meta}
        <div class="quiz-start">
          <button type="button" class="btn btn-primary" data-quiz="start">${q.attempts > 0 ? 'Take the quiz again' : 'Start the quiz'}</button>
          <p class="hint">Each attempt draws a new set of questions. This preview shows 4 of the 10.</p>
        </div>`
    }
    const graded = q.phase === 'graded'
    const items = QUIZ.map((item, i) => {
      const res = graded ? q.results[i] : null
      const state = res === null ? '' : res ? ' is-correct' : ' is-wrong'
      let body = ''
      if (item.type === 'order') {
        body = `<ol class="order">${q.order
          .map(
            (optIndex, pos) => `<li>
              <span class="order-n" aria-hidden="true">${pos + 1}</span>
              <span class="order-text">${item.options[optIndex]}</span>
              <span class="order-move">
                <button type="button" class="icon-btn" data-move="up" data-pos="${pos}" aria-label="Move “${item.options[optIndex]}” up" ${pos === 0 || graded ? 'disabled' : ''}>${icon('up')}</button>
                <button type="button" class="icon-btn" data-move="down" data-pos="${pos}" aria-label="Move “${item.options[optIndex]}” down" ${pos === q.order.length - 1 || graded ? 'disabled' : ''}>${icon('down')}</button>
              </span>
            </li>`,
          )
          .join('')}</ol>`
      } else {
        const opts = item.type === 'tf' ? ['True', 'False'] : item.options
        body = `<div class="opts${item.type === 'tf' ? ' opts-tf' : ''}">${opts
          .map(
            (text, j) => `<label class="opt">
              <input type="radio" name="q${i}" value="${j}" ${q.answers[i] === j ? 'checked' : ''} ${graded ? 'disabled' : ''}>
              <span>${text}</span>
            </label>`,
          )
          .join('')}</div>`
      }
      const feedback = graded
        ? `<p class="q-feedback"><strong>${res ? 'Correct.' : 'Not quite.'}</strong> ${item.why} <a href="${LEARN}${item.src}" target="_blank" rel="noreferrer">Source on Microsoft Learn</a></p>`
        : ''
      return `<fieldset class="q${state}"><legend><span class="q-n">${i + 1}.</span> ${item.prompt}</legend>${body}${feedback}</fieldset>`
    }).join('')

    let foot
    if (graded) {
      const right = q.results.filter(Boolean).length
      const pct = Math.round((right / QUIZ.length) * 100)
      const passed = pct >= PASS
      foot = `<div class="note ${passed ? 'note-good' : 'note-watch'}" role="status" tabindex="-1" data-quiz-outcome>
          <strong>${passed ? 'Passed!' : 'Not quite yet'}</strong>
          <p>You scored ${right} of ${QUIZ.length} (${pct}%). ${passed ? `That's a pass (${PASS}% needed).` : `You need ${PASS}% to pass. Read the explanations above, then try again with a new set of questions.`}</p>
        </div>
        <button type="button" class="btn" data-quiz="start">Retake with new questions</button>`
    } else {
      foot = `<div class="quiz-submit">
          <button type="button" class="btn btn-primary" data-quiz="submit" aria-describedby="submit-hint">Submit answers</button>
          <p class="hint" id="submit-hint" data-submit-hint>Answer every question to submit.</p>
        </div>`
    }
    return `${meta}<form class="quiz-form" novalidate>${items}${foot}</form>`
  }

  function renderQuiz(focus) {
    const host = document.querySelector('[data-quiz-host]')
    if (!host) return
    host.innerHTML = quizHtml()
    syncSubmit()
    if (focus === 'outcome') host.querySelector('[data-quiz-outcome]')?.focus()
    if (focus === 'first') host.querySelector('input, button')?.focus()
  }

  function allAnswered() {
    return QUIZ.every((item, i) => item.type === 'order' || S.quiz.answers[i] !== undefined)
  }

  function syncSubmit() {
    const btn = document.querySelector('[data-quiz="submit"]')
    if (!btn) return
    const ready = allAnswered()
    btn.setAttribute('aria-disabled', String(!ready))
    const hint = document.querySelector('[data-submit-hint]')
    if (hint) hint.hidden = ready
  }

  function grade() {
    const q = S.quiz
    q.results = QUIZ.map((item, i) =>
      item.type === 'order'
        ? item.answer.every((v, k) => q.order[k] === v)
        : q.answers[i] === item.answer,
    )
    const pct = Math.round((q.results.filter(Boolean).length / QUIZ.length) * 100)
    q.attempts += 1
    q.best = Math.max(q.best, pct)
    q.phase = 'graded'
  }

  /* ---------- shared state → page ---------- */

  function progress() {
    const stepsDone = S.steps.filter(Boolean).length
    const quizPassed = S.quiz.best >= PASS
    const done = {
      concept: true,
      diagram: true,
      build: stepsDone === S.steps.length,
      tips: true,
      'try-it': S.tryDone,
      quiz: quizPassed,
      notes: S.notes.trim().length > 0,
      'go-deeper': true,
    }
    return {
      stepsDone,
      stepsTotal: S.steps.length,
      current: S.steps.indexOf(false),
      tryDone: S.tryDone,
      quizPassed,
      ready: done.build && S.tryDone && quizPassed,
      complete: S.complete,
      done,
    }
  }

  function setText(sel, text) {
    document.querySelectorAll(sel).forEach((el) => (el.textContent = text))
  }

  function sync() {
    const p = progress()
    setText('[data-bind="steps-count"]', `${p.stepsDone} of ${p.stepsTotal}`)
    document.querySelectorAll('[data-bind="steps-bar"]').forEach((el) => {
      el.style.width = `${(p.stepsDone / p.stepsTotal) * 100}%`
    })
    document
      .querySelectorAll('[data-bind="steps-meter"]')
      .forEach((el) => el.setAttribute('aria-valuenow', p.stepsDone))
    document.querySelectorAll('.step').forEach((li) => {
      const i = Number(li.dataset.step)
      li.classList.toggle('is-checked', S.steps[i])
      li.classList.toggle('is-current', i === p.current)
      li.querySelector('.step-check').checked = S.steps[i]
    })
    document.querySelectorAll('[data-done]').forEach((el) => {
      const isDone = p.done[el.dataset.done]
      el.classList.toggle('is-done', isDone)
      const sr = el.querySelector('.done-sr')
      if (sr) sr.textContent = isDone ? ' (done)' : ''
    })
    const reqs = { steps: p.done.build, try: p.tryDone, quiz: p.quizPassed }
    document.querySelectorAll('[data-req]').forEach((li) => {
      li.classList.toggle('is-done', reqs[li.dataset.req])
    })
    document.querySelectorAll('[data-reqs]').forEach((ul) => (ul.hidden = p.complete))
    document.querySelectorAll('[data-complete]').forEach((btn) => {
      btn.disabled = !p.ready || p.complete
      btn.textContent = p.complete ? 'Module complete' : 'Mark module complete'
      btn.classList.toggle('is-complete', p.complete)
    })
    setText(
      '[data-complete-msg]',
      p.complete ? 'Module 10 is complete. You can now take the final assessment.' : '',
    )
    setText('[data-bind="status"]', p.complete ? 'Complete' : 'In progress')
    setText('[data-bind="course-count"]', `${p.complete ? 10 : 9} of 10`)
    document.querySelectorAll('[data-bind="course-bar"]').forEach((el) => {
      el.style.width = p.complete ? '100%' : '90%'
    })
    document
      .querySelectorAll('[data-final]')
      .forEach((el) => el.classList.toggle('btn-primary', p.complete))
    const tryBox = document.querySelector('[data-try-done]')
    if (tryBox) {
      const written = S.reflection.trim().length >= 10
      tryBox.disabled = !S.tryDone && !written
      tryBox.checked = S.tryDone
      const hint = document.querySelector('[data-try-hint]')
      if (hint) hint.hidden = S.tryDone || written
    }
    document.dispatchEvent(new CustomEvent('m10:sync', { detail: p }))
  }

  /* ---------- overlays ---------- */

  function toast(text) {
    const el = document.querySelector('[data-toast]')
    el.textContent = text
    el.classList.add('is-on')
    clearTimeout(toast.t)
    toast.t = setTimeout(() => el.classList.remove('is-on'), 2600)
  }

  function overlays(active) {
    const strip = document.createElement('div')
    strip.className = 'pv-strip'
    strip.innerHTML = `<span>Design preview · Module 10 with sample progress · not the live course</span>
      <nav aria-label="Design concepts">
        <a href="index.html">Overview</a>
        ${[
          ['a-enterprise', 'A · Enterprise'],
          ['b-editorial', 'B · Editorial'],
          ['c-minimal', 'C · Minimal'],
          ['d-guided', 'D · Guided'],
        ]
          .map(
            ([f, l]) =>
              `<a href="${f}.html"${f === active ? ' aria-current="page"' : ''}>${l}</a>`,
          )
          .join('')}
      </nav>`
    document.body.prepend(strip)

    const searchItems = [
      ...M.modules.map(([t], i) => [`Module ${i + 1}: ${t}`, i === 9 ? '#top' : null]),
      ...M.sections.map(([id, label]) => [`Module 10 · ${label}`, `#${id}`]),
      ...Object.values(TERMS).map((t) => [`Glossary · ${t.term}`, null]),
    ]

    document.body.insertAdjacentHTML(
      'beforeend',
      `<dialog class="dlg dlg-full" data-lightbox aria-label="Screenshot, full size">
        <form method="dialog"><button class="icon-btn dlg-close" aria-label="Close">${icon('close')}</button></form>
        <img alt="" data-lightbox-img><p data-lightbox-cap></p>
      </dialog>
      <dialog class="dlg" data-settings aria-labelledby="settings-title">
        <h2 id="settings-title">Settings</h2>
        <label class="check check-block"><input type="checkbox" data-free-roam><span><strong>Free roam</strong><span class="hint">Unlock all modules. Reading is never blocked; only quizzes stay disabled while a module is locked.</span></span></label>
        <label class="check check-block"><input type="checkbox" disabled><span><strong>Dark mode</strong><span class="hint">Kept in the real build. These previews show the light theme only.</span></span></label>
        <p class="hint">Signed in as sample.learner@digitalrealty.com. <a href="#" data-stub>Sign out</a></p>
        <form method="dialog"><button class="btn">Close</button></form>
      </dialog>
      <dialog class="dlg dlg-search" data-search aria-label="Search the course">
        <div class="search-field">${icon('search')}<input type="search" placeholder="Search modules, sections and glossary" aria-label="Search the course" data-search-input>
          <form method="dialog"><button class="icon-btn" aria-label="Close search">${icon('close')}</button></form></div>
        <ul class="search-results" data-search-results></ul>
        <p class="hint" data-search-empty hidden>Nothing matches that. Try a module name or a glossary term.</p>
      </dialog>
      <div class="kw-pop" role="tooltip" data-kw-pop hidden></div>
      <div class="toast" role="status" aria-live="polite" data-toast></div>`,
    )

    const results = document.querySelector('[data-search-results]')
    const empty = document.querySelector('[data-search-empty]')
    function runSearch(term) {
      const t = term.trim().toLowerCase()
      const hits = searchItems.filter(([label]) => label.toLowerCase().includes(t)).slice(0, 8)
      results.innerHTML = hits
        .map(
          ([label, href]) =>
            `<li><a href="${href ?? '#'}" ${href ? 'data-search-go' : 'data-stub'}>${label}</a></li>`,
        )
        .join('')
      empty.hidden = hits.length > 0
    }
    document
      .querySelector('[data-search-input]')
      .addEventListener('input', (e) => runSearch(e.target.value))
    runSearch('')
  }

  function openSearch() {
    const dlg = document.querySelector('[data-search]')
    if (!dlg.open) dlg.showModal()
    document.querySelector('[data-search-input]').focus()
  }

  /* ---------- events ---------- */

  function closePop() {
    const pop = document.querySelector('[data-kw-pop]')
    if (pop.hidden) return
    pop.hidden = true
    document
      .querySelectorAll('.kw[aria-expanded="true"]')
      .forEach((b) => b.setAttribute('aria-expanded', 'false'))
  }

  function wire() {
    document.addEventListener('click', (e) => {
      const t = e.target.closest('button, a, summary')
      if (!e.target.closest('.kw')) closePop()
      if (!t) return

      if (t.matches('.kw')) {
        const pop = document.querySelector('[data-kw-pop]')
        const wasOpen = t.getAttribute('aria-expanded') === 'true'
        closePop()
        if (wasOpen) return
        const term = TERMS[t.dataset.term]
        pop.innerHTML = `<strong>${term.term}</strong><span>${term.def}</span>`
        pop.hidden = false
        t.setAttribute('aria-expanded', 'true')
        const r = t.getBoundingClientRect()
        const w = Math.min(320, window.innerWidth - 24)
        pop.style.width = `${w}px`
        pop.style.left = `${Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + window.scrollX}px`
        pop.style.top = `${r.bottom + window.scrollY + 8}px`
        return
      }
      if (t.dataset.full) {
        const s = M.shots[t.dataset.full]
        const dlg = document.querySelector('[data-lightbox]')
        const img = dlg.querySelector('[data-lightbox-img]')
        img.src = s.src
        img.alt = s.alt
        dlg.querySelector('[data-lightbox-cap]').textContent = s.cap
        dlg.showModal()
        return
      }
      if (t.dataset.stepNext !== undefined) {
        const i = Number(t.dataset.stepNext)
        S.steps[i] = true
        sync()
        const next = document.querySelector('.step.is-current .step-check')
        ;(next ?? document.querySelector('[data-after-steps]'))?.focus()
        return
      }
      if (t.dataset.quiz === 'start') {
        S.quiz.phase = 'attempt'
        S.quiz.answers = {}
        S.quiz.order = [0, 1, 2, 3]
        S.quiz.results = null
        renderQuiz('first')
        return
      }
      if (t.dataset.quiz === 'submit') {
        if (!allAnswered()) {
          document.querySelector('[data-submit-hint]').hidden = false
          return
        }
        grade()
        renderQuiz('outcome')
        sync()
        return
      }
      if (t.dataset.move) {
        const pos = Number(t.dataset.pos)
        const to = t.dataset.move === 'up' ? pos - 1 : pos + 1
        const o = S.quiz.order
        ;[o[pos], o[to]] = [o[to], o[pos]]
        renderQuiz()
        const sel = `[data-move="${t.dataset.move}"][data-pos="${to}"]`
        const again = document.querySelector(sel)
        ;(again && !again.disabled
          ? again
          : document.querySelector(`[data-move][data-pos="${to}"]:not(:disabled)`)
        )?.focus()
        toast(`Moved to position ${to + 1} of ${o.length}`)
        return
      }
      if (t.matches('[data-complete]')) {
        S.complete = true
        sync()
        return
      }
      if (t.matches('[data-open-search]')) return openSearch()
      if (t.matches('[data-open-settings]'))
        return document.querySelector('[data-settings]').showModal()
      if (t.matches('[data-print]')) return window.print()
      if (t.matches('[data-search-go]')) return document.querySelector('[data-search]').close()
      if (t.matches('[data-stub]')) {
        e.preventDefault()
        toast('That page is not part of this preview.')
      }
    })

    document.addEventListener('change', (e) => {
      const t = e.target
      if (t.dataset.stepCheck !== undefined) {
        S.steps[Number(t.dataset.stepCheck)] = t.checked
        sync()
      } else if (t.matches('[data-try-done]')) {
        S.tryDone = t.checked
        sync()
      } else if (t.matches('[data-bad-week]')) {
        S.bad = t.checked
        document.querySelector('[data-bad-note]').hidden = !S.bad
        document.querySelector('.diagram').classList.toggle('is-bad', S.bad)
      } else if (t.matches('.opt input')) {
        S.quiz.answers[Number(t.name.slice(1))] = Number(t.value)
        syncSubmit()
      }
    })

    document.addEventListener('input', (e) => {
      const t = e.target
      if (t.matches('[data-reflection]')) {
        S.reflection = t.value
        sync()
      } else if (t.matches('[data-notes]')) {
        S.notes = t.value
        sync()
      }
    })

    const status = () => document.querySelector('[data-dg-status]')
    const show = (e) => {
      const bar = e.target.closest?.('.bar')
      if (!bar) return
      const [label, n] = WEEKS[Number(bar.dataset.week)]
      status().textContent = `${label}: ${n} sessions`
    }
    const hide = (e) => {
      if (e.target.closest?.('.bar'))
        status().textContent = 'Hover or focus a bar to see its session count.'
    }
    document.addEventListener('mouseover', show)
    document.addEventListener('focusin', show)
    document.addEventListener('mouseout', hide)
    document.addEventListener('focusout', hide)

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        openSearch()
      }
      if (e.key === 'Escape') closePop()
    })
    window.addEventListener('resize', closePop)
  }

  function init(active) {
    overlays(active)
    wire()
    renderQuiz()
    sync()
  }

  window.M10 = {
    M,
    TERMS,
    icon,
    figure,
    concept,
    goodToKnow,
    diagram,
    steps,
    stepsProgress,
    tips,
    tryIt,
    notes,
    goDeeper,
    harnessNote,
    completeBar,
    progress,
    sync,
    init,
    state: S,
  }
})()
