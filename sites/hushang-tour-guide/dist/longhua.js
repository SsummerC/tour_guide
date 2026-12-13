import {narration,stops} from './longhua-data.js?v=8';
import {overview,routeHighlights} from './longhua-overview.js?v=9';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=name=>`./assets/longhua-course/${name}.webp`;
let current=null,zoom=1,speaking=false,root,detail;
function stopAudio(){if('speechSynthesis'in window)window.speechSynthesis.cancel();speaking=false;root?.querySelectorAll('[data-route-section]').forEach(row=>row.classList.remove('is-speaking'));const b=root?.querySelector('[data-narrate]');if(b){b.textContent='▷ 自动讲解';b.setAttribute('aria-pressed','false');}}
export function showLonghua(){
 root=document.querySelector('#longhua-view');
 if(!root.dataset.ready){
 root.innerHTML=`<div class="lh-banner"><div class="content"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>龙华寺</span></nav><div class="lh-heading"><div><h1>龙华寺</h1><span>徐汇区 · 千年古刹</span></div><div class="lh-mode"><button data-narrate aria-pressed="false">▷ 自动讲解</button><span>自由探索</span></div></div></div></div><div class="content lh-workspace"><section class="lh-panorama-panel" aria-label="龙华寺全景探索"><div class="lh-scroll"><div class="lh-canvas"><img src="${asset('panorama')}" alt="龙华寺学习全景示意图，沿中轴线由山门至天王殿、大雄宝殿、三圣宝殿与藏经楼"><div class="lh-hotspots">${stops.filter(s=>s.x).map(s=>`<button data-stop="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="探索${s.name}" title="${s.name}"><span>${s.name}</span></button>`).join('')}</div></div></div><div class="lh-map-tools"><button data-zoom="reset">◎ 重置视角</button><button data-zoom="in">＋ 放大</button><button data-zoom="out">− 缩小</button><label><input type="checkbox" data-labels checked>考点图层</label></div><p class="lh-map-note">全景为原型示意 · 非实地方位导航</p></section><aside class="lh-study lh-overview" aria-label="龙华寺整体介绍与讲解路线"><div class="lh-overview-heading"><h2>龙华寺</h2><span>${esc(overview.tagline)}</span></div><section class="lh-introduction"><h3><span aria-hidden="true">▤</span> 整体介绍</h3><p>${esc(overview.introduction)}</p></section><section class="lh-route"><h3><span aria-hidden="true">⚑</span> 讲解路线与重点 <small>（总时长约5分钟）</small></h3><ol>${routeHighlights.map((r,i)=>`<li data-route-section="${r.id}"><div class="lh-route-title"><span class="lh-route-number">${i+1}</span><h4>${r.title}<small>（${r.duration}）</small></h4></div><p>${esc(r.summary)}</p></li>`).join('')}</ol></section></aside></div><div class="content lh-footer"><p id="lh-audio-status" role="status">全景与右侧路线用于整体学习。</p><button data-full-notes>▤ 查看完整考点</button></div>`;
 detail=document.createElement('dialog');detail.className='lh-dialog';detail.setAttribute('aria-labelledby','lh-dialog-title');document.body.append(detail);
 detail.addEventListener('click',e=>{if(e.target.closest('[data-lh-close]'))detail.close();});
 root.addEventListener('click',e=>{
 const stop=e.target.closest('[data-stop]');if(stop){stopAudio();choose(stop.dataset.stop);}
 const z=e.target.closest('[data-zoom]')?.dataset.zoom;if(z){zoom=z==='reset'?1:Math.max(1,Math.min(2.4,zoom+(z==='in'?.25:-.25)));root.querySelector('.lh-canvas').style.width=`${zoom*100}%`;if(z==='reset')root.querySelector('.lh-scroll').scrollTo(0,0);}
 if(e.target.closest('[data-full-notes]'))fullNotes();
 if(e.target.closest('[data-narrate]'))narrate();
 });
 root.querySelector('[data-labels]').onchange=e=>root.querySelector('.lh-hotspots').hidden=!e.target.checked;
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#longhua')){stopAudio();detail.close();}});
 root.dataset.ready='true';
 }
 const target=location.hash.split('/')[1];if(target==='tianwang')current='tianwang';
 if(current)choose(current);
}
function choose(id){
 const selected=stops.find(s=>s.id===id);if(!selected)return;current=id;
 root.querySelectorAll('[data-stop]').forEach(b=>{b.classList.toggle('selected',b.dataset.stop===id);b.setAttribute('aria-pressed',String(b.dataset.stop===id));});
 root.querySelector('#lh-audio-status').textContent=`已选中${selected.name}，右侧展示龙华寺整体介绍与讲解路线。`;
}
function fullNotes(){
 stopAudio();detail.innerHTML=`<button data-lh-close aria-label="关闭完整考点">×</button><p class="lh-eyebrow">龙华寺 · 用户整理讲解示例稿</p><h2 id="lh-dialog-title">完整考点与示例回答</h2><p>按你提供的五段讲解整理，保留全部正文。</p><nav class="lh-note-nav" aria-label="讲解段落">${narration.map(n=>`<a href="#lh-note-${n.id}">${n.title}</a>`).join('')}</nav>${narration.map(n=>`<section id="lh-note-${n.id}"><h3>${n.title}<small>${n.duration}</small></h3>${n.text.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}</section>`).join('')}`;
 // Keep in-page note navigation inside the modal; avoid changing the application route.
 detail.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();detail.querySelector(a.getAttribute('href')).scrollIntoView({block:'start'});});detail.showModal();detail.scrollTop=0;
}
function narrate(){
 if(speaking){stopAudio();return;}
 const status=root.querySelector('#lh-audio-status');if(!('speechSynthesis'in window)){status.textContent='当前浏览器不支持语音朗读，请使用“查看完整考点”阅读。';return;}
 speaking=true;const button=root.querySelector('[data-narrate]');button.textContent='■ 停止讲解';button.setAttribute('aria-pressed','true');
 const chunks=narration.flatMap(n=>n.text.split('\n\n').map(text=>({text,section:n.id})));let i=0;
 function next(){if(!speaking)return;if(i===chunks.length){stopAudio();status.textContent='讲解结束，可继续自由探索。';return;}const chunk=chunks[i++];const target=stops.find(s=>s.section===chunk.section);if(target)choose(target.id);root.querySelectorAll('[data-route-section]').forEach(row=>row.classList.toggle('is-speaking',row.dataset.routeSection===chunk.section));status.textContent='正在使用浏览器语音朗读完整示例稿，可随时停止。';const u=new SpeechSynthesisUtterance(chunk.text);u.lang='zh-CN';u.rate=.95;u.onend=next;u.onerror=()=>{stopAudio();status.textContent='语音暂时无法播放，请阅读完整考点。';};window.speechSynthesis.speak(u);}
 window.speechSynthesis.cancel();next();
}
