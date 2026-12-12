(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MathPackVisuals=factory()})(globalThis,function(){
"use strict";
const topics=["stream","clock-angle","newton","profit","salt-mix"],num=s=>{const [a,b]=String(s).split("/").map(Number);return b===undefined?a:a/b},round=n=>Math.round(n*1000000)/1000000;
function scene(q){
 const v=q.values,t=q.topic;if(!topics.includes(t))return null;
 if(t==="stream")return {kind:"bars",title:"同じ尺度で速さを比較",unit:"m/分",rows:[{label:"下り",value:v.down,segments:[v.still,v.c]},{label:"静水",value:v.still,segments:[v.still]},{label:"上り",value:v.up,segments:[v.up]}],legend:["船・進む速さ","流れによる増分"],note:"下りは静水の速さ＋流れ、上りは静水の速さ−流れ。"};
 if(t==="clock-angle"){const dt=v.mode===0?0:num(q.answer),clock=(elapsed,label)=>({label,hour:(30*v.h+.5*(v.m+elapsed))%360,minute:6*(v.m+elapsed)%360});return {kind:"clock",title:"長針と短針の動き",clocks:[clock(0,"はじめ"),...(v.mode?[clock(dt,"答えの時刻")]:[])],note:v.mode===0?"短針は時の目盛りからも進んでいる。":v.mode===1?"長針が短針に追いついたとき。":"長針と短針が反対を向くとき。"}}
 if(t==="newton")return {kind:"lines",title:"水の量が減っていく様子",initial:v.initial,lines:[{label:"試行1",time:v.t1,rate:v.p1-v.r},...(v.mode>0?[{label:"試行2",time:v.t2,rate:v.p2-v.r}]:[]),...(v.mode===2?[{label:"試行3",time:v.t3,rate:v.p3-v.r}]:[])],note:"水の減少速度は、排出量−流入量。"};
 if(t==="profit"){const cost=v.cost,list=v.list,sale=v.sale;return {kind:"bars",title:"原価・定価・売価を同じ尺度で比較",unit:"円",rows:[{label:"原価",value:cost,segments:[cost]},{label:"定価",value:list,segments:[cost,list-cost]},...(v.mode?[{label:"売価",value:sale,segments:[cost,sale-cost]}]:[])],legend:["原価","原価を超える部分"],note:v.mode?"利益率は原価、値引き率は定価を基準にする。":"定価と原価の差が見込んだ利益。"}}
 if(t==="salt-mix"){const rows=v.mode===0?[["薄い方",v.m,v.s1],["濃い方",v.m,v.s2],["混合後",2*v.m,v.s1+v.s2]]:v.mode===1?[["薄い方",v.low,v.low*v.p/100],["濃い方",v.high,v.high*v.q/100],["混合後",v.total,v.total*v.target/100]]:[["混合後",2*v.m,v.salt],["濃縮後",v.final,v.salt]];return {kind:"bars",title:"食塩の質量と全体の質量",unit:"g",rows:rows.map(([label,total,salt])=>({label,value:total,segments:[salt,total-salt],annotation:"食塩 "+round(salt)+"g"})),legend:["食塩","水"],note:v.mode===2?"水だけが蒸発し、食塩の質量は同じ。":"食塩の質量を足し、食塩水全体の質量で割る。"}}
 return null;
}
return {topics,scene};
});
