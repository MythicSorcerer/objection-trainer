import type {Scenario} from './bank.ts';
export type Line={speaker:'Prosecution'|'Witness'|'Defense'|'Judge'; text:string};
export function opening(s:Scenario):Line[]{return [{speaker:'Prosecution',text:s.phase==='answer'?'Please answer the question put to you.':s.prompt},...(s.phase==='answer'?[{speaker:'Witness' as const,text:s.prompt}]:[])];}
export function ruling(s:Scenario,choice:string,correct:boolean):Line[]{return [{speaker:'Defense',text:`Objection, ${choice.toLowerCase()}${s.phase==='answer'?'; move to strike':''}.`},{speaker:'Judge',text:`${correct && choice!=='No objection'?'Sustained':'Overruled'}. ${s.explanation}`}];}
