// R2 is private. Only unguessable, individually selected media URLs are public.
export const MEDIA_ORIGIN = "https://mcp.example.invalid";
export const MEDIA_KEY = /^[a-f0-9]{32}-[a-f0-9]{64}\.(jpg|mp4)$/;
export function hostedKey(value:string):string|null {
  try { const u=new URL(value); const key=u.pathname.slice("/media/".length);
    return u.origin===MEDIA_ORIGIN && u.pathname==="/media/"+key && !u.search && !u.hash && !u.username && !u.password && MEDIA_KEY.test(key)?key:null;
  } catch{return null;}
}
export function mediaType(key:string){return key.endsWith(".jpg")?"image/jpeg":"video/mp4";}
export function mediaLimit(key:string){return key.endsWith(".jpg")?8*1024*1024:90*1024*1024;}
export async function serveHostedMedia(req:Request,bucket:R2Bucket|undefined):Promise<Response>{
  const plain=(status:number,headers:Record<string,string>={})=>new Response(null,{status,headers:{"Cache-Control":"no-store",...headers}});
  if(!["GET","HEAD"].includes(req.method))return plain(405,{Allow:"GET, HEAD"});
  const key=hostedKey(req.url);if(!key||!bucket)return plain(404);
  try{
    const head=await bucket.head(key);if(!head||head.size<=0||head.size>mediaLimit(key)||head.httpMetadata?.contentType!==mediaType(key))return plain(404);
    const headers=new Headers({"Content-Type":mediaType(key),"Content-Length":String(head.size),"Accept-Ranges":"bytes","ETag":head.httpEtag,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"});
    if(req.method==="HEAD")return new Response(null,{headers});
    let range:{offset:number;length:number}|undefined;
    const raw=req.headers.get("Range");
    if(raw){
      const m=/^bytes=(\d*)-(\d*)$/.exec(raw);let start:number,end:number;
      if(!m||(!m[1]&&!m[2]))return plain(416,{"Content-Range":`bytes */${head.size}`});
      if(!m[1]){const n=Number(m[2]);start=Math.max(0,head.size-n);end=head.size-1;}
      else{start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),head.size-1):head.size-1;}
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=head.size||end<start)return plain(416,{"Content-Range":`bytes */${head.size}`});
      range={offset:start,length:end-start+1};headers.set("Content-Length",String(range.length));headers.set("Content-Range",`bytes ${start}-${end}/${head.size}`);
    }
    const body=await bucket.get(key,{onlyIf:{etagMatches:head.etag},...(range?{range}:{})});
    if(!body||!("body" in body))return plain(409);
    return new Response(body.body,{status:range?206:200,headers});
  }catch{return plain(503);}
}
