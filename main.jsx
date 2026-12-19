import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  FiArrowRight,
  FiCode,
  FiX,
  FiZap,
  FiChevronRight,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi'
import { FaFire, FaMountain } from 'react-icons/fa'
import { day } from './study'
import './style.css'

function Summit() {
  return (
    <svg className="scene" viewBox="0 0 680 300" preserveAspectRatio="xMaxYMid slice" aria-hidden>
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#42378b" />
          <stop offset=".46" stopColor="#cf79aa" />
          <stop offset=".76" stopColor="#ffb478" />
        </linearGradient>
        <g id="pine">
          <path d="M0 0l-6 16h3l-7 13h5l-9 17h28L5 29h5L3 16h3Z" />
        </g>
      </defs>
      <rect width="680" height="300" fill="url(#sky)" />
      {Array.from({ length: 40 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 197) % 680}
          cy={(i * i * 17) % 104}
          r={i % 3 === 0 ? 1.5 : 0.7}
          fill="#ffe6da"
        />
      ))}
      <circle cx="459" cy="140" r="88" fill="#ffbf83" opacity=".18" />
      <circle cx="459" cy="140" r="64" fill="#ffe3a2" />
      <path fill="#ffd2ae" opacity=".65" d="M238 113h163l-35-5h-26l-30-5zm280-26h155l-60-7h-33z" />
      <path fill="#91578c" d="M0 245L211 112l69 61 46-34 99 71 136-80 32 20 87-70v220H0" />
      <path fill="#513778" d="M0 280L260 160l60 44 105-76 70 60 95-34 90 53v93H0" />
      <path fill="#29234e" d="M195 300l126-71 52-12 72-44 31-8 46-35 51 58 107 41v71" />
      <path fill="#bc6591" d="M522 130l-39 58-34 18 19-23-70 28 47-38 31-8z" />
      <path fill="#ffbb98" d="M522 130l-28 28 4-9-22 16z" />
      <path stroke="#241e41" strokeWidth="4" d="M522 131V65" />
      <path fill="#ff744e" d="M524 65q15-8 28 0t24-1l-9 13 9 11q-12 8-24 0t-28 0z" />
      <path fill="#181831" d="M0 190l180-20 250 123 250-88v95H0" />
      {Array.from({ length: 48 }, (_, i) => (
        <use
          key={i}
          href="#pine"
          fill="#181831"
          transform={
            'translate(' +
            i * 15 +
            ' ' +
            (294 - Math.abs(i - 29) * 4 - ((i * 37) % 49)) +
            ') scale(' +
            (1 + (i % 4) * 0.25) +
            ')'
          }
        />
      ))}
    </svg>
  )
}

import {
  book,
  drills,
  items,
  iso,
  queue,
  schedule,
  latest,
  due,
  shiftWeek,
  civil,
  activityId,
  undoActivity,
  begin,
  finish,
  elapsed,
  load,
  save,
  validate,
  migrate,
  key,
  steps,
  empty,
} from './domain'
import Session, { clock } from './Session'

