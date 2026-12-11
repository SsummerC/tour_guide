import {test} from 'node:test';
import assert from 'node:assert/strict';
import {publicUpdates,latestAnnouncement} from '../dist/domain.js';
const now=Date.parse('2026-12-11T12:00:00Z');
const base={id:'01',type:'平台通知',status:'published',publishedAt:'2026-12-10T10:00:00Z',effectiveAt:'2026-12-10T10:00:00Z',homeVisible:true};
test('excludes drafts, withdrawn, future and invalid dates',()=>{const bad=[{status:'draft'},{status:'withdrawn'},{effectiveAt:'2027-01-01T00:00:00Z'},{publishedAt:'2027-01-01T00:00:00Z'},{effectiveAt:'invalid'}];assert.equal(publicUpdates(bad.map(x=>({...base,...x})),now).length,0);});
test('expired homepage updates remain in public history',()=>{const x={...base,homeUntil:'2026-12-11T11:00:00Z'};assert.equal(latestAnnouncement([x],now),null);assert.equal(publicUpdates([x],now).length,1);});
test('newest eligible update wins with a stable id tie break',()=>{const xs=[base,{...base,id:'02'},{...base,id:'03',homeVisible:false}];assert.equal(latestAnnouncement(xs,now).id,'02');assert.equal(publicUpdates(xs,now)[0].id,'03');});
test('empty data hides announcement',()=>assert.equal(latestAnnouncement([],now),null));
