import test from 'node:test';
import assert from 'node:assert/strict';
import {validPassword,canManageAccounts,canChangeOwnPassword,canChangeLoginId} from '../lib/account-policy.mjs';
test('password requirements',()=>{assert.equal(validPassword('Example1!'),true);for(const s of ['example1!','EXAMPLE1!','Example!!','Example12','Ab1!','Example 1!'])assert.equal(validPassword(s),false);});
test('only verified active directors issue accounts',()=>{const i={verified:true,active:true,mustChangePassword:false,userId:'a'};for(const role of ['director','vice_director'])assert.equal(canManageAccounts({...i,role}),true);for(const role of ['student','parent','teacher','assistant','admin'])assert.equal(canManageAccounts({...i,role}),false);assert.equal(canManageAccounts({...i,role:'director',verified:false}),false);assert.equal(canChangeOwnPassword(i,'a'),true);assert.equal(canChangeOwnPassword(i,'b'),false);assert.equal(canChangeLoginId(),false);});