function initial() {
  try {
    return { data: load(localStorage) }
  } catch (e) {
    return {
      data: empty(),
      error: 'Save unreadable. Automatic writes blocked. Export recovery data or restore a backup.',
    }
  }
}
function download(raw) {
  const a = document.createElement('a')
  a.download = 'DSA-Addiction-' + iso(day()) + '.json'
  a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }))
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
function StudyDates({ settings, saveDates, initialWeek }) {
  const [draft, change] = useState(settings)
  useEffect(() => change(settings), [settings])
  const [linked, link] = useState(true)
  const [week, pick] = useState(initialWeek)
  const [saved, notify] = useState(false)
  function edit(next) {
    change(next)
    notify(false)
  }
  const start = civil(draft.start)
  const invalid = !draft.target || draft.target < draft.start
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!invalid && saveDates(draft)) notify(true)
      }}
    >
      <p>
        Change any week to shift the whole plan. Each week has six study days and one review day.
        Saved work and due reviews stay in place.
      </p>
      <label>
        Week to edit
        <select value={week} onChange={(e) => pick(Number(e.target.value))}>
          {Array.from({ length: 11 }, (_, i) => (
            <option key={i} value={i + 1}>
              Week {i + 1}
            </option>
          ))}
        </select>
      </label>
      <label>
        Week {week} start
        <input
          required
          type="date"
          min="1901-01-01"
          max="2200-12-31"
          value={iso(start + 7 * (week - 1))}
          onChange={(e) => {
            if (e.target.value && e.target.validity.valid)
              edit(shiftWeek(draft, week, e.target.value, linked))
          }}
        />
      </label>
      <label>
        <input type="checkbox" checked={linked} onChange={(e) => link(e.target.checked)} />
        Move target with the weeks
      </label>
      <label>
        Target date
        <input
          required
          type="date"
          min={draft.start}
          max="2300-12-31"
          value={draft.target}
          onChange={(e) => edit({ ...draft, target: e.target.value })}
        />
      </label>
      <div className="calendarPreview">
        <strong>Week 1 starts {draft.start}</strong>
        <p>
          Week 7 starts {iso(start + 42)} · Week 11 starts {iso(start + 70)}
        </p>
        <p>
          Review every{' '}
          {new Date((start + 6) * 86400000).toLocaleDateString('en-US', {
            weekday: 'long',
            timeZone: 'UTC',
          })}
        </p>
      </div>
      {invalid && <p role="alert">Choose a target on or after the start date.</p>}
      <button className="primary" disabled={invalid}>
        Save dates
      </button>
      <button type="button" onClick={() => edit(settings)}>
        Discard changes
      </button>
      {saved && <p role="status">Dates updated.</p>}
    </form>
  )
}

