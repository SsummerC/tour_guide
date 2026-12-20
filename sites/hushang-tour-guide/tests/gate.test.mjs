import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {gateLessons,gateViews,gateHotspots,gateLessonById} from '../dist/gate-data.js';
import {renderKnowledge,escapeHtml} from '../dist/knowledge-template.js';

test('Shanmen lessons preserve supplied facts and reference image dimensions',async()=>{
 assert.deepEqual(gateLessons.map(x=>x.id),['overview','plaque','seal','arch']);
 for(const lesson of gateLessons){
  const html=renderKnowledge(lesson);
  for(const card of lesson.cards)assert.ok(html.includes(escapeHtml(card.text)));
  assert.equal(html.includes('class="kl-example"'),lesson.id==='overview');
  if(lesson.id==='overview')assert.ok(html.includes(escapeHtml(lesson.example)));
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert.ok(lesson.imageSize.every(n=>n>0));
 }
 assert.ok(gateLessonById('seal').cards.some(c=>c.text.includes('万历御赐龙华寺印')));
 assert.ok(gateLessonById('arch').cards.some(c=>c.text.includes('五个门洞')));
 assert.equal(gateLessonById('missing').id,'overview');
});

test('all three panorama labels reach distinct detail lessons and stay within the picture',()=>{
 assert.equal(gateHotspots.length,3);
 const destinations=new Set();
 for(const hotspot of gateHotspots){
  const [x,y,w,h]=hotspot.box;
  assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=100&&y+h<=100);
  const view=gateViews.find(v=>v.href===hotspot.href);
  assert.ok(view&&view.id!=='overview');destinations.add(view.id);
 }
 assert.deepEqual([...destinations].sort(),['arch','plaque','seal']);
});
