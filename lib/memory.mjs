import { randomUUID } from 'node:crypto';
const categories=new Set(['interest','goal','preference','learning','routine','project']);
export function createMemory(owner,input,now=new Date()){
 if(typeof owner!=='string'||!owner||input?.consent!==true||!categories.has(input.category)||typeof input.text!=='string'||!input.text.trim()||input.text.length>500)throw new Error('Invalid memory or missing consent');
 return {id:randomUUID(),owner,category:input.category,text:input.text.trim(),source:'user_confirmed',createdAt:now.toISOString(),updatedAt:now.toISOString(),active:true};
}
export function retrieveMemory(owner,records,query,limit=5){
 if(!owner||typeof query!=='string'||!Array.isArray(records))return [];
 const terms=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(x=>x.length>1);
 return records.filter(x=>x?.owner===owner&&x.active===true&&x.source==='user_confirmed'&&categories.has(x.category)&&typeof x.text==='string').map(x=>({x,score:terms.filter(t=>x.text.toLowerCase().includes(t)).length})).filter(y=>y.score>0).sort((a,b)=>b.score-a.score||String(b.x.updatedAt).localeCompare(String(a.x.updatedAt))).slice(0,Math.max(0,Math.min(10,Number.isInteger(limit)?limit:5))).map(y=>({id:y.x.id,category:y.x.category,text:y.x.text}));
}
export function forgetMemory(owner,records,id){return records.filter(x=>!(x.owner===owner&&x.id===id));}
