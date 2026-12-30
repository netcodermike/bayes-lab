import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Repeated positives · posterior probability',()=>{
  assert.equal(inspect(.5,.75,.75)[1][2],.9);
  assert.match(inspect(0,1,1)[0][1],/undefined/);
});
