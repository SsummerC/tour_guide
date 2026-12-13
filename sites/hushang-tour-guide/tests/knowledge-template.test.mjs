import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderCoreCards,renderKnowledge,escapeHtml} from '../dist/knowledge-template.js';
import {toKnowledgeLesson} from '../dist/tianwang-adapter.js';
import {figures,hallReference,hallFramework} from '../dist/tianwang-data.js';

test('reading adapter preserves every existing fact, narration and folk-custom row',()=>{
 for(const f of figures){
  const lesson=toKnowledgeLesson(f),html=renderKnowledge(lesson);
  assert.equal(lesson.example,f.culture);
  for(const key of ['position','formalName','appearance','attribute','symbol'])assert.ok(html.includes(escapeHtml(f[key])),f.id+' '+key);
  for(const row of f.customs||[])for(const text of row)assert.ok(html.includes(escapeHtml(text)));
  assert.equal(lesson.image,`./assets/tianwang/${f.id}.webp`);
 }
 const overview=toKnowledgeLesson(null);
 assert.equal(overview.example,hallReference);
 for(const f of hallFramework)assert.ok(renderKnowledge(overview).includes(escapeHtml(f.text)));
});

test('generic core cards support varying counts, long facts and escaped content',()=>{
 for(const count of [2,4,6]){
  const html=renderCoreCards(Array.from({length:count},(_,i)=>({title:'考点'+i,text:'内容'+i})));
  assert.equal((html.match(/<article /g)||[]).length,count);
 }
 const html=renderCoreCards([{title:'长内容',text:'文'.repeat(91)},{title:'<script>',text:'<img onerror="bad">'}]);
 assert.ok(html.includes('kl-full'));
 assert.ok(html.includes('&lt;img'));
 assert.ok(!html.includes('<script>'));
});
