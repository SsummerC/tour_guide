import {renderKnowledgePage} from './knowledge-template.js?v=34';
import {toKnowledgeLesson,hallViews} from './tianwang-adapter.js?v=14';
import {figures,figureById,hallReference,hallFramework} from './tianwang-data.js?v=12';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let root,dialog,current=null;
export function showTianwang(){
 document.body.classList.remove('lh-page');document.body.classList.add('tk-page');root=document.querySelector('#tianwang-view');
 current=figureById(location.hash.split('/')[2]);const lesson=toKnowledgeLesson(current);
 root.classList.add('knowledge-page');
 root.innerHTML=renderKnowledgePage({contextTitle:'龙华寺 · 天王殿',crumbs:[{label:'课程讲解',href:'#map'},{label:'上海景点地图',href:'#map'},{label:'龙华寺·天王殿',href:'#longhua/tianwang'},...(current?[{label:current.name}]:[])],lesson,views:hallViews,navTitle:'天王殿看点',returnHref:'#longhua',returnLabel:'返回龙华寺',hotspots:current?[]:figures.map(f=>({label:f.name,href:`#longhua/tianwang/${f.id}`,box:f.hotspot}))});
 root.querySelector('.tk-knowledge').scrollTop=0;
 const strip=root.querySelector('.tk-view-strip'),active=strip.querySelector('[aria-current=page]');if(active){const offset=active.offsetLeft-strip.offsetLeft;strip.scrollLeft=Math.max(0,offset-(strip.clientWidth-active.offsetWidth)/2);}
 if(!root.dataset.events){
  root.addEventListener('click',e=>{const step=e.target.closest('[data-step]');if(step)stepAction(step.dataset.step);});
  window.addEventListener('hashchange',()=>{dialog?.close();if(!location.hash.startsWith('#longhua/tianwang'))document.body.classList.remove('tk-page');});root.dataset.events='true';
 }
 if(!dialog){dialog=document.createElement('dialog');dialog.className='tk-dialog';dialog.setAttribute('aria-labelledby','tk-dialog-title');document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target.closest('[data-tk-close]'))dialog.close();});}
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
