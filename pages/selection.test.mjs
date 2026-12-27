import assert from 'node:assert/strict';
import {shortlist} from './selection.mjs';
import {AESP_MODELS, CMH_TO_CFM} from './models.mjs';
for (const m of AESP_MODELS) {
  if(m.pending) {
    assert.equal(m.number,420);
    assert.equal(m.maxCmh,undefined);
    continue;
  }
  for (const flow of [m.minCmh,m.maxCmh]) {
    assert.equal(shortlist(flow).status,m.review?'review':'single');
    assert.equal(shortlist(flow).options[0].model.id,m.id);
  }
  assert.notEqual(shortlist(m.maxCmh+0.001).status,'single');
}
for (const v of [0, -1, NaN, Infinity, null, '']) assert.equal(shortlist(v).status,'invalid');
assert.equal(shortlist(6000/CMH_TO_CFM).options[0].model.number,105);
assert.equal(shortlist(2999).status,'below');
assert.equal(shortlist(5000).status,'gap');
assert.equal(shortlist(10000,[1759,550,680]).status,'fit');
assert.equal(shortlist(10000,[1760,550,680]).status,'single');
assert.equal(shortlist(10000,[null,0]).status,'space');
assert.equal(shortlist(10000,[],false).status,'process');
assert.equal(AESP_MODELS.length,8);
for (const m of AESP_MODELS) assert.ok(!m.pending && !m.review);
for (const flow of [41500,42000,42500]) {
  assert.equal(shortlist(flow).status,'single');
  assert.equal(shortlist(flow).options[0].model.number,420);
}
assert.equal(shortlist(21000).status,'single');
assert.equal(shortlist(85000).status,'above');
assert.equal(shortlist(85000).options[0].count,2);
for(let flow=1;flow<400000;flow+=13){
  for(const {model,count,perUnit} of shortlist(flow).options){
    assert.ok(!model.pending);
    assert.ok(count*model.maxCmh>=flow && perUnit>=model.minCmh && perUnit<=model.maxCmh);
  }
}
console.log('Selection boundary and capacity checks passed');
