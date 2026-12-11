import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getCatalog,getEntries,getMapPoints,findScene,searchScenes,profiles} from '../dist/scene-data.js';

test('exam regions differ correctly between all four syllabus groups',()=>{
 const ids=scope=>getCatalog(scope).regions.map(p=>p.id);
 assert.deepEqual(ids('zh'),['bund','people','lujiazui','yuyuan','longhua']);
 assert.deepEqual(ids('six'),['bund','people','lujiazui','yuyuan','jade-temple']);
 assert.deepEqual(ids('ko'),['bund','lujiazui','yuyuan','korean-site']);
 assert.deepEqual(ids('other'),['bund','lujiazui','yuyuan']);
 assert.equal(ids('all').length,7);
});

test('union contains every supplied scenic landmark and every knowledge item',()=>{
 const names=new Set(getEntries().map(p=>p.name));
 const required=['黄浦江','外白渡桥','黄浦公园','上海总会大楼旧址','汇丰银行大楼旧址','江海关大楼旧址','汇中饭店旧址','沙逊大厦旧址','中国银行大楼旧址','外滩源','中国共产党第一次全国代表大会纪念馆','上海博物馆','上海市历史博物馆','上海城市规划展示馆','南京路步行街','国际饭店','东方明珠广播电视塔','金茂大厦','上海中心大厦','陆家嘴滨江大道','三穗堂','大假山','游廊','万花楼','点春堂','玉玲珑','静观厅','上海城隍庙','梅妻鹤子','铁狮','鱼乐榭','穿云龙','玉华堂','连中三元','龙华塔','龙华寺','山门','弥勒殿','天王殿','钟楼','鼓楼','大雄宝殿','三圣宝殿','龙华烈士陵园','两尊玉佛','大韩民国临时政府旧址','上海城市综合知识','中共二大纪念馆','中共四大纪念馆','上海新天地','上海自然博物馆','上海野生动物园','上海国际旅游度假区','佘山国家旅游度假区','朱家角古镇','广富林文化遗址','徐家汇源','光启公园','徐家汇天主堂','一江一河','苏州河旅游','建筑可阅读','上海宋庆龄故居','周公馆','武康大楼','上海国家级非物质文化遗产','豫园灯会','沪剧','南翔小笼馒头','中国国际进口博览会','西沙明珠湖','石库门建筑'];
 for(const name of required)assert.ok(names.has(name),`missing syllabus entry: ${name}`);
});

test('scenic versus knowledge membership follows language-specific differences',()=>{
 const kids=(scope,id)=>getCatalog(scope).regions.find(p=>p.id===id)?.children.map(p=>p.id)||[];
 assert.ok(kids('zh','bund').includes('swatch'));assert.ok(!kids('six','bund').includes('swatch'));
 assert.ok(kids('zh','people').includes('nanjing'));assert.ok(!kids('six','people').includes('nanjing'));
 assert.ok(searchScenes('南京路','six').length);assert.equal(searchScenes('南京路','ko').length,0);
 assert.ok(kids('zh','lujiazui').includes('riverside'));assert.ok(!kids('six','lujiazui').includes('riverside'));
 assert.deepEqual(kids('six','yuyuan'),['sansui','rockery','plum-crane','iron-lions','yule','wanhua','dragon','jade','yuhua']);
 assert.deepEqual(kids('ko','yuyuan'),['sansui','rockery','dianchun','jade','jingguan']);
 assert.deepEqual(getCatalog('ko').knowledge.map(p=>p.id),['waibaidu','swatch','huangpu-park','pearl','jinmao','yuyuan-knowledge']);
 assert.equal(searchScenes('临时政府','other').length,0);assert.equal(searchScenes('临时政府','ko').length,1);
 assert.equal(searchScenes('龙华','six').length,0);assert.equal(searchScenes('玉佛寺','zh').length,0);
});

test('aliases and identical hall names resolve with the right temple context',()=>{
 assert.equal(searchScenes('和平饭店北楼')[0].id,'sassoon');
 assert.equal(searchScenes('诺曼底公寓')[0].id,'wukang');
 assert.equal(searchScenes('上海革命历史博物馆')[0].id,'history');
 assert.deepEqual(searchScenes('天王殿').map(p=>p.parentId),['longhua','jade-temple']);
 assert.equal(searchScenes('玉佛寺天王殿','six')[0].id,'jade-kings');
 assert.equal(findScene('first-congress','zh','congress').parentId,'congress');
});

test('all physical entries are represented by deduplicated traceable WGS84 map points',()=>{
 for(const profile of profiles){
  const entries=getEntries(profile.id),points=getMapPoints(profile.id),ids=new Set(points.map(p=>p.id));
  assert.equal(ids.size,points.length);
  for(const p of entries.filter(p=>p.latlng))assert.ok(ids.has(p.id));
  for(const p of points){assert.ok(p.source.startsWith('https://'));assert.ok(p.precision);assert.ok(p.latlng[0]>30&&p.latlng[0]<32);assert.ok(p.latlng[1]>120&&p.latlng[1]<123);}
  for(const group of [...getCatalog(profile.id).regions,...getCatalog(profile.id).knowledge])assert.equal(new Set(group.children.map(p=>p.id)).size,group.children.length);
 }
 for(const id of ['plum-crane','iron-lions','three-firsts','longhua-gate','two-buddhas'])assert.match(findScene(id).precision,/范围/);
 for(const id of ['city','huju','xiaolong'])assert.equal(findScene(id).latlng,null);
 assert.equal(searchScenes('玉玲珑').length,1);
});

test('city view points include the suburbs and preserve actual geographic relationships',()=>{
 const p=id=>findScene(id).latlng;
 assert.ok(p('lujiazui')[1]>p('bund')[1]);assert.ok(p('people')[1]<p('bund')[1]);
 assert.ok(p('longhua')[0]<p('people')[0]&&p('longhua')[1]<p('people')[1]);
 assert.ok(p('xisha')[0]>31.7);assert.ok(p('wildlife')[1]>121.7);assert.ok(p('zhujiajiao')[1]<121.1);
});
