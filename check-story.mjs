/**
 * Inkstage · a local check for stories with an array of nodes.
 * Node.js >= 18, no external packages. Read-only CLI.
 *
 * Run: node check-story.mjs example.json
 *      node check-story.mjs --json story.json
 * The first node is the start. Each valid choice points to a zero-based index.
 * A terminal node has no choices and no explicit outgoing edges.
 */
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const record = v => !!v && typeof v === 'object' && !Array.isArray(v)

export function inspectStory(document) {
  const input = document?.format === 'inkstage-1' ? document.story : document
  if (!record(input) || !Array.isArray(input.nodes) || input.nodes.length === 0)
    throw new TypeError('Expected a nonempty nodes array.')
  const { nodes } = input
  if (nodes.length > 10000) throw new RangeError('Limit 10,000 nodes.')
  const errors = []
  const forward = nodes.map(() => [])
  const reverse = nodes.map(() => [])
  const exits = []
  let links = 0
  nodes.forEach((node, i) => {
    if (!record(node) || ('choices' in node && !Array.isArray(node.choices))) {
      errors.push({ code: 'invalid_node', node: i })
      return
    }
    const choices = node.choices ?? []
    if (typeof node.text !== 'string' || !node.text.trim()) errors.push({ code: 'empty_text', node: i })
    if (!choices.length) exits.push(i)
    else if (node.ending) errors.push({ code: 'ending_with_choices', node: i })
    for (const [choice, c] of choices.entries()) {
      if (++links > 50000) throw new RangeError('Limit 50,000 choices.')
      if (!record(c) || !Number.isSafeInteger(c.to) || c.to < 0 || c.to >= nodes.length) {
        errors.push({ code: 'broken_link', node: i, choice })
        continue
      }
      if (typeof c.text !== 'string' || !c.text.trim()) errors.push({ code: 'empty_choice', node: i, choice })
      forward[i].push(c.to)
      reverse[c.to].push(i)
    }
  })

  // Two breadth-first passes. Cycles with an exit are allowed. Invalid edges
  // above never manufacture an ending. Never enumerate all possible stories.
  function walk(edges, entries) {
    const queue = [...entries]
    const parent = new Map(entries.map(v => [v, null]))
    for (let index = 0; index < queue.length; index++) {
      const v = queue[index]
      for (const w of edges[v]) if (!parent.has(w)) {
        parent.set(w, v)
        queue.push(w)
      }
    }
    return parent
  }
  const fromStart = walk(forward, [0])
  const toExit = walk(reverse, exits)
  for (let i = 0; i < nodes.length; i++) {
    if (!fromStart.has(i)) errors.push({ code: 'unreachable', node: i })
    else if (!toExit.has(i)) errors.push({ code: 'no_exit', node: i })
  }
  // Cap examples and route length so a long broken chain stays linear in size.
  const details = errors.slice(0, 32).map(error => {
    if (!fromStart.has(error.node)) return { ...error, route: null }
    const route = []
    let node = error.node
    while (node !== null && route.length < 64) {
      route.push(node)
      node = fromStart.get(node)
    }
    return { ...error, route: route.reverse(), truncated: node !== null }
  })
  return {
    ok: errors.length === 0, nodes: nodes.length, choices: links, reachable: fromStart.size,
    reachableEndings: exits.filter(v => fromStart.has(v)).length, issueCount: errors.length, details,
    byCode: errors.reduce((all, { code }) => ({ ...all, [code]: (all[code] || 0) + 1 }), {})
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2)
  const json = args[0] === '--json'
  if (json) args.shift()
  try {
    if (args.length !== 1) throw new Error('Usage: node check-story.mjs [--json] file.json')
    const raw = await readFile(args[0], 'utf8')
    if (Buffer.byteLength(raw) > 4 * 1024 * 1024) throw new Error('Limit 4 MiB.')
    const result = inspectStory(JSON.parse(raw.replace(/^\uFEFF/, '')))
    if (json) console.log(JSON.stringify(result, null, 2))
    else {
      console.log(result.reachable+'/'+result.nodes+' 个节点可达，'+result.reachableEndings+' 个可达结局，'+result.issueCount+' 处需检查。')
      for (const d of result.details) {
        const hop = d.route ? (d.truncated ? '… → ' : '') + d.route.join(' → ') : '起点无法到达'
        console.log(d.code+' @ '+d.node+(d.choice === undefined ? '' : ' / 选项 '+(d.choice+1))+'  ['+hop+']')
      }
      if (result.issueCount > result.details.length) console.log('已展示前 '+result.details.length+' 条。')
    }
    process.exitCode = result.ok ? 0 : 1
  } catch (error) {
    console.error(error instanceof SyntaxError ? 'Invalid JSON.' : error.message)
    process.exitCode = 2
  }
}
