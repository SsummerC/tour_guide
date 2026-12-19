import {libraryRoute} from './cangjinglou-data.js?v=29';
import {bellDrumRoutes} from './zhonggulou-data.js?v=28';
import {zoomAt,clampPan} from './map-camera.js?v=16';
import {narration,stops,kingImages} from './longhua-data.js?v=8';
import {overview} from './longhua-overview.js?v=9';
import {mapPolygons,overviewLead,extraMapStops} from './longhua-ui-data.js?v=27';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=n=>`./assets/longhua-course/${n}.webp`;
let root,dialog,view='overview',selected=null,photo=0,zoom=1,panX=0,panY=0,lastRoute=null,ignoreClickUntil=0;
function sync(){
 root.dataset.state=view;
 root.querySelectorAll('[data-stop]').forEach(b=>{const active=b.dataset.stop===selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
 root.querySelector('[data-clear-selection]').hidden=view==='overview';
}
export function showLonghua(){
 root=document.querySelector('#longhua-view');document.body.classList.add('lh-page');
 if(!root.dataset.ready){
 root.innerHTML=`<div class="lh-banner"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>龙华寺 · 自由探索</span></nav><div class="lh-heading"><div><h1>龙华寺</h1><p>上海 · 徐汇区 <span>千年古刹 · 弥勒道场</span></p></div><span class="lh-free-label">自由探索</span></div></div><div class="lh-workspace"><section class="lh-map" aria-label="龙华寺全景探索"><div class="lh-viewport" tabindex="0" aria-label="全景地图，可拖动，滚轮缩放，Home 重置视角"><div class="lh-world"><div class="lh-canvas"><img draggable="false" src="./assets/longhua-course/panorama-confirmed-v18.png" alt="用户确认的龙华寺扩展景观导览图，建筑位置为学习示意"><svg class="lh-hotspots" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="建筑透明热点">${[...stops,...extraMapStops].filter(s=>mapPolygons[s.id]).map(s=>`<polygon data-stop="${s.id}" points="${mapPolygons[s.id]}" role="button" tabindex="0" aria-label="探索${s.name}" aria-pressed="false"><title>${s.name}</title></polygon>`).join('')}</svg><div class="lh-map-tools" role="group" aria-label="地图工具"><button data-map="reset" aria-label="重置视角" title="重置视角"></button><button data-map="in" aria-label="放大地图" title="放大地图"></button><button data-map="out" aria-label="缩小地图" title="缩小地图"></button><button data-map="layers" aria-pressed="true" aria-label="切换考点图层" title="切换考点图层"></button></div></div></div></div><div class="lh-map-note">全景插画仅为学习示意，非入园导航。</div></section><aside class="lh-info" aria-label="景区学习信息"><div class="lh-info-scroll" id="lh-info-content"></div><div class="lh-info-actions"><button data-clear-selection hidden>返回景区概览</button><button data-full-notes>查看完整讲解词</button></div></aside></div><p class="lh-sr" id="lh-status" role="status"></p>`;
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
 window.addEventListener('hashchange',()=>{if(location.hash!=='#longhua')root.querySelector('video')?.pause();if(!location.hash.startsWith('#longhua')){dialog.close();document.body.classList.remove('lh-page');lastRoute=null;}});
 root.addEventListener('keydown',e=>{const p=e.target.closest('[data-stop]');if(p&&['Enter',' '].includes(e.key)){e.preventDefault();selectBuilding(p.dataset.stop);}if(e.key==='Escape'&&selected){view='overview';selected=null;render();}});
 const viewport=root.querySelector('.lh-viewport');let drag=null;
 viewport.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('[data-map]'))return;drag={x:e.clientX,y:e.clientY,left:panX,top:panY,id:e.pointerId,moved:false};});
 viewport.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>5){drag.moved=true;viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');}if(drag.moved){e.preventDefault();panX=drag.left+dx;panY=drag.top+dy;applyCamera();}});
 const endDrag=e=>{if(drag?.moved)ignoreClickUntil=performance.now()+250;const id=drag?.id;drag=null;viewport.classList.remove('is-dragging');if(id!==undefined&&viewport.hasPointerCapture(id))viewport.releasePointerCapture(id);};
 viewport.addEventListener('pointerup',endDrag);viewport.addEventListener('pointercancel',endDrag);viewport.addEventListener('lostpointercapture',endDrag);
 viewport.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||!e.deltaY)return;e.preventDefault();setZoom(zoom+(e.deltaY<0?.15:-.15),e.clientX,e.clientY);},{passive:false});
 viewport.addEventListener('keydown',e=>{if(e.target.closest('[data-map]'))return;const keys=['+','=','-','Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];if(!keys.includes(e.key))return;e.preventDefault();if(e.key==='Home'){resetCamera();}else if(['+','=','-'].includes(e.key)){setZoom(zoom+(e.key==='-'?-.25:.25));return;}else{panX+=e.key==='ArrowLeft'?40:e.key==='ArrowRight'?-40:0;panY+=e.key==='ArrowUp'?40:e.key==='ArrowDown'?-40:0;}applyCamera();});
 viewport.addEventListener('click',e=>{if(performance.now()<ignoreClickUntil||e.target.closest('[data-stop],[data-map]'))return;if(selected){selected=null;view='overview';render();}});
 new ResizeObserver(()=>applyCamera()).observe(viewport);
 resetCamera();root.dataset.ready='true';
 }
 if(lastRoute!==location.hash){view='overview';selected=null;photo=0;lastRoute=location.hash;if(location.hash==='#longhua/tianwang'){view='building';selected='tianwang';}}
 render();applyCamera();
}
function guideVideo(){return `<section class="lh-guide-video" aria-label="天王殿沉浸式导览视频"><h3>天王殿沉浸式导览</h3><video controls playsinline preload="metadata" poster="${asset('kings')}" aria-label="龙华寺·天王殿沉浸式导览"><source src="./media/longhua-tianwang-v19.mp4" type="video/mp4">您的浏览器不支持视频播放，<a href="./media/longhua-tianwang-v19.mp4">点击打开视频</a>。</video></section>`;}
function render(){
 const panel=root.querySelector('#lh-info-content');let html='';
 if(view==='overview')html=`<h2>景区概览</h2><figure class="lh-cover"><img src="${asset('main')}" alt="龙华寺实景"><figcaption>龙华寺实景 · 用户提供素材</figcaption></figure><dl class="lh-facts"><div><dt>历史积淀</dt><dd>1700余年</dd></div><div><dt>相传始建</dt><dd>三国时期</dd></div><div><dt>文化特色</dt><dd>弥勒道场</dd></div></dl><p class="lh-intro">${esc(overviewLead)}</p><div class="lh-tags" aria-label="文化特色"><span>千年古刹</span><span>伽蓝七堂</span><span>龙华晚钟</span></div><p><a class="lh-back" href="#longhua/guanyintang">观音堂 · 千手千眼观音</a></p>${guideVideo()}`;
 if(view==='building'){
  const s=stops.find(s=>s.id===selected),k=selected==='tianwang'?kingImages[photo]:null;
  const section=narration.find(n=>n.id===s.section),body=selected==='main'?section.text.split('\n\n')[1]:s.summary;
  html=`<button class="lh-back" data-overview>返回景区概览</button><h2>${s.name}</h2><p class="lh-meta">建筑考点 · ${section.title}</p>${s.image?`<figure class="lh-cover lh-building-photo"><img src="${asset(k?.image||s.image)}" alt="${esc(k?.name||s.name)}"/><figcaption>${esc(k?.caption||'用户提供的龙华寺实景素材')}</figcaption></figure>`:''}${k?`<div class="lh-gallery" aria-label="天王殿图片">${kingImages.map((im,i)=>`<button data-photo="${i}" aria-pressed="${i===photo}">${im.name}</button>`).join('')}</div>`:''}<h3>核心考点</h3><div class="lh-tags">${s.thought.map(t=>`<span>${t}</span>`).join('')}</div><h3>回答思路</h3><ol class="lh-thought">${s.thought.map(t=>`<li>${t}</li>`).join('')}</ol><h3>示例回答</h3><p class="lh-copy">${esc(body)}</p><button class="lh-practice" data-practice>开始自主练习</button><p class="lh-meta">讲解内容沿用已录入的用户整理稿。</p>`;
 }
 panel.innerHTML=html;panel.scrollTop=0;sync();
}
function selectBuilding(id){if(id==='library'){location.hash=libraryRoute;return;}if(Object.hasOwn(bellDrumRoutes,id)){location.hash=bellDrumRoutes[id];return;}const destination=extraMapStops.find(s=>s.id===id);if(destination){location.hash=destination.href;return;}if(id==='three'){location.hash='longhua/sansheng';return;}if(id==='main'){location.hash='longhua/daxiong';return;}if(id==='tower'){location.hash='longhua/tower';return;}if(id==='milet'){location.hash='longhua/milet';return;}if(id==='gate'){location.hash='longhua/gate';return;}if(id==='tianwang'){location.hash='longhua/tianwang';return;}if(!stops.some(s=>s.id===id))return;if(selected===id){selected=null;view='overview';render();return;}selected=id;photo=0;view='building';render();root.querySelector('#lh-status').textContent=`已选中${stops.find(s=>s.id===id).name}，右侧显示对应考点。`;}
function resetCamera(){const v=root.querySelector('.lh-viewport'),w=root.querySelector('.lh-world');zoom=1;panX=Math.max(0,(w.offsetWidth-v.clientWidth)/2);panY=Math.max(0,(w.offsetHeight-v.clientHeight)/2);applyCamera();}
function applyCamera(){
 const viewport=root.querySelector('.lh-viewport'),canvas=root.querySelector('.lh-world');
 if(!viewport.clientWidth||!viewport.clientHeight)return;
 [panX,panY]=clampPan(panX,panY,canvas.offsetWidth,canvas.offsetHeight,viewport.clientWidth,viewport.clientHeight,zoom);
 canvas.style.setProperty('--zoom',zoom);canvas.style.setProperty('--pan-x',panX+'px');canvas.style.setProperty('--pan-y',panY+'px');
}
function setZoom(next,clientX,clientY){
 const viewport=root.querySelector('.lh-viewport'),r=viewport.getBoundingClientRect();next=Math.max(1,Math.min(3,next));
 [panX,panY]=zoomAt(panX,panY,zoom,next,(clientX??r.left+r.width/2)-r.left-r.width/2,(clientY??r.top+r.height/2)-r.top-r.height/2);zoom=next;applyCamera();
 root.querySelector('#lh-status').textContent=`地图缩放 ${Math.round(zoom*100)}%，可拖动查看，按 Home 重置。`;
}
function mapAction(b){
 if(b.dataset.map==='layers'){const visible=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(visible));root.querySelector('.lh-hotspots').classList.toggle('labels-hidden',!visible);root.querySelector('#lh-status').textContent=visible?'考点图层已开启。':'考点图层已关闭。';return;}
 if(b.dataset.map==='reset'){resetCamera();root.querySelector('#lh-status').textContent='地图视角已重置。';return;}
 const r=b.getBoundingClientRect();setZoom(zoom+(b.dataset.map==='in'?.25:-.25),r.left+r.width/2,r.top+r.height/2);
}
function fullNotes(){
 dialog.innerHTML=`<button data-close aria-label="关闭完整讲解词">×</button><p class="lh-kicker">龙华寺 · 用户整理稿</p><h2 id="lh-dialog-title">完整讲解词</h2>${narration.map(n=>`<section><h3>${n.title}<small>${n.duration}</small></h3>${n.text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}`;dialog.showModal();dialog.scrollTop=0;
}
function practice(){const s=stops.find(s=>s.id===selected);dialog.innerHTML=`<button data-close aria-label="关闭练习">×</button><h2 id="lh-dialog-title">${s.name} · 自主练习</h2><p>围绕 ${s.thought.join('、')} 组织一段讲解。</p><label for="lh-draft">我的讲解草稿</label><textarea id="lh-draft" rows="8" placeholder="写下你的讲解思路"></textarea><p class="lh-meta">草稿只保留在本次弹窗中，关闭前请自行保存；不提供AI评分，不自动计入账户进度。</p><details><summary>查看参考回答</summary><p>${esc(s.summary)}</p></details>`;dialog.showModal();}
