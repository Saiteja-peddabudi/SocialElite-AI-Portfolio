// Standalone educational simulation. Not the production MCP implementation.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
const hash = value => createHash('sha256').update(value).digest('hex');
const MIN = 60_000;
export function makeDemo({key, now=()=>Date.now()} = {}) {
 if (!key) throw Error('A synthetic demo key is required');
 const drafts=new Map();
 const profile=()=>({username:'example_account',followers:120,posts:8,synthetic:true});
 const saveDraft=({caption,media})=>{
  if(typeof caption!=='string'||caption.length>2200||!Array.isArray(media)||media.length<1||media.length>10||!media.every(m=>typeof m==='string'&&m.startsWith('https://media.example.invalid/'))) throw Error('Invalid synthetic draft');
  const data={caption,media:[...media]};const id=hash(JSON.stringify(data));
  if(!drafts.has(id))drafts.set(id,{id,...data,phase:'draft'});
  return structuredClone(drafts.get(id));
 };
 const codeFor=(id,at)=>createHmac('sha256',key).update(`demo-schedule:${id}:${at}`).digest('hex');
 const schedule=({id,at,code})=>{
  const d=drafts.get(id);if(!d||d.phase!=='draft')throw Error('Draft unavailable');
  const t=Date.parse(at),lead=t-now();if(!Number.isFinite(t)||new Date(t).toISOString()!==at||lead<45*MIN||lead>30*24*60*MIN)throw Error('Time outside approved window');
  if(typeof code!=='string'||!/^[0-9a-f]{64}$/.test(code)||!timingSafeEqual(Buffer.from(code,'hex'),Buffer.from(codeFor(id,at),'hex')))throw Error('Approval invalid');
  d.phase='scheduled';d.at=at;return structuredClone(d);
 };
 const cancel=id=>{const d=drafts.get(id);if(!d||!['draft','scheduled'].includes(d.phase))throw Error('Cannot cancel');d.phase='cancelled';return structuredClone(d);};
 const calendar=()=>structuredClone([...drafts.values()].filter(d=>d.at));
 return {profile,saveDraft,codeFor,schedule,cancel,calendar};
}
