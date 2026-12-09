import assert from 'node:assert/strict';
import {test} from 'node:test';
import {bayesData} from './app.mjs';

test('Bayes rule uses the correct denominator for each test result', () => {
  const d=bayesData(.1,.9,.8,101);
  assert.ok(Math.abs(d.positivePosterior-1/3)<1e-12);
  assert.ok(Math.abs(d.negativePosterior-1/73)<1e-12);
  assert.equal(d.counts.reduce((sum,n)=>sum+n),101);
});

test('impossible results have undefined posteriors', () => {
  const noPositives=bayesData(.1,0,1,100);
  assert.equal(noPositives.positivePosterior,null);
  assert.equal(noPositives.negativePosterior,.1);
  assert.equal(bayesData(.5,1,0,100).negativePosterior,null);
  assert.throws(()=>bayesData(NaN,.9,.8,500),RangeError);
});
