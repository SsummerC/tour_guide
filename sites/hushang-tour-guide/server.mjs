import http from 'node:http';
import {mkdirSync} from 'node:fs';
import worker from './dist/server/index.js';
import {database} from './scripts/local-db.mjs';
const args=process.argv.slice(2),getArg=(name,fallback)=>args.includes(name)?args[args.indexOf(name)+1]:fallback;
const host=getArg('--host','127.0.0.1'),port=Number(getArg('--port','4173'));
if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid preview port');
mkdirSync('.local',{recursive:true});const DB=database('.local/accounts.sqlite');
http.createServer(async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const request=new Request('http://'+host+':'+port+req.url,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks)});const response=await worker.fetch(request,{DB});res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch{res.writeHead(500);res.end('Preview error');}}).listen(port,host,()=>console.log('Local: http://'+host+':'+port));
