import test from 'node:test';
import assert from 'node:assert/strict';
import {buildContext} from '../lib/context.mjs';
import {createMemory} from '../lib/memory.mjs';
test('context requires opt-in and excludes counseling and other owners',()=>{
 const records=['a','b'].map(owner=>createMemory(owner,{category:'goal',text:'수학 연구',consent:true}));
 const activities=[{owner:'a',kind:'learning',label:'수학',at:'2026-01-01T00:00:00Z',shareWithAI:true},{owner:'b',kind:'learning',label:'private',at:'2026-01-01T00:00:00Z',shareWithAI:true},{owner:'a',kind:'learning',label:'not shared',at:'2026-01-01T00:00:00Z'}];
 const args={owner:'a',query:'수학',records,activities,now:new Date('2026-12-03T00:00:00Z')};
 assert.equal(buildContext(args).memories.length,0);
 assert.equal(buildContext({...args,personalization:true,mode:'counsel'}).activities.length,0);
 const c=buildContext({...args,personalization:true});assert.equal(c.memories.length,1);assert.equal(c.memories[0].id,records[0].id);assert.equal(c.activities.length,1);
});
