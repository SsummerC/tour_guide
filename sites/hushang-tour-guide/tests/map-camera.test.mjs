import {test} from 'node:test';
import assert from 'node:assert/strict';
import {zoomAt,clampPan} from '../dist/map-camera.js';
test('zoom keeps the clicked map point under its anchor and reverses without drift',()=>{
 const old=[25,-30],anchor=[-200,180],from=1.25,to=2.5;
 const next=zoomAt(...old,from,to,...anchor);
 for(let i=0;i<2;i++)assert.equal((anchor[i]-next[i])/to,(anchor[i]-old[i])/from);
 assert.deepEqual(zoomAt(...next,to,from,...anchor),old);
});
test('camera stops exactly at scene edges, including undersized scenes',()=>{
 assert.deepEqual(clampPan(40,-30,900,700,900,700,1),[0,0]);
 assert.deepEqual(clampPan(9999,-9999,900,700,900,700,2),[450,-350]);
});

test('scene covers the viewport after extreme drags at all supported zoom levels',()=>{
 for(const [w,h,vw,vh] of [[1239,1033,960,700],[1600,1000,1400,800],[600,900,400,700]])for(const z of [1,1.25,2,3])for(const direction of [-1,1]){
  const [x,y]=clampPan(direction*99999,direction*99999,w,h,vw,vh,z);
  assert.ok(x-w*z/2<=-vw/2 && x+w*z/2>=vw/2);
  assert.ok(y-h*z/2<=-vh/2 && y+h*z/2>=vh/2);
  assert.deepEqual(clampPan(x+direction*500,y+direction*500,w,h,vw,vh,z),[x,y]);
 }
});
