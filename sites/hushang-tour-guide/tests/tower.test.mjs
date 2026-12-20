import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {towerLessons,towerLessonById,towerViews,towerHotspots,towerReference} from '../dist/tower-data.js';
import {stops} from '../dist/longhua-data.js';
import {renderKnowledge,escapeHtml} from '../dist/knowledge-template.js';

test('tower pages retain original narration and all supplied reference facts',async()=>{
 assert.equal(new Set(towerLessons.map(x=>x.id)).size,5);
 assert.equal(towerLessons[0].example,towerReference);
 assert.ok(towerReference.includes('挂铃的作用'));
 for(const lesson of towerLessons){
  const html=renderKnowledge(lesson);
  for(const card of lesson.cards)assert.ok(html.includes(escapeHtml(card.text)));
  assert.equal(html.includes('class="kl-example"'),lesson.id==='overview');
  if(lesson.id==='overview')assert.ok(html.includes(escapeHtml(lesson.example)));
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
 }
 assert.ok(towerLessonById('levels').cards.some(c=>c.text.includes('40.64')));
 assert.ok(towerLessonById('rings').cards.some(c=>c.text.includes('七环铁圈')));
 assert.ok(towerLessonById('base').summary.includes('史料记载'));
 assert.equal(towerLessonById('missing').id,'overview');
});

test('four panorama labels target distinct detail views in their numbered order',()=>{
 assert.deepEqual(towerHotspots.map(h=>h.href.split('/').at(-1)),['finial','levels','base','rings']);
 for(const hotspot of towerHotspots){
  const [x,y,w,h]=hotspot.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=100&&y+h<=100);
  assert.ok(towerViews.some(v=>v.href===hotspot.href&&v.id!=='overview'));
 }
 assert.equal(new Set(towerLessons.map(l=>l.image)).size,5);
});
