(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathDiagramTools=m;})(globalThis,function diagramFactory(){
 const config={
  crane:{title:"面積図を作ろう",intro:"全部をつるとした長方形を作り、かめに替える分だけ上に積もう。",fields:[{id:"base",label:"全体の下の高さ（足の本数）",max:4},{id:"extra",label:"上に足す高さ",max:4},{id:"wide",label:"上に足す幅（匹数）",max:"animals"}]},
  travel:{title:"ダイヤグラムを描こう",intro:"1分ごとの進み方を入力して2本の直線を描き、出会う時刻に印を置こう。",fields:[{id:"speedA",label:"Aが1分で進む距離 (m)",max:200,step:5},{id:"speedB",label:"Bが1分で進む距離 (m)",max:200,step:5},{id:"meeting",label:"出会う時刻 (分)",max:24}]},
  cases:{title:"樹形図を作ろう",intro:"1つの枝から何本の枝が出るか、3段階の選択肢を組み立てよう。",fields:[{id:"a",label:"上着の枝の数",max:10},{id:"b",label:"ズボンの枝の数",max:10},{id:"c",label:"ぼうしの枝の数",max:10}]}
 };
 function kind(q){return q&&Object.hasOwn(config,q.topic)?q.topic:null}
 function fields(q){const k=kind(q);if(!k)return [];return config[k].fields.map(f=>({...f,max:f.max==="animals"?q.values.n:f.max,step:f.step||1}))}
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
  return {ok:false,hint:"対象の図がありません。"};
 }
 function scene(q,s){
  const k=kind(q),v=q.values;
  if(k==="crane")return {kind:k,n:v.n,base:s.base,extra:s.extra,wide:s.wide,total:v.n*s.base+s.wide*s.extra,expectedTotal:v.legs};
  if(k==="travel")return {kind:k,domain:{time:24,distance:v.d},a:{from:0,speed:s.speedA,atMeeting:s.speedA*s.meeting},b:{from:v.d,speed:s.speedB,atMeeting:v.d-s.speedB*s.meeting},meeting:s.meeting};
  if(k==="cases")return {kind:k,counts:[s.a,s.b,s.c],paths:[s.a,s.a*s.b,s.a*s.b*s.c]};
  throw RangeError("tool");
 }
 return {config,kind,fields,initial,change,check,scene};
});
