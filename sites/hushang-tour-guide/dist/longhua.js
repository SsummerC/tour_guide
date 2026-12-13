import {narration,stops,kingImages} from './longhua-data.js?v=8';
import {overview,routeHighlights} from './longhua-overview.js?v=9';
import {mapPositions,layoutOrderSource,routeKeywords,stopForParagraph,overviewLead} from './longhua-ui-data.js?v=10';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=n=>`./assets/longhua-course/${n}.webp`;
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${({plus:'M12 5v14M5 12h14',minus:'M5 12h14',reset:'M3 10a9 9 0 1 1 2 8M3 3v7h7',layers:'m12 3 10 6-10 6L2 9Zm-9 11 9 5 9-5M3 18l9 5 9-5',home:'m3 11 9-8 9 8M5 10v11h14V10',play:'m8 4 12 8-12 8Z'})[n]||''}"/></svg>`;
let root,dialog,view='overview',selected=null,photo=0,node=0,paragraph=0,playback='idle',generation=0,zoom=1,lastRoute=null,utterance;
function cancelSpeech(){generation++;window.speechSynthesis?.cancel();utterance=null;}
function clearAudio(){cancelSpeech();playback='idle';}
function sync(){
 root.dataset.state=view;
 root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===(view==='auto'?'auto':'free'))));
 root.querySelectorAll('[data-stop]').forEach(b=>{const active=b.dataset.stop===selected;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));});
 root.querySelector('[data-auto-start]').textContent=view==='auto'?'重新开始讲解':'开始自动讲解';
}
export function showLonghua(){
 root=document.querySelector('#longhua-view');document.body.classList.add('lh-page');
 if(!root.dataset.ready){
 root.innerHTML=`<div class="lh-banner"><nav class="lh-breadcrumb" aria-label="当前位置"><a href="#home">首页</a><span>/</span><a href="#map">课程讲解 · 上海景点地图</a><span>/</span><span>龙华寺 · 自由探索</span></nav><div class="lh-heading"><div><h1>龙华寺</h1><p>上海 · 徐汇区 <span>千年古刹 · 弥勒道场</span></p></div><div class="lh-mode" role="group" aria-label="学习模式"><button data-mode="auto" aria-pressed="false">${icon('play')}自动讲解</button><button data-mode="free" aria-pressed="true">自由探索</button></div></div></div><div class="lh-workspace"><section class="lh-map" aria-label="龙华寺全景探索"><div class="lh-viewport" tabindex="0" aria-label="全景地图，放大后可滚动查看"><div class="lh-canvas"><img draggable="false" src="${asset('panorama')}" alt="原有龙华寺全景插画，建筑位置为学习示意"><div class="lh-hotspots">${stops.map(s=>{const [x,y]=mapPositions[s.id];return `<button data-stop="${s.id}" class="${s.id==='milet'?'is-schematic':''}" style="left:${x}%;top:${y}%" aria-label="探索${s.name}" title="${s.name}${s.id==='milet'?'：中轴第一进，示意补点':''}"><span>${s.name}${s.id==='milet'?'<small>示意补点</small>':''}</span></button>`;}).join('')}</div><div class="lh-map-caption"><span>学习示意</span><p>非入园导航<br>中轴线殿宇顺序<br>山门 · 弥勒殿<br>天王殿</p></div></div></div><div class="lh-map-tools" role="group" aria-label="地图工具"><button data-map="reset" aria-label="重置视角" title="重置视角">${icon('reset')}</button><button data-map="in" aria-label="放大地图" title="放大地图">${icon('plus')}</button><button data-map="out" aria-label="缩小地图" title="缩小地图">${icon('minus')}</button><button data-map="layers" aria-pressed="true" aria-label="切换考点图层" title="考点图层">${icon('layers')}</button></div><div class="lh-map-note">全景插画仅为学习示意 · 弥勒殿按中轴序列补充热点 <a href="${layoutOrderSource}" target="_blank" rel="noopener">位置依据</a></div></section><aside class="lh-info" aria-label="景区学习信息"><div class="lh-info-scroll" id="lh-info-content"></div><div class="lh-info-actions"><button class="lh-primary" data-auto-start>开始自动讲解</button><button data-full-notes>查看完整讲解词</button></div></aside></div><p class="lh-sr" id="lh-status" role="status"></p>`;
 dialog=document.createElement('dialog');dialog.className='lh-dialog';dialog.setAttribute('aria-labelledby','lh-dialog-title');document.body.append(dialog);
 dialog.addEventListener('click',e=>{if(e.target.closest('[data-close]'))dialog.close();});
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.stop)selectBuilding(b.dataset.stop);
  if(b.dataset.mode==='free'||b.hasAttribute('data-overview')){clearAudio();view='overview';selected=null;render();}
  if(b.dataset.mode==='auto'||b.hasAttribute('data-auto-start'))startAuto(0);
  if(b.dataset.map)mapAction(b);
  if(b.hasAttribute('data-full-notes'))fullNotes();
  if(b.dataset.photo!==undefined){photo=Number(b.dataset.photo);render();}
  if(b.hasAttribute('data-practice'))practice();
  if(b.hasAttribute('data-play-toggle'))togglePlayback();
  if(b.hasAttribute('data-prev'))startAuto(Math.max(0,node-1));
  if(b.hasAttribute('data-next'))startAuto(Math.min(narration.length-1,node+1));
 });
 window.addEventListener('hashchange',()=>{if(!location.hash.startsWith('#longhua')){clearAudio();dialog.close();document.body.classList.remove('lh-page');lastRoute=null;}});
 root.dataset.ready='true';
 }
 if(lastRoute!==location.hash){clearAudio();view='overview';selected=null;photo=0;lastRoute=location.hash;if(location.hash==='#longhua/tianwang'){view='building';selected='tianwang';}}
 render();
}
function routeTimeline(){return `<section class="lh-timeline"><h3>讲解路线与重点 <small>建议约5分钟</small></h3><ol>${routeHighlights.map((r,i)=>`<li><details><summary><span class="lh-step">${i+1}</span><span><strong>${r.title}</strong><small>${routeKeywords[i].join(' · ')}</small></span><time>${r.duration}</time><span class="lh-chevron" aria-hidden="true">⌄</span></summary><div class="lh-expanded"><p>${esc(r.summary)}</p><h4>完整参考讲解</h4>${narration[i].text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div></details></li>`).join('')}</ol></section>`;}
function render(){
 const panel=root.querySelector('#lh-info-content');let html='';
 if(view==='overview')html=`<h2>景区概览</h2><figure class="lh-cover"><img src="${asset('main')}" alt="龙华寺大雄宝殿实景"><figcaption>龙华寺 · 大雄宝殿实景</figcaption></figure><dl class="lh-facts"><div><dt>历史积淀</dt><dd>1700余年</dd></div><div><dt>相传始建</dt><dd>三国时期</dd></div><div><dt>文化特色</dt><dd>弥勒道场</dd></div></dl><p class="lh-intro">${esc(overviewLead)}</p><div class="lh-tags" aria-label="文化特色"><span>千年古刹</span><span>伽蓝七堂</span><span>龙华晚钟</span></div>${routeTimeline()}`;
 if(view==='building'){
  const s=stops.find(s=>s.id===selected),k=selected==='tianwang'?kingImages[photo]:null;
  const section=narration.find(n=>n.id===s.section),body=selected==='main'?section.text.split('\n\n')[1]:s.summary;
  html=`<button class="lh-back" data-overview>返回景区概览</button><h2>${s.name}</h2><p class="lh-meta">建筑考点 · ${section.title}</p>${s.image?`<figure class="lh-cover lh-building-photo"><img src="${asset(k?.image||s.image)}" alt="${esc(k?.name||s.name)}"/><figcaption>${esc(k?.caption||'用户提供的龙华寺实景素材')}</figcaption></figure>`:''}${k?`<div class="lh-gallery" aria-label="天王殿图片">${kingImages.map((im,i)=>`<button data-photo="${i}" aria-pressed="${i===photo}">${im.name}</button>`).join('')}</div>`:''}<h3>核心考点</h3><div class="lh-tags">${s.thought.map(t=>`<span>${t}</span>`).join('')}</div><h3>参考讲解</h3><p class="lh-copy">${esc(body)}</p>${selected==='milet'?`<p class="lh-meta">弥勒殿为中轴线第一进、位于天王殿之前。此热点为原图上的顺序示意补点，不是精确测绘位置。<a href="${layoutOrderSource}" target="_blank" rel="noopener">查看位置依据</a></p>`:''}<button class="lh-practice" data-practice>开始自主练习</button><p class="lh-meta">讲解内容沿用已录入的用户整理稿。</p>`;
 }
 if(view==='auto'){
  const n=narration[node],done=playback==='ended'?100:Math.round(node/narration.length*100);
  html=`<p class="lh-kicker">自动讲解 · 浏览器语音</p><h2>${n.title}</h2><p class="lh-meta">当前节点 ${node+1} / ${narration.length} · ${n.duration}</p><div class="lh-progress"><progress value="${done}" max="100" aria-label="讲解路线进度"></progress><span>${done}%</span></div><div class="lh-player"><button data-prev ${node===0?'disabled':''}>上一节点</button><button class="lh-primary" data-play-toggle>${playback==='playing'?'暂停':playback==='paused'?'继续播放':'播放本节点'}</button><button data-next ${node===narration.length-1?'disabled':''}>下一节点</button></div><p class="lh-meta" role="status">${({playing:'正在朗读，可暂停或切换节点。',paused:'已暂停，当前节点与地图高亮保留。',unavailable:'语音暂不可用，可阅读当前内容并切换节点。',ended:'完整讲解已结束，可重新播放。'})[playback]||'准备播放'}</p><h3>当前讲解内容</h3>${n.text.split('\n\n').map((p,i)=>`<p class="lh-copy lh-narration ${paragraph===i?'is-current':''}">${esc(p)}</p>`).join('')}<button class="lh-back" data-overview>结束讲解，返回自由探索</button>`;
 }
 panel.innerHTML=html;panel.scrollTop=0;sync();
}
function selectBuilding(id){if(!stops.some(s=>s.id===id))return;clearAudio();selected=id;photo=0;view='building';render();root.querySelector('#lh-status').textContent=`已选中${stops.find(s=>s.id===id).name}，右侧显示对应考点。`;}
function mapAction(b){
 if(b.dataset.map==='layers'){const visible=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(visible));root.querySelector('.lh-hotspots').classList.toggle('labels-hidden',!visible);return;}
 zoom=b.dataset.map==='reset'?1:Math.max(1,Math.min(2.5,zoom+(b.dataset.map==='in'?.25:-.25)));
 root.querySelector('.lh-canvas').style.setProperty('--zoom',zoom);if(zoom===1)root.querySelector('.lh-viewport').scrollTo(0,0);
}
function startAuto(index){clearAudio();view='auto';node=index;paragraph=0;selected=stopForParagraph(node,paragraph);playback='playing';render();speakParagraph();}
function speakParagraph(){
 if(!('speechSynthesis'in window)){playback='unavailable';render();return;}
 const token=generation,texts=narration[node].text.split('\n\n');selected=stopForParagraph(node,paragraph);sync();
 utterance=new SpeechSynthesisUtterance(texts[paragraph]);utterance.lang='zh-CN';utterance.rate=.95;
 utterance.onend=()=>{if(token!==generation)return;if(paragraph+1<texts.length){paragraph++;render();speakParagraph();}else if(node+1<narration.length){node++;paragraph=0;selected=stopForParagraph(node,paragraph);render();speakParagraph();}else{playback='ended';render();}};
 utterance.onerror=()=>{if(token===generation){playback='unavailable';render();}};
 window.speechSynthesis.speak(utterance);
}
function togglePlayback(){if(playback==='playing'){window.speechSynthesis?.pause();playback='paused';render();}else if(playback==='paused'){playback='playing';window.speechSynthesis.resume();render();}else startAuto(node);}
function fullNotes(){
 if(view==='auto'&&playback==='playing'){window.speechSynthesis?.pause();playback='paused';render();}
 dialog.innerHTML=`<button data-close aria-label="关闭完整讲解词">×</button><p class="lh-kicker">龙华寺 · 用户整理稿</p><h2 id="lh-dialog-title">完整讲解词</h2>${narration.map(n=>`<section><h3>${n.title}<small>${n.duration}</small></h3>${n.text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}`;dialog.showModal();dialog.scrollTop=0;
}
function practice(){const s=stops.find(s=>s.id===selected);dialog.innerHTML=`<button data-close aria-label="关闭练习">×</button><h2 id="lh-dialog-title">${s.name} · 自主练习</h2><p>围绕 ${s.thought.join('、')} 组织一段讲解。</p><label for="lh-draft">我的讲解草稿</label><textarea id="lh-draft" rows="8" placeholder="写下你的讲解思路"></textarea><p class="lh-meta">草稿只保留在本次弹窗中，关闭前请自行保存；不提供AI评分，不自动计入账户进度。</p><details><summary>查看参考回答</summary><p>${esc(s.summary)}</p></details>`;dialog.showModal();}
