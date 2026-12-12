(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathDiagramTools=m;})(globalThis,function diagramFactory(){
 const config={
  crane:{title:"面積図を作ろう",intro:"全部をつるとした長方形を作り、かめに替える分だけ上に積もう。",fields:[{id:"base",label:"全体の下の高さ（足の本数）",max:4},{id:"extra",label:"上に足す高さ",max:4},{id:"wide",label:"上に足す幅（匹数）",max:"animals"}]},
  travel:{title:"ダイヤグラムを描こう",intro:"1分ごとの進み方を入力して2本の直線を描き、出会う時刻に印を置こう。",fields:[{id:"speedA",label:"Aが1分で進む距離 (m)",max:200,step:5},{id:"speedB",label:"Bが1分で進む距離 (m)",max:200,step:5},{id:"meeting",label:"出会う時刻 (分)",max:24}]},
  cases:{title:"樹形図を作ろう",intro:"1つの枝から何本の枝が出るか、3段階の選択肢を組み立てよう。",fields:[{id:"a",label:"上着の枝の数",max:10},{id:"b",label:"ズボンの枝の数",max:10},{id:"c",label:"ぼうしの枝の数",max:10}]}
 };
 config.venn={title:"ベン図をつくろう",intro:"重なる部分を含め、4つの領域に人数を入れよう。",fields:[{id:"onlyA",label:"サッカーだけ",max:"people"},{id:"both",label:"両方",max:"people"},{id:"onlyB",label:"水泳だけ",max:"people"},{id:"neither",label:"どちらでもない",max:"people"}]};
 config["reverse-line"]={title:"二重数直線をつくろう",intro:"割合の1の位置と、分かっている量の位置を同じ目盛りでそろえよう。1目盛りあたりの量も入力する。",fields:[{id:"wholeTicks",label:"割合1までの目盛り数",max:24},{id:"knownTicks",label:"分かっている量までの目盛り数",max:24},{id:"perTick",label:"1目盛りあたりの量",max:100}]};
 function kind(q){return q&&Object.hasOwn(config,q.topic)?q.topic:null}
 function fields(q){const k=kind(q);if(!k)return [];return config[k].fields.map(f=>({...f,max:f.max==="animals"?q.values.n:f.max==="people"?q.values.N:f.max,step:f.step||1}))}
 function initial(q){return Object.fromEntries(fields(q).map(f=>[f.id,0]))}
 function change(q,s,id,value){const f=fields(q).find(f=>f.id===id);if(!f||!Number.isInteger(value)||value<0||value>f.max)return s;return {...s,[id]:value}}
 function check(q,s){
  const k=kind(q),v=q.values;
  if(k==="crane"){
   if(s.base!==2)return {ok:false,hint:"全部つるなら、1匹あたり何本の足かな？"};
   if(s.extra!==2)return {ok:false,hint:"かめ1匹に替えると、足が何本増える？"};
   if(s.wide<=0)return {ok:false,hint:"上に足す長方形の幅を考えよう。"};
   const total=v.n*s.base+s.wide*s.extra;
   if(total!==v.legs)return {ok:false,hint:"今の図は"+total+"本。問題の足の合計と同じになるように幅を変えよう。"};
   return {ok:true,hint:"面積が足の合計を表しているね。上に足した幅が、かめの匹数。"};
  }
  if(k==="travel"){
   if(s.speedA!==v.a||s.speedB!==v.b)return {ok:false,hint:"1分間に進む距離が問題文の速さと同じになるように直線を描こう。"};
   if(s.meeting<=0||(s.speedA+s.speedB)*s.meeting!==v.d)return {ok:false,hint:"2本の線が交わる時刻に印を置こう。"};
   return {ok:true,hint:"2人の位置が同じになった時刻が出会う時刻だね。"};
  }
  if(k==="cases"){
   if(s.a!==v.a||s.b!==v.b||s.c!==v.c)return {ok:false,hint:"上着1種類に対して、ズボンとぼうしの選択肢が何種類あるか確かめよう。"};
   return {ok:true,hint:"すべての枝が同じ選択数なら、3段階の数をかけ合わせて全部の通り数を数えられる。"};
  }
  if(k==="venn"){if(fields(q).some(f=>!Number.isInteger(s[f.id])||s[f.id]<0||s[f.id]>f.max))return {ok:false,hint:"各領域の人数を入力しよう。"};if(s.onlyA+s.both!==v.A||s.onlyB+s.both!==v.B)return {ok:false,hint:"サッカー、水泳それぞれの円の人数を確かめよう。"};if(s.onlyA+s.both+s.onlyB+s.neither!==v.N)return {ok:false,hint:"4領域の合計を確かめよう。"};if(v.mode===0&&s.both!==v.both||v.mode===1&&s.neither!==v.neither||v.mode===2&&s.onlyA+s.onlyB!==v.one)return {ok:false,hint:"もう1つの条件を確かめよう。"};return {ok:true,hint:"4つの領域で全ての条件を表せたね。"}}
  if(k==="reverse-line"){if(fields(q).some(f=>!Number.isInteger(s[f.id])||s[f.id]<=0||s[f.id]>f.max))return {ok:false,hint:"3つの値を正の整数で入れよう。"};if(s.knownTicks*v.d!==s.wholeTicks*v.m)return {ok:false,hint:"分かっている量の割合が問題文と同じになるように目盛りの位置をそろえよう。"};if(s.knownTicks*s.perTick!==v.known)return {ok:false,hint:"分かっている量＝目盛り数×1目盛りの量。問題の数量と合わせよう。"};return {ok:true,hint:"量と割合が対応する数直線を作れたね。1に対応する量を読もう。"}}
  return {ok:false,hint:"対象の図がありません。"};
 }
 function scene(q,s){
  const k=kind(q),v=q.values;
  if(k==="crane")return {kind:k,n:v.n,base:s.base,extra:s.extra,wide:s.wide,total:v.n*s.base+s.wide*s.extra,expectedTotal:v.legs};
  if(k==="travel")return {kind:k,domain:{time:24,distance:v.d},a:{from:0,speed:s.speedA,atMeeting:s.speedA*s.meeting},b:{from:v.d,speed:s.speedB,atMeeting:v.d-s.speedB*s.meeting},meeting:s.meeting};
  if(k==="cases")return {kind:k,counts:[s.a,s.b,s.c],paths:[s.a,s.a*s.b,s.a*s.b*s.c]};
  if(k==="venn")return {kind:k,onlyA:s.onlyA,both:s.both,onlyB:s.onlyB,neither:s.neither,total:s.onlyA+s.both+s.onlyB+s.neither,A:s.onlyA+s.both,B:s.onlyB+s.both};
  if(k==="reverse-line")return {kind:k,wholeTicks:s.wholeTicks,knownTicks:s.knownTicks,perTick:s.perTick,whole:s.wholeTicks*s.perTick,known:s.knownTicks*s.perTick,unit:v.unit};
  throw RangeError("tool");
 }
 return {config,kind,fields,initial,change,check,scene};
});
