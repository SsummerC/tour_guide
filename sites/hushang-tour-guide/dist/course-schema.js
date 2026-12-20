const slug=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const size=x=>Array.isArray(x)&&x.length===2&&x.every(n=>Number.isInteger(n)&&n>0);
const box=x=>Array.isArray(x)&&x.length===4&&x.every(Number.isFinite)&&x[0]>=0&&x[1]>=0&&x[2]>0&&x[3]>0&&x[0]+x[2]<=100.00001&&x[1]+x[3]<=100.00001;
const asset=x=>nonempty(x)&&/^\.\/assets\/[a-zA-Z0-9_./-]+$/.test(x)&&!x.split('/').includes('..');
const media=x=>asset(x)||(/^\.\/media\/[a-zA-Z0-9_.-]+$/.test(x||''))||(()=>{try{return new URL(x).protocol==='https:';}catch{return false;}})();
const validPolygon=x=>typeof x==='string'&&x.trim().split(/\s+/).length>=3&&x.trim().split(/\s+/).every(p=>{const pair=p.split(',');return pair.length===2&&pair.every(n=>n!==''&&Number.isFinite(Number(n))&&Number(n)>=0&&Number(n)<=100);});
function requireIt(test,field,message){if(!test)throw Error(field+'：'+message);}
const requiredText=(v,key)=>requireIt(nonempty(v),key,'必须提供非空文字');
export function validateCourse(c){
 requireIt(c&&typeof c==='object','景区','必须是对象');
 requireIt(slug.test(c.id||'')&&c.id!=='longhua','id','使用小写英文、数字或连字符，longhua 已保留');
 requiredText(c.name,'name');requiredText(c.introduction,'introduction');
 requireIt(asset(c.map),'map','必须是 ./assets/ 下的图片');requireIt(size(c.mapSize),'mapSize','需要原图宽、高（像素）');
 requireIt(c.cover&&asset(c.cover.src),'cover.src','需要景区实景图片');
 requireIt(Array.isArray(c.narration)&&c.narration.length>0,'narration','需要完整讲解词');
 for(const [i,n] of c.narration.entries()){requiredText(n.title,'narration.'+i+'.title');requiredText(n.text,'narration.'+i+'.text');}
 if(c.video){requiredText(c.video.title,'video.title');requireIt(media(c.video.src),'video.src','需要站点媒体地址、已托管 HTTPS 视频或本地 MP4');if(c.video.poster)requireIt(asset(c.video.poster),'video.poster','需要本地图像地址');}
 requireIt(Array.isArray(c.spots)&&c.spots.length>0,'spots','至少包含一个景点');const spotIds=new Set();
 for(const spot of c.spots){
  const at='spots.'+spot.id;requireIt(slug.test(spot.id||'')&&!spotIds.has(spot.id),at,'景点 id 必须唯一且为英文 slug');spotIds.add(spot.id);requiredText(spot.name,at+'.name');requireIt(box(spot.mapBox)||validPolygon(spot.mapPolygon),at+'.mapBox','需要地图标注区域（百分比矩形或多边形）');
  requireIt(Array.isArray(spot.lessons)&&spot.lessons.length>0&&spot.lessons[0].id==='overview',at+'.lessons','首项必须为 overview');const ids=new Set();
  for(const l of spot.lessons){const p=at+'.lessons.'+l.id;requireIt(slug.test(l.id||'')&&!ids.has(l.id),p,'考点 id 必须唯一');ids.add(l.id);
   requiredText(l.title,p+'.title');requiredText(l.summary,p+'.summary');requireIt(asset(l.image),p+'.image','需要图片路径');requireIt(size(l.imageSize),p+'.imageSize','需要原图宽、高');
   requireIt(Array.isArray(l.cards)&&l.cards.length>=1&&l.cards.length<=4,p+'.cards','核心考点应为 1—4 个');for(const [i,k] of l.cards.entries()){requiredText(k.title,p+'.cards.'+i+'.title');requireIt(nonempty(k.text)||(Array.isArray(k.rows)&&k.rows.length>0&&k.rows.every(r=>Array.isArray(r)&&r.length===2&&r.every(nonempty))),p+'.cards.'+i,'需要考点文字或表格行');}
   if(l.id==='overview')requiredText(l.example,p+'.example');else requireIt(!l.example&&!l.showExample&&!l.hotspots,p,'详情页不允许示例讲解或可点击标注');
  }
  const hotspots=spot.hotspots||[];requireIt(Array.isArray(hotspots),at+'.hotspots','需要热点数组');const targets=new Set();
  for(const h of hotspots){requiredText(h.label,at+'.hotspots.label');requireIt(h.target!=='overview'&&ids.has(h.target)&&!targets.has(h.target),at+'.hotspots.target','每个标注必须对应唯一详情页');targets.add(h.target);requireIt(box(h.box),at+'.hotspots.box','矩形范围必须在原图 0—100% 内');}
  for(const id of ids)if(id!=='overview')requireIt(targets.has(id),at+'.hotspots','每个详情页必须有全景标注');
 }
 return c;
}
export const courseHref=c=>'#learn/'+c.id;
export function explorerConfig(c){return {...c,hotspots:c.spots.map(s=>({id:s.id,label:s.name,box:s.mapBox,polygon:s.mapPolygon,href:courseHref(c)+'/'+s.id}))};}
export function matchCourseRoute(hash,courses){
 const parts=hash.replace(/^#/,'').split('/');if(parts[0]!=='learn'||parts.length>4)return null;
 const course=courses.find(c=>c.id===parts[1]);if(!course)return null;
 if(!parts[2])return {course,spot:null,lesson:null};
 const spot=course.spots.find(s=>s.id===parts[2]);if(!spot)return null;
 const lesson=spot.lessons.find(l=>l.id===(parts[3]||'overview'));return lesson?{course,spot,lesson}:null;
}
