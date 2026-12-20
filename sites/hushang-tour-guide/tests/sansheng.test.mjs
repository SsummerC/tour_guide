import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {sanshengLessons,sanshengReference,sanshengLessonById,sanshengViews,sanshengHotspots} from '../dist/sansheng-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';

test('Sansheng has four extracted images, unique navigation and three matching panorama labels',async()=>{
 assert.equal(sanshengLessons.length,4);
 assert.equal(new Set(sanshengLessons.map(x=>x.id)).size,4);
 for(const lesson of sanshengLessons){
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.equal(bytes.toString('ascii',1,4),'PNG');
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],lesson.imageSize);
  const html=renderKnowledgePage({contextTitle:'龙华寺 · 三圣殿',crumbs:[],lesson,views:sanshengViews,navTitle:'三圣殿看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
 }
 assert.equal(sanshengLessonById('unknown').id,'overview');
 assert.deepEqual(sanshengHotspots.map(h=>h.href),sanshengViews.slice(1).map(v=>v.href));
 for(const {box:[x,y,w,h]} of sanshengHotspots)assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=100&&y+h<=100);
 assert.ok(sanshengHotspots[2].box[0]<sanshengHotspots[0].box[0]);
 assert.ok(sanshengHotspots[1].box[0]>sanshengHotspots[0].box[0]);
});

test('full six-paragraph narration, earlier hall knowledge and source qualifications are preserved',()=>{
 assert.equal(sanshengLessons[0].example,sanshengReference);
 assert.equal(sanshengReference.split('\n\n').length,6);
 for(const fact of ['导游小张','孙权','伽蓝七堂','无量光佛','金莲台座','32化身','12大难','南朝','浙江普陀山','江苏南通狼山','豺狼'])assert.ok(sanshengReference.includes(fact));
 const facts=sanshengLessons[0].cards.map(c=>c.text).join('');
 for(const fact of ['莲风远被','清凉地','大慈悲父','圆瑛','明旸','照诚','站立'])assert.ok(facts.includes(fact));
 assert.ok(sanshengLessonById('guanyin').cards.some(c=>c.text.includes('浙江普陀山')));
 assert.ok(!sanshengLessonById('guanyin').example);
 assert.ok(sanshengLessonById('dashizhi').cards.some(c=>c.text.includes('传说')));
 assert.ok(!sanshengLessonById('dashizhi').example);
});
