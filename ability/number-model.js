(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathNumberLab=m})(globalThis,function(){
"use strict";
const specs={"N02":["多い方と差を見つける","同じ数ずつペアを作ろう"],"N03":["並べ替えて数を確かめる","広げても、ものの数は変わるかな？"],"N08":["移動の前後で全部の数と差を比べる","片方からもう片方へ移そう"],"N16":["移動したあとの両方の数を考える","移すと、どちらが増えてどちらが減る？"],"N17":["2つの皿を同じ数にする","全部の数を変えずに、同じ数にしよう"]},ids=Object.keys(specs),levels=["small","large"],modes=["guide","predict"];
const range=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function random(seed){let x=seed>>>0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);x=(x^(x>>>16))>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n)}}
function make(id,level,seed){
 if(!ids.includes(id)||!levels.includes(level)||!range(seed,1,4294967295))throw RangeError("number lab settings");
 const r=random(seed),large=level==="large",min=large?5:1,max=large?12:6,draw=()=>min+r(max-min+1);
 let a=draw(),b=draw(),k=0,dir=0;
 if(id==="N03"){b=0}
 if(id==="N08"||id==="N16"){dir=r(2)?1:-1;const from=dir===1?a:b;k=1+r(Math.min(from,large?4:2))}
 if(id==="N17"){const half=large?5+r(6):2+r(4);k=1+r(Math.min(half,large?4:2));dir=r(2)?1:-1;a=half+dir*k;b=half-dir*k}
 const target={a:a-dir*k,b:b+dir*k};
 return {id,level,seed,a,b,k,dir,target,total:a+b};
}
function signature(q){return [q.id,q.level,q.a,q.b,q.k,q.dir].join(":")}
function nextSeed(id,level,seed,previous){if(!ids.includes(id)||!levels.includes(level)||!range(seed,1,4294967295))throw RangeError("number lab settings");let n=seed;for(let i=0;i<128;i++){n=n===4294967295?1:n+1;if(!previous||signature(make(id,level,n))!==signature(previous))return n}return n}
const side=(a,b)=>a===b?"same":a>b?"left":"right";
const sideChoices=[["left","左"],["right","右"],["same","同じ"]];
const dirChoices=[["right","左から右へ"],["left","右から左へ"]];
function numeric(key,label,n,r){const values=[n];for(const d of [1,-1,2,-2,3,-3])if(n+d>=0&&n+d<=24&&!values.includes(n+d)&&values.length<4)values.push(n+d);for(let i=values.length-1;i>0;i--){const j=r(i+1);[values[i],values[j]]=[values[j],values[i]]}return {key,label,answer:String(n),choices:values.map(x=>[String(x),x+"こ"])}}
function fields(q){const r=random(q.seed^0x5a17),num=(key,label,n)=>numeric(key,label,n,r);
 switch(q.id){
 case "N02":return [{key:"side",label:"どちらが 多い？",answer:side(q.a,q.b),choices:sideChoices},num("gap","ちがいは いくつ？",Math.abs(q.a-q.b))];
 case "N03":return [num("total","ならべかえた あとの数は？",q.a)];
 case "N08":return [num("total","ぜんぶで いくつ？",q.total),num("gap","2つの皿の数の ちがいは？",Math.abs(q.target.a-q.target.b))];
 case "N16":return [num("a","左の皿は いくつ？",q.target.a),num("b","右の皿は いくつ？",q.target.b)];
 case "N17":return [{key:"direction",label:"どちらへ 移す？",answer:q.dir===1?"right":"left",choices:dirChoices},num("moves","いくつ 移すと 同じ数になる？",q.k)];
 default:throw RangeError("id");
 }}
const initial=q=>({a:q.a,b:q.b,done:false,steps:0});
function valid(q,s){return !!s&&range(s.a,0,q.total)&&range(s.b,0,q.total)&&s.a+s.b===q.total&&range(s.steps,0,10000)&&typeof s.done==="boolean"}
function act(q,s,action){
 if(!valid(q,s))throw RangeError("state");
 if(q.id==="N02"||q.id==="N03")return action==="show"&&!s.done?{...s,done:true,steps:1}:s;
 if(q.id==="N08"||q.id==="N16"){if(action!=="move"||s.done||s.steps>=q.k)return s;const steps=s.steps+1;return {a:s.a-q.dir,b:s.b+q.dir,steps,done:steps===q.k}}
 if(q.id==="N17"){const d=action==="right"?1:action==="left"?-1:0;if(!d||d===1&&s.a===0||d===-1&&s.b===0||s.steps>=10000)return s;const a=s.a-d,b=s.b+d;return {a,b,steps:s.steps+1,done:a===b}}
 return s;
}
function result(q,answers){const fs=fields(q),details=fs.map(f=>({key:f.key,answered:f.choices.some(c=>c[0]===answers?.[f.key]),correct:answers?.[f.key]===f.answer,expected:f.answer}));return {complete:details.every(d=>d.answered),correct:details.every(d=>d.correct),details}}
function explanation(q){const {a,b,k,dir,target,total}=q;switch(q.id){case "N02":return a+"こ と "+b+"こを 1つずつ ペアにすると、ちがいは "+Math.abs(a-b)+"こ。";case "N03":return "ならべ方だけを 変えたよ。増やしたり 減らしたり していないから、"+a+"このまま。";case "N08":return a+"＋"+b+"＝"+total+"。移したあとも "+target.a+"＋"+target.b+"＝"+total+"。ちがいは "+Math.abs(target.a-target.b)+"こ。";case "N16":return (dir===1?"左から右":"右から左")+"へ "+k+"こ 移したので、左は "+target.a+"こ、右は "+target.b+"こ。";case "N17":return "ちがいは "+Math.abs(a-b)+"こ。1こ 移すたびに ちがいが 2こ 小さくなるから、"+k+"こ 移すと "+target.a+"こずつになる。"}}
function prompt(q){if(q.id==="N08"||q.id==="N16")return (q.dir===1?"左から右":"右から左")+"へ "+q.k+"こ 移すよ。";return specs[q.id][1]}
const supports={N02:"1つずつ ペアにすると、ペアに なれないものが ちがいだよ。",N03:"ならべ方を変えても、1つも 増やしたり 減らしたり しないよ。",N08:"移す前と後の、両方の皿の数を 合わせてみよう。",N16:"移すと、出す皿は1こ減り、受け取る皿は1こ増えるよ。",N17:"多い方から 少ない方へ 1こずつ。ちがいは いくつ 小さくなるかな？"};
return {ids,levels,modes,specs,make,nextSeed,signature,fields,initial,act,result,explanation,prompt,supports};
});
