import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateCourse,matchCourseRoute,explorerConfig} from '../dist/course-schema.js';
import {renderExplorer,renderExplorerNotes} from '../dist/scenic-explorer.js';
import {lessonPageProps,studyContent} from '../dist/course-knowledge.js';
import {renderKnowledgePage} from '../dist/knowledge-template.js';
import {longhuaExplorer} from '../dist/longhua.js';
import {miletSpot} from '../dist/milet.js';
const input=JSON.parse(await readFile(new URL('../examples/course-input.json',import.meta.url),'utf8'));
test('现有图片素材的完整三层输入可通过限制与热点对应校验',()=>{
 assert.equal(validateCourse(input),input);
 const bad=structuredClone(input);bad.spots[0].lessons[1].example='不应显示';assert.throws(()=>validateCourse(bad),/详情页/);
 const tooMany=structuredClone(input);tooMany.spots[0].lessons[0].cards.push({title:'第五个',text:'不允许'});assert.throws(()=>validateCourse(tooMany),/1—4/);
 const dead=structuredClone(input);dead.spots[0].hotspots[0].target='unknown';assert.throws(()=>validateCourse(dead),/详情页/);
 const outOfBounds=structuredClone(input);outOfBounds.spots[0].mapBox=[90,90,20,20];delete outOfBounds.spots[0].mapPolygon;assert.throws(()=>validateCourse(outOfBounds),/标注区域/);
});
test('景区首页复用真实V33地图、11个已确认看点、视频与完整讲解词',()=>{
 const html=renderExplorer(longhuaExplorer);
 assert.ok(html.includes('panorama-3d-v33.png'));assert.equal(longhuaExplorer.hotspots.length,11);
 assert.equal((html.match(/<polygon data-stop=/g)||[]).length,11);assert.ok(html.includes('longhua-immersive-20261221.mp4'));
 assert.ok(renderExplorerNotes(longhuaExplorer).includes('谢谢大家'));
 for(const h of longhuaExplorer.hotspots)assert.ok(h.href.startsWith('#longhua/'));
 const next=renderExplorer(explorerConfig(input));assert.ok(next.includes('scenic-map-tools'));assert.ok(next.includes('查看完整讲解词'));
});
test('通用页面：全景可点、详情不可点，详情无示例，导航和路由保持一致',()=>{
 const base='#longhua/milet',props=lessonPageProps({name:'龙华寺',spot:miletSpot,baseHref:base,returnHref:'#longhua'});
 const html=renderKnowledgePage(props);assert.ok(html.includes('kl-example'));assert.equal((html.match(/class="kl-fact /g)||[]).length,4);
 assert.ok(html.includes(base+'/golden'));assert.ok(html.includes('tk-hotspots'));
 const detail=lessonPageProps({name:'龙华寺',spot:miletSpot,baseHref:base,returnHref:'#longhua',lessonId:'golden'});
 const detailHTML=renderKnowledgePage({...detail,hotspots:props.hotspots});
 assert.ok(!detailHTML.includes('tk-hotspots'));assert.ok(!detailHTML.includes('kl-example'));assert.ok(!studyContent(detail.lesson,'organize').includes('参考讲解'));
 const route='#learn/'+input.id;assert.equal(matchCourseRoute(route,[input]).spot,null);
 assert.equal(matchCourseRoute(route+'/milet/golden',[input]).lesson.id,'golden');assert.equal(matchCourseRoute(route+'/milet/invalid',[input]),null);
});
