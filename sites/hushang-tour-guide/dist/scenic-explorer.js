import {escapeHtml as esc} from './knowledge-template.js?v=34';
import {zoomAt,clampPan} from './map-camera.js?v=16';
const cameraState=new WeakMap();
const polygon=box=>{const [x,y,w,h]=box;return `${x},${y} ${x+w},${y} ${x+w},${y+h} ${x},${y+h}`};
export function renderExplorerOverview(c){
 const cover=c.cover;
 const video=c.video;
 return `<h2>景区概览</h2>${cover?`<figure class="lh-cover"><img src="${esc(cover.src)}" alt="${esc(cover.alt||c.name)}"><figcaption>${esc(cover.caption||c.name+'实景 · 用户提供素材')}</figcaption></figure>`:''}${c.facts?.length?`<dl class="lh-facts">${c.facts.map(f=>`<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl>`:''}<p class="lh-intro">${esc(c.introduction)}</p>${c.tags?.length?`<div class="lh-tags" aria-label="文化特色">${c.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}${(c.links||[]).map(l=>`<p><a class="lh-back" href="${esc(l.href)}">${esc(l.label)}</a></p>`).join('')}${video?`<section class="lh-guide-video" aria-label="${esc(video.title)}"><h3>${esc(video.title)}</h3><video controls playsinline preload="metadata" ${video.poster?`poster="${esc(video.poster)}"`:''} aria-label="${esc(video.title)}"><source src="${esc(video.src)}" type="video/mp4">您的浏览器不支持视频播放，<a href="${esc(video.src)}">点击打开视频</a>。</video></section>`:''}`;
}
export function renderExplorer(c){
 const [w,h]=c.mapSize;
 const buttons=[['reset','重置视角'],['in','放大地图'],['out','缩小地图'],['layers','切换考点图层']];
 return `<div class="lh-banner"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>${esc(c.name)} · 自由探索</span></nav><div class="lh-heading"><div><h1>${esc(c.name)}</h1><p>${esc(c.region||'')}${c.tagline?` <span>${esc(c.tagline)}</span>`:''}</p></div><span class="lh-free-label">自由探索</span></div></div><div class="lh-workspace"><section class="lh-map" aria-label="${esc(c.name)}全景探索"><div class="lh-viewport" tabindex="0" aria-label="全景地图，可拖动，滚轮缩放，Home 重置视角"><div class="lh-world" style="--map-ratio:${w}/${h};--map-fit:${w/h*100}cqh"><div class="lh-canvas"><img draggable="false" src="${esc(c.map)}" alt="${esc(c.name)}全景学习示意图"><svg class="lh-hotspots" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="景点透明热点">${c.hotspots.map(s=>`<polygon data-stop="${esc(s.id)}" points="${esc(s.polygon||polygon(s.box))}" role="link" tabindex="0" aria-label="探索${esc(s.label)}"><title>${esc(s.label)}</title></polygon>`).join('')}</svg></div></div><div class="lh-map-tools${c.artworkToolbar?'':' scenic-map-tools'}" role="group" aria-label="地图工具">${buttons.map(([id,label])=>`<button data-map="${id}" aria-label="${label}" title="${label}" ${id==='layers'?'aria-pressed="true"':''}>${c.artworkToolbar?'':label}</button>`).join('')}</div></div><div class="lh-map-note">全景插画仅为学习示意，非入园导航。</div></section><aside class="lh-info" aria-label="景区学习信息"><div class="lh-info-scroll">${renderExplorerOverview(c)}</div><div class="lh-info-actions"><button data-clear-selection hidden>返回景区概览</button><button data-full-notes>查看完整讲解词</button></div></aside></div><p class="lh-sr" role="status"></p>`;
}
export function renderExplorerNotes(c){return `<div class="lh-notes-shell"><header class="lh-notes-header"><div><p class="lh-kicker">${esc(c.name)} · ${esc(c.narrationSource||'用户整理稿')}</p><h2 id="scenic-notes-title">完整讲解词</h2></div><button type="button" data-close aria-label="关闭完整讲解词">×</button></header><div class="lh-notes-scroll" tabindex="0" aria-label="完整讲解词正文">${c.narration.map(n=>`<section><h3>${esc(n.title)}</h3>${n.text.split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}</div></div>`;}
export function mountExplorer(root,c){
 const previous=cameraState.get(root);
 if(previous?.config===c){previous.apply();return previous;}
 previous?.dispose();
 root.classList.add('scenic-explorer');root.innerHTML=renderExplorer(c);
 const viewport=root.querySelector('.lh-viewport'),world=root.querySelector('.lh-world'),status=root.querySelector('[role=status]'),layer=root.querySelector('.lh-hotspots');
 const dialog=document.createElement('dialog');dialog.className='lh-dialog lh-notes-dialog';dialog.setAttribute('aria-labelledby','scenic-notes-title');document.body.append(dialog);
 let zoom=1,x=0,y=0,drag=null,ignoreClickUntil=0;
 const events=new AbortController();const on=(node,event,fn,opts={})=>node.addEventListener(event,fn,{...opts,signal:events.signal});
 function apply(){if(!viewport.clientWidth||!world.offsetWidth)return;[x,y]=clampPan(x,y,world.offsetWidth,world.offsetHeight,viewport.clientWidth,viewport.clientHeight,zoom);world.style.setProperty('--zoom',zoom);world.style.setProperty('--pan-x',x+'px');world.style.setProperty('--pan-y',y+'px');}
 function reset(){zoom=1;x=0;y=0;apply();status.textContent='地图视角已重置。';}
 function setZoom(next,cx,cy){next=Math.max(1,Math.min(3,next));const r=viewport.getBoundingClientRect();[x,y]=zoomAt(x,y,zoom,next,(cx??r.left+r.width/2)-r.left-r.width/2,(cy??r.top+r.height/2)-r.top-r.height/2);zoom=next;apply();status.textContent=`地图缩放 ${Math.round(zoom*100)}%，可拖动查看，按 Home 重置。`;}
 const activate=el=>{const stop=c.hotspots.find(h=>h.id===el?.dataset.stop);if(stop)location.hash=stop.href;};
 on(root,'click',e=>{
  const stop=e.target.closest('[data-stop]');if(stop){if(performance.now()>=ignoreClickUntil)activate(stop);return;}
  const b=e.target.closest('[data-map]');if(b){if(b.dataset.map==='reset')reset();else if(b.dataset.map==='layers'){const visible=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(visible));layer.classList.toggle('labels-hidden',!visible);status.textContent=visible?'考点图层已开启。':'考点图层已关闭。';}else setZoom(zoom+(b.dataset.map==='in'?.25:-.25));return;}
  if(e.target.closest('[data-full-notes]')){dialog.innerHTML=renderExplorerNotes(c);dialog.showModal();dialog.querySelector('.lh-notes-scroll').scrollTop=0;}
 });
 on(dialog,'click',e=>{if(e.target.closest('[data-close]'))dialog.close();});
 on(viewport,'keydown',e=>{if(e.target.closest('[data-map]'))return;const p=e.target.closest('[data-stop]');if(p&&['Enter',' '].includes(e.key)){e.preventDefault();activate(p);return;}if(!['+','=','-','Home','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='Home')reset();else if(['+','=','-'].includes(e.key))setZoom(zoom+(e.key==='-'?-.25:.25));else{x+=e.key==='ArrowLeft'?40:e.key==='ArrowRight'?-40:0;y+=e.key==='ArrowUp'?40:e.key==='ArrowDown'?-40:0;apply();}});
 on(viewport,'pointerdown',e=>{if(e.button!==0||e.target.closest('[data-map]'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:x,top:y,moved:false};});
 on(viewport,'pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>5){drag.moved=true;viewport.setPointerCapture(e.pointerId);viewport.classList.add('is-dragging');}if(drag.moved){e.preventDefault();x=drag.left+dx;y=drag.top+dy;apply();}});
 const end=e=>{if(!drag)return;const id=drag.id;if(drag.moved)ignoreClickUntil=performance.now()+250;drag=null;viewport.classList.remove('is-dragging');if(viewport.hasPointerCapture(id))viewport.releasePointerCapture(id);};
 for(const event of ['pointerup','pointercancel','lostpointercapture'])on(viewport,event,end);
 on(viewport,'wheel',e=>{if(e.ctrlKey||e.metaKey||!e.deltaY)return;e.preventDefault();setZoom(zoom+(e.deltaY<0?.15:-.15),e.clientX,e.clientY);},{passive:false});
 const ro=new ResizeObserver(apply);ro.observe(viewport);
 const state={config:c,apply,reset,dispose(){events.abort();ro.disconnect();root.querySelector('video')?.pause();dialog.remove();cameraState.delete(root);},leave(){root.querySelector('video')?.pause();if(dialog.open)dialog.close();}};
 cameraState.set(root,state);reset();return state;
}
