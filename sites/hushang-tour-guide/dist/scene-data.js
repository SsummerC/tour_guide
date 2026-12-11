// WGS84 area/landmark reference points. Do not mix with GCJ-02 coordinates.
export const syllabusUrl='https://whlyj.sh.gov.cn/wsgs/20260731/9227685c093642de834ba5f45c0de1c4.html';
const child=(id,name,aliases=[],latlng=null,source=null)=>({id,name,aliases,latlng,source});
export const regions=[
 {id:'bund',name:'外滩景区',short:'外滩',area:'黄浦区',summary:'万国建筑博览 · 近代上海的窗口',latlng:[31.240326,121.486037],source:'https://mapcarta.com/25584078',image:'bund',children:[
 child('huangpu','黄浦江'),child('waibaidu','外白渡桥',['花园桥']),child('huangpu-park','黄浦公园'),child('club','上海总会大楼旧址',['华尔道夫酒店','上海总会大楼']),child('hsbc','汇丰银行大楼旧址',['上海浦东发展银行大楼','汇丰银行大楼']),child('customs','江海关大楼旧址',['上海海关大楼','江海关大楼']),child('swatch','汇中饭店旧址',['斯沃琪和平饭店艺术中心','汇中饭店']),child('sassoon','沙逊大厦旧址',['和平饭店北楼','沙逊大厦']),child('bank-china','中国银行大楼',['中国银行上海分行大楼']),child('rockbund','外滩源') ]},
 {id:'people',name:'人民广场景区',short:'人民广场',area:'黄浦区',summary:'城市中轴 · 文化地标聚集地',latlng:[31.231084,121.470397],source:'https://mapcarta.com/W404709025',image:'people',children:[
 child('first-congress','中国共产党第一次全国代表大会纪念馆',['中共一大纪念馆','一大纪念馆']),child('museum','上海博物馆',['上海博物馆人民广场馆','上博'],[31.23019,121.47103],'https://mapcarta.com/W161090899'),child('history','上海市历史博物馆',['上海革命历史博物馆','上海历史博物馆']),child('planning','上海城市规划展示馆',['规划馆'],[31.23337,121.47088],'https://mapcarta.com/W39763847'),child('nanjing','南京路步行街',['南京东路步行街']),child('park-hotel','国际饭店',['上海国际饭店']) ]},
 {id:'lujiazui',name:'陆家嘴景区',short:'陆家嘴',area:'浦东新区',summary:'现代金融中心 · 上海城市名片',latlng:[31.24194,121.49517],source:'https://mapcarta.com/24996676',image:'lujiazui',children:[
 child('pearl','东方明珠广播电视塔',['东方明珠','东方明珠塔'],[31.24194,121.49517],'https://mapcarta.com/24996676'),child('jinmao','金茂大厦',['金茂']),child('tower','上海中心大厦',['上海中心'],[31.23562,121.50127],'https://mapcarta.com/W165792123'),child('riverside','陆家嘴滨江大道',['滨江大道']) ]},
 {id:'yuyuan',name:'豫园景区',short:'豫园',area:'黄浦区',summary:'江南园林典范 · 海派文化融合',latlng:[31.228924,121.487754],source:'https://mapcarta.com/W40036584',image:'yuyuan',children:[
 child('sansui','三穗堂'),child('rockery','大假山'),child('corridor','游廊'),child('wanhua','万花楼'),child('dianchun','点春堂'),child('jade','玉玲珑'),child('jingguan','静观厅'),child('city-god','上海城隍庙',['城隍庙'],[31.227876,121.488171],'https://mapcarta.com/W40036659') ]},
 {id:'longhua',name:'龙华景区',short:'龙华',area:'徐汇区',summary:'千年古刹 · 上海历史文化名片',latlng:[31.17707,121.447101],source:'https://mapcarta.com/W404694432',image:'longhua',children:[
 child('pagoda','龙华塔',[],[31.17562,121.44735],'https://mapcarta.com/W47011877'),child('temple','龙华寺',[],[31.17707,121.447101],'https://mapcarta.com/W404694432'),child('martyrs','龙华烈士陵园',[],[31.1775,121.44504],'https://mapcarta.com/W47011871') ]}
];
const topic=(id,name,summary,latlng=null,aliases=[],source=null,children=[])=>({id,name,summary,latlng,aliases,source,children,kind:'knowledge'});
export const knowledge=[
 topic('city','上海城市综合知识','城市定位、地理环境、历史沿革与城市文化'),
 topic('congress','中共一大、二大、四大纪念馆','上海红色文化与党的创建历程',null,['中共一大纪念馆','中共二大纪念馆','中共四大纪念馆']),
 topic('xintiandi','上海新天地','石库门建筑与城市更新',[31.221827,121.470357],['新天地'],'https://mapcarta.com/N11135920722'),
 topic('natural','上海自然博物馆','自然科学与城市公共文化空间',[31.236882,121.458012],['自然博物馆'],'https://mapcarta.com/W425762388'),
 topic('wildlife','上海野生动物园','野生动物保护与文旅资源'),
 topic('resort','上海国际旅游度假区','主题度假、文化旅游与休闲体验',null,['迪士尼','上海迪士尼']),
 topic('sheshan','佘山国家旅游度假区','山林景观与郊区休闲旅游',null,['佘山']),
 topic('zhujiajiao','朱家角古镇','江南水乡与古镇文化',[31.112,121.056],['朱家角','珠溪'],'https://liveshanghai.com/en/places/topic-water-towns/'),
 topic('guangfulin','广富林文化遗址','上海历史与考古文化',null,['广富林']),
 topic('xujiahui','徐家汇源','近代文化、宗教建筑与城市记忆',[31.19337,121.43258],['徐家汇天主堂','徐家汇天主教堂','光启公园'],'https://mapcarta.com/N11224212192'),
 topic('rivers','一江一河','黄浦江旅游与苏州河旅游',null,['黄浦江旅游','苏州河旅游','苏州河']),
 topic('architecture','建筑可阅读','在历史建筑中阅读城市记忆',null,['上海宋庆龄故居','周公馆'],null,[
  child('wukang','武康大楼',['诺曼底公寓'],[31.206273,121.433701],'https://mapcarta.com/fr/W293434151'),child('soong','上海宋庆龄故居',['宋庆龄故居']),child('zhou','周公馆')]),
 topic('heritage','上海国家级非物质文化遗产','豫园灯会、沪剧、南翔小笼馒头等',null,['非遗','沪剧','豫园灯会','南翔小笼馒头']),
 topic('expo','中国国际进口博览会','开放合作与会展旅游',null,['进博会','国家会展中心']),
 topic('xisha','西沙明珠湖','湿地生态与崇明旅游',null,['西沙','明珠湖'])
];

export function searchScenes(query){
 const q=String(query).trim().toLocaleLowerCase();if(!q)return [];
 const found=[];
 for(const parent of [...regions,...knowledge]){
  if([parent.name,parent.short,...(parent.aliases||[])].filter(Boolean).some(s=>s.toLocaleLowerCase().includes(q)))found.push({...parent,parentId:null,type:parent.kind||'region'});
  for(const c of parent.children||[])if([c.name,...c.aliases].some(s=>s.toLocaleLowerCase().includes(q)))found.push({...c,parentId:parent.id,parentName:parent.name,type:'child'});
 }
 return found;
}
export function findScene(id){
 for(const p of [...regions,...knowledge]){if(p.id===id)return {...p,type:p.kind||'region'};for(const c of p.children||[])if(c.id===id)return {...c,type:'child',parentId:p.id,parentName:p.name};}
 return null;
}
