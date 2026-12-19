import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {cangjinglouLesson as lesson,cangjinglouReference,cangjinglouViews,libraryRoute} from '../dist/cangjinglou-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';
test('Cangjinglou retains eight narration paragraphs and all three treasures with their original details',async()=>{
 assert.equal(lesson.example,cangjinglouReference);
 assert.equal(cangjinglouReference.split('\n\n').length,8);
 const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
 assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],lesson.imageSize);
 const html=renderKnowledgePage({contextTitle:'龙华寺 · 藏经楼',crumbs:[],lesson,views:cangjinglouViews,navTitle:'藏经楼看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
 for(const fact of ['曲线形','海派风格','鎏金毗卢遮那佛','坐北朝南','千叶冠','说法印','1738年','100部','续藏经','碛砂藏','大正藏','频伽藏','唐代写经','五代刻经','宋代刻经','明代梵夹本','万历二十六年','钦赐承恩堂龙华讲寺之宝印']){assert.ok(cangjinglouReference.includes(fact),fact);assert.ok(html.includes(fact),fact);}
 assert.equal(cangjinglouViews.length,1);
 assert.equal(cangjinglouViews[0].href,libraryRoute);
 assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
});
