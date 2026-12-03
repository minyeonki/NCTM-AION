export const ACCOUNT_ROLES=Object.freeze(['director','vice_director','admin','teacher','assistant','student','parent']);
export function passwordChecks(value){
 const s=typeof value==='string'?value:'';
 return {length:s.length>=8,uppercase:/[A-Z]/.test(s),lowercase:/[a-z]/.test(s),number:/[0-9]/.test(s),special:/[!-/:-@\x5b-\x60\x7b-\x7e]/.test(s),noWhitespace:! /\s/.test(s)};
}
export function validPassword(value){return Object.values(passwordChecks(value)).every(Boolean);}
export function canManageAccounts(identity){return identity?.verified===true&&identity.active===true&&identity.mustChangePassword===false&&['director','vice_director'].includes(identity.role);}
export function canChangeOwnPassword(identity,target){return identity?.verified===true&&identity.active===true&&typeof identity.userId==='string'&&identity.userId.length>0&&identity.userId===target;}
export function canChangeLoginId(){return false;}
// Policy helpers only. Enforce on HUB server and auth provider, never trust client identity.
