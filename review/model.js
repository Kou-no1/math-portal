(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('../print/model.js'));else root.MathMixedReview=factory(root.MathWorksheet);})(globalThis,function reviewFactory(W){
 const levels=["intro","basic","challenge"];
 const topicInfo={
  add20:["たすと10をこえるか考えよう。","../foundation/#make-ten"],
  sub20:["10のまとまりを使って、ひく数を分けよう。","../foundation/#first-sub"],
  count10:["数の順番を思い出そう。","../foundation/#count"],
  missing10:["全体から、分かっている数をひこう。","../foundation/#make-ten"],
  add100:["一の位、十の位をそろえて計算しよう。","../lab/#column"],
  times:["同じ数のまとまりがいくつあるか考えよう。","../foundation/#groups"],
  sub100:["一の位から計算。必要なら十の位から借りよう。","../lab/#column"],
  length:["1cm＝10mm。単位をそろえよう。","../#path-measure"],
  division:["商×わる数＋あまり＝わられる数。あまりはわる数より小さいよ。","../#path-multiplication"],
  sub1000:["一の位から計算し、くり下がりに気をつけよう。","../lab/#column"],
  decimaladd:["0.1が何個あるかに直すと考えやすいよ。","../foundation/#decimal"],
  time:["60分で1時間。時こくと時間を区別しよう。","../foundation/#time-gap"],
  area:["長方形の面積は横×縦だよ。","../lab/#area"],
  longdiv:["わる数の何倍になるか考えよう。","../#path-multiplication"],
  angle:["直角は90°、一直線は180°。","../lab/#angle"],
  rectangleperimeter:["面積ではなく、4つの辺の長さを足そう。","../lab/#area"],
  fractionadd:["分母をそろえて、分子をたそう。","../lab/#fractions"],
  percent:["もとにする量×割合。百分率を小数に直そう。","../lab/#ratio"],
  volume:["1段の数×段の数。横×奥行き×高さ。","../lab/#volume"],
  average:["全部の合計を個数でわろう。","../#path-data"],
  fractionmul:["分子どうし、分母どうしをかけて約分しよう。","../#path-fractions"],
  fractiondiv:["わる分数を逆数にして、かけ算に直そう。","../#path-fractions"],
  proportion:["比例の式は y＝a×x。","../lab/#relation"],
  inverse:["反比例の式は y＝a÷x。","../lab/#relation"]
 };
 function digits(prompt){return [...prompt.matchAll(/\d+/g)].map(m=>Number(m[0]))}
 function complexity(id,prompt){
  const a=digits(prompt);let [x,y,z,w]=a;
  switch(id){
   case "add20":return (x+y>=10?100:0)+x+y;
   case "sub20":return (x%10<y?100:0)+y;
   case "count10":return 20-Math.abs(x-y);
   case "missing10":return y*10+x;
   case "add100":return (x%10+y%10>=10?1000:0)+x+y;
   case "sub100":return (x%10<y%10?1000:0)+x+y;
   case "sub1000":return (x%10<y%10?10000:0)+(Math.floor(x/10)%10<Math.floor(y/10)%10+(x%10<y%10?1:0)?10000:0)+x+y;
   case "times":return x*y;
   case "length":return 10*x+y;
   case "division":return x+y;
   case "decimaladd":return (y+w>=10?1000:0)+10*x+y+10*z+w;
   case "time":return (y+z>=60?100:0)+z;
   case "area":return x*y;
   case "longdiv":return x+y;
   case "angle":return x+y;
   case "rectangleperimeter":return x+y;
   case "fractionadd":return (y*w/W.gcd(y,w))*10+x+z;
   case "fractionmul":case "fractiondiv":return x+y+z+w+Math.max(y*w,x*z);
   case "percent":return x+y+(y%10===0?0:10);
   case "volume":return x*y*z;
   case "average":return x+y+z;
   case "proportion":return x*y;
   case "inverse":return x+y;
   default:throw RangeError("unknown topic");
  }
 }
 const ranked=new Map();
 function band(id,level){
  if(!levels.includes(level))throw RangeError("invalid level");
  if(!ranked.has(id)){const all=W.pool(id).map((item,i)=>({...item,rank:complexity(id,item.prompt),sourceIndex:i})).sort((a,b)=>a.rank-b.rank||a.sourceIndex-b.sourceIndex);ranked.set(id,all)}
  const all=ranked.get(id),k=Math.floor(all.length/2);return level==="intro"?all.slice(0,k):level==="challenge"?all.slice(k):all;
 }
 function rng(seed){
  let s=W.normalizeSeed(seed);
  return max=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%max};
 }
 function shuffle(a,rand){const out=[...a];for(let i=out.length-1;i>0;i--){const j=rand(i+1);[out[i],out[j]]=[out[j],out[i]]}return out}
 function promptFor(id,p){
  const suffix={area:" の面積は何cm²？",volume:" の体積は何cm³？",rectangleperimeter:"の長さは何cm？",percent:"はいくつ？",proportion:" のとき、yは？",inverse:" のとき、yは？",fractionadd:"（約分して答える）",fractionmul:"（約分して答える）",fractiondiv:"（約分して答える）"};
  return p+(suffix[id]||"");
 }
 function answerMetric(value){
  const s=String(value).trim(),fraction=s.match(/^(\d+)\/(\d+)$/),time=s.match(/^(\d+)時(\d+)分$/),division=s.match(/^(\d+) あまり (\d+)$/);
  if(fraction)return Number(fraction[1])/Number(fraction[2]);
  if(time)return Number(time[1])*60+Number(time[2]);
  if(division)return Number(division[1])*10+Number(division[2]);
  const n=parseFloat(s);return Number.isFinite(n)?n:null;
 }
 function distractors(id,row,rand){
  const correct=answerMetric(row.answer);
  const variants=[...new Set(band(id,"basic").map(q=>q.answer))].filter(x=>x!==row.answer&&answerMetric(x)!==correct);
  if(variants.length<2)throw Error("not enough choices");
  const nearest=shuffle(variants,rand).sort((a,b)=>Math.abs(answerMetric(a)-correct)-Math.abs(answerMetric(b)-correct)).slice(0,Math.min(6,variants.length));
  return shuffle(nearest,rand).slice(0,2);
 }
 function availableCounts(grade,level,only=null){
  if(!Number.isInteger(grade)||grade<1||grade>6||!levels.includes(level))return [];
  if(only===null)return [10,20];
  if(!W.topics.some(t=>t.grade===grade&&t.id===only))return [];
  return [10,20].filter(n=>band(only,level).length>=n);
 }
 function generate(grade,level,count,seed,only=null){
  if(!Number.isInteger(grade)||grade<1||grade>6||!levels.includes(level)||![10,20].includes(count))throw RangeError("invalid session settings");
  const selected=W.topics.filter(t=>t.grade===grade&&(only===null||t.id===only));
  if(!selected.length)throw RangeError("unknown topic for grade");
  if(!availableCounts(grade,level,only).includes(count))throw RangeError("not enough distinct questions for this level and topic");
  const rand=rng(seed),topics=shuffle(selected,rand);
  const pools=new Map(topics.map(t=>[t.id,shuffle(band(t.id,level),rand)]));
  const all=[];
  for(let i=0;i<count;i++){
   const t=topics[i%topics.length],id=t.id,row=pools.get(id).pop();
   if(!row)throw RangeError("not enough distinct questions for this level and topic");
   const wrong=distractors(id,row,rand);
   all.push({id:id+":"+row.sourceIndex,topic:id,title:t.title,prompt:promptFor(id,row.prompt),sourcePrompt:row.prompt,answer:row.answer,options:shuffle([row.answer,...wrong],rand),hint:topicInfo[id][0],related:topicInfo[id][1],explanation:row.explanation,rank:row.rank});
  }
  return all;
 }
 function report(queue,firstAnswers){
  const topics=new Map(),missed=[];let first=0;
  for(const q of queue){const ok=firstAnswers[q.id]===true;if(ok)first++;else missed.push(q.id);if(!topics.has(q.topic))topics.set(q.topic,{topic:q.topic,title:q.title,total:0,first:0,related:q.related});const t=topics.get(q.topic);t.total++;if(ok)t.first++}
  return {total:queue.length,first,missed,topics:[...topics.values()]};
 }
 return {levels,band,complexity,generate,report,topicInfo,availableCounts,answerMetric};
});
