import {randomUUID} from 'node:crypto';
const kinds=new Set(['interest','goal','concept','skill','activity','project','resource']);
const relations=new Set(['interested_in','requires','practices','supports','related_to','completed']);
export function addNode(owner,graph,input){
 if(!owner||input?.consent!==true||!kinds.has(input.kind)||typeof input.label!=='string'||!input.label.trim()||input.label.length>200)throw Error('Invalid node');
 const existing=graph.nodes.find(n=>n.owner===owner&&n.kind===input.kind&&n.label===input.label.trim());
 if(existing)return graph;
 return {...graph,nodes:[...graph.nodes,{id:randomUUID(),owner,kind:input.kind,label:input.label.trim(),source:'user_confirmed'}]};
}
export function addEdge(owner,graph,input){
 if(!owner||input?.consent!==true||!relations.has(input.relation)||input.from===input.to||![input.from,input.to].every(id=>graph.nodes.some(n=>n.owner===owner&&n.id===id)))throw Error('Invalid edge');
 if(graph.edges.some(e=>e.owner===owner&&e.from===input.from&&e.to===input.to&&e.relation===input.relation))return graph;
 return {...graph,edges:[...graph.edges,{id:randomUUID(),owner,from:input.from,to:input.to,relation:input.relation,source:'user_confirmed'}]};
}
export function neighborhood(owner,graph,id){
 if(!owner||!graph.nodes.some(n=>n.owner===owner&&n.id===id))return {nodes:[],edges:[]};
 const allowed=new Set(graph.nodes.filter(n=>n.owner===owner).map(n=>n.id));
 const edges=graph.edges.filter(e=>e.owner===owner&&allowed.has(e.from)&&allowed.has(e.to)&&(e.from===id||e.to===id)).slice(0,30);
 const ids=new Set([id,...edges.flatMap(e=>[e.from,e.to])]);
 return {nodes:graph.nodes.filter(n=>n.owner===owner&&ids.has(n.id)),edges};
}
export function removeNode(owner,graph,id){
 if(!owner||!graph.nodes.some(n=>n.owner===owner&&n.id===id))return graph;
 return {nodes:graph.nodes.filter(n=>!(n.owner===owner&&n.id===id)),edges:graph.edges.filter(e=>!(e.owner===owner&&(e.from===id||e.to===id)))};
}
