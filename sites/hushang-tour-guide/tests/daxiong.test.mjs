import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {daxiongLessons,daxiongReference,daxiongLessonById,daxiongViews,daxiongHotspots} from '../dist/daxiong-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';

test('Daxiong panorama and all four details have extracted assets and matching navigation',async()=>{
 assert.equal(daxiongLessons.length,5);
 assert.equal(daxiongLessons[0].example,daxiongReference);
 for(const lesson of daxiongLessons){
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.equal(bytes.toString('ascii',1,4),'PNG');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],lesson.imageSize);
  const html=renderKnowledgePage({contextTitle:'龙华寺 · 大雄宝殿',crumbs:[],lesson,views:daxiongViews,navTitle:'大雄宝殿看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
 }
 assert.equal(daxiongLessonById('unknown').id,'overview');
 assert.deepEqual(new Set(daxiongHotspots.map(h=>h.href)),new Set(daxiongViews.slice(1).map(v=>v.href)));
 for(const {box:[x,y,w,h]} of daxiongHotspots)assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=100&&y+h<=100);
});

test('full narration and source uncertainty survive the adapter',()=>{
 for(const fact of ['导游小张','孙权','伽蓝七堂','龙华十方','卢舍那佛','释迦牟尼佛','闭目冥想','五十三参童子拜观音'])assert.ok(daxiongReference.includes(fact));
 for(const id of ['manjushri','samantabhadra'])assert.ok(daxiongLessonById(id).cards.some(c=>c.text.includes('待核实')));
 assert.ok(daxiongLessons[0].cards.some(c=>c.title.includes('民间说法')));
 assert.ok(daxiongLessons[0].cards.some(c=>c.text.includes('陆龟牌')));
});
