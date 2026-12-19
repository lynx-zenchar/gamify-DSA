import assert from 'node:assert/strict'
import test from 'node:test'
import { record, stats } from './study.js'
test('retry and credit limit', () => {
  let l = record([], 0, 1, false)
  assert.deepEqual(stats(l, 1).due, [0])
  l = record(l, 0, 1, true)
  assert.equal(record(l, 0, 1, true), l)
  assert.equal(stats(l, 1).xp, 50)
  assert.deepEqual(stats(l, 1).due, [])
})
test('reviews and streak rollover', () => {
  let l = record([], 1, 10, true)
  for (const d of [11, 14, 21, 35, 65, 95]) {
    assert.deepEqual(stats(l, d - 1).due, [])
    assert.deepEqual(stats(l, d).due, [1])
    l = record(l, 1, d, true)
  }
  assert.equal(stats(l.slice(0, 2), 12).streak, 2)
  assert.equal(stats(l.slice(0, 2), 13).streak, 0)
})

import {
  book,
  drills,
  begin,
  civil,
  empty,
  finish,
  iso,
  load,
  queue,
  schedule,
  validate,
  migrate,
  elapsed,
} from './domain.js'
import { day } from './study.js'
test('42 sections, January boundary, Sundays and editable plan', () => {
  const data = empty(),
    t = civil(data.settings.start)
  assert.equal(new Set(book.map((x) => x.id)).size, 42)
  assert.equal(book.filter((x) => x.extension).length, 4)
  assert.ok(book.every((x) => x.title && x.prompt && x.notes && x.code && x.trace && x.practice))
  const { path } = schedule(data, t)
  assert.equal(iso(path.at(-1).date), '2027-01-30')
  assert.equal(path[6].date, t + 7)
  assert.equal(schedule(data, t + 14).week, 3)
  assert.equal(schedule(data, civil('2027-02-01')).week, 8)
  assert.equal(day(new Date(2027, 2, 15)) - day(new Date(2027, 2, 14)), 1)
})
test('migration preserves raw, credit, failed retry, unmapped records and due dates', () => {
  const raw = JSON.stringify([
    ...record(record([], 0, 2, false), 0, 2, true),
    { id: 55, day: 3, pass: false, rank: 0, due: 3 },
  ])
  const store = new Map([['ascent-v1', raw]])
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }
  const data = load(storage)
  assert.deepEqual(load(storage), data)
  assert.equal(store.get('ascent-v1'), raw)
  assert.equal(data.unmapped.length, 1)
  assert.equal(data.attempts[1].xp, 50)
  assert.equal(queue(data, 3)[0].id, 'two-sum')
  assert.equal(schedule(data, 3).path.filter((x) => x.seen).length, 0)
  store.set('ascent-v2', 'bad')
  assert.throws(() => load(storage))
  assert.equal(store.get('ascent-v2'), 'bad')
  assert.throws(() => validate({ ...data, attempts: data.attempts.concat(data.attempts) }))
})
test('assisted reviews, duplicate completion, early practice and cap', () => {
  let data = empty()
  function attempt(t, result = 'Independent') {
    const s = { ...begin(data, book[0], 'learn', t, 90), checks: Array(5).fill(true), result }
    data.active = s
    data = finish(data, s, t)
    assert.equal(finish(data, s, t), data)
    return validate(data).attempts.at(-1)
  }
  assert.deepEqual(attempt(1, 'Hint').retries, [2, 8])
  assert.deepEqual(attempt(2).retries, [8])
  assert.equal(attempt(3).due, 6)
  assert.equal(attempt(4).xp, 0)
  assert.equal(attempt(6).due, 13)
  assert.equal(queue(data, 8).length, 1)
  for (const d of [8, 22, 52, 82]) attempt(d)
  assert.equal(data.attempts.at(-1).rank, 5)
})
test('mock clock survives reload', () => {
  const s = begin(empty(), drills[0], 'mock', 1, 60)
  assert.equal(elapsed(JSON.parse(JSON.stringify(s)), s.started + 3600000), s.limit)
  assert.equal(s.questions.length, 2)
})

test('Sunday is review only and an overdue plan does not double the daily load', () => {
  const data = empty()
  const sunday = civil('2027-01-31')
  assert.equal(schedule(data, sunday).next, null)
  assert.ok(schedule(data, sunday).slots < 42)
  const monday = sunday + 1
  const s = begin(data, book[0], 'learn', monday, 90)
  data.active = s
  const completed = finish(data, s, monday)
  assert.equal(schedule(completed, monday).next, null)
  assert.equal(schedule(completed, monday + 1).next.id, 'nb-02')
})

test('every legacy drill survives conversion without claiming a lesson', () => {
  const data = migrate(drills.map((_, id) => ({ id, day: 100, pass: true, due: 103, rank: 2 })))
  assert.deepEqual(
    data.attempts.map((a) => a.item),
    drills.map((d) => d.id),
  )
  assert.ok(drills.every((d) => d.mock && book[d.related - 1]))
  assert.ok(book.every((s) => s.challenge && s.slug))
  assert.equal(
    data.attempts.reduce((sum, a) => sum + a.xp, 0),
    600,
  )
  assert.equal(queue(data, 102).length, 0)
  assert.equal(queue(data, 103).length, 12)
})

import { shiftWeek, undoActivity } from './domain.js'
test('shifting week 3 moves all weeks, review days, target and timed weeks together', () => {
  const data = empty()
  const original = data.settings
  data.settings = shiftWeek(original, 3, '2026-12-30')
  assert.equal(data.settings.start, '2026-12-16')
  assert.equal(data.settings.target, '2027-03-02')
  const start = civil(data.settings.start)
  const plan = schedule(data, start)
  assert.equal(plan.slots, 66)
  for (let i = 0; i < 11; i++) {
    const d = start + i * 7
    assert.equal(schedule(data, d + 3).weekStart, d)
    assert.equal(schedule(data, d + 6).rest, true)
    assert.equal(schedule(data, d + 6).next, null)
    if (i < 7) assert.equal(plan.path[i * 6].date, d)
  }
  assert.equal(shiftWeek(original, 2, '2026-12-20', false).target, original.target)
  assert.deepEqual(shiftWeek(data.settings, 1, original.start), original)
})
test('undo recalculates later ranks and removes both mock questions together', () => {
  let data = empty()
  const add = (t, mode = 'review') => {
    const active = {
      ...begin(data, drills[0], mode, t, 60),
      checks: Array(5).fill(true),
      result: 'Independent',
    }
    data = finish({ ...data, active }, active, t)
    return active.id
  }
  const first = add(1)
  add(2)
  add(3)
  const mock = add(4, 'mock')
  data = undoActivity(data, mock)
  assert.equal(data.attempts.length, 3)
  assert.equal(data.attempts[2].xp, 0)
  data = undoActivity(data, first)
  assert.deepEqual(
    data.attempts.map((a) => [a.rank, a.due, a.xp]),
    [
      [1, 3, 50],
      [2, 6, 50],
    ],
  )
  assert.deepEqual(undoActivity(data, first), data)
})
