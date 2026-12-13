import {test} from 'node:test';
import assert from 'node:assert/strict';
import {zoomAt,clampPan} from '../dist/map-camera.js';
test('zoom keeps the clicked map point under its anchor and reverses without drift',()=>{
 const old=[25,-30],anchor=[-200,180],from=1.25,to=2.5;
 const next=zoomAt(...old,from,to,...anchor);
 for(let i=0;i<2;i++)assert.equal((anchor[i]-next[i])/to,(anchor[i]-old[i])/from);
 assert.deepEqual(zoomAt(...next,to,from,...anchor),old);
});
test('dragging works at fitted size and is bounded after zooming',()=>{
 assert.deepEqual(clampPan(40,-30,900,700,900,700,1),[40,-30]);
 assert.deepEqual(clampPan(9999,-9999,900,700,900,700,2),[482,-382]);
});
