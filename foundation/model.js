(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.MathFoundation=model;})(globalThis,function foundationFactory(){
 const entry=(id,grade,title,preview,goal,domain,path)=>({id,grade,title,preview,goal,domain,path});
 const units=[
 entry("count",1,"10までの かずを かぞえよう","● ● ● ●","ものを一つずつ数え、数と個数をつなげる。","A(1)","numbers"),
 entry("order",1,"なんばんめ？","● ● ★ ● ●","左・右から数えた順番を考える。","A(1)","numbers"),
 entry("make-ten",1,"10の まとまりを つくろう","7 ＋ □ ＝ 10","10になる数の組み合わせを見つける。","A(1)","numbers"),
 entry("first-add",1,"あわせて いくつ？","3 ＋ 2","合わせる場面と足し算をつなげる。","A(2)","addition"),
 entry("first-sub",1,"のこりは いくつ？","8 − 3","取り去る場面と引き算をつなげる。","A(2)","addition"),
 entry("compare-length",1,"どちらが ながい？","▰▰▰　▰▰","端をそろえ、同じ単位で長さを比べる。","C(1)","measure"),
 entry("large-number",3,"万の位を読み取ろう","2万 3000","万・千・百・十・一のまとまりを読む。","A(1)","numbers"),
 entry("multiply",3,"大きな数のかけ算","23 × 4","十の位と一の位などに分けて積を求める。","A(3)","multiplication"),
 entry("decimal",3,"小数のしくみと計算","1.2 ＋ 0.4","0.1を単位に小数の足し算・引き算を考える。","A(5)","decimals"),
 entry("fraction",3,"分数のしくみと計算","2/5 ＋ 1/5","同じ分母の分数を単位分数の個数で考える。","A(6)","fractions"),
 entry("unknown",3,"□を使った式","□ ＋ 18 ＝ 43","式の関係を使って未知の数を求める。","A(7)","thinking"),
 entry("abacus",3,"そろばんで数を表そう","五珠 ＋ 一珠","五珠と一珠の組み合わせから数を読む。","A(8)","numbers"),
 entry("triangle",3,"三角形のなかま","△　△","辺の長さの関係から正三角形・二等辺三角形を考える。","B(1)","shapes"),
 entry("circle",3,"円の半径と直径","○ ──","中心から円周までの長さと直径の関係を考える。","B(1)","shapes"),
 entry("mass",3,"重さの単位を考えよう","1kg ＝ 1000g","gとkgの関係を使って換算・比較する。","C(1)","measure"),
 entry("capacity",2,"水のかさをくらべよう","1L＝1000mL","L・dL・mLの関係を使って量を表そう。","C 量と測定","measure"),
 entry("time-gap",2,"時こくと時間を考えよう","9:15 → 10:00","2つの時こくの間に何分あるか考えよう。","C 量と測定","clock"),
 entry("groups",2,"かけ算を場面で考えよう","●●● × 4","同じ数のまとまりがいくつあるか、式で表そう。","A 数と計算","multiplication"),
 entry("mixed-fraction",4,"分数のたし算・ひき算","5/4 − 2/4","同じ分母の分数を、1をこえる場合も計算しよう。","A 数と計算","fractions"),
 entry("rounding",4,"およその数を求めよう","374 → 約400","数直線で最も近い十・百・千のまとまりを考えよう。","A 数と計算","numbers"),
 entry("quadrilateral",4,"四角形のなかまを見分けよう","◇ ▱ ▭","平行な辺・等しい辺・直角に着目して図形を見分けよう。","B 図形","shapes"),
 entry("unit-rate",5,"単位量あたりの大きさ","360円 ÷ 4個","1個あたりの値段を求めて比べる土台をつくろう。","C 変化と関係","ratio"),
 entry("triangle-area",5,"三角形と平行四辺形の面積","底辺 × 高さ ÷ 2","底辺と高さの関係から面積を求めよう。","B 図形","area"),
 entry("common-number",5,"公倍数・公約数を求めよう","6 と 8 → 24","2つの数の最小公倍数・最大公約数を考えよう。","A 数と計算","numbers"),
 entry("ratio-share",6,"比を使って分けよう","2 : 3","全体を比に合わせて分ける方法を考えよう。","C 変化と関係","ratio"),
 entry("circle-area",6,"円の面積を求めよう","半径 × 半径 × 3.14","半径を使って円の面積を求めよう。","B 図形","area"),
 entry("median",6,"データの中央値を求めよう","3・5・7・9・12","データを小さい順に並べ、中央の値を考えよう。","D データの活用","data")
 ];
 const ids=units.map(u=>u.id);
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a||1};
 const num=n=>String(n);
 function numericOptions(answer,offsets=[1,-1,2,-2,3,10]){
  const v=[answer];for(const delta of offsets){const x=answer+delta;if(x>=0&&!v.includes(x))v.push(x);if(v.length===3)break}if(v.length!==3)throw Error("options");return v.map(num);
 }
 function advancedQuestion(id,i){
 const round=(v,places)=>String(Math.round(v*10**places)/10**places);
 const time=t=>Math.floor(t/60)+"時"+String(t%60).padStart(2,"0")+"分";
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function options(a,offsets=[1,-1,2,-2,3,10]){
  const list=[a];for(const n of offsets){const v=a+n;if(v>=0&&!list.includes(v))list.push(v);if(list.length===3)break}if(list.length!==3)throw Error("invalid distractors");return list.map(String)
 }
 function out(prompt,answer,choices,diagram,hint,explanation){return {prompt,answer:String(answer),choices:choices.map(String),diagram,hint,explanation}}
 if(id==="capacity"){
  const L=1+i%4,dL=i%10,ml=L*1000+dL*100;
  return out(L+"L "+dL+"dL は何mL？",ml,options(ml,[100,-100,1000,-1000]),{kind:"capacity",L,dL},"1Lは1000mL、1dLは100mLだよ。",L+"×1000＋"+dL+"×100＝"+ml+"mL。")
 }
 if(id==="time-gap"){
  const start=8*60+5+i*17,elapsed=[15,35,45,20,55,60,25,70,40,50][i],end=start+elapsed;
  return out(time(start)+"から"+time(end)+"まで何分？",elapsed,options(elapsed,[5,-5,10,-10]),{kind:"time-gap",start,end},"次のちょうどの時こくまでを考え、残りを足そう。","2つの時こくの差は"+elapsed+"分。1時間は60分だよ。")
 }
 if(id==="groups"){
  const each=2+i%7,groups=2+(i*3)%8,answer=each*groups;
  return out(each+"こずつのまとまりが "+groups+"つ。全部で何こ？",answer,options(answer,[each,-each,groups,-groups,1]),{kind:"groups",each,groups},"1つのまとまりの数 × まとまりの数。",each+"×"+groups+"＝"+answer+"こ。")
 }
 if(id==="mixed-fraction"){
  const d=3+i%6,a=d+1+i%(d-1),b=1+(i*2)%(d-1),sub=i%2===1,n=sub?a-b:a+b;
  const fmt=v=>v%d===0?String(v/d):v+"/"+d;
  return out(a+"/"+d+(sub?" − ":" ＋ ")+b+"/"+d+" は？（分母を変えずに計算し、整数になるときは整数で答える）",fmt(n),options(n).map(v=>fmt(Number(v))),{kind:"mixed-fraction",a,b,d,sub},"分母はそのまま。分子が表す単位分数の個数を計算しよう。","1/"+d+"が "+a+(sub?"−":"＋")+b+"＝"+n+"こ。答えは"+fmt(n)+"。")
 }
 if(id==="rounding"){
  const step=[10,100,1000][i%3],lower=(3+i)*step,delta=[.3,.5,.7,.4,.6,.2,.9,.1,.5,.8][i],value=lower+Math.round(delta*step),answer=Math.floor((value+step/2)/step)*step;
  const digits={10:"一",100:"十",1000:"百"};
  return out(value+"の"+digits[step]+"の位を四捨五入すると？",answer,[lower,lower+step,lower+2*step],{kind:"rounding",lower,step,value},"まんなかより小さいと切り捨て、まんなか以上なら切り上げ。",value+"は"+(value-lower<step/2?"まんなかより小さい":"まんなか以上")+"ので、"+answer+"になる。")
 }
 if(id==="quadrilateral"){
  const shapes=[
   {name:"正方形",points:[[100,30],[220,30],[220,150],[100,150]],properties:"4つの辺が等しく、4つの角が直角"},
   {name:"長方形（正方形を除く）",points:[[65,45],[255,45],[255,135],[65,135]],properties:"4つの角が直角。となり合う辺の長さは異なる"},
   {name:"ひし形（正方形を除く）",points:[[160,20],[250,90],[160,160],[70,90]],properties:"4つの辺が等しく、角はすべて直角ではない"},
   {name:"平行四辺形（長方形・ひし形を除く）",points:[[90,40],[250,40],[205,140],[45,140]],properties:"向かい合う2組の辺が平行。すべての辺は等しくなく、角は直角ではない"},
   {name:"台形（平行四辺形を除く）",points:[[100,40],[220,40],[270,140],[50,140]],properties:"向かい合う辺のうち、1組だけが平行"}
  ],j=i%5,s=shapes[j],points=i>=5?s.points.map(([x,y])=>[320-x,y]):s.points;
  return out("性質に合う、いちばん具体的な名前を選ぼう。",s.name,[s.name,shapes[(j+1)%5].name,shapes[(j+3)%5].name],{kind:"quadrilateral",points,properties:s.properties},"平行な辺の組数、等しい辺、直角に注目しよう。",s.properties+"ので、"+s.name+"。正方形は長方形・ひし形でもあるよ。")
 }
 if(id==="unit-rate"){
  const count=2+i%7,price=40+i*15,total=count*price;
  return out(count+"個で"+total+"円。1個あたり何円？",price,options(price,[5,-5,10,-10]),{kind:"unit-rate",count,total},"全体の値段 ÷ 個数。",total+"÷"+count+"＝"+price+"円。")
 }
 if(id==="triangle-area"){
  const b=4+2*(i%5),h=3+i%7,triangle=i%2===0,a=b*h/(triangle?2:1);
  return out((triangle?"三角形":"平行四辺形")+"の面積は何㎠？",a,options(a,[b,-b,5,-5]),{kind:"triangle-area",b,h,triangle},"底辺×高さ"+(triangle?"÷2":"")+"で求めよう。",b+"×"+h+(triangle?"÷2":"")+"＝"+a+"㎠。")
 }
 if(id==="common-number"){
  const pairs=[[6,8],[12,18],[4,10],[15,20],[9,12],[8,14],[10,15],[18,24],[6,15],[16,20]], [a,b]=pairs[i],g=gcd(a,b),l=a*b/g,askGcd=i%2===1,answer=askGcd?g:l;
  return out(a+"と"+b+"の"+(askGcd?"最大公約数":"最小公倍数")+"は？",answer,options(answer,[1,-1,2,-2,a]),{kind:"common-number",a,b,askGcd},"それぞれの"+(askGcd?"約数":"倍数")+"を書き出して、共通する数を見つけよう。",(askGcd?"共通する約数の中で最大の数":"正の共通する倍数の中で最小の数")+"は"+answer+"。")
 }
 if(id==="ratio-share"){
  const ratios=[[2,3],[1,4],[3,5],[2,7],[3,4],[4,5],[1,2],[2,5],[5,6],[3,7]],[a,b]=ratios[i],unit=3+i,total=(a+b)*unit,answer=a*unit;
  return out(total+"こを A：B＝"+a+"："+b+" に分けます。Aは何こ？",answer,options(answer,[unit,-unit,1,-1]),{kind:"ratio-share",a,b,total},"比の数の合計で全体を割り、Aの比の数をかけよう。",total+"÷("+a+"＋"+b+")＝"+unit+"。Aは"+unit+"×"+a+"＝"+answer+"こ。")
 }
 if(id==="circle-area"){
  const r=2+i,hundredths=314*r*r,answer=round(hundredths/100,2);
  return out("半径"+r+"cmの円の面積は何㎠？（円周率3.14）",answer,options(hundredths,[314,-314,628,-628]).map(v=>round(Number(v)/100,2)),{kind:"circle-area",r},"半径×半径×3.14。直径ではないよ。",r+"×"+r+"×3.14＝"+answer+"㎠。")
 }
 if(id==="median"){
  const data=i%2===0?[7+i,3+i,12+i,5+i,9+i]:[11+i,2+i,8+i,5+i,15+i,6+i],sorted=[...data].sort((a,b)=>a-b),n=sorted.length,answer=n%2?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2;
  return out("このデータの中央値は？",answer,options(answer,[1,-1,2,-2]),{kind:"median",data},"小さい順に並べよう。偶数個なら中央の2つの平均。",sorted.join("、")+" と並べると、中央値は"+answer+"。")
 }
 throw RangeError("unknown added unit");
}
 const newIds=new Set(["capacity","time-gap","groups","mixed-fraction","rounding","quadrilateral","unit-rate","triangle-area","common-number","ratio-share","circle-area","median"]);
 function makeQuestion(id,i){
  if(!ids.includes(id)||!Number.isInteger(i)||i<0||i>9)throw RangeError("unknown unit or question");
  let prompt,answer,choices,diagram,hint,explanation;
  const n=[4,7,2,9,5,10,1,8,3,6][i];
  const choose=(a,opts)=>{answer=String(a);choices=opts.map(String)};
  const pickNumber=(a,d)=>{answer=String(a);choices=numericOptions(a,d)};
  if(newIds.has(id)){({prompt,answer,choices,diagram,hint,explanation}=advancedQuestion(id,i))}else switch(id){
   case "count":prompt="●は なんこ あるかな？";pickNumber(n);diagram={kind:"dots",groups:[{n,label:""}]};hint="左から1つずつ かぞえよう。";explanation="1つずつ数えると "+n+"こ だね。";break;
   case "order":{const total=6+i%3,pos=1+(i*3+1)%total,right=i%2===1,a=right?total-pos+1:pos;prompt=(right?"みぎ":"ひだり")+"から なんばんめが ★ かな？";pickNumber(a,[1,-1,2,-2]);diagram={kind:"order",total,pos};hint=(right?"みぎ":"ひだり")+"の はしを1ばんめに かぞえよう。";explanation=(right?"みぎ":"ひだり")+"から "+a+"ばんめ だね。";break}
   case "make-ten":{const a=n;prompt=a+" ＋ □ ＝ 10。□には なにが はいる？";pickNumber(10-a);diagram={kind:"ten",n:a};hint="10この ますの あいている ところを かぞえよう。";explanation=a+"と"+(10-a)+"を あわせると10になるね。";break}
   case "first-add":{const a=1+i%5,b=1+(i*3+Math.floor(i/5))%5;prompt="あわせて なんこ？";pickNumber(a+b);diagram={kind:"dots",groups:[{n:a,label:"はじめ"},{n:b,label:"ふえた"}]};hint="2つの まとまりを いっしょに かぞえよう。";explanation=a+" ＋ "+b+" ＝ "+(a+b)+"こ。";break}
   case "first-sub":{const a=4+i%7,b=1+(i*3+Math.floor(i/7))%(a-1);prompt="のこりは なんこ？";pickNumber(a-b);diagram={kind:"dots",groups:[{n:a,cross:b,label:"ばつを つけた ぶんを のぞく"}]};hint="ばつが ついていない まるを かぞえよう。";explanation=a+" − "+b+" ＝ "+(a-b)+"こ。";break}
   case "compare-length":{const a=2+i%5,b=i%3===0?a:a+(i%2===0?1:-1);prompt="AとB、どちらが ながい？";choose(a===b?"おなじ":a>b?"A":"B",["A","B","おなじ"]);diagram={kind:"length",a,b};hint="ひだりの はしを そろえて、ますの かずを くらべよう。";explanation="Aは"+a+"ます、Bは"+b+"ます。"+(a===b?"おなじ ながさ。":(a>b?"A":"B")+"が ながいね。");break}
   case "large-number":{const a=1+i%9,b=(i*7)%10,c=(i*3)%10,d=(i*5)%10,e=(i*9)%10,v=a*10000+b*1000+c*100+d*10+e;prompt="この数は いくつ？";pickNumber(v,[1000,-1000,10000]);diagram={kind:"place",digits:[a,b,c,d,e]};hint="万の位は10000のまとまり。右へ1つずつ位が小さくなるよ。";explanation=a+"×10000＋"+b+"×1000＋"+c+"×100＋"+d+"×10＋"+e+"＝"+v;break}
   case "multiply":{const a=[23,36,48,105,214,326,25,42,61,123][i],b=[4,7,3,6,3,2,12,15,21,12][i],v=a*b;prompt=a+" × "+b+" ＝ ？";pickNumber(v,[10,-10,100,-100]);diagram={kind:"product",a,b};hint="かける数を十の位と一の位に分けたり、かけられる数を位ごとに分けたりしよう。";explanation=b>=10?a+"×"+(Math.floor(b/10)*10)+"＋"+a+"×"+(b%10)+"＝"+v:(Math.floor(a/10)*10)+"×"+b+"＋"+(a%10)+"×"+b+"＝"+v;break}
   case "decimal":{const a=8+i*3,b=1+(i*7)%17,sub=i%2===1,top=sub?Math.max(a,b):a,other=sub?Math.min(a,b):b,v=sub?top-other:top+other;prompt=(top/10).toFixed(1)+(sub?" − ":" ＋ ")+(other/10).toFixed(1)+" ＝ ？";answer=String(v/10);choices=numericOptions(v).map(x=>String(Number(x)/10));diagram={kind:"tenths",a:top,b:other,sub};hint="0.1が何こあるかに直して計算しよう。";explanation="0.1のまとまり "+top+(sub?"−":"＋")+other+"＝"+v+"こ。答えは"+v/10+"。";break}
   case "fraction":{const d=3+i%6,a=1+i%(d-1),sub=i%2===1,b=sub?1+(i*2)%a:1+(i*3)%(d-a),v=sub?a-b:a+b;const fmt=x=>x===0?"0":x===d?"1":x+"/"+d;prompt=a+"/"+d+(sub?" − ":" ＋ ")+b+"/"+d+" ＝ ？（分母はそのまま）";answer=fmt(v);choices=[...new Set([v,v+1<=d?v+1:v-1,v>=2?v-2:v+2<=d?v+2:d])].filter(x=>x>=0&&x<=d).map(fmt);for(let j=0;choices.length<3&&j<=d;j++)if(!choices.includes(fmt(j)))choices.push(fmt(j));diagram={kind:"fraction",a,b,d,sub};hint="同じ大きさの1/"+d+"を何こ集めたかを考えよう。";explanation="1/"+d+"が "+a+(sub?"−":"＋")+b+"＝"+v+"こ。答えは "+answer+"。";break}
   case "unknown":{const a=13+i*4,b=6+i*3,v=a+b,sub=i%2===1;prompt=sub?"□ − "+b+" ＝ "+a:"□ ＋ "+b+" ＝ "+v;pickNumber(sub?v:a,[b,-b,1,-1]);diagram={kind:"unknown",a,b,v,sub};hint=sub?"ひき算とたし算の関係を使おう。":"たし算とひき算の関係を使おう。";explanation=sub?a+"＋"+b+"＝"+v:v+"−"+b+"＝"+a;break}
   case "abacus":{const value=[13,27,50,86,109,204,357,602,895,970][i];prompt="そろばんが表す数は？";pickNumber(value,[10,-10,100,-100]);diagram={kind:"abacus",value};hint="はりに近づいた五珠は5、一珠は1。右から一・十・百の位。";explanation="各けたの五珠と一珠を合わせると "+value+"。";break}
   case "triangle":{const triplets=[[3,3,3],[4,4,3],[3,4,5],[5,5,6],[6,6,6],[4,5,6],[5,7,7],[7,7,7],[3,5,6],[6,6,4]],s=triplets[i];const same=new Set(s).size;prompt="辺の長さから、この三角形のなかまを選ぼう。";choose(same===1?"正三角形":same===2?"二等辺三角形（正三角形以外）":"どちらでもない",["正三角形","二等辺三角形（正三角形以外）","どちらでもない"]);diagram={kind:"triangle",s};hint="3つの辺、または2つの辺の長さが同じか考えよう。";explanation=same===1?"3辺が同じなので正三角形。":same===2?"2辺が同じで、3辺全部は同じではない二等辺三角形。":"3辺の長さがすべて違う三角形。";break}
   case "circle":{const r=2+i,askRadius=i%2===1;prompt=askRadius?"半径は何cm？":"直径は何cm？";pickNumber(askRadius?r:r*2,[r,-r,1,-1]);diagram={kind:"circle",r,askRadius};hint="直径は中心を通り、半径2つ分の長さ。";explanation=askRadius?"直径"+2*r+"÷2＝"+r+"cm。":"半径"+r+"×2＝"+2*r+"cm。";break}
   case "mass":{const kg=1+i%5,g=(i*137)%1000,total=kg*1000+g;prompt=kg+"kg "+g+"g は全部で何g？";pickNumber(total,[1000,-1000,100,-100]);diagram={kind:"mass",kg,g};hint="1kg＝1000g。kgをgに直してから足そう。";explanation=kg+"×1000＋"+g+"＝"+total+"g。";break}
  }
  const unique=[...new Set(choices)];if(unique.length!==3||!unique.includes(answer))throw Error("invalid choices "+id+" "+i);
  const wrong=unique.filter(x=>x!==answer),pos=(i*7+ids.indexOf(id))%3;wrong.splice(pos,0,answer);
  return {id,index:i,prompt,answer,choices:wrong,diagram,hint,explanation};
 }
 function questionRoute(hash){const id=String(hash||"").replace(/^#/,"");return ids.includes(id)?id:null}
 const prerequisite={"count":"make-ten","order":"count","make-ten":"count","first-add":"make-ten","first-sub":"first-add","compare-length":"count","large-number":"make-ten","multiply":"groups","decimal":"large-number","fraction":"make-ten","unknown":"first-sub","abacus":"large-number","triangle":"compare-length","circle":"compare-length","mass":"capacity","capacity":"compare-length","time-gap":"count","groups":"first-add","mixed-fraction":"fraction","rounding":"large-number","quadrilateral":"triangle","unit-rate":"groups","triangle-area":"quadrilateral","common-number":"groups","ratio-share":"unit-rate","circle-area":"circle","median":"large-number"};
 function reviewPlan(id,missed){const unit=units.find(u=>u.id===id);if(!unit)return null;const indices=[...new Set((Array.isArray(missed)?missed:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<10))].sort((a,b)=>a-b);return {indices,relatedUnit:prerequisite[id]||null,path:unit.path}}
 return {units,makeQuestion,questionRoute,gcd,reviewPlan};
});
