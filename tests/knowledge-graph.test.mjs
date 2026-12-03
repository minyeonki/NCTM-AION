import test from 'node:test';
import assert from 'node:assert/strict';
import {addNode,addEdge,neighborhood,removeNode} from '../lib/knowledge-graph.mjs';
test('consent, isolation, duplicate prevention and deletion',()=>{
 let g={nodes:[],edges:[]};
 assert.throws(()=>addNode('a',g,{kind:'goal',label:'math'}));
 for(const [owner,kind,label] of [['a','goal','research'],['a','concept','algebra'],['b','concept','algebra']])g=addNode(owner,g,{kind,label,consent:true});
 const [a,b,c]=g.nodes;
 assert.throws(()=>addEdge('a',g,{from:a.id,to:c.id,relation:'requires',consent:true}));
 const edge={from:a.id,to:b.id,relation:'requires',consent:true};
 g=addEdge('a',g,edge);
 assert.equal(addEdge('a',g,edge).edges.length,1);
 assert.equal(neighborhood('a',g,a.id).nodes.length,2);
 assert.equal(neighborhood('b',g,a.id).nodes.length,0);
 assert.equal(removeNode('b',g,a.id).nodes.length,3);
 g=removeNode('a',g,b.id);
 assert.equal(g.edges.length,0);assert.equal(g.nodes.length,2);
});
