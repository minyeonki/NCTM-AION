import test from 'node:test';
import assert from 'node:assert/strict';
import {hubMenu} from '../lib/hub-access.mjs';
const base={verified:true,active:true,mustChangePassword:false,userId:'test'};
test('student cannot see finance',()=>assert.ok(!hubMenu({...base,role:'student'}).includes('/finance')));
test('parent receives only parent entry',()=>assert.deepEqual(hubMenu({...base,role:'parent'}),['/parent']));
test('unverified inactive unknown and password change fail closed',()=>{for(const x of [{verified:false},{active:false},{role:'unknown'},{mustChangePassword:true}])assert.deepEqual(hubMenu({...base,role:'director',...x}),[])});