function Progress({ data, t, undo }) {
  const recent = data.attempts.filter((a) => a.mode !== 'legacy')
  const mocks = recent.filter((a) => a.mode === 'mock')
  const success = (rows) => rows.filter((a) => a.pass).length + ' / ' + rows.length
  return (
    <>
      <section>
        <h2>Independent solves · {success(recent)}</h2>
        <p>
          Scheduled and practice attempts · {success(recent.filter((a) => a.mode === 'review'))}{' '}
          reviews · {success(mocks)} mock questions
        </p>
        <div className="heat">
          {Array.from({ length: 35 }, (_, i) => {
            const d = t - 34 + i,
              n = data.attempts.filter((a) => a.day === d).length
            return (
              <span
                key={d}
                title={iso(d) + ' · ' + n}
                style={{ background: n ? '#9573e1' : '#33334b' }}
              />
            )
          })}
        </div>
        <p>Last five weeks · purple marks study days</p>
        {['Easy', 'Medium', 'Hard'].map((level) => {
          const rows = recent.filter((a) => a.difficulty === level)
          return (
            <p key={level}>
              {level} · {Math.round(rows.reduce((v, a) => v + a.seconds, 0) / 60)} min across{' '}
              {rows.length} questions
            </p>
          )
        })}
      </section>
      <h2>Milestones</h2>
      <p>
        {recent.length ? '✓' : '○'} First session ·{' '}
        {recent.some((a) => a.mode === 'review' && a.pass) ? '✓' : '○'} Independent recall ·{' '}
        {mocks.length ? '✓' : '○'} First mock
      </p>
      <h2>Activity and mistakes</h2>
      {[...new Set(recent.map((a) => a.category))]
        .filter((c) => c && c !== 'None')
        .map((c) => (
          <p key={c}>
            {c} · {recent.filter((a) => a.category === c).length}
          </p>
        ))}
      {recent
        .slice()
        .reverse()
        .map((a) => (
          <section key={a.id}>
            <strong>
              {items.get(a.item).title} · {a.grade}
            </strong>
            <p>
              {iso(a.day)} · {a.mode} · {a.result} · +{a.xp} XP
            </p>
            <p>{a.category !== 'None' && a.mistake}</p>
            {activityId(a) === a.id && (
              <button onClick={() => undo(a)}>
                {a.mode === 'mock' ? 'Undo timed set' : 'Undo activity'}
              </button>
            )}
          </section>
        ))}
    </>
  )
}
function App() {
  const [editWeek, setWeek] = useState(1)
  const [boot] = useState(initial),
    [data, set] = useState(boot.data),
    [error, warn] = useState(boot.error)
  const [blocked, block] = useState(!!boot.error),
    [tab, select] = useState('Notebook'),
    [open, show] = useState(false)
  const [now, tick] = useState(Date.now),
    [summary, report] = useState(null),
    [preview, inspect] = useState(null)
  useEffect(() => {
    const refresh = () => tick(Date.now())
    const timer = setInterval(refresh, data.active ? 1000 : 15000)
    function changed(e) {
      if (e.key === key || e.key === null) {
        block(true)
        warn('Progress changed in another tab. Reload to use that save.')
      }
    }
    window.addEventListener('storage', changed)
    window.addEventListener('focus', refresh)
    return () => {
      clearInterval(timer)
      window.removeEventListener('storage', changed)
      window.removeEventListener('focus', refresh)
    }
  }, [!!data.active])
  function commit(next, restore = false) {
    if (blocked && !restore) return false
    try {
      save(localStorage, next)
      warn('')
      block(false)
    } catch (e) {
      warn('Unable to save. Export progress before closing. ' + e.message)
      if (restore) return false
    }
    set(next)
    return true
  }
  const t = day(new Date(now)),
    s = data.active,
    log = data.attempts,
    state = latest(data),
    reviews = queue(data, t)
  const { path, next, week, missed, slots, rest, weekStart } = schedule(data, t)
  const xp = log.reduce((n, a) => n + a.xp, 0),
    days = new Set(log.map((a) => a.day))
  let streak = 0
  for (let d = t - Number(!days.has(t)); days.has(d); d--) streak++
  const today = log.filter((a) => a.day === t)
  const mode = rest ? 'sunday' : reviews.length ? 'review' : next ? 'learn' : 'review'
  const recentStudy = log.findLast((a) => a.mode === 'learn')
  const focus = s
    ? items.get(s.item)
    : reviews[0] || next || items.get(recentStudy?.item) || book[0]
  const routine = today.find((a) => ['learn', 'sunday', 'mock'].includes(a.mode))
  const recall = today.some(
    (a) =>
      a.mode === 'review' ||
      a.mode === 'sunday' ||
      a.mode === 'mock' ||
      a.answers?.includes('Attempted'),
  )
  const done = !!routine && recall
  const upcoming = !next && !rest && !reviews.length
  const count = path.filter((x) => x.seen).length
  function start(x, m, minutes = m === 'learn' ? 90 : m === 'sunday' ? 60 : 20) {
    if (blocked) return
    if (
      s &&
      (s.item !== x.id || s.mode !== m) &&
      !confirm('Discard the paused session and start this one?')
    )
      return
    tick(Date.now())
    if (!s || s.item !== x.id || s.mode !== m)
      commit({ ...data, active: begin(data, x, m, t, minutes) })
    else if (!s.started && !s.submitted && !(s.mode === 'mock' && s.step === 1))
      commit({ ...data, active: { ...s, started: Date.now() } })
    show(true)
  }
  function close() {
    if (s.mode !== 'mock')
      commit({ ...data, active: { ...s, elapsed: elapsed(s, Date.now()), started: null } })
    show(false)
  }
  function cancel() {
    if (
      confirm(
        'Discard this session and its answers? Previously saved activity will stay intact.',
      ) &&
      commit({ ...data, active: null })
    )
      show(false)
  }
  function undo(a) {
    const name = a.mode === 'mock' ? 'the entire timed set' : items.get(a.item).title
    if (
      !confirm(
        'Undo ' +
          name +
          ' from ' +
          iso(a.day) +
          '? This removes its results and recalculates XP and reviews.',
      )
    )
      return
    if (commit(undoActivity(data, activityId(a)))) report(null)
  }
  function complete() {
    const result = finish(data, s)
    if (commit(result)) {
      show(false)
      report(result.attempts.slice(-s.questions.length))
    }
  }
  const subtitle = s
    ? steps[s.mode][s.step] + ' · ' + clock(s.limit - elapsed(s, now)) + ' left'
    : done
      ? 'Routine complete · Optional practice below'
      : rest
        ? '20 min rewrite · 25 min mixed · 15 min plan'
        : upcoming
          ? 'Choose a drill below or return on your next study day'
          : mode === 'learn'
            ? '90 min · Recall, write, code and reflect'
            : '20 min · Closed-book practice'
  const phase = ['Mixed recognition', 'Timed practice', 'Simulations', 'Readiness'][
    Math.min(3, week - 8)
  ]
  const rows = tab === 'Notebook' ? path : tab === 'Reviews' ? reviews : drills
  const mockChoice = drills[(t + today.length) % drills.length]

  const sets = new Set(
    log
      .filter(
        (a) =>
          a.mode === 'mock' &&
          a.day >= weekStart &&
          a.day < weekStart + 7 &&
          (!phase || a.limit >= 3600),
      )
      .map((a) => a.startedAt || a.finishedAt),
  )
  const timedDays = phase ? [1, 4] : [5]
  return (
    <>
      <header>
        <nav>
          <strong>
            <FaMountain /> DSA Addiction
          </strong>
          <span>
            <FaFire /> {streak} day streak
          </span>
          <b>
            <FiZap /> {xp} XP
          </b>
        </nav>
      </header>
      <main>
        {error && (
          <section role="alert">
            {error}
            <button
              onClick={() => {
                try {
                  download(localStorage.getItem(key) ?? localStorage.getItem('ascent-v1'))
                } catch {
                  warn('Storage unavailable')
                }
              }}
            >
              Export raw save
            </button>
          </section>
        )}
        <section className="hero">
          <Summit />
          <article>
            <small>
              {s
                ? 'IN PROGRESS'
                : done
                  ? 'DAILY GOAL MET'
                  : rest
                    ? 'WEEKLY REVIEW'
                    : reviews.length
                      ? 'DUE FOR REVIEW'
                      : upcoming
                        ? 'STUDY PLAN'
                        : 'SECTION ' + String(focus.n).padStart(2, '0')}
            </small>
            <h1>
              {s?.mode === 'mock'
                ? 'Timed set'
                : !s && done
                  ? 'Finished for today'
                  : !s && upcoming
                    ? phase || 'All caught up'
                    : focus.title}
            </h1>
            <p>{subtitle}</p>
            <button
              className="primary"
              disabled={blocked}
              onClick={() =>
                s
                  ? start(focus, s.mode)
                  : done || upcoming
                    ? select('Practice')
                    : start(focus, mode)
              }
            >
              {s
                ? 'Resume session'
                : done || upcoming
                  ? 'Explore practice'
                  : rest
                    ? 'Start weekly review'
                    : reviews.length
                      ? 'Start review'
                      : 'Start lesson'}{' '}
              <FiArrowRight />
            </button>
            {s && !open && (
              <button className="discard" onClick={cancel}>
                Cancel session
              </button>
            )}
          </article>
        </section>
        <div className="layout">
          <div>
            <div className="tabs">
              {['Notebook', 'Reviews', 'Practice', 'Progress', 'Settings'].map((v) => (
                <button key={v} className={tab === v ? 'active' : ''} onClick={() => select(v)}>
                  {v}
                  {v === 'Reviews' ? ' (' + reviews.length + ')' : ''}
                </button>
              ))}
            </div>
            {tab === 'Settings' ? (
              <section>
                <h2>Study dates</h2>
                <StudyDates
                  key={editWeek}
                  initialWeek={editWeek}
                  settings={data.settings}
                  saveDates={(settings) => commit({ ...data, settings })}
                />
                <h2>Local backup</h2>
                <p>
                  Each browser, port and offline copy may have separate history. Export before
                  switching.
                </p>
                <button onClick={() => download(JSON.stringify(data))}>Export JSON</button>
                <label>
                  Restore JSON
                  <input
                    type="file"
                    accept=".json"
                    onChange={async (e) => {
                      inspect(null)
                      try {
                        const raw = JSON.parse(await e.target.files[0].text())
                        inspect(validate(Array.isArray(raw) ? migrate(raw) : raw))
                      } catch {
                        warn('Invalid backup. Progress unchanged.')
                      }
                    }}
                  />
                </label>
                {preview && (
                  <section>
                    <p>
                      {preview.attempts.length} records · {preview.settings.start} to{' '}
                      {preview.settings.target} ·{' '}
                      {preview.active ? 'includes session' : 'no session'}
                    </p>
                    <button
                      onClick={() => {
                        if (confirm('Replace all current progress?') && commit(preview, true))
                          inspect(null)
                      }}
                    >
                      Replace progress
                    </button>
                  </section>
                )}
              </section>
            ) : tab === 'Progress' ? (
              <Progress data={data} t={t} undo={undo} />
            ) : (
              <>
                {tab === 'Practice' && (
                  <section>
                    <small>TIMED CHALLENGE</small>
                    <h2>{phase || 'Mixed practice'}</h2>
                    <p>
                      Closed book · Timer continues when closed. From week 3, try short sets. Aim
                      for two longer sets each week in February.
                    </p>
                    {week >= 3 && (
                      <p>
                        Scheduled {timedDays.map((n) => iso(weekStart + n)).join(' · ')} ·{' '}
                        {sets.size}/{timedDays.length} sets this week
                      </p>
                    )}
                    <div className="choices">
                      {[15, 60, 90].map((m) => (
                        <button key={m} onClick={() => start(mockChoice, 'mock', m)}>
                          {m} min · {m === 15 ? 1 : 2} Q
                        </button>
                      ))}
                    </div>
                  </section>
                )}
                {tab === 'Reviews' && !reviews.length && <p>No reviews due today.</p>}
                {rows.map((x, i) => {
                  const a = state.get(x.id)
                  return (
                    <React.Fragment key={x.id}>
                      {tab === 'Notebook' && i % 6 === 0 && (
                        <h3 className="weekTitle">
                          Week {1 + i / 6} · {iso(x.date)}
                          <button
                            className="editWeek"
                            aria-label={'Edit week ' + (1 + i / 6) + ' start'}
                            onClick={() => {
                              setWeek(1 + i / 6)
                              select('Settings')
                              document.querySelector('.tabs').scrollIntoView()
                            }}
                          >
                            Edit dates
                          </button>
                        </h3>
                      )}
                      <button
                        className={'row ' + (focus.id === x.id ? 'current' : '')}
                        onClick={() => start(x, tab === 'Notebook' && !x.seen ? 'learn' : 'review')}
                      >
                        <span className={'icon c' + (i % 4)}>
                          {x.n ? String(x.n).padStart(2, '0') : <FiCode />}
                        </span>
                        <div>
                          <strong>{x.title}</strong>
                          <p>
                            {x.n
                              ? (x.extension ? 'Extension' : 'Core') + ' · p. ' + (x.n + 2)
                              : x.topic + ' · §' + x.related}
                            {a && ' · ' + (a.grade || 'Legacy') + ' · ' + a.rank + '/5'}
                          </p>
                        </div>
                        <em>
                          {a
                            ? due(a) <= t
                              ? 'Review'
                              : iso(due(a))
                            : x.date
                              ? iso(x.date)
                              : 'Practice'}
                        </em>
                        <FiChevronRight />
                      </button>
                    </React.Fragment>
                  )
                })}
              </>
            )}
          </div>
          <aside>
            <section>
              <h3>
                Daily goal <FiTarget />
              </h3>
              <div className="goal">
                <div
                  className="ring"
                  style={{ '--progress': (Number(recall) + Number(!!routine)) * 180 + 'deg' }}
                >
                  <strong>{Number(recall) + Number(!!routine)}/2</strong>
                </div>
                <div>
                  <strong>{recall ? '✓' : '○'} Recall</strong>
                  <p>
                    {routine ? '✓' : '○'}{' '}
                    {rest
                      ? 'weekly review'
                      : routine?.mode === 'mock'
                        ? 'Timed set'
                        : 'Notebook lesson'}
                  </p>
                </div>
              </div>
              <div className="week">
                {Array.from({ length: 7 }, (_, i) => {
                  const d = t - 6 + i
                  return (
                    <div key={d}>
                      {'SMTWTFS'[new Date(d * 86400000).getUTCDay()]}
                      <div className={days.has(d) ? 'hit' : ''}>{iso(d).slice(-2)}</div>
                    </div>
                  )
                })}
              </div>
            </section>
            <section>
              <h3>
                Level {1 + Math.floor(xp / 250)} <FiTrendingUp />
              </h3>
              <progress value={xp % 250} max={250} />
              <p>{250 - (xp % 250)} XP to level up</p>
            </section>
            {week >= 3 && (
              <section>
                <h3>Timed practice</h3>
                <p>
                  {sets.size} / {timedDays.length} sets · {phase ? '60–90' : '15'} min
                </p>
                <button onClick={() => select('Practice')}>View challenges</button>
              </section>
            )}
            <section>
              <small>
                {phase || 'WEEK ' + Math.max(1, week)} · TARGET {data.settings.target}
              </small>
              <h2>{count} / 42 studied</h2>
              <progress value={count} max={42} />
              <p>
                {missed} missed · {reviews.length} due
              </p>
              {slots < 42 - count && <p>Too few lesson days. Defer extensions or adjust dates.</p>}
              {next && !rest && (
                <button onClick={() => start(next, 'learn')}>
                  §{next.n} · {next.title} →
                </button>
              )}
            </section>
          </aside>
        </div>
      </main>
      {open && s && (
        <Session
          s={s}
          now={now}
          update={(active) => commit({ ...data, active })}
          close={close}
          cancel={cancel}
          complete={complete}
        />
      )}
      {summary && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal()
          }}
          onCancel={() => report(null)}
        >
          <small>{error ? 'SESSION IN MEMORY · EXPORT BEFORE CLOSING' : 'SESSION SAVED'}</small>
          {summary.map((a) => (
            <section key={a.id}>
              <h2>{items.get(a.item).title}</h2>
              <strong>
                {a.grade} · +{a.xp} XP
              </strong>
              <p>
                {a.grade === 'Red'
                  ? 'Rebuild the skeleton from memory.'
                  : a.grade === 'Yellow'
                    ? 'Repeat without help and check each criterion.'
                    : 'All five checks completed independently.'}
              </p>
              <p>
                {a.pass ? 'Next review' : 'Rewrite and retry'} · {iso(due(a))}
              </p>
              {a.retries.length > 0 && <p>Assisted retries · {a.retries.map(iso).join(', ')}</p>}
            </section>
          ))}
          <button className="primary" onClick={() => report(null)}>
            Return to dashboard
          </button>
          <button onClick={() => undo(summary[0])}>Undo completion</button>
        </dialog>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)

