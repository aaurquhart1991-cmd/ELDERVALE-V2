export const level=(xp:number)=>{let points=0;for(let l=1;l<99;l++){points+=Math.floor(l+300*2**(l/7));if(xp<Math.floor(points/4))return l}return 99}
export const catalog={Logs:{price:4,attack:0,defence:0,level:1},Ore:{price:6,attack:0,defence:0,level:1},"Bronze sword":{price:25,attack:3,defence:0,level:1},"Iron sword":{price:80,attack:6,defence:0,level:5},"Bronze shield":{price:30,attack:0,defence:2,level:1},"Raw shrimp":{price:5,attack:0,defence:0,level:1}} as const
export type Item=keyof typeof catalog
export type Profile={coins:number,bank:string[],tutorial:number}
export const initialProfile:Profile={coins:100,bank:[],tutorial:0}
export function loadProfile():Profile{try{const p=JSON.parse(localStorage.getItem("eldervale-profile")||"null");if(p&&Number.isFinite(p.coins)&&Array.isArray(p.bank)&&Number.isInteger(p.tutorial))return p}catch{}return initialProfile}
export const tutorial=["Speak to the guide","Gather logs from a tree","Mine ore from a rock","Visit the bank","Finish training"]
