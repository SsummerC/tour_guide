import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {luohantangLesson as lesson,luohantangReference,luohantangViews} from '../dist/luohantang-data.js';
import {mapPolygons,extraMapStops} from '../dist/longhua-ui-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';

test('Luohantang is one complete lesson with its source image and clickable map destination',async()=>{
 assert.equal(luohantangViews.length,1);
 assert.equal(lesson.example,luohantangReference);
 const image=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
 assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],lesson.imageSize);
 const html=renderKnowledgePage({contextTitle:'龙华寺 · 罗汉堂',crumbs:[],lesson,views:luohantangViews,navTitle:'罗汉堂看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
 for(const fact of ['沉水乌木','6.39','刘茹平','2013','历时一年','照诚','五百罗汉','花雨福田','韩敏','内秘菩萨行为灵山绍隆慧业','外现声闻身乃人间住世福田']){assert.ok(html.includes(fact));assert.ok(luohantangReference.includes(fact));}
 assert.equal(extraMapStops.find(s=>s.id==='luohantang').href,luohantangViews[0].href);
 const polygon=mapPolygons.luohantang.split(' ').map(p=>p.split(',').map(Number));
 assert.ok(polygon.length>=3);
 for(const point of polygon)for(const value of point)assert.ok(value>=0&&value<=100);
 assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
});
