# Level Up Quest States

A dependency-free JavaScript module adapted from Level Up's quest tree. Use it to show which tasks can start after a prerequisite is completed.

```js
import { questStates } from './index.mjs'
questStates([{ id: 'draft', completed: true }, { id: 'review', parent: 'draft' }])
// [{ id: 'draft', state: 'done' }, { id: 'review', state: 'ready' }]
```

Pass an array of tasks with unique nonempty string IDs. Optional fields are parent (one ID), completed and active (booleans). A missing or unfinished direct parent locks a task. Otherwise completion takes priority over active, then ready. Only direct links are checked. Validate cycles separately. The input is never modified.

Run `node test.mjs` with Node.js 24. Licensed under MIT.
