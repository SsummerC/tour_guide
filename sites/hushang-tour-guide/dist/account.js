import {getMapPoints} from './scene-data.js?v=6';
const points=getMapPoints(),byId=new Map(points.map(p=>[p.id,p]));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let user=null,progress=[],mode='login',busy=false,revision=0;
const modal=document.createElement('dialog');modal.className='account-dialog';modal.setAttribute('aria-labelledby','account-title');document.body.append(modal);
async function request(path,body){const r=await fetch('/api/'+path,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});const d=await r.json();if(!r.ok){if(r.status===401&&path!=='login'){user=null;progress=[];paintHome();}throw Error(d.error||'暂时无法连接账户服务。');}return d;}
async function refresh(){const current=++revision;try{const d=await request('account');if(current!==revision)return;user=d.user;progress=d.progress||[];paintHome();}catch{if(current===revision){user=null;progress=[];paintHome();}}}
function paintHome(){
 const name=document.querySelector('.guest-label');name.textContent=user?user.username:'未登录';
 const values=[user?progress.length:'—',user?'0':'—',user?'0':'—','—'];document.querySelectorAll('.stats strong').forEach((el,i)=>el.textContent=values[i]);
 document.querySelector('.stats button span:last-child').textContent='已掌握考点';
 document.querySelector('.overview-note').textContent=user?`已掌握 ${progress.length} / ${points.length} 个考点 · 在学习中心管理进度`:'登录后，在这里查看你的每一步成长';
 const recent=progress.length?byId.get(progress[0].scene_id):null;
 document.querySelector('.continue-copy h3').textContent=recent?'回顾：'+recent.name:'从第一站开始';
 document.querySelector('.continue-copy p').textContent=user?(recent?'你的掌握记录已保存，可随时继续复习。':'还没有掌握记录，打开学习中心制定第一步。'):'公开景点地图已开放，登录后可保存学习进度。';
 document.querySelector('.avatar').setAttribute('aria-label',user?'个人账户：'+user.username:'个人账户，登录或注册');
}
function form(){
 modal.classList.remove('learning-dialog');modal.innerHTML=`<button class="account-close" aria-label="关闭个人账户">×</button><span class="account-eyebrow">沪上导游 · 个人账户</span><h2 id="account-title">${mode==='register'?'创建你的学习账户':'欢迎回来'}</h2><p class="account-intro">${mode==='register'?'注册后，把每一步学习进展保存下来。':'登录后，继续你的上海学习之旅。'}</p><div class="auth-tabs"><button data-auth-mode="login" aria-pressed="${mode==='login'}">登录</button><button data-auth-mode="register" aria-pressed="${mode==='register'}">注册</button></div><form id="account-form"><label>账户名<input name="username" autocomplete="username" required minlength="3" maxlength="24" placeholder="3–24 位中英文、数字、_ 或 -"></label><label>密码<span class="password-field"><input name="password" type="password" autocomplete="${mode==='register'?'new-password':'current-password'}" required minlength="12" maxlength="128" placeholder="12–128 位密码"><button type="button" data-password aria-label="显示密码">显示</button></span></label>${mode==='register'?'<label>确认密码<input name="confirm" type="password" autocomplete="new-password" required minlength="12" maxlength="128" placeholder="再次输入密码"></label><p class="account-hint">账户名忽略大小写且不能重复。请记住密码，目前暂不支持自助找回。</p>':''}<p class="account-error" role="alert"></p><button type="submit" class="primary account-submit">${mode==='register'?'注册并登录':'登录'}</button></form><p class="account-public">无需登录也可浏览首页公告和上海景点地图。</p>`;
}
function center(){
 modal.classList.add('learning-dialog');modal.innerHTML=`<button class="account-close" aria-label="关闭个人账户">×</button><span class="account-eyebrow">个人账户 / 学习中心</span><h2 id="account-title">${esc(user.username)}，你的学习进度</h2><p class="account-intro">按自己的学习情况标记已掌握考点，进度会保存到当前账户。</p><div class="account-summary"><div><strong>${progress.length}<small> / ${points.length}</small></strong><span>已掌握考点</span></div><div><strong>0</strong><span>口语练习</span></div><div><strong>0</strong><span>模拟考试</span></div></div><progress max="${points.length}" value="${progress.length}" aria-label="考点掌握进度"></progress><p class="account-hint">口语练习与模拟考试尚未开放。勾选表示你自评已掌握，不代表完成官方课程。</p><label class="mastery-search">查找考点<input id="mastery-query" type="search" placeholder="搜索名称或历史名称"></label><p class="account-error" role="alert"></p><div class="mastery-list" aria-label="考点掌握清单"></div><div class="account-actions"><button class="text-button" data-account-map>浏览景点地图</button><button class="account-logout" data-logout>退出登录</button></div>`;renderChecklist('');
}
function renderChecklist(q){const done=new Set(progress.map(p=>p.scene_id));const rows=points.filter(p=>[p.name,...(p.aliases||[])].some(s=>s.includes(q.trim())));modal.querySelector('.mastery-list').innerHTML=rows.length?rows.map(p=>`<label><input type="checkbox" data-mastery="${p.id}" ${done.has(p.id)?'checked':''}><span>${esc(p.name)}<small>${esc(p.parentName|| (p.type==='region'?'考试景区':'综合知识地点'))}</small></span><a href="#map" data-account-map aria-label="在地图查看${esc(p.name)}">查看地图</a></label>`).join(''):'<p>没有找到相关考点。</p>';}
export function openAccount(){if(busy)return;if(user)center();else form();if(!modal.open)modal.showModal();}
modal.addEventListener('click',async e=>{
 if(e.target.closest('.account-close'))modal.close();
 const m=e.target.closest('[data-auth-mode]');if(m&&!busy){mode=m.dataset.authMode;form();}
 if(e.target.closest('[data-password]')){const input=modal.querySelector('[name=password]');input.type=input.type==='password'?'text':'password';e.target.textContent=input.type==='password'?'显示':'隐藏';e.target.setAttribute('aria-label',input.type==='password'?'显示密码':'隐藏密码');}
 if(e.target.closest('[data-account-map]')){modal.close();location.hash='map';}
 if(e.target.closest('[data-logout]')&&!busy){busy=true;e.target.disabled=true;try{await request('logout',{});revision++;user=null;progress=[];paintHome();mode='login';form();}catch(err){modal.querySelector('.account-error').textContent=err.message;e.target.disabled=false;}finally{busy=false;}}
});
modal.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;const f=new FormData(e.target),password=f.get('password');const error=modal.querySelector('.account-error');error.textContent='';
 if(mode==='register'&&password!==f.get('confirm')){error.textContent='两次输入的密码不一致。';return;}
 busy=true;const button=modal.querySelector('[type=submit]');button.disabled=true;button.textContent='正在提交…';modal.querySelectorAll('[data-auth-mode]').forEach(b=>b.disabled=true);
 try{await request(mode==='register'?'register':'login',{username:f.get('username'),password});await refresh();if(!user)throw Error('登录状态未能保存，请允许本站 Cookie 后重试。');center();}catch(err){error.textContent=err.message;button.disabled=false;button.textContent=mode==='register'?'注册并登录':'登录';modal.querySelectorAll('[data-auth-mode]').forEach(b=>b.disabled=false);}finally{busy=false;}
});
modal.addEventListener('input',e=>{if(e.target.id==='mastery-query')renderChecklist(e.target.value);});
modal.addEventListener('change',async e=>{
 const id=e.target.dataset.mastery;if(!id)return;if(busy){e.target.checked=!e.target.checked;return;}busy=true;modal.querySelectorAll('[data-mastery]').forEach(i=>i.disabled=true);
 try{await request('progress',{sceneId:id,mastered:e.target.checked});await refresh();if(!user){form();return;}const query=modal.querySelector('#mastery-query').value;center();modal.querySelector('#mastery-query').value=query;renderChecklist(query);}catch(err){if(!user)form();else{e.target.checked=!e.target.checked;modal.querySelectorAll('[data-mastery]').forEach(i=>i.disabled=false);}modal.querySelector('.account-error').textContent=err.message;}finally{busy=false;}
});
refresh();
window.addEventListener('focus',()=>{if(!busy)refresh().then(()=>{if(modal.open){if(user)center();else form();}});});
