import {test} from 'node:test';
import assert from 'node:assert/strict';
import {courseVideo} from '../worker/media.js';
test('course video forwards byte ranges and streams a seekable MP4 response',async()=>{
 const response=await courseVideo(new Request('https://example.test/media/longhua-immersive-20261221.mp4',{headers:{Range:'bytes=100-103'}}),async(url,init)=>{
  assert.ok(url.includes('/48d7aa56f683aae632cf10a987b930a53b7ab647/'));
  assert.equal(init.headers.get('Range'),'bytes=100-103');
  return new Response(new Uint8Array([1,2,3,4]),{status:206,headers:{'Content-Length':'4','Content-Range':'bytes 100-103/79961336'}});
 });
 assert.equal(response.status,206);assert.equal(response.headers.get('Content-Type'),'video/mp4');
 assert.equal(response.headers.get('Content-Range'),'bytes 100-103/79961336');assert.equal((await response.arrayBuffer()).byteLength,4);
});
test('course video handles HEAD, unavailable origin and unsupported methods',async()=>{
 const head=await courseVideo(new Request('https://example.test',{method:'HEAD'}),async()=>new Response(null,{headers:{'Content-Length':'79961336'}}));
 assert.equal(await head.text(),'');assert.equal(head.headers.get('Content-Length'),'79961336');
 assert.equal((await courseVideo(new Request('https://example.test'),async()=>new Response('missing',{status:404}))).status,502);
 assert.equal((await courseVideo(new Request('https://example.test',{method:'POST'}))).status,405);
});
