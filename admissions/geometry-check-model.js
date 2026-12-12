(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"),require("./geometry-route-model.js"),require("./spatial-advanced-model.js"));else root.MathGeometryCheck=factory(root.MathAdmissions,root.MathGeometryRoute,root.MathSpatialAdvanced)})(globalThis,function(M,R,X){
"use strict";
const version="GC1",forms=["A","B"],groups=[
{id:"position",title:"形・位置",lessons:["length","mirror-point"]},
{id:"measure",title:"長さ・面積",lessons:["rectangle-area","triangle-area"]},
{id:"relations",title:"分割・相似",lessons:["l-three","similarity-area"]},
{id:"solid",title:"積み木・見え方",lessons:["stacks","three-views"]},
{id:"space",title:"折る・切る",lessons:["opposite","vertical-cut"]},
{id:"exam",title:"受験図形の関係",lessons:["trapezoid-cross","tunnel-volume"]}
],modes=["all","plane","solid"],modeNames={all:"総合12問",plane:"平面・基礎7問",solid:"立体・空間5問"};
const specs={
A:{length:[3,10],mirror:[3,1,2],rect:[6,4],tri:[12,5],l:[12,9,5,4],sim:[4,10,75],stack:[[3,0,2],[1,2,1],[0,1,2]],projection:[[1,3,2],[4,1,0],[2,2,1]],net:8,cut:[8,3],trap:[2,3,12],tunnel:[8,6,5,2,2,192]},
B:{length:[5,14],mirror:[4,2,3],rect:[7,5],tri:[14,6],l:[14,10,6,3],sim:[3,8,128],stack:[[2,3,1],[0,4,2],[2,0,1]],projection:[[2,1,3],[1,4,2],[3,0,1]],net:43,cut:[10,4],trap:[3,5,18],tunnel:[9,7,6,3,2,279]}
};
// GP1: independent numeric variants of the fixed check's 12 problem types.
const practiceSpecs={
"1a":{"length":[1,4],"mirror":[2,1,1],"rect":[3,2],"tri":[4,3],"l":[5,4,2,1],"sim":[1,2,16],"stack":[[2,1],[0,2]],"projection":[[1,2],[3,1]],"net":0,"cut":[4,2],"trap":[1,2,4],"tunnel":[4,4,3,1,1,41]},
"1b":{"length":[2,6],"mirror":[3,2,4],"rect":[4,3],"tri":[6,3],"l":[6,5,2,2],"sim":[1,3,27],"stack":[[1,3],[2,0]],"projection":[[2,1],[0,3]],"net":7,"cut":[6,2],"trap":[1,3,5],"tunnel":[5,4,4,1,2,56]},
"2a":{"length":[3,9],"mirror":[3,0,3],"rect":[8,5],"tri":[8,5],"l":[9,7,3,2],"sim":[2,5,75],"stack":[[3,1,2],[0,2,1],[1,0,3]],"projection":[[2,4,1],[1,0,3],[3,2,1]],"net":14,"cut":[8,4],"trap":[2,5,12],"tunnel":[6,5,5,2,2,114]},
"2b":{"length":[4,12],"mirror":[4,1,5],"rect":[9,6],"tri":[10,7],"l":[10,8,4,3],"sim":[3,4,80],"stack":[[4,0,2],[1,3,1],[2,1,0]],"projection":[[1,2,4],[3,4,0],[2,1,2]],"net":21,"cut":[12,5],"trap":[3,4,27],"tunnel":[7,6,5,2,3,129]},
"3a":{"length":[5,15],"mirror":[4,0,6],"rect":[12,7],"tri":[16,9],"l":[16,12,7,5],"sim":[5,7,147],"stack":[[5,2,0,3],[1,4,2,0],[3,0,2,4]],"projection":[[5,1,0,3],[2,4,3,1],[1,2,5,4]],"net":32,"cut":[14,8],"trap":[4,7,48],"tunnel":[9,8,7,3,4,312]},
"3b":{"length":[2,16],"mirror":[4,3,7],"rect":[15,8],"tri":[18,11],"l":[18,13,8,6],"sim":[4,9,243],"stack":[[3,0,5,2],[2,4,0,1],[1,3,2,5]],"projection":[[4,2,5,0],[3,5,1,2],[5,0,4,3]],"net":55,"cut":[18,10],"trap":[5,8,75],"tunnel":[10,9,8,4,3,450]}
},practiceLevels=[1,2,3],practiceLabels={1:"小さめの数・条件",2:"基本の数・条件",3:"大きめの数・条件"},practiceTopics=groups.flatMap(g=>g.lessons);
const sum=a=>a.reduce((n,v)=>n+v,0);
function parseForm(raw){return forms.includes(raw)?raw:"A"}
function parseMode(raw){return modes.includes(raw)?raw:"all"}
function make(form){if(!forms.includes(form))throw RangeError("check form");return buildRows(form,specs[form],version)}
function buildRows(form,d,prefix){const rows=[];
 function add(slot,lesson,group,track,prompt,answer,unit,visual,steps,observe,source="new",options=null){const l=R.lesson(lesson);if(!l)throw Error(lesson);rows.push({id:prefix+"-"+form+"-"+String(slot).padStart(2,"0"),slot,lesson,group,track,prompt,answer:String(answer),unit,visual,steps,observe,source,options,primary_id:l.primary_id,secondary_ids:[...l.secondary_ids]})}
 {const [a,b]=d.length;add(1,"length","position","plane","ものさしの"+a+"cmの目盛りから"+b+"cmの目盛りまでの長さは何cmですか。",b-a,"cm",{kind:"ruler",a,b,max:16},["右端の目盛りから左端の目盛りを引く。",b+"−"+a+"＝"+(b-a)+"cm。"],"右端の目盛りを長さそのものと考えていないか、両端の差を説明してもらう。")}
 {const [axis,x,y]=d.mirror;add(2,"mirror-point","position","plane","方眼の縦の折り目は左から"+axis+"の線です。点Pは左から"+x+"、下から"+y+"の位置にあります。折り目の反対側にうつした点は、左からいくつの位置ですか（左端は0）。",2*axis-x,"",{kind:"mirror",axis,x,y,max:8},["Pと折り目の横の距離は"+axis+"−"+x+"＝"+(axis-x)+"マス。","反対側にも同じ距離だけ進む。"+axis+"＋"+(axis-x)+"＝"+(2*axis-x)+"。"],"軸からの距離と図全体の横の位置を区別できているか確かめる。")}
 {const [w,h]=d.rect;add(3,"rectangle-area","measure","plane","横"+w+"cm、縦"+h+"cmの長方形の面積は何cm²ですか。",w*h,"cm²",{kind:"rect",w,h},["1cm四方を横に"+w+"個、縦に"+h+"列並べる。",w+"×"+h+"＝"+w*h+"cm²。"],"辺の長さの足し算と、1cm四方の個数を求めるかけ算を区別できるか確かめる。")}
 {const [w,h]=d.tri;add(4,"triangle-area","measure","plane","三角形の底辺は"+w+"cm、底辺への垂直な高さは"+h+"cmです。面積は何cm²ですか。",w*h/2,"cm²",{kind:"triangle",w,h},["同じ底辺と高さの平行四辺形の半分。",w+"×"+h+"÷2＝"+w*h/2+"cm²。"],"高さの位置と、長方形・平行四辺形の半分になる理由を確かめる。")}
 {const [w,h,a,b]=d.l;add(5,"l-three","relations","plane","横"+w+"cm、縦"+h+"cmの長方形から、右上の横"+a+"cm、縦"+b+"cmの長方形を除きました。残ったL字形の面積は何cm²ですか。",w*h-a*b,"cm²",{kind:"l",w,h,a,b},["全体の面積："+w+"×"+h+"＝"+w*h+"cm²。","欠けた部分："+a+"×"+b+"＝"+a*b+"cm²。","差は"+(w*h-a*b)+"cm²。縦や横に補助線を引いて足しても同じ。"],"全体から欠けた部分を引く方法と、補助線で分けて足す方法を比べてもらう。")}
 {const [p,q,a]=d.sim;add(6,"similarity-area","relations","plane","相似な2つの図形の対応する辺の長さの比は小：大＝"+p+"："+q+"です。大きい図形の面積は"+a+"cm²。小さい図形の面積は何cm²ですか。",a*p*p/(q*q),"cm²",{kind:"similar",p,q,a},["面積比は長さ比を2乗した"+p*p+"："+q*q+"。",a+"×"+p*p+"÷"+q*q+"＝"+a*p*p/(q*q)+"cm²。"],"長さの倍率をそのまま面積の倍率にしていないか、2方向の長さの変化で説明してもらう。")}
 {const h=d.stack,total=sum(h.flat()),visible=h.flat().filter(n=>n>0).length;add(7,"stacks","solid","solid","1cmの積み木を、表の数字の高さまで下からすき間なく積みました。真上から見えない積み木は何個ですか。0の場所には積み木がありません。",total-visible,"個",{kind:"heights",rows:h},["表の数字の合計は"+total+"個。","0でない場所が"+visible+"か所。真上から各場所の最上部だけが1個ずつ見える。",total+"−"+visible+"＝"+(total-visible)+"個。"],"高さの合計と真上から見える場所の数を別々に求められるか確かめる。")}
 {const h=d.projection,front=h[0].map((_,i)=>Math.max(...h.map(r=>r[i])));add(8,"three-views","solid","solid","1cmの積み木を表の高さまで積みました。表の縦は前後、横は左右です。正面から見た輪郭の中には、1cm四方の正方形が何個並びますか。",sum(front),"個",{kind:"heights",rows:h},["左右の各列で、前後にある積み木のうち最も高い高さを調べる。","正面の各列の高さは"+front.join("、")+"。",front.join("＋")+"＝"+sum(front)+"個。"],"正面から重なって見える列について、全部を足すのではなく最大の高さを選べるか確認する。")}
 {const q=X.make("net-opposite","small",d.net);add(9,"opposite","space","solid",q.prompt,q.answer[0],"",{kind:"net",cells:q.cells,anchor:q.anchor},q.steps,"展開図を折り、基準面に接する面と反対側の面を区別できるか確かめる。",q.id,X.letters.filter((_,i)=>i!==q.anchor))}
 {const [L,t]=d.cut;add(10,"vertical-cut","space","solid","1辺"+L+"cmの立方体を垂直な平面で切ります。真上から見た正方形の左下の角Oから、隣り合う2辺上の"+t+"cm離れた点を結んだ直線を通る平面です。Oを含む側の体積は何cm³ですか。",t*t*L/2,"cm³",{kind:"cut",L,t},["O側の底面は直角をはさむ2辺が"+t+"cmの直角三角形。",t+"×"+t+"÷2＝"+t*t/2+"cm²。","高さ"+L+"cmをかけると"+t*t*L/2+"cm³。"],"真上の三角形の面積と立体の高さを分け、断面積そのものを体積と混同していないか確認する。")}
 {const [p,q,a]=d.trap;const k=a/(p*p),ans=(p+q)**2*k;add(11,"trapezoid-cross","exam","plane","台形ABCDでABとDCは平行、AB：DC＝"+p+"："+q+"です。対角線AC、BDの交点をOとし、△ABOの面積は"+a+"cm²です。台形全体の面積は何cm²ですか。",ans,"cm²",{kind:"trap",p,q,a},["上下の三角形は相似で、面積比は"+p*p+"："+q*q+"。","隣の三角形は共通の高さから、それぞれの面積比が"+p*q+"。4つの比は"+p*p+"："+p*q+"："+q*q+"："+p*q+"。","比の1つ分は"+a+"÷"+p*p+"＝"+k+"。合計"+(p+q)**2+"つ分なので"+ans+"cm²。"],"相似な上下と、共通の高さで比較する隣の三角形を区別できるか確認する。")}
 {const [W,D,H,a,b,left]=d.tunnel,full=W*D*H,area=W*b+D*a-a*b;add(12,"tunnel-volume","exam","solid","横"+W+"cm、奥行き"+D+"cm、高さ"+H+"cmの直方体があります。左右に貫通する穴Aは奥行き幅"+b+"cm、前後に貫通する穴Bは横幅"+a+"cmです。2つの穴は底から1cm上を下端とし、同じ高さで交差しています。Aは前から1cm、Bは左から1cmの位置から始まります。残った体積は"+left+"cm³。穴の共通の高さは何cmですか。",(full-left)/area,"cm",{kind:"holes",W,D,a,b},["除いた体積："+full+"−"+left+"＝"+(full-left)+"cm³。","穴のある層の面積："+W+"×"+b+"＋"+D+"×"+a+"−"+a+"×"+b+"＝"+area+"cm²。","除いた体積を面積で割る："+(full-left)+"÷"+area+"＝"+(full-left)/area+"cm。"],"交差部分を二重に数えていないか、上からの図と体積から高さを逆算する関係を確認する。")}
 return rows;
}
function parsePracticeTopic(raw){return practiceTopics.includes(raw)?raw:practiceTopics[0]}
function parsePracticeLevel(raw){const n=Number(raw);return practiceLevels.includes(n)?n:1}
function practice(topic,level){if(!practiceTopics.includes(topic)||!practiceLevels.includes(level))throw RangeError("practice settings");return ["a","b"].map(s=>{const id=level+s;return buildRows(id,practiceSpecs[id],"GP1").find(q=>q.lesson===topic)})}
const order=[1,7,3,9,5,8,2,10,4,12,6,11];
function session(form,mode="all"){const all=make(form),filter=parseMode(mode);return order.map(n=>all.find(q=>q.slot===n)).filter(q=>filter==="all"||q.track===filter)}
function validate(q,raw){const text=String(raw??"").normalize("NFKC").trim();if(!text)return true;return q.options?q.options.includes(text):!!M.parseAnswer(text)}
function grade(rows,answers){return rows.map(q=>{const raw=String(answers[q.id]??"").normalize("NFKC").trim(),valid=validate(q,raw);return {id:q.id,lesson:q.lesson,group:q.group,track:q.track,raw,answered:!!raw,valid,correct:!!raw&&valid&&(q.options?raw===q.answer:M.correct(raw,q.answer)),status:!raw?"unanswered":valid&&(q.options?raw===q.answer:M.correct(raw,q.answer))?"correct":"review"}})}
function report(rows,answers){const details=grade(rows,answers),resultGroups=groups.map(g=>{const ds=details.filter(d=>d.group===g.id);return {id:g.id,title:g.title,total:ds.length,correct:ds.filter(d=>d.status==="correct").length,review:ds.filter(d=>d.status==="review").length,unanswered:ds.filter(d=>d.status==="unanswered").length}}).filter(g=>g.total);const byLesson=new Map();
 for(const d of details){if(d.status==="correct")continue;const l=R.lesson(d.lesson),q=rows.find(q=>q.id===d.id),prior=byLesson.get(l.id);if(!prior||prior.status==="unanswered"&&d.status==="review")byLesson.set(l.id,{lesson:l.id,status:d.status,title:l.title,href:l.href,observe:q.observe,home:l.home,prerequisites:l.prerequisites.map(id=>{const p=R.lesson(id);return {id,title:p.title,href:p.href}})})}
 const review=[...byLesson.values()].sort((a,b)=>(a.status==="review"?0:1)-(b.status==="review"?0:1)||R.lessons.findIndex(l=>l.id===a.lesson)-R.lessons.findIndex(l=>l.id===b.lesson));
 return {total:details.length,correct:details.filter(d=>d.correct).length,unanswered:details.filter(d=>!d.answered).length,groups:resultGroups,details,review};
}
// Use only the current round's non-correct items, keeping errors before blanks.
function retryRows(rows,answers){const details=grade(rows,answers),byId=new Map(rows.map(q=>[q.id,q]));return ["review","unanswered"].flatMap(status=>details.filter(d=>d.status===status).map(d=>byId.get(d.id)))}
return {version,forms,modes,modeNames,groups,parseForm,parseMode,make,session,validate,grade,report,retryRows,practiceLevels,practiceLabels,practiceTopics,parsePracticeTopic,parsePracticeLevel,practice};
});
