import {readFile,writeFile,mkdir,readdir,cp} from 'node:fs/promises';
import path from 'node:path';
import {getMapPoints} from '../dist/scene-data.js';
const assets={};
async function walk(dir){for(const f of await readdir(dir,{withFileTypes:true})){if(f.name==='server'||f.name==='.openai'||f.name==='drizzle')continue;const p=path.join(dir,f.name);if(f.isDirectory())await walk(p);else{const ext=path.extname(p).slice(1),type=({html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',png:'image/png',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg'})[ext]||'application/octet-stream';assets['/'+path.relative('dist',p).replaceAll('\\','/')]=[type,(await readFile(p)).toString('base64')];}}}
await walk('dist');await mkdir('dist/server',{recursive:true});await mkdir('dist/.openai',{recursive:true});
const api=(await readFile('worker/api.js','utf8')).replaceAll('export async function','async function');
const media=(await readFile('worker/media.js','utf8')).replaceAll('export async function','async function');
const code=api+'\n'+media+'\nconst assets='+JSON.stringify(assets)+';\nconst allowedScenes=new Set('+JSON.stringify(getMapPoints().map(p=>p.id))+');\n'+`
export default {async fetch(req,env){
 const url=new URL(req.url);if(url.pathname==='/media/longhua-immersive-20261221.mp4')return courseVideo(req);if(url.pathname.startsWith('/api/'))return api(req,env,allowedScenes);
 if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
 const asset=assets[url.pathname==='/'?'/index.html':url.pathname];if(!asset)return new Response('Not found',{status:404});
 return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':asset[0],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN'}});
}};`;
await writeFile('dist/server/index.js',code);await cp('.openai/hosting.json','dist/.openai/hosting.json');await cp('drizzle','dist/drizzle',{recursive:true});
console.log('Built Worker with '+Object.keys(assets).length+' public assets and account API');
