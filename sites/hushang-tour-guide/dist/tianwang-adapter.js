import {figures,hallReference,hallFramework} from './tianwang-data.js';
export function toKnowledgeLesson(figure){
 if(!figure)return {id:'overview',numberCorrections:[{x:125,y:207,value:5},{x:262,y:166,value:6}],title:'天王殿全景',category:'龙华寺 · 第二进殿堂',image:'./assets/tianwang/overview.webp',summary:hallFramework.map(f=>f.text).join(''),cards:[{title:'建筑时代',icon:'name',text:'明末建筑'},{title:'屋顶形制',icon:'form',text:'单檐歇山式'},{title:'文化寓意',icon:'symbol',text:'风调雨顺'},...hallFramework.map(f=>({title:f.title,text:f.text,icon:'book'}))],example:hallReference};
 const f=figure;
 return {id:f.id,title:f.name,category:f.badge,image:`./assets/tianwang/${f.id}.webp`,summary:f.culture.split('。')[0]+'。',cards:[{title:'位置',icon:'location',text:f.position},{title:'名号',icon:'name',text:f.formalName},{title:'形象特征',icon:'form',text:f.appearance},{title:f.attributeLabel==='姿态法器'?'姿态与法器':f.attributeLabel,icon:'tool',text:f.attribute},{title:'象征寓意',icon:'symbol',text:f.symbol,fullWidth:true},...(f.customs?[{title:'金刚杵姿态与“免单”习俗（民间说法）',icon:'book',rows:f.customs,fullWidth:true}]:[])],example:f.culture};
}
export const hallViews=[{id:'overview',label:'天王殿全景',href:'#longhua/tianwang'},...figures.map(f=>({id:f.id,label:f.name,href:`#longhua/tianwang/${f.id}`}))];
