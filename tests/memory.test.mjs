import test from 'node:test';
import assert from 'node:assert/strict';
import {createMemory,retrieveMemory,forgetMemory} from '../lib/memory.mjs';
test('requires explicit consent and allowed category',()=>{assert.throws(()=>createMemory('a',{category:'goal',text:'수학'}));assert.throws(()=>createMemory('a',{category:'counsel',text:'private',consent:true}));});
test('isolates owners and retrieves relevant memories',()=>{const a=createMemory('a',{category:'goal',text:'반도체 연구',consent:true});const b=createMemory('b',{category:'goal',text:'반도체 설계',consent:true});assert.deepEqual(retrieveMemory('a',[a,b],'반도체').map(x=>x.id),[a.id]);assert.equal(retrieveMemory('a',[a,b],'축구').length,0);assert.deepEqual(forgetMemory('a',[a,b],b.id),[a,b]);assert.deepEqual(forgetMemory('a',[a,b],a.id),[b]);});
