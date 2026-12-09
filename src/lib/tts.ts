export const voices = [
 {id:"alloy",name:"Alloy",style:"Ausgewogen · Klar",lang:"Multilingual",tone:"neutral"},
 {id:"echo",name:"Echo",style:"Warm · Tief",lang:"Multilingual",tone:"warm"},
 {id:"fable",name:"Fable",style:"Erzählerisch · Ausdrucksstark",lang:"Multilingual",tone:"story"},
 {id:"onyx",name:"Onyx",style:"Satt · Markant",lang:"Multilingual",tone:"deep"},
 {id:"nova",name:"Nova",style:"Hell · Freundlich",lang:"Multilingual",tone:"bright"},
 {id:"shimmer",name:"Shimmer",style:"Sanft · Präzise",lang:"Multilingual",tone:"soft"}
] as const;
export type VoiceId = typeof voices[number]["id"];
export function isVoiceId(value:string):value is VoiceId { return voices.some(v=>v.id===value); }
