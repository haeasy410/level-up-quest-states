/** Resolve quest states using direct prerequisites, preserving input order. */
export function questStates(quests) {
  const ids = new Set()
  const done = new Set()
  for (const { id, completed } of quests) {
    if (typeof id !== 'string' || !id.trim() || ids.has(id)) {
      throw new TypeError('Expected unique nonempty string IDs')
    }
    ids.add(id)
    if (completed === true) done.add(id)
  }
  return quests.map(({ id, parent, active }) => ({
    id,
    state: parent && !done.has(parent) ? 'locked'
      : done.has(id) ? 'done' : active ? 'active' : 'ready'
  }))
}
