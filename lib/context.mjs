import {retrieveMemory} from './memory.mjs';
import {neighborhood} from './knowledge-graph.mjs';
export function buildContext({owner,query,mode='chat',records=[],graph={nodes:[],edges:[]},activities=[],now=new Date(),personalization=false}){
 if(typeof owner!=='string'||!owner||typeof query!=='string'||query.length>2000)throw Error('Invalid context');
 if(!['chat','search','learning','career','counsel','create'].includes(mode))throw Error('Invalid mode');
 const base={mode,now:now.toISOString(),personalization:false,memories:[],knowledge:[],activities:[]};
 if(personalization!==true||mode==='counsel')return base;
 const terms=query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(t=>t.length>1);
 const nodes=graph.nodes.filter(n=>n.owner===owner&&n.source==='user_confirmed'&&typeof n.label==='string'&&terms.some(t=>n.label.toLowerCase().includes(t))).slice(0,3);
 const knowledge=nodes.map(n=>{const g=neighborhood(owner,graph,n.id);return {nodes:g.nodes.map(({id,kind,label})=>({id,kind,label})),edges:g.edges.filter(e=>e.source==='user_confirmed').map(({from,to,relation})=>({from,to,relation}))}});
 const recent=activities.filter(a=>a?.owner===owner&&a.shareWithAI===true&&['learning','world','project'].includes(a.kind)&&typeof a.label==='string'&&Number.isFinite(Date.parse(a.at))&&Date.parse(a.at)<=now.getTime()).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)).slice(0,5).map(a=>({kind:a.kind,label:a.label.slice(0,200),at:a.at}));
 return {...base,personalization:true,memories:retrieveMemory(owner,records,query),knowledge,activities:recent};
}
