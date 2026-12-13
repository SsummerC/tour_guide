import {narration,stops,kingImages} from './longhua-data.js?v=8';
import {overview,routeHighlights} from './longhua-overview.js?v=9';
import {mapPolygons,routeKeywords,overviewLead} from './longhua-ui-data.js?v=11';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=n=>`./assets/longhua-course/${n}.webp`;
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${({plus:'M12 5v14M5 12h14',minus:'M5 12h14',reset:'M3 10a9 9 0 1 1 2 8M3 3v7h7',layers:'m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5M3 18l9 5 9-5',home:'m3 11 9-8 9 8M5 10v11h14V10',play:'m8 4 12 8-12 8Z'})[n]||''}"/></svg>`;
let root,dialog,view='overview',selected=null,photo=0,zoom=1,lastRoute=null,ignoreClickUntil=0;
function sync(){
 root.dataset.state=view;
 root.querySelectorAll('[data-stop]').forEach(b=>{const active=b.dataset.stop===selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
 root.querySelector('[data-clear-selection]').hidden=view==='overview';
}
export function showLonghua(){
 root=document.querySelector('#longhua-view');document.body.classList.add('lh-page');
 if(!root.dataset.ready){
 root.innerHTML=`<div class="lh-banner"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>龙华寺 · 自由探索</span></nav><div class="lh-heading"><div><h1>龙华寺</h1><p>上海 · 徐汇区 <span>千年古刹 · 弥勒道场</span></p></div><span class="lh-free-label">自由探索</span></div></div><div class="lh-workspace"><section class="lh-map" aria-label="龙华寺全景探索"><div class="lh-viewport" tabindex="0" aria-label="全景地图，放大后可滚动查看"><div class="lh-canvas"><img draggable="false" src="${asset('panorama')}" alt="原有龙华寺全景插画，建筑位置为学习示意"><svg class="lh-hotspots" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="建筑透明热点">${stops.filter(s=>mapPolygons[s.id]).map(s=>`<polygon data-stop="${s.id}" points="${mapPolygons[s.id]}" role="button" tabindex="0" aria-label="探索${s.name}" aria-pressed="false"><title>${s.name}</title></polygon>`).join('')}</svg></div></div><div class="lh-map-tools" role="group" aria-label="地图工具"><button data-map="reset" aria-label="重置视角" title="重置视角">${icon('reset')}</button><button data-map="in" aria-label="放大地图" title="放大地图">${icon('plus')}</button><button data-map="out" aria-label="缩小地图" title="缩小地图">${icon('minus')}</button><button data-map="layers" aria-pressed="true" aria-label="切换考点图层" title="考点图层">${icon('layers')}</button></div><div class="lh-map-note">全景插画仅为学习示意，非入园导航。</div></section><aside class="lh-info" aria-label="景区学习信息"><div class="lh-info-scroll" id="lh-info-content"></div><div class="lh-info-actions"><button data-clear-selection hidden>返回景区概览</button><button data-full-notes>查看完整讲解词</button></div></aside></div><p class="lh-sr" id="lh-status" role="status"></p>`;
 dialog=document.createElement('dialog');dialog.className='lh-dialog';dialog.setAttribute('aria-labelledby','lh-dialog-title');document.body.append(dialog);
 dialog.addEventListener('click',e=>{if(e.target.closest('[data-close]'))dialog.close();});
 root.addEventListener('click',e=>{
  if(performance.now()<ignoreClickUntil){e.preventDefault();return;}
  const b=e.target.closest('button,[data-stop]');if(!b)return;
  if(b.dataset.stop)selectBuilding(b.dataset.stop);
  if(b.hasAttribute('data-overview')||b.hasAttribute('data-clear-selection')){view='overview';selected=null;render();}
  if(b.dataset.map)mapAction(b);
  if(b.hasAttribute('data-full-notes'))fullNotes();
  if(b.dataset.photo!==undefined){photo=Number(b.dataset.photo);render();}
  if(b.hasAttribute('data-practice'))practice();

 });
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#longhua')){dialog.close();document.body.classList.remove('lh-page');lastRoute=null;}});
 root.addEventListener('keydown',e=>{const p=e.target.closest('[data-stop]');if(p&&['Enter',' '].includes(e.key)){e.preventDefault();selectBuilding(p.dataset.stop);}if(e.key==='Escape'&&selected){view='overview';selected=null;render();}});
 const viewport=root.querySelector('.lh-viewport');let drag=null;
 viewport.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,id:e.pointerId,moved:false};});
 viewport.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>5){drag.moved=true;viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');}if(drag.moved){viewport.scrollLeft=drag.left-dx;viewport.scrollTop=drag.top-dy;}});
 const endDrag=()=>{if(drag?.moved)ignoreClickUntil=performance.now()+250;drag=null;viewport.classList.remove('is-dragging');};
 viewport.addEventListener('pointerup',endDrag);viewport.addEventListener('pointercancel',endDrag);viewport.addEventListener('lostpointercapture',endDrag);
 viewport.addEventListener('click',e=>{if(performance.now()<ignoreClickUntil||e.target.closest('[data-stop]'))return;if(selected){selected=null;view='overview';render();}});
 root.dataset.ready='true';
 }
 if(lastRoute!==location.hash){view='overview';selected=null;photo=0;lastRoute=location.hash;if(location.hash==='#longhua/tianwang'){view='building';selected='tianwang';}}
 render();
}
function routeTimeline(){return `<section class="lh-timeline"><h3>考点导览 <small>推荐学习顺序</small></h3><ol>${routeHighlights.map((r,i)=>`<li><details><summary><span class="lh-step">${i+1}</span><span><strong>${r.title}</strong><small>${routeKeywords[i].join(' · ')}</small></span><time>${r.duration}</time><span class="lh-chevron" aria-hidden="true">⌄</span></summary><div class="lh-expanded"><p>${esc(r.summary)}</p><h4>完整参考讲解</h4>${narration[i].text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div></details></li>`).join('')}</ol></section>`;}
function render(){
 const panel=root.querySelector('#lh-info-content');let html='';
 if(view==='overview')html=`<h2>景区概览</h2><figure class="lh-cover"><img src="${asset('main')}" alt="龙华寺实景"><figcaption>龙华寺实景 · 用户提供素材</figcaption></figure><dl class="lh-facts"><div><dt>历史积淀</dt><dd>1700余年</dd></div><div><dt>相传始建</dt><dd>三国时期</dd></div><div><dt>文化特色</dt><dd>弥勒道场</dd></div></dl><p class="lh-intro">${esc(overviewLead)}</p><div class="lh-tags" aria-label="文化特色"><span>千年古刹</span><span>伽蓝七堂</span><span>龙华晚钟</span></div>${routeTimeline()}`;
 if(view==='building'){
  const s=stops.find(s=>s.id===selected),k=selected==='tianwang'?kingImages[photo]:null;
  const section=narration.find(n=>n.id===s.section),body=selected==='main'?section.text.split('\n\n')[1]:s.summary;
  html=`<button class="lh-back" data-overview>返回景区概览</button><h2>${s.name}</h2><p class="lh-meta">建筑考点 · ${section.title}</p>${s.image?`<figure class="lh-cover lh-building-photo"><img src="${asset(k?.image||s.image)}" alt="${esc(k?.name||s.name)}"/><figcaption>${esc(k?.caption||'用户提供的龙华寺实景素材')}</figcaption></figure>`:''}${k?`<div class="lh-gallery" aria-label="天王殿图片">${kingImages.map((im,i)=>`<button data-photo="${i}" aria-pressed="${i===photo}">${im.name}</button>`).join('')}</div>`:''}<h3>核心考点</h3><div class="lh-tags">${s.thought.map(t=>`<span>${t}</span>`).join('')}</div><h3>回答思路</h3><ol class="lh-thought">${s.thought.map(t=>`<li>${t}</li>`).join('')}</ol><h3>示例回答</h3><p class="lh-copy">${esc(body)}</p>${selected==='milet'?'<p class="lh-meta">弥勒殿实体位置需以最新确认地图为准。</p>':''}<button class="lh-practice" data-practice>开始自主练习</button><p class="lh-meta">讲解内容沿用已录入的用户整理稿。</p>`;
 }
 panel.innerHTML=html;panel.scrollTop=0;sync();
}
function selectBuilding(id){if(id==='tianwang'){location.hash='longhua/tianwang';return;}if(!stops.some(s=>s.id===id))return;if(selected===id){selected=null;view='overview';render();return;}selected=id;photo=0;view='building';render();root.querySelector('#lh-status').textContent=`已选中${stops.find(s=>s.id===id).name}，右侧显示对应考点。`;}
function mapAction(b){
 if(b.dataset.map==='layers'){const visible=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(visible));root.querySelector('.lh-hotspots').classList.toggle('labels-hidden',!visible);return;}
 zoom=b.dataset.map==='reset'?1:Math.max(1,Math.min(2.5,zoom+(b.dataset.map==='in'?.25:-.25)));
 root.querySelector('.lh-canvas').style.setProperty('--zoom',zoom);if(zoom===1)root.querySelector('.lh-viewport').scrollTo(0,0);
}
function fullNotes(){
 dialog.innerHTML=`<button data-close aria-label="关闭完整讲解词">×</button><p class="lh-kicker">龙华寺 · 用户整理稿</p><h2 id="lh-dialog-title">完整讲解词</h2>${narration.map(n=>`<section><h3>${n.title}<small>${n.duration}</small></h3>${n.text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}`;dialog.showModal();dialog.scrollTop=0;
}
function practice(){const s=stops.find(s=>s.id===selected);dialog.innerHTML=`<button data-close aria-label="关闭练习">×</button><h2 id="lh-dialog-title">${s.name} · 自主练习</h2><p>围绕 ${s.thought.join('、')} 组织一段讲解。</p><label for="lh-draft">我的讲解草稿</label><textarea id="lh-draft" rows="8" placeholder="写下你的讲解思路"></textarea><p class="lh-meta">草稿只保留在本次弹窗中，关闭前请自行保存；不提供AI评分，不自动计入账户进度。</p><details><summary>查看参考回答</summary><p>${esc(s.summary)}</p></details>`;dialog.showModal();}
