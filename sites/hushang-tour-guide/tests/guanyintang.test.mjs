import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {guanyintangLesson as lesson,guanyintangReference,guanyintangViews} from '../dist/guanyintang-data.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';

test('Guanyintang remains a single view with extracted image and full dates, counts and couplets',async()=>{
 assert.equal(guanyintangViews.length,1);
 assert.equal(lesson.example,guanyintangReference);
 const bytes=await readFile(new URL('../dist/'+lesson.image,import.meta.url));
 assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],lesson.imageSize);
 const html=renderKnowledgePage({contextTitle:'龙华寺 · 观音堂',crumbs:[],lesson,views:guanyintangViews,navTitle:'观音堂看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
 for(const fact of ['硬山式','香樟木雕','250','18','14','1990','1992年10月14日','婆斯大仙','大功德天','三十二应化身','十九真身像','普门示现','慈航普度','谢稚柳'])assert.ok(html.includes(fact),fact);
 const couplets=lesson.cards.filter(c=>c.rows);
 assert.equal(couplets.length,2);
 for(const c of couplets)for(const [,text] of c.rows){assert.ok(html.includes(text));}
 assert.ok(guanyintangReference.includes("千处祈求千处应，苦海常作渡人舟"));
 assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
 assert.ok(!html.includes('tk-hotspots'));
});
