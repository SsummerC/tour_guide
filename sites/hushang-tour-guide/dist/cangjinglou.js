import {renderKnowledgePage,escapeHtml as esc} from './knowledge-template.js?v=34';
import {cangjinglouLesson,cangjinglouViews} from './cangjinglou-data.js?v=29';
let root,dialog,current;
export function showCangjinglou(){
 document.body.classList.remove('lh-page');document.body.classList.add('library-page');
 root=document.querySelector('#cangjinglou-view');root.classList.add('knowledge-page');
 current=cangjinglouLesson;
 const [w,h]=current.imageSize;root.style.setProperty('--art-ratio',`${w}/${h}`);root.style.setProperty('--art-max-width',`${w/h*100}cqh`);
 root.innerHTML=renderKnowledgePage({contextTitle:'龙华寺 · 藏经楼',crumbs:[{label:'课程讲解',href:'#map'},{label:'上海景点地图',href:'#map'},{label:'龙华寺·藏经楼',href:'#longhua/cangjinglou'},...(current.id==='overview'?[]:[{label:current.title}])],lesson:current,views:cangjinglouViews,navTitle:'藏经楼看点',returnHref:'#longhua',returnLabel:'返回龙华寺'});
 root.querySelector('.tk-knowledge').scrollTop=0;
 const strip=root.querySelector('.tk-view-strip'),active=strip.querySelector('[aria-current=page]');
 if(active)strip.scrollLeft=Math.max(0,active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2);
 if(!root.dataset.events){
  root.addEventListener('click',e=>{const action=e.target.closest('[data-step]');if(action)showStudy(action.dataset.step);});
  window.addEventListener('hashchange',()=>{dialog?.close();if(!location.hash.startsWith('#longhua/cangjinglou'))document.body.classList.remove('library-page');});root.dataset.events='true';
 }
 if(!dialog){dialog=document.createElement('dialog');dialog.className='tk-dialog';dialog.setAttribute('aria-labelledby','cangjinglou-dialog-title');document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target.closest('[data-tk-close]'))dialog.close();});}
}
function showStudy(step){
 const title={remember:'知识速记',organize:'组织讲解',practice:'自主讲解'}[step];if(!title)return;
 const facts=`<ol>${current.cards.map(c=>`<li><strong>${esc(c.title)}</strong><p>${c.rows?c.rows.map(([label,text])=>`${esc(label)}：${esc(text)}`).join('<br>'):esc(c.text)}</p></li>`).join('')}</ol>`;
 const reference=`<p>${esc(current.example)}</p>`;
 const content=step==='remember'?facts:step==='organize'?`${facts}<h3>参考讲解</h3>${reference}`:`<p>请结合所学内容，独立介绍${esc(current.title)}。</p><label for="cangjinglou-draft">我的讲解草稿</label><textarea id="cangjinglou-draft" rows="7" placeholder="写下你的讲解，或口头练习后记录要点"></textarea><p class="tk-hint">自主练习暂不录音或提供 AI 评分。草稿仅保留在本次弹窗中，关闭前请自行保存。</p><details><summary>查看参考讲解</summary>${reference}</details>`;
 dialog.innerHTML=`<button data-tk-close aria-label="关闭学习面板">×</button><h2 id="cangjinglou-dialog-title">${title} · ${esc(current.title)}</h2>${content}`;dialog.showModal();dialog.scrollTop=0;
}
