// Serve only the approved, version-pinned course video. Keep media out of the Worker bundle.
const videoOrigin='https://raw.githubusercontent.com/SsummerC/tour_guide/48d7aa56f683aae632cf10a987b930a53b7ab647/sites/hushang-tour-guide/media/longhua-immersive-20261221.mp4';
export async function courseVideo(req,fetchMedia=fetch){
 if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
 const upstreamHeaders=new Headers({'Accept-Encoding':'identity'});
 for(const key of ['Range','If-Range'])if(req.headers.has(key))upstreamHeaders.set(key,req.headers.get(key));
 try{
  const result=await fetchMedia(videoOrigin,{method:req.method,headers:upstreamHeaders});
  if(![200,206,416].includes(result.status)){await result.body?.cancel();return new Response('视频暂时无法加载，请稍后重试。',{status:502});}
  const headers=new Headers({'Content-Type':'video/mp4','Accept-Ranges':'bytes','Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'});
  for(const key of ['Content-Length','Content-Range','ETag','Last-Modified'])if(result.headers.has(key))headers.set(key,result.headers.get(key));
  return new Response(req.method==='HEAD'?null:result.body,{status:result.status,headers});
 }catch{return new Response('视频暂时无法加载，请稍后重试。',{status:502});}
}
