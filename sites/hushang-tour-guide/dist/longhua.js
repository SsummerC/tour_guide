import {narration,stops,kingImages} from './longhua-data.js?v=8';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=name=>`./assets/longhua-course/${name}.webp`;
let current='main',photo=0,zoom=1,speaking=false,root,detail;
function stopAudio(){if('speechSynthesis'in window)window.speechSynthesis.cancel();speaking=false;const b=root?.querySelector('[data-narrate]');if(b){b.textContent='▷ 自动讲解';b.setAttribute('aria-pressed','false');}}
export function showLonghua(){
 root=document.querySelector('#longhua-view');
 if(!root.dataset.ready){
 root.innerHTML=`<div class="lh-banner"><div class="content"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>龙华寺</span></nav><div class="lh-heading"><div><h1>龙华寺</h1><span>徐汇区 · 千年古刹</span></div><div class="lh-mode"><button data-narrate aria-pressed="false">▷ 自动讲解</button><span>自由探索</span></div></div></div></div><div class="content lh-workspace"><section class="lh-panorama-panel" aria-label="龙华寺全景探索"><div class="lh-scroll"><div class="lh-canvas"><img src="${asset('panorama')}" alt="龙华寺学习全景示意图，沿中轴线由山门至天王殿、大雄宝殿、三圣宝殿与藏经楼"><div class="lh-hotspots">${stops.filter(s=>s.x).map(s=>`<button data-stop="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="探索${s.name}" title="${s.name}"><span>${s.name}</span></button>`).join('')}</div></div></div><div class="lh-map-tools"><button data-zoom="reset">◎ 重置视角</button><button data-zoom="in">＋ 放大</button><button data-zoom="out">− 缩小</button><label><input type="checkbox" data-labels checked>考点图层</label></div><p class="lh-map-note">全景为原型示意 · 非实地方位导航</p></section><aside class="lh-study" aria-label="景点讲解"><div id="lh-detail"></div></aside></div><div class="content lh-directory"><h2>探索寺内考点</h2><div>${stops.map(s=>`<button data-stop="${s.id}">${s.name}</button>`).join('')}</div><p id="lh-audio-status" role="status">点击建筑或下方名称，查看对应讲解与图片。</p></div>`;
 detail=document.createElement('dialog');detail.className='lh-dialog';detail.setAttribute('aria-labelledby','lh-dialog-title');document.body.append(detail);
 detail.addEventListener('click',e=>{if(e.target.closest('[data-lh-close]'))detail.close();});
 root.addEventListener('click',e=>{
 const stop=e.target.closest('[data-stop]');if(stop){stopAudio();choose(stop.dataset.stop);}
 const thumb=e.target.closest('[data-king-image]');if(thumb){photo=Number(thumb.dataset.kingImage);renderDetail();}
 const z=e.target.closest('[data-zoom]')?.dataset.zoom;if(z){zoom=z==='reset'?1:Math.max(1,Math.min(2.4,zoom+(z==='in'?.25:-.25)));root.querySelector('.lh-canvas').style.width=`${zoom*100}%`;if(z==='reset')root.querySelector('.lh-scroll').scrollTo(0,0);}
 if(e.target.closest('[data-full-notes]'))fullNotes();
 if(e.target.closest('[data-practice]'))practice();
 if(e.target.closest('[data-photo-large]'))largePhoto();
 if(e.target.closest('[data-narrate]'))narrate();
 });
 root.querySelector('[data-labels]').onchange=e=>root.querySelector('.lh-hotspots').hidden=!e.target.checked;
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#longhua')){stopAudio();detail.close();}});
 root.dataset.ready='true';
 }
 const target=location.hash.split('/')[1];if(target==='tianwang')current='tianwang';
 choose(current);
}
function choose(id){if(!stops.some(s=>s.id===id))return;current=id;photo=0;renderDetail();root.querySelectorAll('[data-stop]').forEach(b=>{b.classList.toggle('selected',b.dataset.stop===id);b.setAttribute('aria-pressed',String(b.dataset.stop===id));});}
function renderDetail(){
 const s=stops.find(s=>s.id===current),k=current==='tianwang'?kingImages[photo]:null,image=k?.image||s.image;
 root.querySelector('#lh-detail').innerHTML=`${image?`<button class="lh-photo ${k?'lh-photo-contained':''}" data-photo-large aria-label="放大查看${esc(k?.name||s.name)}图片"><img src="${asset(image)}" alt="${esc(k?.name||s.name)}"><span>查看大图</span></button>`:`<div class="lh-no-photo">${esc(s.name)}<span>全景示意考点</span></div>`}${k?`<div class="lh-photo-tabs" aria-label="天王殿图片">${kingImages.map((p,i)=>`<button data-king-image="${i}" aria-pressed="${i===photo}" class="${i===photo?'selected':''}">${p.name}</button>`).join('')}</div><p class="lh-caption">${esc(k.caption)}</p>`:''}<div class="lh-detail-heading"><h2>${s.name}</h2><span>讲解考点</span></div><section class="lh-thought"><h3>回答思路</h3><ol>${s.thought.map(t=>`<li>${t}</li>`).join('')}</ol></section><section class="lh-example"><h3>示例回答</h3><p>${esc(s.summary)}</p><small>用户整理稿 · 节选</small></section><div class="lh-detail-actions"><button data-full-notes>▤ 查看完整考点</button><button class="primary" data-practice>▷ 立即练习</button></div>`;
}
function fullNotes(){
 stopAudio();detail.innerHTML=`<button data-lh-close aria-label="关闭完整考点">×</button><p class="lh-eyebrow">龙华寺 · 用户整理讲解示例稿</p><h2 id="lh-dialog-title">完整考点与示例回答</h2><p>按你提供的五段讲解整理，保留全部正文。</p><nav class="lh-note-nav" aria-label="讲解段落">${narration.map(n=>`<a href="#lh-note-${n.id}">${n.title}</a>`).join('')}</nav>${narration.map(n=>`<section id="lh-note-${n.id}"><h3>${n.title}<small>${n.duration}</small></h3>${n.text.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}</section>`).join('')}`;
 // Keep in-page note navigation inside the modal; avoid changing the application route.
 detail.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();detail.querySelector(a.getAttribute('href')).scrollIntoView({block:'start'});});detail.showModal();detail.scrollTop=0;
}
function largePhoto(){const s=stops.find(s=>s.id===current),k=current==='tianwang'?kingImages[photo]:null;detail.innerHTML=`<button data-lh-close aria-label="关闭图片">×</button><h2 id="lh-dialog-title">${esc(k?.name||s.name)}</h2><img class="lh-large-image" src="${asset(k?.image||s.image)}" alt="${esc(k?.name||s.name)}"><p>${esc(k?.caption||'用户提供的龙华寺素材')}</p>`;detail.showModal();}
function practice(){
 stopAudio();const s=stops.find(s=>s.id===current);detail.innerHTML=`<button data-lh-close aria-label="关闭练习">×</button><p class="lh-eyebrow">自主表达练习</p><h2 id="lh-dialog-title">请介绍${s.name}</h2><p>围绕“${s.thought.join('、')}”组织一段讲解。</p><label for="lh-answer">我的讲解草稿</label><textarea id="lh-answer" rows="7" placeholder="写下你的讲解，或先口头练习后再记要点。"></textarea><p class="lh-practice-status" role="status">当前草稿仅保留在本次打开的练习中，不计入账户进度。</p><details><summary>展开参考回答</summary><p>${esc(s.summary)}</p></details>`;detail.showModal();
 detail.querySelector('textarea').oninput=e=>detail.querySelector('.lh-practice-status').textContent=`已输入 ${e.target.value.trim().length} 字 · 关闭练习前请自行保存草稿。`;
}
function narrate(){
 if(speaking){stopAudio();return;}
 const status=root.querySelector('#lh-audio-status');if(!('speechSynthesis'in window)){status.textContent='当前浏览器不支持语音朗读，请使用“查看完整考点”阅读。';return;}
 speaking=true;const button=root.querySelector('[data-narrate]');button.textContent='■ 停止讲解';button.setAttribute('aria-pressed','true');
 const chunks=narration.flatMap(n=>n.text.split('\n\n').map(text=>({text,section:n.id})));let i=0;
 function next(){if(!speaking)return;if(i===chunks.length){stopAudio();status.textContent='讲解结束，可继续自由探索。';return;}const chunk=chunks[i++];const target=stops.find(s=>s.section===chunk.section);if(target)choose(target.id);status.textContent='正在使用浏览器语音朗读完整示例稿，可随时停止。';const u=new SpeechSynthesisUtterance(chunk.text);u.lang='zh-CN';u.rate=.95;u.onend=next;u.onerror=()=>{stopAudio();status.textContent='语音暂时无法播放，请阅读完整考点。';};window.speechSynthesis.speak(u);}
 window.speechSynthesis.cancel();next();
}
