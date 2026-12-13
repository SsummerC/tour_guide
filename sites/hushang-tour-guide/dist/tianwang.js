import {renderKnowledgePage} from './knowledge-template.js?v=13';
import {toKnowledgeLesson,hallViews} from './tianwang-adapter.js?v=13';
import {figures,figureById,hallReference,hallFramework} from './tianwang-data.js?v=12';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let root,dialog,current=null,viewer,viewerObserver;
export function showTianwang(){
 document.body.classList.remove('lh-page');document.body.classList.add('tk-page');root=document.querySelector('#tianwang-view');
 current=figureById(location.hash.split('/')[2]);const lesson=toKnowledgeLesson(current);
 root.classList.add('knowledge-page');
 root.innerHTML=renderKnowledgePage({contextTitle:'龙华寺 · 天王殿',crumbs:[{label:'课程讲解',href:'#map'},{label:'上海景点地图',href:'#map'},{label:'龙华寺·天王殿',href:'#longhua/tianwang'},...(current?[{label:current.name}]:[])],lesson,views:hallViews,navTitle:'天王殿看点',returnHref:'#longhua',returnLabel:'返回龙华寺',hotspots:current?[]:figures.map(f=>({label:f.name,href:`#longhua/tianwang/${f.id}`,box:f.hotspot}))});
 root.querySelector('.tk-knowledge').scrollTop=0;
 const strip=root.querySelector('.tk-view-strip'),active=strip.querySelector('[aria-current=page]');if(active){const offset=active.offsetLeft-strip.offsetLeft;strip.scrollLeft=Math.max(0,offset-(strip.clientWidth-active.offsetWidth)/2);}
 if(!root.dataset.events){
  root.addEventListener('click',e=>{const step=e.target.closest('[data-step]');if(step)stepAction(step.dataset.step);if(e.target.closest('[data-open-image]')||(e.target.matches('.tk-art>img')&&current))openImage(toKnowledgeLesson(current));});
  window.addEventListener('hashchange',()=>{dialog?.close();viewer?.close();if(!location.hash.startsWith('#longhua/tianwang'))document.body.classList.remove('tk-page');});root.dataset.events='true';
 }
 if(!dialog){dialog=document.createElement('dialog');dialog.className='tk-dialog';dialog.setAttribute('aria-labelledby','tk-dialog-title');document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target.closest('[data-tk-close]'))dialog.close();});}
}
function openImage(lesson){
 if(!viewer){viewer=document.createElement('dialog');viewer.className='tk-image-viewer';viewer.setAttribute('aria-label','原图查看器');document.body.append(viewer);viewer.addEventListener('close',()=>{viewerObserver?.disconnect();viewer.classList.remove('tk-full-window');if(document.fullscreenElement===viewer)Promise.resolve(document.exitFullscreen?.()).catch(()=>{});});}
 viewer.innerHTML=`<header><strong>${esc(lesson.title)} · 原图</strong><div><button data-image-zoom="out" aria-label="缩小图片">−</button><button data-image-zoom="in" aria-label="放大图片">＋</button><button data-image-zoom="reset">适应窗口</button><button data-image-fullscreen>全屏查看</button><button data-image-close aria-label="关闭原图">×</button></div></header><div class="tk-viewer-scroll"><div class="tk-viewer-art"><img src="${lesson.image}" alt="${esc(lesson.title)}原图"></div></div><p class="tk-viewer-status" role="status">保留图片原始色彩与比例，可放大后滚动查看细节。</p>`;
 let zoom=1;const img=viewer.querySelector('img'),area=viewer.querySelector('.tk-viewer-scroll'),art=viewer.querySelector('.tk-viewer-art');
 function fit(){if(!img.naturalWidth)return;const scale=Math.min((area.clientWidth-24)/img.naturalWidth,(area.clientHeight-24)/img.naturalHeight);art.style.width=`${img.naturalWidth*scale*zoom}px`;art.style.height=`${img.naturalHeight*scale*zoom}px`;}
 viewer.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-image-close'))viewer.close();if(b.dataset.imageZoom){zoom=b.dataset.imageZoom==='reset'?1:Math.max(1,Math.min(5,zoom+(b.dataset.imageZoom==='in'?.5:-.5)));fit();}if(b.hasAttribute('data-image-fullscreen')){if(viewer.classList.contains('tk-full-window')){viewer.classList.remove('tk-full-window');b.textContent='全屏查看';return;}try{if(document.fullscreenElement===viewer){await document.exitFullscreen();b.textContent='全屏查看';}else{await viewer.requestFullscreen();b.textContent='退出全屏';}}catch{viewer.classList.add('tk-full-window');b.textContent='退出全窗口';viewer.querySelector('.tk-viewer-status').textContent='浏览器未提供系统全屏，已使用全窗口查看；可继续放大观察细节。';}}};
 viewer.showModal();img.onload=fit;if(img.complete)fit();viewerObserver?.disconnect();viewerObserver=new ResizeObserver(fit);viewerObserver.observe(area);
}
function stepAction(step){
 if(step==='understand'){location.hash='longhua/tianwang';return;}
 const title=step==='remember'?'记住知识':step==='organize'?'组织语言':'独立讲解';
 let body='';
 if(step==='remember')body=current?`<h3>${current.name}</h3><p>${esc(current.position)}</p><p>${esc(current.appearance)}</p><p>${esc(current.attribute)}</p><p>${esc(current.symbol)}</p>`:`<ul>${figures.map(f=>`<li><strong>${f.name}</strong>：${esc(f.attribute)} ${esc(f.symbol)}</li>`).join('')}</ul>`;
 if(step==='organize')body=`<ol>${hallFramework.map(f=>`<li><strong>${f.title}</strong><p>${esc(f.text)}</p></li>`).join('')}</ol><h3>参考表述</h3><p>${esc(current?current.culture:hallReference)}</p>`;
 if(step==='practice')body=`<p>请结合所学内容，独立介绍${current?.name||'天王殿'}。</p><label for="tk-draft">我的讲解草稿</label><textarea id="tk-draft" rows="7" placeholder="写下你的讲解，或口头练习后记录要点"></textarea><p class="tk-hint">自主练习暂不录音或提供 AI 评分。草稿仅保留在本次弹窗中，关闭前请自行保存。</p><details><summary>查看参考表述</summary><p>${esc(current?current.culture:hallReference)}</p></details>`;
 dialog.innerHTML=`<button data-tk-close aria-label="关闭学习面板">×</button><h2 id="tk-dialog-title">${title}</h2>${body}`;dialog.showModal();dialog.scrollTop=0;
}
