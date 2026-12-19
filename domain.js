import { prompts, mockTasks } from './prompts.js'
import sections from './sections.json' with { type: 'json' }
import { lessons, day } from './study.js'

const related = [5, 7, 10, 18, 13, 16, 24, 21, 26, 29, 37, 39]
export const drills = lessons.map(([topic, title, prompt, trace, id], i) => ({
  id,
  title,
  prompt,
  mock: mockTasks[i],
  trace,
  topic,
  related: related[i],
}))
export const book = sections.map((s) => ({
  ...s,
  slug: prompts[s.n - 1][0],
  challenge: prompts[s.n - 1][1],
  extension: [31, 32, 36, 42].includes(s.n),
}))
export const items = new Map([...book, ...drills].map((x) => [x.id, x]))
export const iso = (d) => new Date(d * 86400000).toISOString().slice(0, 10)
export const civil = (s) => Date.parse(s) / 86400000
export function shiftWeek(settings, week, date, moveTarget = true) {
  const anchor = civil(date) - 7 * (week - 1)
  const delta = anchor - civil(settings.start)
  return {
    ...settings,
    start: iso(anchor),
    target: moveTarget && settings.target ? iso(civil(settings.target) + delta) : settings.target,
  }
}
export const key = 'ascent-v2'
export const empty = () => ({
  schemaVersion: 2,
  settings: { start: '2026-12-14', target: '2027-02-28' },
  attempts: [],
  active: null,
  unmapped: [],
})
const dateNum = (d) => Number.isInteger(d) && Math.abs(d) < 1000000
const validDate = (s) => typeof s === 'string' && dateNum(civil(s)) && iso(civil(s)) === s
function check(ok) {
  if (!ok) throw Error('Invalid progress data. Keep a copy for recovery.')
}
function recordValid(e) {
  return (
    dateNum(e.day) &&
    dateNum(e.due) &&
    typeof e.pass === 'boolean' &&
    Number.isInteger(e.rank) &&
    e.rank >= 0 &&
    e.rank <= 5
  )
}
// Never derive these storage IDs from display order.
const legacyIds = [
  'two-sum',
  'valid-palindrome',
  'longest-substring-without-repeating-characters',
  'valid-parentheses',
  'binary-search',
  'reverse-linked-list',
  'maximum-depth-of-binary-tree',
  'kth-largest-element-in-an-array',
  'implement-trie-prefix-tree',
  'number-of-islands',
  'subsets',
  'climbing-stairs',
]
export function migrate(old) {
  check(Array.isArray(old))
  const data = empty()
  old.forEach((e, i) => {
    check(recordValid(e) && Number.isInteger(e.id))
    if (!legacyIds[e.id]) return data.unmapped.push(e)
    data.attempts.push({
      ...e,
      id: 'legacy-' + i,
      item: legacyIds[e.id],
      mode: 'legacy',
      xp: e.pass ? 50 : 0,
      retries: [],
      grade: null,
    })
  })
  return data
}
export const steps = {
  learn: ['Recall', 'Notes', 'Trace', 'Rebuild', 'Solve', 'Reflect'],
  review: ['Solve', 'Reflect'],
  mock: ['Solve', 'Reflect'],
  sunday: ['Rewrite', 'Mix', 'Plan', 'Reflect'],
}
export function validate(data) {
  check(
    data.schemaVersion === 2 &&
      validDate(data.settings.start) &&
      validDate(data.settings.target) &&
      data.settings.start <= data.settings.target,
  )
  check(Array.isArray(data.attempts) && Array.isArray(data.unmapped))
  const ids = new Set()
  for (const a of data.attempts) {
    check(
      recordValid(a) &&
        items.has(a.item) &&
        typeof a.id === 'string' &&
        !ids.has(a.id) &&
        [0, 50].includes(a.xp) &&
        Array.isArray(a.retries) &&
        a.retries.every(dateNum) &&
        (a.mode === 'legacy' || Object.hasOwn(steps, a.mode)),
    )
    check(
      a.mode === 'legacy' ||
        (['Green', 'Yellow', 'Red'].includes(a.grade) &&
          typeof a.mistake === 'string' &&
          Number.isFinite(a.seconds)),
    )
    check(!a.answers || Array.isArray(a.answers))
    check(
      a.mode === 'legacy' ||
        (typeof a.result === 'string' && (!a.category || typeof a.category === 'string')),
    )
    ids.add(a.id)
  }
  const s = data.active
  if (s !== null) {
    check(
      items.has(s.item) &&
        typeof s.id === 'string' &&
        !ids.has(s.id) &&
        Object.hasOwn(steps, s.mode) &&
        Number.isInteger(s.step) &&
        steps[s.mode][s.step],
    )
    check(
      Number.isFinite(s.elapsed) &&
        Number.isFinite(s.limit) &&
        Number.isFinite(s.phase) &&
        (!s.started || Number.isFinite(s.started)) &&
        Array.isArray(s.recall) &&
        s.recall.every((x) => typeof x === 'string') &&
        Array.isArray(s.answers) &&
        Array.isArray(s.checks) &&
        typeof s.mistake === 'string',
    )
    check(
      Array.isArray(s.questions) &&
        s.questions.length >= 1 &&
        s.questions.length <= 2 &&
        s.questions[0] === s.item &&
        s.questions.every((x) => items.has(x)),
    )
    check(s.mode !== 'learn' || items.get(s.item).n)
    check(
      s.elapsed >= 0 &&
        s.limit > 0 &&
        s.limit <= 5400 &&
        s.phase >= 0 &&
        s.questions.length === new Set(s.questions).size,
    )
    check(s.mode !== 'mock' || s.questions.every((x) => items.get(x).mock))
    check(
      s.answers.every((v) => v === null || ['Skipped', 'Attempted'].includes(v)) &&
        s.checks.every((v) => v === null || typeof v === 'boolean'),
    )
    check(
      typeof s.result === 'string' &&
        typeof s.difficulty === 'string' &&
        (!s.category || typeof s.category === 'string'),
    )
    check(
      !s.outcomes ||
        (Array.isArray(s.outcomes) &&
          s.outcomes.every((v) => !v || ['Independent', 'Incomplete'].includes(v))),
    )
  }
  return data
}
export function save(storage, data) {
  const raw = JSON.stringify(validate(data))
  storage.setItem(key, raw)
  check(storage.getItem(key) === raw)
}
export function load(storage) {
  const raw = storage.getItem(key)
  if (raw !== null) return validate(JSON.parse(raw))
  const old = storage.getItem('ascent-v1')
  if (old === null) return empty()
  const data = migrate(JSON.parse(old))
  save(storage, data)
  return data
}
export function latest(data) {
  return new Map(data.attempts.map((a) => [a.item, a]))
}
export const due = (a) => Math.min(a.due, ...a.retries)
export function queue(data, t) {
  return [...latest(data).values()]
    .filter((a) => due(a) <= t)
    .sort((a, b) => Number(a.pass) - Number(b.pass) || due(a) - due(b))
    .map((a) => items.get(a.item))
}
export function schedule(data, t) {
  const start = civil(data.settings.start),
    target = civil(data.settings.target)
  const week = Math.floor((t - start) / 7) + 1
  const weekStart = start + 7 * (week - 1)
  const reviewDay = (d) => d >= start && (d - start) % 7 === 6
  let date = start
  const seen = new Set(data.attempts.filter((a) => a.mode === 'learn').map((a) => a.item))
  const path = book.map((x) => {
    if (reviewDay(date)) date++
    return { ...x, date: date++, seen: seen.has(x.id) }
  })
  const left = path.filter((x) => !x.seen)
  const first = Math.max(t, start)
  const days = Math.max(0, target - first + 1)
  let slots = 6 * Math.floor(days / 7)
  for (let i = 0; i < days % 7; i++) if (!reviewDay(first + i)) slots++
  const behind = slots < left.length || left.some((x) => x.date < t)
  const eligible = left.filter((x) => x.date <= t)
  const alreadyStudied = data.attempts.some((a) => a.day === t && a.mode === 'learn')
  const next =
    reviewDay(t) || alreadyStudied
      ? null
      : behind
        ? (eligible.find((x) => !x.extension) ?? eligible[0])
        : eligible[0]
  return {
    path,
    next,
    slots,
    week,
    weekStart,
    rest: reviewDay(t),
    missed: eligible.filter((x) => x.date < t).length,
  }
}
export const elapsed = (s, now) =>
  s.elapsed + (s.started ? Math.max(0, Math.floor((now - s.started) / 1000)) : 0)
