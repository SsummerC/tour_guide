const encoder=new TextEncoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)));
export async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-256'},key,256));
}
const equal=(a,b)=>{let diff=a.length^b.length;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^(b.charCodeAt(i)||0);return diff===0;};
const cookieName='__Host-tour_session';
const cookie=(token,age=604800)=>`${cookieName}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
const json=(body,status=200,headers={})=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}});
async function session(req,db){
 const token=req.headers.get('Cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1);
 if(!token||!/^[a-f0-9]{64}$/.test(token))return null;
 return db.prepare('SELECT u.id,u.username FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?').bind(await digest(token),Date.now()).first();
}
async function limit(db,key,max){
 const now=Date.now(),bucket=await digest(key+':'+Math.floor(now/900000));
 const result=await db.prepare('INSERT INTO auth_limits(bucket,attempts,expires_at) VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts').bind(bucket,now+900000).first();
 return result.attempts<=max;
}
export async function api(req,env,allowedScenes){
 const path=new URL(req.url).pathname,db=env.DB;
 if(!db)return json({error:'账户服务暂时不可用，请稍后重试。'},503);
 try{
 if(req.method==='GET'&&path==='/api/account'){
  const user=await session(req,db);if(!user)return json({user:null});
  const {results}=await db.prepare('SELECT scene_id,updated_at FROM progress WHERE user_id=? ORDER BY updated_at DESC').bind(user.id).all();
  return json({user:{username:user.username},progress:results});
 }
 if(req.method!=='POST')return json({error:'请求不支持。'},405);
 if(req.headers.get('Origin')!==new URL(req.url).origin||!req.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'请求来源无效，请刷新网页后重试。'},403);
 if(Number(req.headers.get('Content-Length')||0)>2048)return json({error:'提交内容过长。'},413);
 const raw=await req.text();if(encoder.encode(raw).length>2048)return json({error:'提交内容过长。'},413);
 let body;try{body=JSON.parse(raw);}catch{return json({error:'提交内容无效。'},400);}
 if(!body||typeof body!=='object')return json({error:'提交内容无效。'},400);
 if(path==='/api/register'||path==='/api/login'){
  const username=typeof body.username==='string'?body.username.normalize('NFKC').trim():'';
  const password=typeof body.password==='string'?body.password:'';
  if(!/^[\p{L}\p{N}_-]{3,24}$/u.test(username)||password.length<12||password.length>128)return json({error:'账户名需为 3–24 位中英文、数字、下划线或短横线；密码需为 12–128 位。'},400);
  const key=username.toLocaleLowerCase('en-US');
  const ip=req.headers.get('CF-Connecting-IP')||'unknown';
  const limits=await Promise.all([limit(db,'ip:'+ip,30),limit(db,'name:'+key,12)]);
  if(limits.includes(false))return json({error:'操作过于频繁，请 15 分钟后重试。'},429,{'Retry-After':'900'});
  // Bounded housekeeping; never store plaintext passwords or raw session tokens.
  await db.batch([db.prepare('DELETE FROM auth_limits WHERE bucket IN (SELECT bucket FROM auth_limits WHERE expires_at<? LIMIT 100)').bind(Date.now()),db.prepare('DELETE FROM sessions WHERE token_hash IN (SELECT token_hash FROM sessions WHERE expires_at<? LIMIT 100)').bind(Date.now())]);
  let user=await db.prepare('SELECT * FROM users WHERE username_key=?').bind(key).first();
  if(path==='/api/register'){
   if(user)return json({error:'该账户名已被使用，请换一个。'},409);
   const salt=random(16);user={id:crypto.randomUUID(),username};
   try{await db.prepare('INSERT INTO users(id,username,username_key,salt,password_hash,created_at) VALUES (?,?,?,?,?,?)').bind(user.id,username,key,salt,await passwordHash(password,salt),Date.now()).run();}
   catch(e){if(String(e).includes('UNIQUE'))return json({error:'该账户名已被使用，请换一个。'},409);throw e;}
  }else{
   const hash=await passwordHash(password,user?.salt||'dummy-salt-for-unknown-account');
   if(!user||!equal(hash,user.password_hash))return json({error:'账户名或密码不正确。'},401);
  }
  const token=random(32);
  await db.prepare('INSERT INTO sessions(token_hash,user_id,expires_at) VALUES (?,?,?)').bind(await digest(token),user.id,Date.now()+604800000).run();
  return json({user:{username:user.username}},200,{'Set-Cookie':cookie(token)});
 }
 const user=await session(req,db);if(!user)return json({error:'请先登录。'},401);
 if(path==='/api/logout'){
  const token=req.headers.get('Cookie').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'=')).slice(cookieName.length+1);
  await db.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await digest(token)).run();
  return json({ok:true},200,{'Set-Cookie':cookie('',0)});
 }
 if(path==='/api/progress'){
  if(!allowedScenes.has(body.sceneId)||typeof body.mastered!=='boolean')return json({error:'请选择有效考点。'},400);
  if(body.mastered)await db.prepare('INSERT INTO progress(user_id,scene_id,updated_at) VALUES (?,?,?) ON CONFLICT(user_id,scene_id) DO UPDATE SET updated_at=excluded.updated_at').bind(user.id,body.sceneId,Date.now()).run();
  else await db.prepare('DELETE FROM progress WHERE user_id=? AND scene_id=?').bind(user.id,body.sceneId).run();
  return json({ok:true});
 }
 return json({error:'页面不存在。'},404);
 }catch{return json({error:'账户服务暂时不可用，请稍后重试。'},503);}
}
