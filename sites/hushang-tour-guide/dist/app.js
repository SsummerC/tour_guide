import {showCangjinglou} from './cangjinglou.js?v=29';
import {showZhonggulou} from './zhonggulou.js?v=28';
import {showLuohantang} from './luohantang.js?v=27';
import {showGuanyintang} from './guanyintang.js?v=25';
import {showSansheng} from './sansheng.js?v=24';
import {showDaxiong} from './daxiong.js?v=23';
import {showTower} from './tower.js?v=22';
import {showMilet,leaveMilet} from './milet.js?v=34';
import {showGate} from './gate.js?v=20';
import {showTianwang} from './tianwang.js?v=14';
import {showLonghua,leaveLonghua} from './longhua.js?v=38';
import {matchGeneratedRoute,showGenerated,leaveGenerated} from './generated-course-router.js?v=34';
import {openAccount} from './account.js?v=7';
import {categories,publicUpdates,latestAnnouncement} from './domain.js';
import {showCourseMap} from './course-map.js?v=34';
const paths={bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 8 0 0 1 16 0v2Z',map:'M9 4 3 7v14l6-3 6 3 6-3V4l-6 3-6-3Z M9 4v14 M15 7v14',mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0Z M5 10v2a7 7 0 0 0 14 0v-2 M12 19v3 M8 22h8',clipboard:'M9 4H5v18h14V4h-4 M9 2h6v4H9Z M8 11l2 2 4-4 M8 18h7',notebook:'M6 3h14v19H4V5h2 M8 1v5 M12 1v5 M16 1v5 M8 11h8 M8 16h6',camera:'M3 5h14v10H3Z M17 8l5-3v10l-5-3 M10 15v7 M6 22l4-7 4 7',pin:'M18 8c0 5-6 10-6 10S6 13 6 8a6 6 0 1 1 12 0Z M12 6v4 M10 8h4 M5 17l-2 5h18l-2-5',chart:'M3 15h3v7H3Z M10 10h3v12h-3Z M17 3h3v19h-3Z',star:'m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 5v7l5 3',book:'M12 5C8 2 5 2 2 4v16c3-2 6-2 10 1 4-3 7-3 10-1V4c-3-2-6-2-10 1Z M12 5v16',help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 8a3 3 0 1 1 4 3c-1 0-1 1-1 3 M12 18h.01',play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M10 8l6 4-6 4Z',award:'M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M8 14l-2 8 6-3 6 3-2-8 M12 5l1 2 2 1-2 1-1 3-1-3-2-1 2-1Z',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M16 8l-3 5-5 3 3-5Z'};
Object.assign(paths,{megaphone:'M3 10v5h4l11 5V5L7 10H3Z M7 15l2 6h3l-2-5 M21 9v7',calendar:'M3 5h18v17H3Z M3 10h18 M7 2v5 M17 2v5 M7 14h3 M14 14h3 M7 18h3',document:'M5 2h10l4 4v16H5Z M14 2v5h5 M8 11h8 M8 15h8 M8 19h5',box:'M3 6l9-4 9 4v12l-9 4-9-4Z M3 6l9 5 9-5 M12 11v11'});
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]||paths.compass}"/></svg>`;
function icons(){document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}icons();
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const date=s=>new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(s));
let data={updates:[],recommendations:[]},loadFailed=false,filter='全部',selected=null,mobileDetail=false,timelineScroll=0;
const categoryIcon={'全部':'compass','资料更新':'document','功能上线':'box','考试资讯':'calendar','平台通知':'megaphone'};
const dialog=document.querySelector('dialog');
function moduleMessage(name){document.querySelector('#dialog-title').textContent=name;document.querySelector('#dialog-content').innerHTML=name==='使用指南'?'<p>欢迎来到沪上导游，让我们一步步开启备考。</p><ol><li>课程讲解：按景点与路线学习上海故事。</li><li>题目练习：分类作答，练习口语表达。</li><li>全真模拟：按考试流程完成限时演练。</li><li>学习中心：回顾记录与学习进度。</li></ol><p>上海景点地图和平台更新中心已开放。个人账户与学习进度已开放。全真模拟体验版已开放，题库和评分服务仍在建设中。</p>':`<p>${escape(name)}暂未开放。相关模块发布后，这里将直接进入对应功能。</p><p>你可以先阅读使用指南，或通过顶部铃铛查看平台更新。</p>`;dialog.showModal();}
document.addEventListener('click',e=>{const module=e.target.closest('[data-module]');if(module){if(['个人账户','学习中心','学习记录','练习记录','模拟记录','模拟报告'].includes(module.dataset.module))openAccount();else if(module.dataset.module==='全真模拟')location.href='./mock-exam.html';else if(module.dataset.module==='课程讲解')location.hash='map';else moduleMessage(module.dataset.module);}const action=e.target.closest('[data-action]')?.dataset.action;if(action==='guide')moduleMessage('使用指南');if(action==='home')location.hash='home';if(action==='retry')load();if(action==='back-list'){mobileDetail=false;renderUpdates();document.querySelector('#updates-timeline [aria-pressed="true"]')?.focus();}if(e.target.closest('.close,.close-dialog'))dialog.close();});
document.querySelector('.account a[href="#updates"]').addEventListener('click',()=>{filter='全部';selected=null;mobileDetail=false;timelineScroll=0;if(location.hash==='#updates')renderUpdates();});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
function renderAnnouncement(){
  const el=document.querySelector('#announcement');
  const latest=latestAnnouncement(data.updates);
  el.hidden=!latest||loadFailed;
  if(!latest||loadFailed)return;
  el.innerHTML=`<div class="notice-inner"><span class="notice-label">${icon('megaphone')}<strong>平台公告</strong></span><span class="notice-type">${escape(latest.type)}</span><button class="announcement-title" title="${escape(latest.title)}">${escape(latest.title)}</button><time datetime="${escape(latest.publishedAt)}">${date(latest.publishedAt).split(' ')[0]}</time><a class="notice-all" href="#updates">查看全部 <span aria-hidden="true">›</span></a></div>`;
  el.querySelector('button').onclick=()=>{selected=latest.id;filter='全部';mobileDetail=true;location.hash='updates';};
  el.querySelector('a').onclick=()=>{filter='全部';mobileDetail=false;};
}