export function begin(data, x, mode, t, minutes) {
  const history = data.attempts.filter((a) => a.day < t).reverse()
  const recall = [
    ...new Set([
      history.find((a) => a.mode === 'learn')?.item || history[0]?.item,
      ...history.filter((a) => a.day < t - 1).map((a) => a.item),
    ]),
  ]
    .filter(Boolean)
    .slice(0, 2)
    .map((id) => items.get(id).title)
  if (!recall.length) recall.push('How many times can you halve 16 before reaching 1?')
  const questions =
    mode === 'mock'
      ? [x.id, drills[(drills.indexOf(x) + 5) % drills.length].id].slice(0, minutes >= 60 ? 2 : 1)
      : [x.id]
  return {
    id: crypto.randomUUID(),
    item: x.id,
    mode,
    step: 0,
    started: Date.now(),
    elapsed: 0,
    limit: minutes * 60,
    phase: 0,
    recall,
    questions,
    outcomes: [],
    answers: [],
    checks: [],
    mistake: '',
    result: '',
    difficulty: 'Medium',
  }
}
export function finish(data, s, t = day(), now = Date.now()) {
  if (data.active?.id !== s.id || data.attempts.some((a) => a.id === s.id)) return data
  const attempts = [...data.attempts]
  for (const [i, item] of s.questions.entries()) {
    const result = s.outcomes?.[i] || s.result
    const assisted = !!s.help || ['Hint', 'Solution'].includes(result)
    const grade = !s.checks[1]
      ? 'Red'
      : !assisted && result === 'Independent' && [0, 1, 2, 3, 4].every((j) => s.checks[j])
        ? 'Green'
        : 'Yellow'
    attempts.push(
      score(attempts, {
        ...s,
        result,
        grade,
        id: i ? s.id + '-' + i : s.id,
        item,
        day: t,
        finishedAt: new Date(now).toISOString(),
        seconds: elapsed(s, now) / s.questions.length,
      }),
    )
  }
  return { ...data, active: null, attempts }
}

