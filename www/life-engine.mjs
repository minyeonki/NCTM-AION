// Virtual world schedules; no background tracking or real-world predictions.
export const PEOPLE = Object.freeze([
 {id:"researcher",name:"AI 연구원",place:"반도체 연구소",start:9,end:18,topic:"전력 효율",concept:"비율과 함수"},
 {id:"professor",name:"공학 교수",place:"미래 대학",start:10,end:16,topic:"도시 교통 설계",concept:"기하와 통계"},
 {id:"designer",name:"게임 개발자",place:"창작 스튜디오",start:12,end:21,topic:"캐릭터 이동",concept:"좌표와 벡터"},
 {id:"mentor",name:"언어 멘토",place:"THE LINE",start:8,end:22,topic:"국제 교류",concept:"외국어 의사소통"}
].map(Object.freeze));
export function worldAt(hour) {
 if(!Number.isInteger(hour)||hour<0||hour>23) throw new RangeError("hour");
 return PEOPLE.map(p=>({...p,available:hour>=p.start&&hour<p.end}));
}
export function encounter(state,{personId,hour,day}) {
 if(!state||!Array.isArray(state.events)||!Number.isInteger(day)||day<0) throw new TypeError("state/day");
 const person=worldAt(hour).find(p=>p.id===personId);
 if(!person?.available) return {state,offer:null};
 const id=day+":"+personId;
 if(state.events.some(e=>e.id===id)) return {state,offer:null};
 const event={id,kind:"virtual_encounter",personId,day,hour,concept:person.concept};
 return {state:{...state,events:[...state.events,event]},offer:{personId,topic:person.topic,concept:person.concept,optional:true}};
}