function renderUpdates(){
  const items=publicUpdates(data.updates).filter(x=>filter==='全部'||x.type===filter);
  if(!items.some(x=>x.id===selected))selected=items[0]?.id??null;
  const frame=document.querySelector('#updates-frame');
  frame.classList.toggle('detail-open',mobileDetail&&items.length>0);
  const filters=document.querySelector('#update-filters');
  filters.innerHTML=categories.map(c=>`<button data-filter="${c}" class="${c===filter?'selected':''}" aria-pressed="${c===filter}">${c==='全部'?'':icon(categoryIcon[c])}<span>${c}</span></button>`).join('');
  filters.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    filter=b.dataset.filter;mobileDetail=false;timelineScroll=0;renderUpdates();
    [...filters.querySelectorAll('button')].find(x=>x.dataset.filter===filter)?.focus();
  });
  const timeline=document.querySelector('#updates-timeline');
  const container=document.querySelector('#updates-content');
  timeline.innerHTML='';
  if(loadFailed){
    timeline.innerHTML='<p class="timeline-empty">公告列表暂时不可用</p>';
    container.innerHTML=`<div class="updates-empty">${icon('help')}<h2>更新加载失败</h2><p>请检查网络后重试，首页其他功能仍可使用。</p><button class="primary" data-action="retry">重新加载</button></div>`;
    return;
  }
  if(!items.length){
    timeline.innerHTML='<p class="timeline-empty">该分类暂无更新</p>';
    container.innerHTML=`<div class="updates-empty">${icon('bell')}<h2>暂无更新</h2><p>${filter==='全部'?'平台发布新内容后，会在这里与你见面。':'该分类暂时没有公开更新，请选择其他分类。'}</p></div>`;
    return;
  }
  const current=items.find(x=>x.id===selected);
  let month='';
  timeline.innerHTML=items.map(x=>{
    const m=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'long'}).format(new Date(x.publishedAt));
    const group=m!==month?`<h3 class="timeline-month"><span>${m}</span></h3>`:'';month=m;
    return `${group}<button data-id="${escape(x.id)}" class="timeline-item ${x.id===selected?'selected':''}" aria-pressed="${x.id===selected}"><span class="tag">${icon(categoryIcon[x.type])}${escape(x.type)}</span><h4>${escape(x.title)}</h4><p>${escape(x.summary)}</p><time datetime="${escape(x.publishedAt)}">${date(x.publishedAt)}</time><span class="item-chevron" aria-hidden="true">›</span></button>`;
  }).join('');
  const launch=current.plannedLaunch&&/^\d{4}-\d{2}-\d{2}$/.test(current.plannedLaunch)?`<div class="launch-date"><span class="launch-icon">${icon('calendar')}</span><div><span>计划上线日期</span><strong>${escape(current.plannedLaunch.replaceAll('-','.'))}</strong></div><span class="launch-status">筹备中</span></div>`:'';
  const body=String(current.body||'').split(/\n+/).filter(Boolean).map(p=>`<p>${escape(p)}</p>`).join('');
  container.innerHTML=`<article class="update-detail"><button class="text-button mobile-back" data-action="back-list">‹ 返回列表</button><header class="update-detail-heading"><span class="tag">${icon(categoryIcon[current.type])}${escape(current.type)}</span><h2 tabindex="-1">${escape(current.title)}</h2><time datetime="${escape(current.publishedAt)}">${icon('clock')}发布时间：${date(current.publishedAt)}</time></header>${launch}<section class="detail-section"><h3>${icon('document')}更新内容</h3><div class="update-body">${body}</div></section>${current.module?`<section class="detail-section"><h3>${icon('box')}涉及模块</h3><p>${escape(current.module)}</p></section>`:''}${current.scope?`<section class="detail-section"><h3>${icon('user')}适用范围</h3><p>${escape(current.scope)}</p></section>`:''}</article>`;
  timeline.scrollTop=timelineScroll;
  timeline.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{
    timelineScroll=timeline.scrollTop;selected=b.dataset.id;mobileDetail=true;renderUpdates();
    if(matchMedia('(max-width: 760px)').matches)container.querySelector('h2').focus({preventScroll:true});
  });
}
function route(){
 const generated=matchGeneratedRoute(location.hash);leaveGenerated();
 const updates=location.hash==='#updates',king=location.hash.startsWith('#longhua/tianwang'),gate=location.hash.startsWith('#longhua/gate'),milet=location.hash.startsWith('#longhua/milet'),tower=location.hash.startsWith('#longhua/tower'),cangjinglou=location.hash.startsWith('#longhua/cangjinglou'),zhonggulou=location.hash.startsWith('#longhua/zhonggulou'),luohantang=location.hash.startsWith('#longhua/luohantang'),guanyintang=location.hash.startsWith('#longhua/guanyintang'),sansheng=location.hash.startsWith('#longhua/sansheng'),daxiong=location.hash.startsWith('#longhua/daxiong'),longhua=location.hash.startsWith('#longhua')&&!king&&!gate&&!milet&&!tower&&!daxiong&&!sansheng&&!guanyintang&&!luohantang&&!zhonggulou&&!cangjinglou,course=location.hash==='#map';
 if(!longhua)leaveLonghua();if(!milet)leaveMilet();
 document.querySelector('#generated-explorer-view').hidden=true;document.querySelector('#generated-knowledge-view').hidden=true;
 document.querySelector('#home-view').hidden=!!generated||updates||course||longhua||king||gate||milet||tower||daxiong||sansheng||guanyintang||luohantang||zhonggulou||cangjinglou;
 document.querySelector('#updates-view').hidden=!updates;
 document.querySelector('#course-view').hidden=!course;
 document.querySelector('#longhua-view').hidden=!longhua;
 document.querySelector('#tianwang-view').hidden=!king;
 document.querySelector('#gate-view').hidden=!gate;
 document.querySelector('#milet-view').hidden=!milet;
 document.querySelector('#tower-view').hidden=!tower;
 document.querySelector('#daxiong-view').hidden=!daxiong;
 document.querySelector('#sansheng-view').hidden=!sansheng;
 document.querySelector('#guanyintang-view').hidden=!guanyintang;
 document.querySelector('#luohantang-view').hidden=!luohantang;
 document.querySelector('#zhonggulou-view').hidden=!zhonggulou;
 document.querySelector('#cangjinglou-view').hidden=!cangjinglou;
 document.title=`沪上导游 · ${generated?(generated.spot?generated.course.name+' · '+generated.spot.name:generated.course.name+' · 自由探索'):updates?'平台更新中心':cangjinglou?'龙华寺 · 藏经楼':zhonggulou?'龙华寺 · 钟鼓楼':luohantang?'龙华寺 · 罗汉堂':guanyintang?'龙华寺 · 观音堂':sansheng?'龙华寺 · 三圣殿':daxiong?'龙华寺 · 大雄宝殿':tower?'龙华寺 · 龙华塔':milet?'龙华寺 · 弥勒殿':gate?'龙华寺 · 山门':king?'龙华寺 · 天王殿':longhua?'龙华寺 · 自由探索':course?'上海景点地图':'首页'}`;
 document.querySelectorAll('nav a').forEach(a=>{const current=a.getAttribute('href')===(generated||course||longhua||king||gate||milet||tower||daxiong||sansheng||guanyintang||luohantang||zhonggulou||cangjinglou?'#map':updates?'#updates':'#home');a.classList.toggle('active',current);if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(generated)showGenerated(generated);if(updates)renderUpdates();if(course)showCourseMap();if(longhua)showLonghua();if(king)showTianwang();if(gate)showGate();if(milet)showMilet();if(tower)showTower();if(daxiong)showDaxiong();if(sansheng)showSansheng();if(guanyintang)showGuanyintang();if(luohantang)showLuohantang();if(zhonggulou)showZhonggulou();if(cangjinglou)showCangjinglou();
}
async function load(){loadFailed=false;try{const r=await fetch('./data.json',{cache:'no-store'});if(!r.ok)throw Error();const value=await r.json();if(!Array.isArray(value.updates)||!Array.isArray(value.recommendations))throw Error();data=value;}catch{data={updates:[],recommendations:[]};loadFailed=true;}renderAnnouncement();route();}
window.addEventListener('hashchange',()=>{route();window.scrollTo({top:0});});route();load();
