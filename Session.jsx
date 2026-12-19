import React from 'react'
import { items, steps, elapsed, book } from './domain'
import { FiX } from 'react-icons/fi'

export function clock(seconds) {
  const v = Math.max(0, seconds)
  return Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0')
}
function Reference({ x }) {
  return (
    <>
      {x.code && (
        <>
          <p>Python 3.9+ · Shared imports in 02, nodes in 15 and 23</p>
          <pre tabIndex={0}>{x.code}</pre>
        </>
      )}
      <h3>Trace and complexity</h3>
      <p>{x.trace}</p>
      {x.n === 1 && (
        <p>Scan then sort costs O(n log n) overall. Sorting space depends on the implementation.</p>
      )}
    </>
  )
}
const criteria = [
  'Explain in two sentences',
  'Reproduce the skeleton',
  'Trace a fresh input',
  'Give complexity and a limitation',
  'Adapt to a changed example',
]
export default function Session({ s, now, update, close, cancel, complete }) {
  const x = items.get(s.item),
    list = steps[s.mode],
    step = list[s.step]
  const mock = s.mode === 'mock',
    used = elapsed(s, now),
    left = s.limit - used,
    solve = used - s.phase
  const patch = (changes) => update({ ...s, ...changes })
  function advance(changes = {}) {
    patch({ step: s.step + 1, phase: mock && s.submitted ? s.phase : used, ...changes })
  }
  function back() {
    const returningToSolve = list[s.step - 1] === 'Solve'
    patch({
      step: s.step - 1,
      ...(list[s.step - 1] === 'Rebuild' && {
        rebuilt: null,
        checks: [s.checks[0] ?? false, false, ...s.checks.slice(2)],
      }),
      phase: returningToSolve ? (s.solveStart ?? 0) : used,
      ...(returningToSolve && { result: '' }),
      ...(mock && { submitted: true }),
    })
  }
  function resetStep() {
    if (step === 'Recall') patch({ answers: [] })
    if (step === 'Reflect')
      patch({
        checks: [],
        difficulty: 'Medium',
        category: '',
        mistake: '',
        ...(s.mode === 'sunday' && { result: '' }),
      })
    if (mock && step === 'Solve') patch({ outcomes: [] })
  }
  const next = (label = 'Continue', disabled = false, changes = {}) => (
    <button className="primary" disabled={disabled} onClick={() => advance(changes)}>
      {label}
    </button>
  )
  const toggle = (key, i, val) => {
    const values = Array.from(s[key] || [], (v) => v ?? null)
    while (values.length < i) values.push(null)
    values[i] = val
    patch({ [key]: values })
  }
  return (
    <dialog
      aria-labelledby="task-title"
      ref={(el) => {
        if (el && !el.open) el.showModal()
      }}
      onCancel={close}
    >
      <button
        className="close"
        aria-label={mock ? 'Close timed set' : 'Pause and close'}
        onClick={close}
      >
        <FiX />
      </button>
      <small>
        {s.mode} · {s.step + 1} / {list.length}
      </small>
      <div className="sessionNav">
        {s.step > 0 && <button onClick={back}>← Back to {list[s.step - 1]}</button>}
        {(step === 'Recall' || step === 'Reflect' || (mock && step === 'Solve' && left > 0)) && (
          <button onClick={resetStep}>Reset step</button>
        )}
        <button onClick={cancel}>Cancel session</button>
      </div>
      <div className="timer" role="timer">
        {left > 0 ? clock(left) + ' left' : 'Time is up'}
      </div>
      <progress value={s.step + 1} max={list.length} />
      <div
        key={step}
        ref={(el) => {
          if (el && el.dataset.ready !== 'yes') {
            el.dataset.ready = 'yes'
            el.closest('dialog').scrollTop = 0
            el.querySelector('h2').focus()
          }
        }}
      >
        <h2 id="task-title" tabIndex={-1}>
          {step} · {mock ? 'Timed set' : x.title}
        </h2>
        {step === 'Recall' && (
          <>
            <p>10 min · Close the notebook. Write what you remember, including a small example.</p>
            {s.recall.map((r, i) => (
              <section key={i}>
                <strong>{r}</strong>
                <div className="choices">
                  {['Attempted', 'Skipped'].map((v) => (
                    <button
                      key={v}
                      aria-pressed={s.answers[i] === v}
                      onClick={() => toggle('answers', i, v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </section>
            ))}
            {next(
              'Open notebook',
              s.recall.some((_, i) => !s.answers[i]),
            )}
          </>
        )}
        {step === 'Notes' && (
          <>
            <small>20 min · Guide page {x.n + 2}</small>
            <p>
              Handwrite both paragraphs. Underline the recognition cues and state what must remain
              true at each step.
            </p>
            <section>
              {x.notes.split(/(?<=\.)\n/).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
            {next('Notes written')}
          </>
        )}
        {step === 'Trace' && (
          <>
            <p>20 min · Copy the Python by hand. Draw your own trace with a different input.</p>
            <Reference x={x} />
            {x.n === 1 && <p>Try 31. Why can an advancing inner pointer still give linear time?</p>}
            {next('Hide reference and rebuild')}
          </>
        )}
        {step === 'Rebuild' && (
          <>
            <p>
              Type the skeleton in your editor from memory. Run your trace. Did you reproduce it?
            </p>
            {next('Yes', false, {
              checks: [s.checks[0] ?? false, true, ...s.checks.slice(2)],
              rebuilt: true,
            })}
            {next('Not yet', false, {
              rebuilt: false,
              checks: [s.checks[0] ?? false, false, ...s.checks.slice(2)],
            })}
          </>
        )}
        {step === 'Rewrite' && (
          <>
            <p>
              20 min · Rewrite a weak template on paper without notes. {x.challenge || x.prompt}
            </p>
            {next('Start mixed practice')}
          </>
        )}
        {step === 'Mix' && (
          <>
            <p>25 min · Solve both prompts with fresh examples.</p>
            <p>{x.challenge || x.prompt}</p>
            <p>{book[(x.n || x.related) % 42].challenge}</p>
            {next('Plan next week')}
          </>
        )}
        {step === 'Plan' && (
          <>
            <p>
              15 min · Review your errors, pick two weak areas and block time for them in your
              calendar.
            </p>
            <Reference x={x} />
            {next('Finish planning')}
          </>
        )}
        {step === 'Solve' && (
          <>
            {mock && left <= 0 ? (
              <p role="alert">Time is up. Record the result to review the answers.</p>
            ) : (
              <>
                <p>
                  {mock
                    ? 'Work closed-book. Write a brute force approach, improve it, implement and test.'
                    : 'Work from memory. Trace for five minutes, then try brute force for five. Test boundaries and a changed input.'}
                </p>
                {s.questions.map((id, i) => {
                  const q = items.get(id)
                  return (
                    <section key={id}>
                      <small>Problem {i + 1}</small>
                      <p>{mock ? q.mock : q.challenge || q.prompt}</p>
                      {mock && (
                        <label>
                          Result for question {i + 1}
                          <select
                            value={s.outcomes?.[i] || 'Incomplete'}
                            onChange={(e) => toggle('outcomes', i, e.target.value)}
                          >
                            <option>Incomplete</option>
                            <option>Independent</option>
                          </select>
                        </label>
                      )}
                      {!mock &&
                        (q.n ? (
                          <>
                            <strong>{q.practice}</strong>
                            <p>
                              <a
                                target="_blank"
                                rel="noreferrer"
                                href={'https://leetcode.com/problems/' + q.slug + '/'}
                              >
                                Related LeetCode problem ↗
                              </a>
                            </p>
                            <p>Implement the method in your editor and run tests.</p>
                          </>
                        ) : (
                          <a
                            target="_blank"
                            rel="noreferrer"
                            href={'https://leetcode.com/problems/' + id + '/'}
                          >
                            Open on LeetCode ↗
                          </a>
                        ))}
                    </section>
                  )
                })}
                {!mock && (
                  <>
                    <p>Hint at 15 min · Worked example at 20 min</p>
                    {solve < 900 && <p>Solving time · {clock(solve)}</p>}
                    {solve >= 900 && !s.help && (
                      <button onClick={() => patch({ help: 'Hint' })}>Show hint</button>
                    )}
                    {s.help === 'Hint' && (
                      <p>
                        {x.notes?.split('.')[0] ||
                          'Think about ' + x.topic + '. What state must survive each step?'}
                      </p>
                    )}
                    {solve >= 1200 && s.help !== 'Solution' && (
                      <button onClick={() => patch({ help: 'Solution' })}>
                        Show worked example
                      </button>
                    )}
                    {s.help === 'Solution' && (
                      <>
                        <Reference x={x} />
                        <button onClick={() => patch({ help: 'Rebuild' })}>
                          Hide and reimplement
                        </button>
                      </>
                    )}
                  </>
                )}
              </>
            )}
            {mock ? (
              <>
                <p>
                  {s.submitted
                    ? 'Set submitted. You can correct reported results. The timer is stopped.'
                    : 'Unmarked questions count as incomplete. Results are self-reported.'}
                </p>
                {next('Submit set', false, {
                  result: 'Incomplete',
                  solveStart: s.phase,
                  submitted: true,
                  elapsed: Math.min(used, s.limit),
                  started: null,
                })}
              </>
            ) : (
              <>
                <p>Self-reported result</p>
                {['Independent', 'Hint', 'Solution', 'Incomplete']
                  .filter(
                    (v) =>
                      !(s.help && v === 'Independent') &&
                      (!mock || ['Independent', 'Incomplete'].includes(v)),
                  )
                  .map((v) => (
                    <button
                      key={v}
                      className={v === 'Independent' ? 'primary' : ''}
                      onClick={() =>
                        advance({
                          result: v,
                          solveStart: s.phase,
                          elapsed: used,
                          started: mock ? null : s.started && now,
                        })
                      }
                    >
                      {v}
                    </button>
                  ))}
              </>
            )}
          </>
        )}
        {step === 'Reflect' && (
          <>
            <p>
              Red means the skeleton needs work. Yellow means assistance or a missing check. Green
              requires all five checks independently.
            </p>
            {s.questions.map((id) => (
              <details key={id}>
                <summary>Check · {items.get(id).title}</summary>
                <Reference x={items.get(id)} />
              </details>
            ))}
            {s.mode === 'sunday' && (
              <label>
                Result
                <select value={s.result} onChange={(e) => patch({ result: e.target.value })}>
                  <option value="">Choose result</option>
                  {['Independent', 'Hint', 'Solution', 'Incomplete'].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            )}
            <p>
              Check only what you managed independently{mock ? ' across the set' : ''}. Explain your
              reasoning aloud.
            </p>
            {criteria.map((label, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  disabled={i === 1 && s.rebuilt === false}
                  checked={!!s.checks[i]}
                  onChange={(e) => toggle('checks', i, e.target.checked)}
                />
                {label}
              </label>
            ))}
            <label>
              Difficulty
              <select value={s.difficulty} onChange={(e) => patch({ difficulty: e.target.value })}>
                {['Easy', 'Medium', 'Hard'].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Mistake
              <select
                value={s.category || ''}
                onChange={(e) => patch({ category: e.target.value })}
              >
                {[
                  '',
                  'None',
                  'Recognition',
                  'Implementation',
                  'Boundary',
                  'Complexity',
                  'Timing',
                ].map((v) => (
                  <option key={v} value={v}>
                    {v || 'Select category'}
                  </option>
                ))}
              </select>
            </label>
            {s.category && s.category !== 'None' && (
              <input
                placeholder="What will you change?"
                aria-label="Mistake note"
                value={s.mistake}
                onChange={(e) => patch({ mistake: e.target.value })}
              />
            )}
            <button
              className="primary"
              disabled={!s.result || !s.category || (s.category !== 'None' && !s.mistake.trim())}
              onClick={complete}
            >
              Save and schedule
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
