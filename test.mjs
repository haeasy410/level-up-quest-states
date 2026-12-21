import assert from 'node:assert/strict'
import { questStates } from './index.mjs'

const tasks = [
  { id: 'ship', parent: 'test' },
  { id: 'test', parent: 'build', active: true },
  { id: 'build', completed: true },
  { id: 'plan' },
  { id: 'unknown', parent: 'missing', completed: true }
]
const states = () => questStates(tasks).map(q => q.state)
assert.deepEqual(states(), ['locked', 'active', 'done', 'ready', 'locked'])
tasks[1].completed = true
assert.equal(states()[0], 'ready')
assert.throws(() => questStates([tasks[0], tasks[0]]), TypeError)
assert.deepEqual(questStates([]), [])