function score(attempts, entry) {
  const { item, day: t, grade } = entry
  const assisted = !!entry.help || ['Hint', 'Solution'].includes(entry.result)
  const prev = attempts.findLast((a) => a.item === item)
  const pass = grade === 'Green',
    early = prev && t < due(prev)
  const rank = early ? prev.rank : pass ? Math.min(5, (prev?.rank || 0) + 1) : 0
  const retries = new Set((prev?.retries || []).filter((d) => d > t))
  if (assisted) {
    retries.add(t + 1)
    retries.add(t + 7)
  }
  const xp =
    pass && !early && !attempts.some((a) => a.item === item && a.day === t && a.xp) ? 50 : 0
  return {
    ...entry,
    pass,
    grade,
    xp,
    rank,
    retries: [...retries],
    due: early ? prev.due : !pass ? t + 1 : t + [1, 1, 3, 7, 14, 30][rank],
  }
}

// Older v2 sets used a shared ID with a numeric suffix for the second question.
export function activityId(a) {
  if (a.mode !== 'mock') return a.id
  const i = Array.isArray(a.questions) ? a.questions.indexOf(a.item) : -1
  return i > 0 && a.id.endsWith('-' + i) ? a.id.slice(0, -String(i).length - 1) : a.id
}

export function undoActivity(data, id) {
  const attempts = []
  const affected = new Set()
  for (const a of data.attempts) {
    if (a.mode !== 'legacy' && activityId(a) === id) {
      affected.add(a.item)
      continue
    }
    // Only later attempts on the same items can change credit or rank.
    attempts.push(affected.has(a.item) && a.mode !== 'legacy' ? score(attempts, a) : a)
  }
  return { ...data, attempts }
}

