import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {miletLessons,miletLessonById,miletViews,miletHotspots} from '../dist/milet-data.js';
import {stops} from '../dist/longhua-data.js';
import {renderKnowledge,escapeHtml} from '../dist/knowledge-template.js';

test('Milet lessons retain earlier knowledge alongside all reference facts',async()=>{
 assert.equal(new Set(miletLessons.map(x=>x.id)).size,3);
 assert.ok(renderKnowledge(miletLessons[0]).includes(escapeHtml(stops.find(s=>s.id==='milet').summary)));
 for(const lesson of miletLessons){
  const html=renderKnowledge(lesson);
  for(const card of lesson.cards)assert.ok(html.includes(escapeHtml(card.text)));
  assert.equal(html.includes('class="kl-example"'),lesson.id==='overview');
  if(lesson.id==='overview')assert.ok(html.includes(escapeHtml(lesson.example)));
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.equal(bytes.toString('ascii',8,12),'WEBP');
 }
 assert.equal(miletLessonById('unknown').id,'overview');
 assert.ok(miletLessonById('golden').cards.some(c=>c.text.includes('笑口弥勒背对背')));
 assert.ok(miletLessonById('laughing').cards.some(c=>c.text.includes('与正面金身弥勒背对背')));
});

test('both panorama labels lead to matching distinct detail views within the image',()=>{
 assert.equal(miletHotspots.length,2);
 const ids=new Set();
 for(const h of miletHotspots){
  const [x,y,w,ht]=h.box;assert.ok(x>=0&&y>=0&&w>0&&ht>0&&x+w<=100&&y+ht<=100);
  const view=miletViews.find(v=>v.href===h.href);assert.ok(view&&view.id!=='overview');ids.add(view.id);
 }
 assert.deepEqual([...ids].sort(),['golden','laughing']);
});
