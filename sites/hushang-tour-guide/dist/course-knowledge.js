import {renderKnowledgePage,escapeHtml as esc} from './knowledge-template.js?v=34';
export function lessonPageProps({name,spot,baseHref,returnHref,lessonId}){
 const overview=spot.lessons.find(l=>l.id==='overview')||spot.lessons[0];
 const lesson=spot.lessons.find(l=>l.id===lessonId)||overview;
 const views=spot.lessons.map(l=>({id:l.id,label:l.title,href:l.id==='overview'?baseHref:`${baseHref}/${l.id}`}));
 return {contextTitle:`${name} · ${spot.name}`,crumbs:[{label:'课程讲解',href:'#map'},{label:'上海景点地图',href:'#map'},{label:`${name}·${spot.name}`,href:baseHref},...(lesson.id==='overview'?[]:[{label:lesson.title}])],lesson,views,navTitle:`${spot.name}看点`,returnHref,returnLabel:`返回${name}`,hotspots:lesson.id==='overview'?(spot.hotspots||[]).map(h=>({label:h.label,href:`${baseHref}/${h.target}`,box:h.box})):[]};
}
export function studyContent(lesson,step){
 const facts=`<ol>${lesson.cards.map(c=>`<li><strong>${esc(c.title)}</strong>${c.rows?`<dl>${c.rows.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`:`<p>${esc(c.text)}</p>`}</li>`).join('')}</ol>`;
 const reference=lesson.id==='overview'&&lesson.example?`<h3>参考讲解</h3><p>${esc(lesson.example)}</p>`:'';
 if(step==='remember')return facts;
 if(step==='organize')return facts+reference;
 return `<p>请结合所学内容，独立介绍${esc(lesson.title)}。</p><label for="course-draft">我的讲解草稿</label><textarea id="course-draft" rows="7" placeholder="写下你的讲解，或口头练习后记录要点"></textarea><p class="tk-hint">自主练习暂不录音或提供 AI 评分。草稿仅保留在本次弹窗中，关闭前请自行保存。</p>${reference?`<details><summary>查看参考讲解</summary>${reference}</details>`:''}`;
}
const mounted=new WeakMap();
export function mountKnowledge(root,props){
 const old=mounted.get(root);old?.dispose();
 root.classList.add('knowledge-page');const [w,h]=props.lesson.imageSize;
 root.style.setProperty('--art-ratio',`${w}/${h}`);root.style.setProperty('--art-max-width',`${w/h*100}cqh`);
 root.innerHTML=renderKnowledgePage(props);
 const strip=root.querySelector('.tk-view-strip'),active=strip.querySelector('[aria-current=page]');
 if(active)strip.scrollLeft=Math.max(0,active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2);
 const dialog=document.createElement('dialog');dialog.className='tk-dialog';dialog.setAttribute('aria-labelledby','scenic-study-title');document.body.append(dialog);
 const click=e=>{const step=e.target.closest('[data-step]')?.dataset.step,title={remember:'知识速记',organize:'组织讲解',practice:'自主讲解'}[step];if(!title)return;dialog.innerHTML=`<button data-tk-close aria-label="关闭学习面板">×</button><h2 id="scenic-study-title">${title} · ${esc(props.lesson.title)}</h2>${studyContent(props.lesson,step)}`;dialog.showModal();dialog.scrollTop=0;};
 root.addEventListener('click',click);dialog.addEventListener('click',e=>{if(e.target.closest('[data-tk-close]'))dialog.close();});
 const state={dispose(){root.removeEventListener('click',click);dialog.remove();mounted.delete(root);}};mounted.set(root,state);return state;
}
