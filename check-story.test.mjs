import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inspectStory } from './check-story.mjs'
const n = (...destinations) => ({text:'Scene', choices:destinations.map(to=>({text:'Next',to}))})
const check = (...nodes) => inspectStory({nodes})
test('distinct routes can converge on one ending',()=>{
  const result=check(n(1,2),n(3),n(3),n())
  assert.equal(result.ok,true)
  assert.equal(result.reachableEndings,1)
})
test('a loop with an exit is playable',()=>assert.equal(check(n(1),n(0,2),n()).ok,true))
test('a reachable closed loop has witnesses',()=>{
  const result=check(n(1,3),n(2),n(1),n())
  assert.deepEqual(result.byCode,{no_exit:2})
  assert.deepEqual(result.details.find(x=>x.node===2).route,[0,1,2])
})
test('unreachable ending never counts as playable',()=>{
  const result=check(n(),n())
  assert.equal(result.reachableEndings,1)
  assert.deepEqual(result.byCode,{unreachable:1})
  assert.equal(result.details[0].route,null)
})
test('a broken edge is not an ending',()=>{
  const r=check(n(-1,9,'0'))
  assert.deepEqual(r.byCode,{broken_link:3,no_exit:1})
  assert.equal(r.reachableEndings,0)
})
test('shortest route selects the direct path',()=>{
  const r=check(n(1,3),n(2),n(3),n(24))
  assert.deepEqual(r.details[0].route,[0,3])
})
test('malformed nodes cannot pass silently',()=>{
  assert.throws(()=>inspectStory({nodes:[]}))
  assert.deepEqual(check({text:'?',choices:null}).byCode,{invalid_node:1,no_exit:1})
  assert.deepEqual(check({text:'  ',choices:[{text:'',to:1}]},n()).byCode,{empty_text:1,empty_choice:1})
})
test('export format is accepted, input is not mutated',()=>{
  const story={format:'inkstage-1',story:{nodes:[n(1),n()]}}
  const copy=structuredClone(story)
  assert.equal(inspectStory(story).ok,true)
  assert.deepEqual(story,copy)
})
test('10000-node chain runs without recursion',()=>{
  const nodes=Array.from({length:10000},(_,i)=>i===9999?n():n(i+1))
  assert.equal(inspectStory({nodes}).reachable,10000)
})
test('diagnostics have bounded witness counts and lengths',()=>{
  const nodes=Array.from({length:100},(_,i)=>n(i+1))
  const r=inspectStory({nodes})
  assert.equal(r.issueCount,101)
  assert.equal(r.details.length,32)
  assert.equal(r.details[0].route.length,64)
  assert(r.details[0].truncated)
})
