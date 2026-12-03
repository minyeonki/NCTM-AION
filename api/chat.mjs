import { timingSafeEqual } from 'node:crypto';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 const secret=process.env.AION_TEST_TOKEN;
 const supplied=String(req.headers.authorization||'');
 const expected='Bearer '+secret;
 if(!secret||Buffer.byteLength(supplied)!==Buffer.byteLength(expected)||!timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))return res.status(401).json({error:'Unauthorized'});
 if(!process.env.OPENAI_API_KEY||!process.env.AION_MODEL)return res.status(503).json({error:'AI not configured'});
 const messages=req.body?.messages;
 if(!Array.isArray(messages)||!messages.length||messages.length>12||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>2000)||messages.at(-1).role!=='user')return res.status(400).json({error:'Invalid messages'});
 try{
 const upstream=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+process.env.OPENAI_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.AION_MODEL,instructions:'You are NCTM AION, a helpful educational assistant. Respond in the user language. Be age appropriate, acknowledge uncertainty, protect privacy, and do not claim to have searched the web.',input:messages.map(m=>({role:m.role,content:m.content})),max_output_tokens:800,store:false}),signal:AbortSignal.timeout(25000)});
 if(!upstream.ok)return res.status(502).json({error:'AI provider unavailable'});
 const data=await upstream.json();const answer=(data.output||[]).flatMap(x=>x.type==='message'?x.content||[]:[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n');
 if(!answer)return res.status(502).json({error:'No text response'});
 return res.status(200).json({answer});
 }catch{return res.status(502).json({error:'AI request failed'});}
}
