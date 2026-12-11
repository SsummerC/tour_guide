import {test} from 'node:test';
import assert from 'node:assert/strict';
import {regions,knowledge,findScene,searchScenes} from '../dist/scene-data.js';
test('Chinese scope has five regions including Longhua and excluding Jade Buddha Temple',()=>{
 assert.equal(regions.length,5);assert.ok(regions.some(x=>x.id==='longhua'));assert.ok(!regions.some(x=>x.name.includes('玉佛寺')));
});
test('historical aliases resolve to the correct scenic region',()=>{
 const x=searchScenes('和平饭店北楼').find(x=>x.id==='sassoon');assert.equal(x.parentId,'bund');
 assert.equal(searchScenes('诺曼底公寓')[0].id,'wukang');
});
test('main WGS84 points maintain real Shanghai geographical relationships',()=>{
 const p=id=>regions.find(x=>x.id===id).latlng;
 assert.ok(p('lujiazui')[1]>p('bund')[1]);assert.ok(p('people')[1]<p('bund')[1]);
 assert.ok(p('yuyuan')[0]<p('bund')[0]);assert.ok(p('longhua')[0]<p('people')[0]&&p('longhua')[1]<p('people')[1]);
});
test('an interior point without verified coordinates does not invent a position',()=>{
 const p=findScene('sansui');assert.equal(p.latlng,null);assert.equal(p.parentId,'yuyuan');
});
test('all catalog ids are unique and all positioned points have traceable sources',()=>{
 const all=[...regions,...knowledge].flatMap(p=>[p,...p.children]);assert.equal(new Set(all.map(x=>x.id)).size,all.length);
 for(const p of all)if(p.latlng){assert.ok(p.source?.startsWith('https://'));assert.ok(p.latlng[0]>30&&p.latlng[0]<33);assert.ok(p.latlng[1]>120&&p.latlng[1]<123);}
});
