// WGS84 learning references. OSM data © contributors (ODbL). Not entrance/navigation coordinates.
export const syllabusUrl='https://whlyj.sh.gov.cn/wsgs/20260731/9227685c093642de834ba5f45c0de1c4.html';
export const profiles=[{id:'all',name:'全部语种'},{id:'zh',name:'中文类'},{id:'six',name:'英 / 日 / 俄 / 法 / 德 / 西'},{id:'ko',name:'朝鲜语'},{id:'other',name:'其他外语'}];
const osm=path=>`https://www.openstreetmap.org/${path}`;
const points={};
function point(id,name,latlng,source,aliases=[],precision='地标参考点'){
 points[id]={id,name,latlng,source:source.startsWith('https:')?source:osm(source),aliases,precision};
}
point('huangpu','黄浦江',[31.2403,121.491],'way/47088277',['黄浦江旅游'],'黄浦江外滩河段参考点，非整条河流中心');
point('waibaidu','外白渡桥',[31.2453136,121.4857363],'way/27498117',['花园桥']);
point('huangpu-park','黄浦公园',[31.24370205,121.48643305],'way/178411796');
point('club','上海总会大楼旧址',[31.23579425,121.486544],'way/178410325',['华尔道夫酒店','上海总会大楼']);
point('hsbc','汇丰银行大楼旧址',[31.2380045,121.4857569],'node/476149515',['上海浦东发展银行大楼','汇丰银行大楼','浦发银行大楼']);
point('customs','江海关大楼旧址',[31.23861505,121.48543545],'way/178407318',['上海海关大楼','江海关大楼']);
point('swatch','汇中饭店旧址',[31.24061305,121.4848337],'way/177998982',['斯沃琪和平饭店艺术中心','汇中饭店','和平饭店南楼']);
point('sassoon','沙逊大厦旧址',[31.24108975,121.4845341],'way/177998987',['和平饭店北楼','沙逊大厦']);
point('bank-china','中国银行大楼旧址',[31.2414974,121.4852666],'way/177995050',['中国银行上海分行大楼','中国银行大楼']);
point('rockbund','外滩源',[31.244131,121.4833767],'way/1156202214',['洛克外滩源'],'街区范围参考点');
point('first-congress','中国共产党第一次全国代表大会纪念馆',[31.22177325,121.47134785],'way/435452367',['中共一大纪念馆','一大纪念馆']);
point('museum','上海博物馆',[31.23019,121.47103],'way/161090899',['上海博物馆人民广场馆','上博']);
point('history','上海市历史博物馆',[31.2326171,121.4666204],'node/5530017322',['上海革命历史博物馆','上海历史博物馆']);
point('planning','上海城市规划展示馆',[31.23337,121.47088],'way/39763847',['规划馆']);
point('nanjing','南京路步行街',[31.23809315,121.4751845],'way/27041875',['南京东路步行街'],'步行街路段参考点');
point('park-hotel','国际饭店',[31.23559615,121.4669946],'way/369342509',['上海国际饭店']);
point('pearl','东方明珠广播电视塔',[31.24194,121.49517],'way/40778038',['东方明珠','东方明珠塔']);
point('jinmao','金茂大厦',[31.23725025,121.5014197],'way/376075961',['金茂']);
point('tower','上海中心大厦',[31.23562,121.50127],'way/165792123',['上海中心']);
point('riverside','陆家嘴滨江大道',[31.2411718,121.4933698],'way/165166862',['滨江大道'],'滨江道路路段参考点');
point('sansui','三穗堂',[31.22912425,121.4872934],'way/428179901');
point('rockery','大假山',[31.22955745,121.4872844],'way/428179947');
point('corridor','游廊',[31.22954715,121.48762245],'way/428186469',['复廊'],'园内游廊段参考点');
point('wanhua','万花楼',[31.22965055,121.4877616],'way/428179912');
point('dianchun','点春堂',[31.22951825,121.4880607],'way/428179914');
point('jade','玉玲珑',[31.2286788,121.4880837],'way/428186471');
point('jingguan','静观厅',[31.2284052,121.48814505],'way/428196072',['静观']);
point('city-god','上海城隍庙',[31.22787595,121.48817105],'way/40036659',['城隍庙']);
point('yule','鱼乐榭',[31.2294336,121.48746075],'way/428186468');
point('dragon','穿云龙',[31.22957065,121.4878988],'way/428196088',['穿云龙墙'],'万花楼东侧龙墙段参考点');
point('yuhua','玉华堂',[31.2288756,121.4879739],'way/228035335');
for(const [id,name] of [['plum-crane','梅妻鹤子'],['iron-lions','铁狮'],['three-firsts','连中三元']]){
 point(id,name,[31.22892435,121.48775425],'way/40036584',[],'园内构件，以豫园园区范围定位，非构件精确坐标');
 points[id].locationNote='位于豫园游廊口一带；请以园内实际标识为准。';
}
point('pagoda','龙华塔',[31.1756179,121.4473455],'way/47011877');
point('temple','龙华寺',[31.17707045,121.4471007],'way/404694432',[],'寺院范围参考点');
point('martyrs','龙华烈士陵园',[31.1774993,121.4450432],'way/47011871');
point('longhua-gate','山门',[31.17707045,121.4471007],'way/404694432',['龙华寺山门'],'以龙华寺范围定位，非山门精确坐标');
point('maitreya','弥勒殿',[31.17626455,121.4471823],'way/206174628',['龙华寺弥勒殿']);
point('longhua-kings','天王殿',[31.17653155,121.44706345],'way/70560726',['龙华寺天王殿']);
point('bell','钟楼',[31.1764531,121.44733195],'way/1390009429',['龙华寺钟楼']);
point('drum','鼓楼',[31.1763175,121.4469105],'way/1390009428',['龙华寺鼓楼']);
point('longhua-main','大雄宝殿',[31.1769101,121.4469071],'way/70560729',['龙华寺大雄宝殿']);
point('three-sages','三圣宝殿',[31.1772542,121.4467628],'way/70560728',['龙华寺三圣宝殿']);
point('jade-kings','天王殿',[31.24316325,121.44056875],'way/1246090692',['玉佛寺天王殿']);
point('jade-main','大雄宝殿',[31.24347325,121.44033595],'way/165791548',['玉佛寺大雄宝殿']);
point('two-buddhas','两尊玉佛',[31.243592,121.4398479],'way/404699628',['玉佛','坐佛','卧佛'],'殿内造像分布于寺内，以玉佛寺范围定位');
point('second-congress','中共二大纪念馆',[31.2264986,121.4628864],'node/602243167',['中国共产党第二次全国代表大会会址纪念馆','中共二大会址']);
point('fourth-congress','中共四大纪念馆',[31.2571553,121.4804129],'node/4211961753',['中国共产党第四次全国代表大会纪念馆']);
point('xintiandi','上海新天地',[31.221827,121.470357],'node/11135920722',['新天地'],'街区范围参考点');
point('natural','上海自然博物馆',[31.236882,121.458012],'way/425762388',['自然博物馆']);
point('wildlife','上海野生动物园',[31.0575075,121.71810865],'way/182969057');
point('resort','上海国际旅游度假区',[31.14625925,121.65616525],'way/494725605',['上海迪士尼','迪士尼'],'度假区范围内上海迪士尼乐园参考点，非整个度假区中心');
point('sheshan','佘山国家旅游度假区',[31.0821881,121.1731046],'way/1212185788',['佘山'],'度假区范围参考点');
point('zhujiajiao','朱家角古镇',[31.112,121.056],'https://liveshanghai.com/en/places/topic-water-towns/',['朱家角','珠溪'],'古镇范围参考点');
point('guangfulin','广富林文化遗址',[31.0642,121.1931],'way/354726688',['广富林']);
point('cathedral','徐家汇天主堂',[31.1930253,121.4315374],'way/1585293494',['徐家汇天主教堂','徐家汇圣依纳爵主教座堂']);
point('guangqi','光启公园',[31.19154725,121.43000735],'way/256259778');
point('suzhou','苏州河旅游',[31.2375176,121.435936],'way/1005345489',['苏州河'],'苏州河中心城区河段参考点');
point('soong','上海宋庆龄故居',[31.20582795,121.4343571],'way/490214455',['宋庆龄故居']);
point('zhou','周公馆',[31.21418611,121.46853694],'https://zh.wikipedia.org/wiki/上海周公馆',['上海周公馆','中国共产党代表团驻沪办事处旧址']);
point('wukang','武康大楼',[31.206273,121.433701],'way/293434151',['诺曼底公寓']);
point('lantern','豫园灯会',[31.22892435,121.48775425],'way/40036584',[],'活动区域参考点，非灯会当期入口');
point('expo','中国国际进口博览会',[31.1916752,121.29752385],'way/345301248',['进博会','国家会展中心'],'以举办场馆国家会展中心（上海）定位');
point('xisha','西沙明珠湖',[31.73959685,121.251433],'way/412904907',['西沙','明珠湖','西沙湿地'],'景区明珠湖片区参考点，非整个景区中心');
point('shikumen','石库门建筑',[31.221827,121.470357],'node/11135920722',['石库门'],'分布式建筑类型，以新天地街区为学习参考区');
const theme=(id,name,summary,aliases=[])=>points[id]={id,name,summary,aliases,latlng:null,source:syllabusUrl,precision:'知识主题，无单一地理位置'};
theme('city','上海城市综合知识','城市定位、历史沿革与城市文化');
theme('huju','沪剧','上海国家级非物质文化遗产：沪剧');
theme('xiaolong','南翔小笼馒头','上海国家级非物质文化遗产：南翔小笼制作技艺',['南翔小笼','小笼馒头']);
const allLanguages=['zh','six','ko','other'];
const bundle=(id,name,summary,latlng,source,image,children)=>({id,name,short:name.replace('景区',''),summary,latlng,source:osm(source),precision:'景区范围参考点',image,children});
const r=[
 bundle('bund','外滩景区','万国建筑博览 · 近代上海的窗口',[31.240326,121.486037],'way/178411796','bund',{
 zh:['huangpu','waibaidu','huangpu-park','club','hsbc','customs','swatch','sassoon','bank-china','rockbund'],six:['huangpu','waibaidu','huangpu-park','club','hsbc','customs','sassoon','bank-china','rockbund'],ko:['huangpu','waibaidu','hsbc','customs','huangpu-park'],other:['huangpu','waibaidu','hsbc','customs','huangpu-park']}),
 bundle('people','人民广场景区','城市中轴 · 文化地标聚集地',[31.231084,121.470397],'way/404709025','people',{
 zh:['first-congress','museum','history','planning','nanjing','park-hotel'],six:['first-congress','museum','history','planning','park-hotel']}),
 bundle('lujiazui','陆家嘴景区','现代金融中心 · 上海城市名片',[31.24194,121.49517],'way/40778038','lujiazui',{
 zh:['pearl','jinmao','tower','riverside'],six:['pearl','jinmao','tower'],ko:['pearl','jinmao','tower'],other:['pearl','jinmao','tower']}),
 bundle('yuyuan','豫园景区','江南园林典范 · 海派文化融合',[31.22892435,121.48775425],'way/40036584','yuyuan',{
 zh:['sansui','rockery','corridor','wanhua','dianchun','jade','jingguan','city-god'],six:['sansui','rockery','plum-crane','iron-lions','yule','wanhua','dragon','jade','yuhua'],ko:['sansui','rockery','dianchun','jade','jingguan'],other:['sansui','rockery','dianchun','jade','jingguan']}),
 bundle('longhua','龙华景区','千年古刹 · 上海历史文化名片',[31.17707045,121.4471007],'way/404694432','longhua',{
 zh:['pagoda','temple','longhua-gate','maitreya','longhua-kings','bell','drum','longhua-main','three-sages','martyrs']}),
 bundle('jade-temple','玉佛寺景区','禅寺建筑 · 玉佛文化',[31.243592,121.4398479],'way/404699628',null,{six:['jade-kings','jade-main','two-buddhas']}),
 {id:'korean-site',name:'大韩民国临时政府旧址',short:'临时政府旧址',summary:'朝鲜语考生增补景点',latlng:[31.2192213,121.4701593],source:osm('node/5530017323'),precision:'地标参考点',aliases:['韩国临时政府旧址'],children:{ko:[]}}
];
const knowledgeGroups=[
 {id:'city',scopes:['zh','six']},
 {id:'congress',name:'中共一大、二大、四大纪念馆',summary:'上海红色文化与党的创建历程',scopes:['zh'],children:['first-congress','second-congress','fourth-congress']},
 ...['xintiandi','natural','wildlife','sheshan','guangfulin'].map(id=>({id,scopes:['zh']})),
 ...['resort','zhujiajiao'].map(id=>({id,scopes:['zh','six']})),
 {id:'xujiahui',name:'徐家汇源',summary:'近代文化、宗教建筑与城市记忆',latlng:points.cathedral.latlng,source:points.cathedral.source,precision:'历史文化街区参考点',scopes:['zh','six'],children:['guangqi','cathedral']},
 {id:'rivers',name:'一江一河',summary:'黄浦江旅游与苏州河旅游',scopes:['zh','six'],children:['huangpu','suzhou']},
 {id:'architecture',name:'建筑可阅读',summary:'在历史建筑中阅读城市记忆',scopes:['zh'],children:['soong','zhou','wukang']},
 {id:'heritage',name:'上海国家级非物质文化遗产',summary:'豫园灯会、沪剧、南翔小笼馒头等',aliases:['非遗','国家级非遗'],scopes:['zh'],children:['lantern','huju','xiaolong']},
 ...['expo','xisha'].map(id=>({id,scopes:['zh']})),
 ...['nanjing','shikumen'].map(id=>({id,scopes:['six']})),
 ...['waibaidu','swatch','huangpu-park','pearl','jinmao'].map(id=>({id,scopes:['ko','other']})),
 {id:'yuyuan-knowledge',name:'豫园综合知识',summary:'连中三元、梅妻鹤子、玉玲珑',scopes:['ko','other'],children:['three-firsts','plum-crane','jade']}
];
function languages(scope){return scope==='all'?allLanguages:[profiles.some(p=>p.id===scope)?scope:'zh'];}
export function getCatalog(scope='all'){
 const scopes=languages(scope);
 const regions=r.filter(p=>scopes.some(s=>Object.hasOwn(p.children,s))).map(p=>({...p,children:[...new Set(scopes.flatMap(s=>p.children[s]||[]))].map(id=>({...points[id],context:p.id==='longhua'&&!['pagoda','temple','martyrs'].includes(id)?'龙华寺':null}))}));
 const knowledge=knowledgeGroups.filter(p=>p.scopes.some(s=>scopes.includes(s))).map(p=>({...points[p.id],...p,kind:'knowledge',latlng:p.latlng||points[p.id]?.latlng||null,children:(p.children||[]).map(id=>({...points[id]}))}));
 return {regions,knowledge};
}
export function getEntries(scope='all'){
 const catalog=getCatalog(scope),entries=[];
 for(const parent of [...catalog.regions,...catalog.knowledge]){
  entries.push({...parent,type:parent.kind||'region',parentId:null});
  for(const c of parent.children)entries.push({...c,type:'child',parentId:parent.id,parentName:parent.name});
 }return entries;
}
// A shared syllabus entry keeps one canonical ID and one map marker.
export function getMapPoints(scope='all'){
 const unique=new Map();for(const p of getEntries(scope))if(p.latlng&&!unique.has(p.id))unique.set(p.id,p);return [...unique.values()];
}
export function findScene(id,scope='all',parentId=null){
 return getEntries(scope).find(p=>p.id===id&&(!parentId||p.parentId===parentId))||null;
}
export function searchScenes(query,scope='all'){
 const q=String(query).trim().toLocaleLowerCase();if(!q)return [];
 const unique=new Map();for(const p of getEntries(scope))if([p.name,p.short,...(p.aliases||[])].filter(Boolean).some(s=>s.toLocaleLowerCase().includes(q))&&!unique.has(p.id))unique.set(p.id,p);return [...unique.values()];
}
export const {regions,knowledge}=getCatalog('all');
