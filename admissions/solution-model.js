(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathAdmissionSolutions=m;})(globalThis,function solutionFactory(){
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a||1},frac=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):a/g+"/"+b/g},fmt=n=>String(Math.round(n*1000000)/1000000);
 function detail(q){
  const v=q.values,t=q.topic;let method,alternate,check,result,table;
  const set=(m,a,c,r)=>{method=m;alternate=a;check=c;result=String(r)};
  switch(t){
   case "sumdiff":{const a=(v.total+v.d)/2,b=v.total-a;set("合計から余分な差を取り除き、等しい部分にする。",["先に多いAを求める。合計＋差＝Aの2人分。","("+v.total+"＋"+v.d+")÷2＝"+a+"枚。","Bは "+v.total+"−"+a+"＝"+b+"枚。"],a+"＋"+b+"＝"+v.total+"枚、"+a+"−"+b+"＝"+v.d+"枚。両方の条件を満たす。",b);break}
   case "ratio":case "times":{const p=v.p,qv=v.q,k=v.total/(p+qv),a=k*p,b=k*qv,choose=t==="times"?qv:p;set("同じ大きさの1単位を作って全体を分ける。",["求める部分が全体に占める割合は "+choose+"/"+(p+qv)+"。",v.total+"×"+choose+"÷"+(p+qv)+"＝"+fmt(v.total*choose/(p+qv))+"cm。"],a+"＋"+b+"＝"+v.total+"cm、AとBの比は "+p+"："+qv+"。",fmt(v.total*choose/(p+qv)));break}
   case "crane":{const birds=(4*v.n-v.legs)/2,turtles=v.n-birds;set("足の合計を面積とみなし、仮定との差を数える。",["今度は全部かめだと仮定する。"+v.n+"×4＝"+4*v.n+"本。","実際より "+(4*v.n-v.legs)+"本多い。1匹をつるにすると2本減る。","つるは "+(4*v.n-v.legs)+"÷2＝"+birds+"匹。かめは "+v.n+"−"+birds+"＝"+turtles+"匹。"],birds+"＋"+turtles+"＝"+v.n+"匹、"+birds+"×2＋"+turtles+"×4＝"+v.legs+"本。",turtles);break}
   case "travel":{const pos=v.d*v.a/(v.a+v.b),time=pos/v.a;set("同じ時間に進む2人の距離は速さの比になる。",["出会うまでにAが進む距離は全体の "+v.a+"/("+(v.a+v.b)+")。",v.d+"×"+v.a+"÷"+(v.a+v.b)+"＝"+pos+"m。","Aの時間："+pos+"÷"+v.a+"＝"+time+"分。"],v.a+"×"+time+"＋"+v.b+"×"+time+"＝"+v.d+"m。",time);break}
   case "work":{const n=v.a*v.b,d=v.a+v.b;set("仕事全体を1とおき、1日あたりの仕事量を足す。",["Aは1日に1/"+v.a+"、Bは1/"+v.b+"の仕事をする。","2人なら1日に "+frac(d,n)+"。","1÷("+frac(d,n)+")＝"+frac(n,d)+"日。"],"1日分 "+frac(d,n)+" と日数 "+frac(n,d)+" の積は1。",frac(n,d));break}
   case "sequence":{const result=v.n*v.d+(v.a-v.d);set("同じ差の繰り返しを、何回分か考える。",["第n番目を先に n×差 と考える。","第1番目を合わせる調整は "+v.a+"−"+v.d+"＝"+(v.a-v.d)+"。",v.n+"×"+v.d+"＋("+ (v.a-v.d)+")＝"+result+"。"],"第1番目の"+v.a+"に差"+v.d+"を"+(v.n-1)+"回足すと "+result+"。",result);break}
   case "cases":{let n=0;for(let a=0;a<v.a;a++)for(let b=0;b<v.b;b++)for(let c=0;c<v.c;c++)n++;set("各段階に同じ数の選択肢があるときは、積の法則を使う。",["ぼうしを1種類に固定すると、上着とズボンは "+v.a+"×"+v.b+"＝"+v.a*v.b+"通り。","ぼうしの"+v.c+"種類について同じように数え、"+v.a*v.b+"×"+v.c+"＝"+n+"通り。"],"3段階すべての枝を列挙しても "+n+"通り。",n);break}
   case "salt":{const r=v.mass*v.pct/(v.mass+v.add);set("変わらない食塩の量を基準にする。",["食塩水全体は "+(v.mass+v.add)+"g、元の"+frac(v.mass+v.add,v.mass)+"倍。","食塩の量は同じなので、濃度はその逆数倍。",v.pct+"×"+v.mass+"÷"+(v.mass+v.add)+"＝"+fmt(r)+"%。"],"混合後の食塩は "+(v.mass+v.add)+"×"+fmt(r)+"÷100＝"+fmt(v.mass*v.pct/100)+"g。",fmt(r));break}
   case "passage":{const opposite=v.mode==="opposite",length=opposite?v.train+v.other:v.train+v.bridge,speed=opposite?v.speed+v.otherSpeed:v.speed,t=length/speed;set("通過に必要な距離を、先頭と最後尾の動きから考える。",opposite?["一方の列車が止まって見えるように考える。相対速度は "+speed+"m/秒。","すれ違うための距離は2本の長さの和 "+length+"m。"]:["列車の先頭は "+v.train+"m（列車の長さ）"+(v.bridge?"＋"+v.bridge+"m（橋）":"だけ")+"進む。","1秒ごとに"+speed+"mずつ進むので、"+length+"÷"+speed+"秒。"],speed+"×"+t+"＝"+length+"m。先頭・最後尾が通過する距離と一致。",t);break}
   case "age":{const age=(v.parent-v.child)/(v.k-1),t=v.mode==="future"?age-v.child:v.child-age,sign=v.mode==="future"?1:-1,p=v.parent+sign*t,c=v.child+sign*t;set("何年たっても年齢差は変わらない。",["親と子の年齢差は "+(v.parent-v.child)+"歳。倍数になった時、差は子の年齢の"+(v.k-1)+"倍。","その時の子は "+age+"歳。今の"+v.child+"歳との差は"+t+"年。"],"その時の親は"+p+"歳、子は"+c+"歳。"+c+"×"+v.k+"＝"+p+"。",t);break}
   case "equivalent":{const after=v.mode==="two"?v.remaining*v.e/(v.e-v.b):v.remaining,total=after*v.d/(v.d-v.a);set("変わっている基準量を確かめ、最後から逆に戻す。",v.mode==="two"?["最後の残り"+v.remaining+"ページは、1回目に残った本の"+(v.e-v.b)+"/"+v.e+"。","1回目の残りを求める："+v.remaining+"×"+v.e+"÷"+(v.e-v.b)+"＝"+after+"ページ。","最初の全体："+after+"×"+v.d+"÷"+(v.d-v.a)+"＝"+total+"ページ。"]:["残り"+v.remaining+"ページは"+(v.d-v.a)+"等分。","1つ分："+v.remaining+"÷"+(v.d-v.a)+"。全体は"+v.d+"つ分なので"+total+"ページ。"],"全体 "+total+"ページから順に読んだ分を引くと、最後に"+v.remaining+"ページが残る。",total);break}
   case "similarity":{if(v.mode===0){const r=v.bc*v.ad/v.ab;set("平行線により対応する角が等しく、2つの三角形は相似。",["ABの1cmあたりの高さは BC÷AB。","ADに同じ割合をかける："+v.ad+"×"+v.bc+"÷"+v.ab+"＝"+r+"cm。"],"AD×BC＝AB×DE："+v.ad*v.bc+"＝"+v.ab*r+"。",r)}else if(v.mode===1){const r=v.ad*v.bc/v.de;set("対応する辺の比は等しい。",["大きい高さは小さい高さの"+frac(v.bc,v.de)+"倍。","底辺も同じ倍率で "+v.ad+"×"+v.bc+"÷"+v.de+"＝"+r+"cm。"],"AD×BC＝AB×DE："+v.ad*v.bc+"＝"+r*v.de+"。",r)}else{const r=(v.bc+v.de)*(v.ab-v.ad)/2;set("相似で短い高さを求め、面積の差に結びつける。",["四角形DBCEはDEとBCが平行な台形。","平行な辺 "+v.de+"cm、"+v.bc+"cm、間の距離 "+(v.ab-v.ad)+"cm。","("+v.de+"＋"+v.bc+")×"+(v.ab-v.ad)+"÷2＝"+r+"cm²。"],"大三角形の"+v.full+"cm²から小三角形の"+v.small+"cm²を引いても"+r+"cm²。",r)}break}
   case "area-ratio":{const height=2*v.k,a=v.p*height/2,b=v.q*height/2,r=v.mode===0?a:v.mode===1?b:a+b;set("高さが共通な三角形は、面積比が底辺の比と等しい。",["面積＝底辺×高さ÷2 の式を逆に使う。","与えられた面積と対応する底辺から高さは "+height+"cm。","△ABD＝"+v.p+"×"+height+"÷2＝"+a+"cm²、△ADC＝"+v.q+"×"+height+"÷2＝"+b+"cm²。","求める面積は "+r+"cm²。"],"2つの面積を足すと "+a+"＋"+b+"＝"+(a+b)+"cm²。",r);break}
   case "auxiliary":{const left=v.w*v.H,rest=(v.W-v.w)*v.h,r=v.mode===2?(v.area-left)/(v.W-v.w):left+rest;set("補助線で計算できる長方形に分ける。",["左の長方形は "+v.w+"×"+v.H+"＝"+left+"cm²。",v.mode===2?"残る面積 "+v.area+"−"+left+"＝"+rest+"cm²。幅"+(v.W-v.w)+"cmでわると高さ"+r+"cm。":"右下の長方形は "+(v.W-v.w)+"×"+v.h+"＝"+rest+"cm²。","2つの面積の合計は "+left+"＋"+rest+"＝"+(left+rest)+"cm²。"],"左と右下の面積を足すと "+v.area+"cm²。欠けた長方形を引く解法とも一致する。",r);break}

   case "divisors":{const n=v.mode===2?gcd(v.x,v.y):v.n,arr=[];for(let i=1;i*i<=n;i++)if(n%i===0){arr.push(i);if(i*i!==n)arr.push(n/i)}arr.sort((a,b)=>a-b);set("約数は積が元の数になる2数の組で考える。",["対象の数は"+n+"。平方根までの約数と、その相手を調べよう。","小さい順に列挙すると"+arr.join("、")+"。","全部で"+arr.length+"個。"],"列挙した数は全て"+n+"を割り切り、約数の組を重複なく数えている。",arr.length);break}
   case "remainders":{const top=v.mode===1?v.period:v.n,arr=[];for(let x=1;x<=top;x++)if(v.mode===0?x%v.a===v.r:x%v.a===v.ra&&x%v.b===v.rb)arr.push(x);const r=v.mode===1?arr[0]:arr.length;set("余りの条件を満たす数を順に数える。",["1から"+top+"まで条件に合うものを調べる。","該当する数は"+arr.join("、")+"。",v.mode===1?"最も小さい正の整数は"+r+"。":"全部で"+r+"個。"],"列挙した各数は余りの条件を満たす。指定範囲での数え上げと計算が一致する。",r);break}
   case "painted-cube":{const counts=[0,0,0,0],n=v.n;for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)counts[[x,y,z].filter(k=>k===0||k===n-1).length]++;const r=v.mode===0?counts[2]:v.mode===1?counts[1]:counts[1]+counts[2]+counts[3];set("小立方体が境界に何方向で接するかを数える。",["頂点の3面："+counts[3]+"個、辺の途中の2面："+counts[2]+"個。","面の内側の1面："+counts[1]+"個、内部の0面："+counts[0]+"個。","求める区分は"+r+"個。"],counts.join("＋")+"＝"+n**3+"個で全体と一致。区分に重なりがない。",r);break}
   case "ordering":{let found=[];function rec(p,left){if(!left.length){if(v.conditions.every(([k,a,b])=>k==="before"?p.indexOf(a)<p.indexOf(b):p.indexOf(b)-p.indexOf(a)===1))found.push(p);return}for(const x of left)rec([...p,x],left.filter(y=>x!==y))}rec([],v.names);if(found.length!==1)throw Error("ambiguous order");const p=found[0],r=p.indexOf(v.target)+1;set("可能な並びから条件に合わない候補を除外する。",["全員の並びから前後の条件に合わない候補を消す。","すぐ前の条件に合わない候補も消す。","残る1通りは"+p.join("→")+"。"+v.target+"は"+r+"番目。"],v.conditions.map(([k,a,b])=>a+"と"+b+"は"+(p.indexOf(a)+1)+"番目と"+(p.indexOf(b)+1)+"番目（"+(k==="adjacent"?"すぐ前":"前")+"）").join("、")+"。全条件成立。",r);break}
   case "venn":{const found=[];for(let b=0;b<=Math.min(v.A,v.B);b++){const a=v.A-b,c=v.B-b,d=v.N-a-b-c;if(d<0)continue;if(v.mode===0&&b!==v.both||v.mode===1&&d!==v.neither||v.mode===2&&a+c!==v.one)continue;found.push({a,b,c,d})}if(found.length!==1)throw Error("ambiguous venn");const {a,b,c,d}=found[0],r=v.mode===0?a+b+c:v.mode===1?b:d;set("4つの領域に分け、1人を一度だけ数える。",["両方の人数の候補を変え、4領域を求めて条件を確認する。","サッカーだけ"+a+"人、両方"+b+"人、水泳だけ"+c+"人、どちらでもない"+d+"人。","求める人数は"+r+"人。"],"サッカー："+a+"＋"+b+"＝"+v.A+"。水泳："+b+"＋"+c+"＝"+v.B+"。全体："+a+"＋"+b+"＋"+c+"＋"+d+"＝"+v.N+"人。",r);break}

   case "reverse-line":{const r=v.known/(v.m/v.d);set("基準量を1として、分かっている量が全体の何倍かを表す。",["分かっている量＝基準量×割合。","基準量＝分かっている量÷割合。"+v.known+"÷("+v.m+"/"+v.d+")＝"+fmt(r)+q.unit+"。"],fmt(r)+"×"+v.m+"÷"+v.d+"＝"+v.known+q.unit+"となり、分かっている量に戻る。",fmt(r));break}
   case "sliding-area":{const A=v.W*v.H,r=v.mode===0?2*A-v.union:v.mode===1?2*A-v.overlap:(v.union-A)/v.H;set("2枚の面積の合計から、重なって2回数えた部分を調整する。",v.mode===2?["1枚分："+v.W+"×"+v.H+"＝"+A+"cm²。","増えた面積："+v.union+"−"+A+"＝"+(v.union-A)+"cm²。","増えた幅："+(v.union-A)+"÷"+v.H+"＝"+r+"cm。"]:v.mode===0?["全体の面積："+(v.W+v.x)+"×"+v.H+"＝"+v.union+"cm²。","重複して数えた面積：2×"+A+"−"+v.union+"＝"+r+"cm²。"]:["重なる面積："+(v.W-v.x)+"×"+v.H+"＝"+v.overlap+"cm²。","全体：2×"+A+"−"+v.overlap+"＝"+r+"cm²。"],"1枚の面積の2倍＝全体"+v.union+"＋重なり"+v.overlap+"＝"+2*A+"cm²。",r);break}
   case "rotation-path":{const radius=v.mode===2?v.R-v.r:v.r,r=radius*v.angle*314/18000;set("同じ中心角では弧の長さは半径に比例する。",["中心角"+v.angle+"°は円1周の"+v.angle+"/360。",v.mode===2?"半径の差："+v.R+"−"+v.r+"＝"+radius+"cm。":"回転半径は"+radius+"cm。","半径"+radius+"×3.14×"+v.angle+"÷180＝"+fmt(r)+"cm。"],"1周に相当する長さは"+fmt(r*360/v.angle)+"cm。2×3.14×"+radius+"と一致する。",fmt(r));break}
   case "prism-cut":{const area=v.W*v.D-v.a*v.b/2,r=v.mode===0?v.full-v.left:v.mode===1?area*v.H:(v.W*v.D-v.left/v.H)*2/v.a;set("同じ高さの立体は、底面積の差や比から体積を比較できる。",["全体の底面積は"+v.W*v.D+"cm²。",v.mode===2?"残る底面積は"+v.left+"÷"+v.H+"＝"+area+"cm²。":"切断後に残る底面積は"+v.W*v.D+"−"+v.a*v.b/2+"＝"+area+"cm²。",v.mode===0?"残りの体積を全体から引くと"+r+"cm³。":v.mode===1?"残る底面積×高さ＝"+r+"cm³。":"取り除いた底面積は"+v.a*v.b/2+"cm²。2倍して横の長さ"+v.a+"で割ると"+r+"cm。"],"三角柱"+v.removed+"cm³＋残り"+v.left+"cm³＝"+v.full+"cm³。切断前の体積と一致する。",r);break}
   case "water-level":{const B=v.W*v.D,volume=B*v.h0+v.waterAdded+v.stone,r=v.mode===1?B*v.final-B*v.h0:(volume/B);set("水面より下の容積は、水の体積と沈んだ石の体積の合計。",["底面積："+B+"cm²、はじめの水の体積："+B*v.h0+"cm³。",v.mode===1?"最後の水面までの容積："+B*v.final+"cm³。差は"+r+"cm³。":"石と追加した水を合わせると増加は"+(v.stone+v.waterAdded)+"cm³。水位の上昇は"+(v.stone+v.waterAdded)+"÷"+B+"＝"+(v.final-v.h0)+"cm。","求める値は"+r+q.unit+"。"],B+"×"+v.final+"＝"+B*v.h0+"＋"+v.waterAdded+"＋"+v.stone+"＝"+volume+"cm³。水面は水そうの高さ"+v.H+"cm以下。",r);break}
   case "stream":{
    const {mode,down,up}=v,still=(down+up)/2,current=(down-up)/2;
    if(mode===0){const speed=v.downstream?still+current:still-current,r=v.d/speed;set("流れを含む速さと船自体の速さを区別する。",["1分進んだとき、船は水に対して"+still+"m、流れは"+current+"m移動する。","毎分の進みは"+speed+"m。"+v.d+"mを進むのに"+r+"分。"],speed+"×"+r+"＝"+v.d+"m。",r)}
    else if(mode===1){const s=(down+up)/2,r=down-s;set("下りと上りを和差算として整理する。",["両方の速さの平均は静水での船の速さ。("+down+"＋"+up+")÷2＝"+s+"m/分。","下りの速さから静水での速さを引く："+down+"−"+s+"＝"+r+"m/分。"],s+"＋"+r+"＝"+down+"、"+s+"−"+r+"＝"+up+"。",r)}
    else{const r=v.d*(v.tu+v.td)/(2*v.td*v.tu);set("時間からそれぞれの速さを復元して和差算にする。",["下り："+v.d+"÷"+v.td+"＝"+down+"、上り："+v.d+"÷"+v.tu+"＝"+up+"m/分。","流れは差の半分："+current+"m/分。上りの速さに流れを足す："+up+"＋"+current+"＝"+r+"m/分。"],(r+current)+"×"+v.td+"＝"+v.d+"、"+(r-current)+"×"+v.tu+"＝"+v.d+"m。",r)}
    table={headers:["速さの種類","m/分"],rows:[["静水での船",still],["川の流れ",current],["下り",down],["上り",up]]};break}
   case "clock-angle":{
    const h=v.h,m=v.m;
    if(v.mode===0){const diff=((12*m-(60*h+m))%720+720)%720,small=Math.min(diff,720-diff);set("針の向きを12時の方向を基準として測る。",["短針は"+h+"時の位置から"+m/2+"度進み、長針は"+6*m+"度の位置。","時計回りの向きの差は"+diff/2+"度。もう一方は"+(360-diff/2)+"度。小さい方は"+small/2+"度。"],"2つの角の和は360度。小さい方は180度以下。",frac(small,2));table={headers:["針","12時方向からの角度"],rows:[["長針",6*m+"°"],["短針",(30*h+m/2)+"°"],["小さい角",small/2+"°"]]}}
    else{const needed=v.mode===1?60*h:360+60*h-11*m,r=frac(needed,11);set("長針が短針を追いかける問題として考える。",["1分で長針は短針より5.5度多く進む。2倍の角度で表すと毎分11。","必要な相対移動は2倍の角度で"+needed+"。"+needed+"÷11＝"+r+"分。"],"相対移動は 5.5×("+r+")＝"+needed/2+"度。"+(v.mode===1?"開始時の差をちょうど埋める。":"開始時の長針と短針の位置関係に合わせて、長針が短針より180度先になるまで進む。"),r);table={headers:["数量","値"],rows:[["長針の速さ","6°/分"],["短針の速さ","0.5°/分"],["相対的な速さ","5.5°/分"],["必要な相対移動",needed/2+"°"],["時間",r+"分"]]}}
    break}
   case "newton":{
    const r=v.mode===0?v.r:(v.p1*v.t1-v.p2*v.t2)/(v.t1-v.t2),initial=(v.p1-r)*v.t1;
    if(v.mode===0){const t=initial/(v.p1-r);set("入る量と出る量を同じ時間の単位で比較する。",["毎分の排出量のうち"+r+"Lは新しく入る水に相当する。","残り"+(v.p1-r)+"Lずつ初期水量を減らす。"+initial+"÷"+(v.p1-r)+"＝"+t+"分。"],initial+"＋"+r+"×"+t+"＝"+v.p1+"×"+t+"＝"+v.p1*t+"L。",t)}
    else{const ratio=v.t1/v.t2,net=(v.p2-v.p1)/(ratio-1),inflow=v.p1-net,start=net*v.t1,result=v.mode===1?inflow:inflow+start/v.t3;set("同じ初期水量を、毎分の純減少量×時間で表す。",["1回目の時間は2回目の"+ratio+"倍。初期水量は同じだから2回目の純減少速度は1回目の"+ratio+"倍。","排出速度の差は "+(v.p2-v.p1)+"L/分。1回目の純減少速度は"+net+"L/分、流入速度は"+v.p1+"−"+net+"＝"+inflow+"L/分。",v.mode===2?"初期水量："+net+"×"+v.t1+"＝"+start+"L。指定時間では"+start+"÷"+v.t3+"＋"+inflow+"＝"+result+"L/分。":"流入速度は "+result+"L/分。"],"初期水量 "+start+"L。("+v.p1+"−"+inflow+")×"+v.t1+"＝("+v.p2+"−"+inflow+")×"+v.t2+"＝"+start+(v.mode===2?"。("+result+"−"+inflow+")×"+v.t3+"＝"+start:"")+"。",result)}
    table=v.mode===0?{headers:["数量","値"],rows:[["初期水量",initial+"L"],["排出量",v.p1+"L/分"],["流入量",r+"L/分"],["純減少量",(v.p1-r)+"L/分"],["空になる時間",v.t1+"分"]]}:{headers:["条件","排出量/分","流入量/分","純減少量/分","時間"],rows:[["試行1",v.p1+"L",r+"L",(v.p1-r)+"L",v.t1+"分"],...(v.mode>0?[["試行2",v.p2+"L",r+"L",(v.p2-r)+"L",v.t2+"分"]]:[]),...(v.mode===2?[["試行3",v.p3+"L",r+"L",(v.p3-r)+"L",v.t3+"分"]]:[])]};break}
   case "profit":{
    const p=v.markup,d=v.discount||0,mult=(100+p)*(100-d),cost=v.mode===2?v.profit*10000/(mult-10000):v.cost,list=cost*(100+p)/100,sale=cost*mult/10000,profit=sale-cost;
    if(v.mode===0){set("原価を100とした比で考える。",["原価：定価＝100："+(100+p)+"。","原価を100等分した1つ分は"+cost/100+"円。"+(100+p)+"つ分は"+list+"円。"],list+"−"+cost+"＝"+(list-cost)+"円。原価の"+p+"%。",list)}
    else if(v.mode===1){set("値引きの基準は原価でなく定価。",["見込んだ利益："+cost*p/100+"円。定価からの値引き："+list*d/100+"円。","見込んだ利益−値引き＝"+cost*p/100+"−"+list*d/100+"＝"+profit+"円。"],"売価 "+sale+"円−原価 "+cost+"円＝"+profit+"円。",profit)}
    else{set("原価100円の仮の商品で割合を整理し、実際の利益へ比例させる。",["原価100円なら定価"+(100+p)+"円、売価"+mult/100+"円、利益"+(mult-10000)/100+"円。","実際の利益"+v.profit+"円に合わせて原価も同じ倍率にする："+v.profit+"×100÷"+(mult-10000)/100+"＝"+cost+"円。"],"定価 "+list+"円、売価 "+sale+"円、差 "+profit+"円。",cost)}
    table={headers:["項目","金額","基準"],rows:[["原価",cost+"円","100%"],["定価",list+"円","原価の"+(100+p)+"%"],["売価",sale+"円","定価の"+(100-d)+"%"],["利益",profit+"円","売価−原価"]]};break}
   case "salt-mix":{
    if(v.mode===0){const r=v.p+(v.q-v.p)/2;set("同じ重さを混ぜるときは濃度の真ん中になる。",["薄い方と濃い方の濃度の差は"+(v.q-v.p)+"ポイント。","同じ量ずつなので薄い方にその半分を足す："+v.p+"＋"+(v.q-v.p)/2+"＝"+r+"%。"],(v.s1+v.s2)+"g ÷ "+2*v.m+"g ×100＝"+r+"%。",r);table={headers:["食塩水","全体(g)","食塩(g)"],rows:[["薄い方",v.m,v.s1],["濃い方",v.m,v.s2],["混合後",2*v.m,v.s1+v.s2]]}}
    else if(v.mode===1){const lowParts=v.q-v.target,highParts=v.target-v.p,high=v.total*highParts/(lowParts+highParts),low=v.total-high;set("濃度の差の比を利用する（てんびんの考え方）。",["目標より薄い差は"+highParts+"、濃い差は"+lowParts+"。差と重さの積がつり合う。","薄い方：濃い方＝"+lowParts+"："+highParts+"。濃い方は "+v.total+"×"+highParts+"÷"+(lowParts+highParts)+"＝"+high+"g。"],"食塩 "+(low*v.p+high*v.q)/100+"g ÷ "+v.total+"g ×100＝"+v.target+"%。",high);table={headers:["食塩水","全体(g)","食塩(g)"],rows:[["薄い方",low,low*v.p/100],["濃い方",high,high*v.q/100],["混合後",v.total,v.total*v.target/100]]}}
    else{const initialPct=(v.p+v.q)/2,remain=2*v.m*initialPct/v.target,r=2*v.m-remain;set("食塩の質量が一定なら、濃度と全体の重さは反比例する。",["混合したときの濃度は "+initialPct+"%。濃度を"+v.target+"%にするので全体の重さは"+frac(2*(v.p+v.q),4*v.target)+"倍（混合前ではなく混合後を基準）。","残る重さ："+2*v.m+"×"+initialPct+"÷"+v.target+"＝"+remain+"g。蒸発する量："+2*v.m+"−"+remain+"＝"+r+"g。"],"残った食塩 "+v.salt+"g ÷ "+remain+"g ×100＝"+v.target+"%。",r);table={headers:["状態","食塩水(g)","食塩(g)"],rows:[["混合直後",2*v.m,v.salt],["濃縮後",remain,v.salt],["変化",(-r),0]]}}
    break}
   case "multiple-count":{
    let onlyA=0,onlyB=0,both=0,neither=0;for(let n=v.lo;n<=v.hi;n++){const a=n%v.a===0,b=n%v.b===0;if(a&&b)both++;else if(a)onlyA++;else if(b)onlyB++;else neither++}
    const r=v.mode===0?onlyA+onlyB+both:v.mode===1?onlyA+onlyB:neither;
    set("範囲を4つの重ならない集合に分ける。",["各整数を"+v.a+"だけ、"+v.b+"だけ、両方、どちらでもないに分類する。","分類した個数は順に"+onlyA+"、"+onlyB+"、"+both+"、"+neither+"。指定された区分を合わせると"+r+"個。"],[onlyA,onlyB,both,neither].join("＋")+"＝"+v.N+"個。範囲全体と一致する。",r);
    table={headers:["区分","個数"],rows:[[v.a+"だけ",onlyA],[v.b+"だけ",onlyB],["両方",both],["どちらでもない",neither]]};break}
   case "grouped-sequence":{
    const arr=[],rows=[];for(let g=1;g<=v.k;g++){const before=arr.length;for(let x=1;x<=g;x++)arr.push(x);rows.push([g,g,before+1,arr.length,g*(g+1)/2])}
    const r=v.mode===0?arr.length:v.mode===1?arr[v.n-1]:arr.slice(0,v.n).reduce((a,b)=>a+b,0);
    const alt=v.mode===0?["1組ずつ並べた個数を順に加える。","累計は"+rows.map(x=>x[3]).join("、")+"。第"+v.k+"組の最後は"+r+"番目。"]:v.mode===1?["組ごとの最後の番号を表にする。",v.n+"は"+(v.previous+1)+"〜"+v.end+"の範囲にある。","その組の初めから数えると"+r+"番目なので、書かれた数も"+r+"。"]:["数を実際に並べる代わりに、各数が何回現れるか数える。","完全な"+(v.k-1)+"組に数jは"+v.k+"−j回現れ、最後の途中の組で1〜"+v.r+"が1回ずつ増える。","各数×出現回数を足す："+Array.from({length:v.k-1},(_,j)=>(j+1)+"×"+(v.k-j-1+Number(j+1<=v.r))).join("＋")+"＝"+r+"。"];
    set("組の個数、番号、組の中の数の和を区別する。",alt,"第"+v.k+"組の番号は"+(v.previous+1)+"〜"+v.end+"。"+(v.mode===2?"最初の"+v.n+"個の数を順に足しても"+r+"になる。":"累計と組の範囲が一致する。"),r);
    table={headers:["組","個数","初めの番号","最後の番号","組の和"],rows};break}
   case "lattice-path":{
    const count=block=>{const ways=Array.from({length:v.h+1},()=>Array(v.w+1).fill(0));for(let y=0;y<=v.h;y++)for(let x=0;x<=v.w;x++){if(block&&x===v.px&&y===v.py)continue;if(x===0&&y===0)ways[y][x]=1;else ways[y][x]=(x?ways[y][x-1]:0)+(y?ways[y-1][x]:0)}return ways};
    const all=count(false),avoid=count(true),r=v.mode===0?all[v.h][v.w]:v.mode===1?all[v.h][v.w]-avoid[v.h][v.w]:avoid[v.h][v.w];
    set("各格子点へ来る方法は、左と下から来る経路数の和になる。",["Sに1と書き、左と下の数を足しながら格子点を埋める。",v.mode===0?"Gの数は"+r+"通り。":"Pを通れない場合はPを0として同様に数えると"+avoid[v.h][v.w]+"通り。",v.mode===1?"全体"+all[v.h][v.w]+"−Pを通らない"+avoid[v.h][v.w]+"＝"+r+"通り。":"求める経路数は"+r+"通り。"],v.mode===0?"Gの左の格子点の"+all[v.h][v.w-1]+"通りと下の"+all[v.h-1][v.w]+"通りを足すと"+r+"通り。":"制限なし"+all[v.h][v.w]+"通り＝P経由"+(all[v.h][v.w]-avoid[v.h][v.w])+"通り＋Pを通らない"+avoid[v.h][v.w]+"通り。",r);
    table={headers:["条件","経路数"],rows:v.mode===0?[["Gの左まで",all[v.h][v.w-1]],["Gの下まで",all[v.h-1][v.w]],["Gまで",all[v.h][v.w]]]:[["すべて",all[v.h][v.w]],["Pを通る",all[v.h][v.w]-avoid[v.h][v.w]],["Pを通らない",avoid[v.h][v.w]]]};break}
   case "similarity-area":{
    const pp=v.p*v.p,qq=v.q*v.q,ratio=qq/pp,s=v.mode===0?v.s:v.mode===1?v.L/ratio:v.d/(ratio-1),L=s*ratio,r=v.mode===0?L:v.mode===1?L-s:s;
    set("長さの倍率を2回かけると面積の倍率になる。",["大きい図形は小さい図形の長さの"+frac(v.q,v.p)+"倍。面積では"+frac(qq,pp)+"倍になる。",v.mode===0?v.s+"×"+frac(qq,pp)+"＝"+fmt(r)+"cm²。":v.mode===1?"小さい図形は"+v.L+"×"+frac(pp,qq)+"＝"+fmt(s)+"cm²。差は"+fmt(r)+"cm²。":"差は小さい面積の"+frac(qq-pp,pp)+"倍。"+v.d+"÷("+frac(qq-pp,pp)+")＝"+fmt(r)+"cm²。"],"小さい面積"+fmt(s)+"、大きい面積"+fmt(L)+"、差"+fmt(L-s)+"cm²。比は"+pp+"："+qq+"。",fmt(r));break}
   case "trapezoid-cross":{
    const {p,q}=v,pp=p*p,qq=q*q;
    if(v.mode===0){const distance=v.H*q/(p+q),total=(p+q)*v.H/2,bottom=q*distance/2,side=p*distance/2,r=total-bottom-2*side;set("全体から下側と左右の三角形を引く。",["OからDCまでの高さは"+v.H+"×"+q+"÷"+(p+q)+"＝"+distance+"cm。","△CDOは"+bottom+"cm²。△AODと△BOCはそれぞれ"+side+"cm²。","台形全体"+total+"−"+bottom+"−2×"+side+"＝"+r+"cm²。"],r+"＋"+bottom+"＋"+side+"＋"+side+"＝"+total+"cm²。",r)}
    else{const k=v.mode===1?v.total/((p+q)*(p+q)):(v.bottom-v.top)/(qq-pp),top=pp*k,bottom=qq*k,side=p*q*k,total=top+bottom+2*side,r=v.mode===1?side:total;set("面積比を台形全体の面積の分配として考える。",v.mode===1?["△ABDは台形全体の"+frac(p,p+q)+"なので"+v.total+"×"+p+"÷"+(p+q)+"＝"+(top+side)+"cm²。","△ABOと△AODの比は"+p+"："+q+"。△AODは"+(top+side)+"×"+q+"÷"+(p+q)+"＝"+side+"cm²。"]:["上下の面積の差から△ABOは"+top+"cm²、△CDOは"+bottom+"cm²。","△AODはAOを共通の底辺として△ABOの"+frac(q,p)+"倍、"+top+"×"+q+"÷"+p+"＝"+side+"cm²。","4つの面積を足すと"+total+"cm²。"],"上"+top+"＋下"+bottom+"＋左"+side+"＋右"+side+"＝"+total+"cm²。上下の面積比と一致する。",r)}
    break}
   case "tunnel-volume":{
    const {W,D,H,a,b,c}=v,base=v.mode===0?W*b:W*b+(D-b)*a,solidLayer=W*D,unremoved=solidLayer-base,removed=base*c,left=solidLayer*(H-c)+unremoved*c,r=v.mode===2?(v.full-v.left)/base:left;
    set("穴のある高さの層と穴のない高さの層に分ける。",["穴を含む層の上から見た面積は"+(W*b)+"cm²"+(v.mode===0?"。":"に、重なりを除いた穴Bの"+(D-b)*a+"cm²を足して"+base+"cm²。"),v.mode===2?"全体と残りの差"+(v.full-v.left)+"cm³を穴の面積"+base+"cm²で割ると高さ"+r+"cm。":"穴のない層は"+solidLayer+"×"+(H-c)+"＝"+solidLayer*(H-c)+"cm³、穴のある層の残りは"+unremoved+"×"+c+"＝"+unremoved*c+"cm³。","全体の体積は"+v.full+"cm³、残り"+left+"cm³。"],"除いた"+removed+"cm³＋残った"+left+"cm³＝"+v.full+"cm³。",r);break}
   default:throw RangeError("missing solution "+t);
  }
  return {method,alternate,check,result,...(table?{table}:{})};
 }
 const scienceNotes={
 lever:["重さだけでなく支点からの距離も用いる。左・右の積が同じという関係を表の複数行から説明できればよい。","例えば60g・8cmと120g・4cmを比べる説明も可。"],
 solubility:["水の量と溶かす物質の種類が基本。温度の条件を保ち、十分にかき混ぜて溶けきった状態を比べる。","目的に合う条件制御を具体的に示す。単に『同じにする』だけでは条件が特定できない。"],
 cooling:["温度の最終値か低下量で比較する。水の量、容器、初期温度など同じ条件で反復する。","Cの30分後17℃とAの10℃を比較する根拠でもよい。"],
 plant:["光以外に成長へ影響する条件を異なる2つ挙げる。初期の苗の状態もそろえる工夫が望ましい。","土・水・温度・苗の種類など、例と同じ語句である必要はない。"],
 electric:["電力量を小さくするには電力または使用時間を小さくする。WhとWを混同しない。","人がいない場所の消灯やタイマーの利用なども、利用時間を減らす案として可。"],
 rain:["流入時の容量上限を先に適用してから使用量を引く。水をむだに捨てず、安全に利用する計画を考える。","必要な空きが60L以上、現在30Lなので30L以上を移す・利用する案ならよい。"],
 pendulum:["長さを4倍にした測定条件で周期が2倍になった。比例すると断定せず観測値に基づく。","振れ幅・おもり・測定回数など、長さ以外の条件をそろえる具体例を評価する。"],
 shadow:["観測した時刻での最短と、実際の最短時刻を区別する。","例えば11時〜15時を10分・15分間隔などで同じ条件の棒を測る案。"],
 sediment:["流された重さを、試料の最初の重さでわって比較する。この仮想条件に限定する。","砂25%、泥80%。小数0.25と0.8や分数25/100と40/50でも可。"],
 germination:["条件を1つだけ変える比較を選び、測定結果で説明する。","AとB、水以外が同じ、36粒と0粒という3つの要素があれば表現の違いは可。"]
 };
 Object.assign(scienceNotes,{"solar-plan":["発電量と消費電力量の単位をWhに統一し、資料Bの削減量を資料Aの不足220Whと対応させる。","照明を2時間、送風機を3時間減らすなど、予定時間を超えず220Wh以上減らし、実験機器6時間を維持する計画も可。現実の設備では天候・蓄電容量・損失・安全上必要な利用も考慮する。"],"water-filter":["2つの条件（処理速度と処理後の粒数）を同時に確認する。1Lあたりの粒数と処理全体の量を混同しない。","A以外は必ず少なくとも1条件を満たさない。Cが速くても粒数の条件を外れることなど、表現の順序が違ってもよい。粒数の結果だけで飲用可能とは判断しない。"],"electromagnet":["一度に変える条件を一つに絞る。Aでは巻数のみ、Bでは電流のみを変えている。クリップ数の仮想測定結果は磁力の簡易な指標として扱う。","150回で11個という結果は50回の4個の厳密な3倍ではない。測定範囲内の増加傾向は言えるが未測定の巻数での値は断定しない、という説明なら可。"]});
 Object.assign(scienceNotes,{"buoyancy":["同じ体積でも質量は異なる。浮いて静止した物体には、押しのけた水の重さと同じ大きさの浮力がはたらく。Cでは底からの支えもある。","A60%、B90%のように水中の割合で比較してもよい。Cの密度が水より大きいことは沈む根拠になるが、浮いている場合との条件の違いも明示する。"],"dew-point":["観察した最高の結露温度と露点そのものは区別する。湿度を変えて比較する条件の設定と、測定温度の間隔に着目。","理想化した観察条件でAは10℃以上14℃未満、Bは18℃以上22℃未満。測定間隔を狭める提案なら具体的な間隔は1℃に限定しない。"],"crystal-recovery":["溶ける限度は水の質量に対応する。冷却の場合は水量が一定、蒸発の場合は水量が減少し、Xの総質量はどちらでも一定。","回収量の比較37.5g対40gと、取り出す量を基準とした選択を示せば表現は自由。実際の効率や安全性の判断は別の条件が必要。"],"transpiration":["膜を塗らなかった面からの損失を主に比較する。個体差を小さくする反復測定と、条件をそろえることが重要。","平均値の差4gを使う説明も可。同種・同条件での推論に限定し、測定誤差や生育状態の差も考慮する。"],"strata":["深さは地面を基準にした長さ、標高は共通の基準からの高さ。地層の上下を標高で比較し、確認済みの火山灰Xを対比の手がかりにする。","A39m、B40mの計算が根拠。深さの差だけでは高さを決められないと説明する。層の厚さから堆積時間を断定しない。"],"spring-scale":["全体の長さと伸びを区別し、比例が確認された範囲内で測る。感度が高いだけで適切な測定器とは限らない。","50gあたりの伸びA2cm、B1cmで比較してもよい。Aは200gでの比例未確認、Bは確認範囲内という判断を重視する。"]});
 Object.assign(scienceNotes,{"insect-survey":["観察時間が違う場合は同じ時間あたりに換算し、天気がそろった回を比較する。訪問回数は個体数ではない。","A12回・B10回という10分あたりの値を示す。条件をさらにそろえて反復する提案ならよく、花の多さが原因と断定しない。"],"school-shade-plan":["価格と面積の積を求め、温度・費用・面積の3条件を同時に満たすか調べる。表面温度の測定だけでは熱中症リスクを評価できない。","案Bの18万円・37℃・40m²とA・Cが外れる条件を示す。日陰の移動、複数日時の測定、気温や湿度等の追加調査の提案も可。"]});
 Object.assign(scienceNotes,{
 "pulley-work": [
  "力とひもを引く距離を別々に比較し、仕事の量は両方の積で求める。理想的な装置では荷物を持ち上げる仕事は12×0.5＝6Jだが、実際の装置では摩擦などの損失がある。仮想測定値ではB6.5J、C7Jとなる。",
  "Bだけが2条件を満たす。A12N、C2mの不適合を示し、B・Cの仕事の比較または力が小さくなる分だけ距離が大きくなることを数値で説明できれば可。"
 ],
 "gas-yield": [
  "Xの量とYの量をそれぞれ一定にした比較を使う。資料Aの頭打ちはすべての条件での限界を意味しない。資料Bの60mL条件と資料Cの平均が一致するが、原因の確定には追加比較が必要。",
  "X3gと4gの比較でYを60mLにそろえる提案が明瞭なら、温度・圧力・測定法の表現の違いは可。Yが不足した可能性は仮説として扱い、反応の詳細や物質名を断定しない。"
 ],
 "pollination-fruit": [
  "Aは自然の状態で袋の有無も異なるため、花粉をつける操作を直接比較するにはBとCを用いる。資料Cの種子数は一部の実の標本であり、すべての花の種子数ではない。",
  "BとCの実ができた数または割合を使う説明は可。花粉以外の条件がそろっていることと、風・昆虫の区別が未調査であることを重視する。Bの2個ができた原因は断定しない。"
 ],
 "river-rain-lag": [
  "雨量は直前1時間の合計、水位は測定時点の値。地点ごとの水位の変化と観測時刻を比べる。1時間ごとの観測から最高水位の正確な時刻や流速を決められない。",
  "Bの水位が65cmから80cmになったと説明する。上流の雨・支流など未調査の要因や測定間隔に触れる別の説明も可。仮想資料は現実の安全基準ではない。"
 ],
 "lunch-waste": [
  "同じ献立同士で、人数が違うことを考えて1人あたりに換算する。総重量を延べ人数で割る場合は、日ごとの1人あたりの単純平均とは限らない。",
  "P50→30g、Q80→30gを示す。2日間の比較だけでは試みが原因と断定しないこと、同じ献立で何回も調べる提案が大切。食べ残しは実際の摂取量や健康の評価ではない。"
 ]
});
 function writtenGuide(c){const note=scienceNotes[c.id];if(!note)throw RangeError("science note");return {reason:note[0],accept:note[1]}}
 return {detail,writtenGuide};
});
