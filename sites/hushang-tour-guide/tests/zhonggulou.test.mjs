import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {zhonggulouLessons,zhonggulouReference,zhonggulouLessonById,zhonggulouViews,bellDrumRoutes} from '../dist/zhonggulou-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';
test('one bell-drum page has two image states with identical complete narration and matching map destinations',async()=>{
 assert.equal(zhonggulouViews.length,2);
 assert.deepEqual(zhonggulouViews.map(v=>v.label),['鼓楼','钟楼']);
 for(const lesson of zhonggulouLessons){
  assert.equal(lesson.example,zhonggulouReference);
  assert.equal(bellDrumRoutes[lesson.id],zhonggulouViews.find(v=>v.id===lesson.id).href);
  const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],lesson.imageSize);
  const html=renderKnowledgePage({contextTitle:'龙华寺 · 钟鼓楼',crumbs:[],lesson,views:zhonggulouViews,navTitle:'钟鼓楼',returnHref:'#longhua',returnLabel:'返回龙华寺'});
  assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
 }
 assert.equal(zhonggulouReference.split('\n\n').length,6);
 for(const fact of ['导游小张','孙权','晨钟暮鼓','三层歇山顶','大愿地藏王','2米','1.3米','3吨多','十二月三十一日','56.7亿年','1.7米','智者大师','韦驮'])assert.ok(zhonggulouReference.includes(fact),fact);
 assert.equal(zhonggulouLessonById('unknown').id,'drum');
});
