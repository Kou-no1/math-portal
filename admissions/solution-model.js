(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathAdmissionSolutions=m;})(globalThis,function solutionFactory(){
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a||1},frac=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):a/g+"/"+b/g},fmt=n=>String(Math.round(n*1000000)/1000000);
 function detail(q){
  const v=q.values,t=q.topic;let method,alternate,check,result;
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
   default:throw RangeError("missing solution "+t);
  }
  return {method,alternate,check,result};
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
 function writtenGuide(c){const note=scienceNotes[c.id];if(!note)throw RangeError("science note");return {reason:note[0],accept:note[1]}}
 return {detail,writtenGuide};
});
