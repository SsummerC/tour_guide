import {generatedCourseForCatalog,courseHref} from './generated-course-router.js?v=34';
import {getCatalog,getEntries,getMapPoints,profiles,searchScenes,findScene,syllabusUrl} from './scene-data.js?v=6';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9" r="2"/></svg>';
const book='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C8 2 5 2 2 4v16c3-2 6-2 10 1 4-3 7-3 10-1V4c-3-2-6-2-10 1Z M12 5v16"/></svg>';
let map,layer,markerLayer,libraryPromise,initPromise,selected=null,tab='exam',expanded=new Set(),mode='center',matches=[],search='',loadErrors=0,loadedTiles=0;
let scope='all',catalog=getCatalog(scope),regions=catalog.regions,knowledge=catalog.knowledge;
const visibility={region:true,knowledge:true,child:true};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function leaflet(){
 if(window.L)return Promise.resolve(window.L);
 if(!libraryPromise)libraryPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='./vendor/leaflet/leaflet.js';s.onload=()=>resolve(window.L);s.onerror=()=>{libraryPromise=null;s.remove();reject(Error('library'));};document.head.append(s);});
 return libraryPromise;
}
export async function showCourseMap(){
 const root=document.querySelector('#course-view');
 if(!root.dataset.ready){build(root);root.dataset.ready='true';}
 if(!initPromise)initPromise=init().catch(()=>{initPromise=null;document.querySelector('#map-error').hidden=false;document.querySelector('#map-error p').textContent='地图组件暂时未加载，请重试。右侧考点目录仍可使用。';});
 await initPromise;
 if(map){map.invalidateSize();updateMarkers();}
}
function build(root){
 root.innerHTML=`<div class="course-banner"><div class="content course-heading"><div><span class="course-kicker">课程讲解</span><h1>上海景点地图</h1><p>从城市位置出发，认识景区与核心考点</p></div><label class="course-scope">2026 年考试范围<select id="course-language" aria-label="考试语种范围">${profiles.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select></label></div></div>
 <div class="content course-workspace"><section class="map-panel" aria-label="上海景点学习地图">
 <div id="shanghai-map" tabindex="0" aria-label="可拖拽的上海地图，使用方向键移动，使用加减键缩放"></div>
 <div class="map-top"><div class="map-search"><label for="course-query" class="sr-only">搜索景区、景点或历史名称</label><span aria-hidden="true">⌕</span><input id="course-query" type="search" placeholder="搜索景区、景点或历史名称" autocomplete="off" aria-controls="scene-search-results" aria-expanded="false"><div id="scene-search-results" class="search-results" hidden></div></div><div class="map-view-switch" aria-label="地图视角"><button data-view="city" aria-pressed="false">全市视图</button><button data-view="center" class="selected" aria-pressed="true">中心城区</button></div></div>
 <div class="north" aria-label="地图上方为北"><b>北</b><svg viewBox="0 0 30 38" aria-hidden="true"><path d="M15 2 28 35 15 27 2 35Z" fill="currentColor"/></svg></div>
 <div class="map-tools" aria-label="地图工具"><button data-map-action="zoom-in" aria-label="放大地图"><span aria-hidden="true">＋</span>放大</button><button data-map-action="zoom-out" aria-label="缩小地图"><span aria-hidden="true">−</span>缩小</button><button data-map-action="reset"><span aria-hidden="true">◎</span>重置视角</button><details class="map-layers"><summary><span aria-hidden="true">▱</span>图层</summary><div>${[['region','考试景区'],['knowledge','综合知识地点'],['child','子景点']].map(([key,label])=>`<label><input type="checkbox" data-layer="${key}" aria-label="${label}" checked>${label}</label>`).join('')}</div></details></div>
 <div class="map-legend" aria-label="标记图例"><span><i class="legend-region"></i>考试景区</span><span><i class="legend-knowledge"></i>综合知识地点</span><span><i class="legend-child"></i>子景点</span><span>数字为合并点位，点击展开</span></div>
 <div id="map-error" class="map-error" hidden><p>底图暂时未加载，仍可使用右侧考点目录。</p><button data-map-action="retry">重新加载底图</button></div>
 </section>
 <aside class="scene-panel" aria-label="景点分类导航"><div class="scene-panel-heading"><h2>${book}景点分类导航</h2><a href="${syllabusUrl}" target="_blank" rel="noopener">查看大纲</a></div><div class="scene-tabs" aria-label="景点分类"><button data-scene-tab="exam" class="selected" aria-pressed="true">考试景区</button><button data-scene-tab="knowledge" aria-pressed="false">综合知识</button></div><p id="scene-count" class="scene-count" role="status"></p><div id="scene-list" class="scene-list"></div><div class="scene-selection" hidden><div id="scene-selection-copy"><strong>选择一个景区</strong><p>点击地图标记或右侧目录，查看所含考点</p></div><button id="scene-open" class="primary" disabled>查看景区考点</button><p id="scene-status" class="scene-status" role="status"></p></div></aside>
 </div><div class="content course-footnote"><span>拖拽地图 · 滚轮缩放 · 地标为学习定位参考</span><a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">反馈地图位置</a></div>`;
 document.querySelector('#course-query').addEventListener('input',e=>{search=e.target.value;renderSearch();});
 document.querySelector('#course-query').addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeSearch();e.target.blur();}
  if(e.key==='Enter'&&matches.length){e.preventDefault();select(matches[0].id);closeSearch();}
  if(e.key==='ArrowDown'&&matches.length){e.preventDefault();document.querySelector('#scene-search-results button')?.focus();}
 });
 root.addEventListener('click',e=>{
  const scene=e.target.closest('[data-scene]');if(scene){select(scene.dataset.scene,scene.dataset.parent,scene.dataset.section);closeSearch();}
  const t=e.target.closest('[data-scene-tab]');if(t){tab=t.dataset.sceneTab;renderList();}
  const v=e.target.closest('[data-view]');if(v)view(v.dataset.view);
  const a=e.target.closest('[data-map-action]')?.dataset.mapAction;
  if(a==='zoom-in'&&map)map.zoomIn();if(a==='zoom-out'&&map)map.zoomOut();if(a==='reset')view('center');if(a==='retry')retry();
 });
 root.addEventListener('change',e=>{if(e.target.matches('[data-layer]')){visibility[e.target.dataset.layer]=e.target.checked;updateMarkers();}});
 document.querySelector('#course-language').addEventListener('change',e=>{
  scope=e.target.value;catalog=getCatalog(scope);regions=catalog.regions;knowledge=catalog.knowledge;
  selected=null;expanded.clear();search='';matches=[];document.querySelector('#course-query').value='';closeSearch();
  document.querySelector('.scene-selection').hidden=true;if(map)map.closePopup();renderList();view(mode);updateMarkers();
 });
 document.addEventListener('click',e=>{if(!e.target.closest('.map-search'))closeSearch();});
 document.querySelector('#scene-open').onclick=()=>{
  const s=findScene(selected,scope);if(!s)return;
  if((s.parentId||s.id)==='longhua'){location.hash='longhua';return;}
  const generated=generatedCourseForCatalog(s.parentId||s.id);if(generated){location.hash=courseHref(generated);return;}
  const parent=regions.find(x=>x.id===(s.parentId||s.id));
  if(parent){expanded.add(parent.id);tab='exam';renderList();const button=document.querySelector(`#scene-list [data-scene="${parent.children[0].id}"]`);button?.scrollIntoView({block:'nearest',behavior:reduced()?'instant':'smooth'});document.querySelector('#scene-status').textContent='已展开景区考点目录。景区讲解课程将在后续开放。';}
 };
 renderList();
}
async function init(){
 const L=await leaflet();
 map=L.map('shanghai-map',{zoomControl:false,attributionControl:true,minZoom:9,maxZoom:18,scrollWheelZoom:true,zoomSnap:.5,maxBounds:[[30.65,120.75],[31.95,122.25]],maxBoundsViscosity:.75});
 map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
 layer=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',updateWhenIdle:true,keepBuffer:2}).addTo(map);
 layer.on('tileload',()=>{loadedTiles++;document.querySelector('#map-error').hidden=true;});
 layer.on('tileerror',()=>{loadErrors++;if(loadErrors>=4&&loadedTiles===0)document.querySelector('#map-error').hidden=false;});
 markerLayer=L.layerGroup().addTo(map);
 L.control.scale({position:'bottomleft',imperial:false,maxWidth:90}).addTo(map);
 map.on('moveend',updateMarkers);view('center');
}
function view(name){
 mode=name;document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('selected',b.dataset.view===name);b.setAttribute('aria-pressed',b.dataset.view===name);});
 if(!map)return;
 const bounds=name==='city'?window.L.latLngBounds(getMapPoints(scope).map(p=>p.latlng)):[[31.173,121.438],[31.246,121.502]];
 map.fitBounds(bounds,{paddingTopLeft:name==='city'?[40,70]:[80,90],paddingBottomRight:name==='city'?[40,70]:[80,80],animate:!reduced(),maxZoom:name==='city'?10.5:13});
}
function retry(){
 loadErrors=0;loadedTiles=0;document.querySelector('#map-error').hidden=true;
 if(map)layer.redraw();else{initPromise=null;showCourseMap();}
}
function marker(scene,type){
 const active=scene.id===selected;
 const compact=map.getZoom()<13&&!active;
 const alignLeft=['bund','people','natural','xintiandi'].includes(scene.id);
 const html=`<span class="scene-marker ${type} ${alignLeft?'label-left':''} ${compact?'compact':''} ${active?'is-selected':''}">${pin}${type==='child'||compact?'':`<span>${esc(scene.short||scene.name)}</span>`}</span>`;
 const icon=window.L.divIcon({className:'scene-marker-wrap',html,iconSize:[30,34],iconAnchor:[15,30]});
 const m=window.L.marker(scene.latlng,{icon,title:scene.name,keyboard:true,riseOnHover:true,zIndexOffset:active?1000:type==='region'?500:0});
 m.bindTooltip(scene.name,{direction:'top',offset:[0,-25]});m.on('click',()=>select(scene.id));m.addTo(markerLayer);
}
function updateMarkers(){
 if(!map||!markerLayer)return;markerLayer.clearLayers();
 const unique=new Map();
 for(const p of getEntries(scope))if(p.latlng&&visibility[p.type]&&!unique.has(p.id))unique.set(p.id,p);
 // Cluster by screen distance. Every positioned entry remains represented at every zoom.
 const remaining=[...unique.values()].filter(p=>p.id!==selected),groups=[];
 while(remaining.length){
  const group=[remaining.shift()];
  // Compare with the seed rather than chaining neighbours across an entire district.
  for(let j=remaining.length-1;j>=0;j--)if(map.project(group[0].latlng).distanceTo(map.project(remaining[j].latlng))<42)group.push(...remaining.splice(j,1));
  groups.push(group);
 }
 for(const group of groups){
  if(group.length===1){marker(group[0],group[0].type);continue;}
  const L=window.L,bounds=L.latLngBounds(group.map(p=>p.latlng)),center=bounds.getCenter();
  const type=group.some(p=>p.type==='region')?'region':group.some(p=>p.type==='knowledge')?'knowledge':'child';
  const active=unique.get(selected),offset=active?map.project(center).subtract(map.project(active.latlng)):null;
  // Keep co-located reference entries clickable beside the highlighted selection.
  const anchor=offset&&offset.distanceTo(L.point(0,0))<42?(offset.x>=0?-24:62):19;
  const icon=L.divIcon({className:'scene-cluster-wrap',html:`<span class="scene-cluster ${type}">${group.length}</span>`,iconSize:[38,38],iconAnchor:[anchor,19]});
  const cluster=L.marker(center,{icon,title:`${group.length} 个考点，点击展开`,keyboard:true,zIndexOffset:2000});
  cluster.on('click',()=>{
   const spread=map.project(bounds.getNorthEast()).distanceTo(map.project(bounds.getSouthWest()));
   if(spread>45&&map.getZoom()<18){map.fitBounds(bounds,{padding:[90,100],maxZoom:Math.min(18,map.getZoom()+2),animate:!reduced()});return;}
   L.popup({maxWidth:300}).setLatLng(center).setContent(`<div class="cluster-points"><strong>附近 ${group.length} 个考点</strong>${group.map(p=>`<button data-scene="${p.id}">${esc(p.name)}<small>${esc(p.parentName||'')}</small></button>`).join('')}</div>`).openOn(map);
  });cluster.addTo(markerLayer);
 }
 const active=unique.get(selected);if(active)marker(active,active.type);
}
function select(id,parentId=null,section=null){
 if(id==='temple'){location.hash='longhua';return;}
 if(id==='longhua-kings'){location.hash='longhua/tianwang';return;}
 if(id==='longhua-main'){location.hash='longhua/daxiong';return;}
 if(id==='three-sages'){location.hash='longhua/sansheng';return;}
 const s=section==='knowledge'&&!parentId?getEntries(scope).find(p=>p.id===id&&p.type==='knowledge'):findScene(id,scope,parentId);if(!s)return;selected=id;
 const p=regions.find(x=>x.id===(s.parentId||id))||knowledge.find(x=>x.id===(s.parentId||id));
 tab=regions.some(x=>x.id===(s.parentId||id))?'exam':'knowledge';
 if(p?.children?.length)expanded.add(p.id);
 renderList();
 const position=s.latlng||p?.latlng;
 if(position&&map)map.flyTo(position,s.type==='child'&&s.latlng?16:s.type==='region'?14:14,{animate:!reduced(),duration:.7});
 document.querySelector('.scene-selection').hidden=false;
 document.querySelector('#scene-selection-copy').innerHTML=`<strong>${esc(s.name)}</strong><p>${esc(s.type==='child'?[s.parentName,s.context].filter(Boolean).join(' · '):(s.summary||'考试景点目录'))}</p>${s.aliases?.length?`<p>亦称：${esc(s.aliases.join('、'))}</p>`:''}<p>${esc(s.precision||'知识主题，无单一地理位置')}${s.locationNote?` · ${esc(s.locationNote)}`:''}</p>${s.source?`<a href="${esc(s.source)}" target="_blank" rel="noopener">查看位置来源 ↗</a>`:''}`;
 const button=document.querySelector('#scene-open');button.disabled=!regions.some(x=>x.id===(s.parentId||id));const generated=generatedCourseForCatalog(s.parentId||id);button.textContent=(s.parentId||id)==='longhua'?'进入龙华寺学习':generated?'进入'+generated.name+'学习':'查看景区考点';
 document.querySelector('#scene-status').textContent=!s.latlng?'该知识主题没有单一地理位置，目录保留其考查范围。':'已定位。当前开放地图与考点目录，景区课程将在后续开放。';
 updateMarkers();
 const row=document.querySelector(`#scene-list [data-scene="${id}"]`);if(row)row.scrollIntoView({block:'nearest',behavior:'instant'});
}
function renderList(){
 document.querySelector('[data-scene-tab="exam"]').textContent=`${scope==='all'||scope==='ko'?'景区与增补':'考试景区'}（${regions.length}）`;
 document.querySelector('#scene-count').textContent=`${profiles.find(p=>p.id===scope).name} · ${getMapPoints(scope).length} 个地图点位 · ${knowledge.length} 个知识主题`;
 document.querySelectorAll('[data-scene-tab]').forEach(b=>{const current=b.dataset.sceneTab===tab;b.classList.toggle('selected',current);b.setAttribute('aria-pressed',current);});
 const root=document.querySelector('#scene-list');
 const rows=tab==='exam'?regions:knowledge;
 root.innerHTML=rows.map(p=>{
  const open=expanded.has(p.id),current=selected===p.id||p.children?.some(c=>c.id===selected);
  return `<div class="scene-group ${current?'current':''}"><button class="scene-row" data-scene="${p.id}" data-section="${tab}" ${p.children?.length?`aria-expanded="${open}"`:''}>${p.image?`<img src="./assets/scenes/${p.image}.webp" alt="" width="94" height="60">`:`<span class="knowledge-icon">${book}</span>`}<span><strong>${esc(p.name)}</strong><small>${esc(p.summary||p.precision)}</small></span><span class="scene-chevron" aria-hidden="true">${open?'⌄':'›'}</span></button>${open&&p.children?.length?`<ul class="scene-children">${p.children.map(c=>`<li><button data-scene="${c.id}" data-parent="${p.id}" class="${selected===c.id?'selected':''}">${pin}<span>${esc(c.name)}${c.context?`<small>${esc(c.context)}</small>`:''}</span><span aria-hidden="true">›</span></button></li>`).join('')}</ul>`:''}</div>`;
 }).join('');
 // A second click collapses an open group's directory without losing the map selection.
 root.querySelectorAll('.scene-row[aria-expanded="true"]').forEach(b=>b.addEventListener('click',e=>{if(selected===b.dataset.scene){expanded.delete(b.dataset.scene);renderList();e.stopPropagation();}}));
}
function closeSearch(){document.querySelector('#scene-search-results').hidden=true;document.querySelector('#course-query').setAttribute('aria-expanded','false');}
function renderSearch(){
 const root=document.querySelector('#scene-search-results');matches=searchScenes(search,scope);root.hidden=!search.trim();
 document.querySelector('#course-query').setAttribute('aria-expanded',!root.hidden);
 root.innerHTML=matches.length?matches.map(s=>`<button data-scene="${s.id}" ${s.parentId?`data-parent="${s.parentId}"`:''}><span>${pin}</span><span><strong>${esc(s.name)}</strong><small>${esc(s.parentName|| (s.type==='region'?'考试景区':'综合知识'))}</small></span></button>`).join(''):'<p>当前语种范围内未找到相关景点，可切换“全部语种”搜索。</p>';
 root.querySelectorAll('button').forEach(b=>b.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();document.querySelector('#course-query').focus();}if(e.key==='ArrowDown'){e.preventDefault();b.nextElementSibling?.focus();}if(e.key==='ArrowUp'){e.preventDefault();if(b.previousElementSibling)b.previousElementSibling.focus();else document.querySelector('#course-query').focus();}}));
}
