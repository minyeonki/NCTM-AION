const menus=Object.freeze({
 director:['/director-hub','/students','/director/student-access','/finance','/workforce','/ai-workforce','/classes','/consult'],
 vice_director:['/vice-director-hub','/students','/director/student-access','/education-fee','/attendance','/consult','/tasks'],
 admin:['/admin-hub','/registrations','/attendance','/notice','/operations-calendar'],
 teacher:['/teacher-hub','/classes','/homework','/grading','/teacher-log','/celllog'],
 assistant:['/assistant-hub','/tasks','/workforce/time-clock','/workforce/payroll/my'],
 student:['/student-today','/student-timeline','/math-world','/sejong-world'],
 parent:['/parent']
});
export function hubMenu(identity){
 if(!identity?.verified || identity.active!==true || identity.mustChangePassword!==false || typeof identity.userId!=='string' || !identity.userId) return [];
 return Object.hasOwn(menus,identity.role)?[...menus[identity.role]]:[];
}
// Server-only contract: identity must come from verified HUB auth, never request JSON.
// Menu visibility is not authorization; each HUB route must enforce resource access.
