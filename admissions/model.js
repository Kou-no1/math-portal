(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathAdmissions=m;})(globalThis,function modelFactory(){
 const techniques=[
 {id:"sumdiff",title:"合計と差（和差算）",preview:"A ━━━━━━ / B ━━━━",grades:[3,4,5,6],tool:"線分図",desc:"同じ部分と差の部分を自分で描く"},
 {id:"ratio",title:"比で分ける",preview:"A 2：B 3",grades:[5,6],tool:"線分図",desc:"比に対応する等しい長さを作る"},
 {id:"times",title:"何倍と合計（倍数算）",preview:"A 3倍：B 1倍",grades:[3,4,5,6],tool:"線分図",desc:"1つ分の長さをそろえて倍を表す"}
 ];
 techniques.push(...[{"id":"crane","title":"つるかめ算の面積図","preview":"▥ ＋ ▥","grades":[4,5,6],"tool":"面積図","desc":"全体の匹数と足の数を長方形で表す"},{"id":"travel","title":"速さのダイヤグラム","preview":"↗ × ↘","grades":[5,6],"tool":"ダイヤグラム","desc":"時間と位置のグラフに2人の動きを描く"},{"id":"cases","title":"場合の数の樹形図","preview":"枝 → 枝 → 枝","grades":[4,5,6],"tool":"樹形図","desc":"選択肢を枝にして、重複や抜けを防ぐ"}]);
 const examTopics=[
 {id:"sumdiff",title:"和差算",preview:"合計と差",tool:"線分図"},
 {id:"ratio",title:"比・比例配分",preview:"2：3",tool:"線分図"},
 {id:"times",title:"倍数算",preview:"3倍と合計",tool:"線分図"},
 {id:"crane",title:"つるかめ算",preview:"2本・4本の足",tool:"面積図・差"},
 {id:"travel",title:"旅人算",preview:"→　←",tool:"速さと時間"},
 {id:"work",title:"仕事算",preview:"1日分の仕事",tool:"最小公倍数"},
 {id:"sequence",title:"規則性",preview:"3, 7, 11, …",tool:"表・数列"},
 {id:"cases",title:"場合の数",preview:"3×4×2",tool:"樹形図・積"},
 {id:"salt",title:"食塩水の濃度",preview:"200g × 8%",tool:"割合・保存量"}
 ];
 examTopics.push(...[{"id":"passage","title":"通過算","preview":"列車の長さ＋橋の長さ","tool":"距離・速さ・時間"},{"id":"age","title":"年齢算","preview":"年齢差は一定","tool":"線分図・表"},{"id":"equivalent","title":"相当算","preview":"残りは全体の何分のいくつ","tool":"割合・逆算"}]);
 examTopics.push(...[{"id":"similarity","title":"相似と長さ・面積","preview":"△ → △","tool":"相似・平行線"},{"id":"area-ratio","title":"三角形の面積比","preview":"△ 2：3","tool":"共通の高さ"},{"id":"auxiliary","title":"補助線で求める面積","preview":"L字形を分ける","tool":"長方形への分割"}]);
 techniques.push({"id":"venn","title":"ベン図をつくる","preview":"A ○∩○ B","grades":[4,5,6],"tool":"ベン図","desc":"重なる部分と重ならない部分に人数を入れる"});
 examTopics.push(...[{"id":"divisors","title":"約数の個数・公約数","preview":"2×2×3×5","tool":"素因数分解"},{"id":"remainders","title":"余りと周期","preview":"□÷4 余り2","tool":"周期・最小公倍数"},{"id":"painted-cube","title":"色を塗った立方体","preview":"立体→小立方体","tool":"面・辺・頂点"},{"id":"ordering","title":"論理的推理・順序","preview":"A→□→C","tool":"条件整理"},{"id":"venn","title":"集合と重なり","preview":"○∩○","tool":"ベン図"}]);
 techniques.push({"id":"reverse-line","title":"二重数直線をつくる","preview":"量と割合をそろえる","grades":[5,6],"tool":"数直線","desc":"1の位置と分かっている量の位置を設定して全体を逆算"});
 examTopics.push(...[{"id":"reverse-line","title":"数直線で割合を逆算","preview":"0 ━●━ 1","tool":"二重数直線"},{"id":"sliding-area","title":"図形の移動と重なり","preview":"▭ → ▭","tool":"共通部分・面積"},{"id":"rotation-path","title":"回転する点の道のり","preview":"● ↻","tool":"円・中心角"},{"id":"prism-cut","title":"立体の切断と体積","preview":"直方体 → 三角柱","tool":"断面・底面積"},{"id":"water-level","title":"水そうの水位変化","preview":"水位 ↑","tool":"体積保存・底面積"}]);
 examTopics.push(...[{"id":"stream","title":"流水算","preview":"船の速さ ± 流れ","tool":"速さ・和差算"},{"id":"clock-angle","title":"時計算","preview":"長針6°・短針0.5°","tool":"角度・相対速度"},{"id":"newton","title":"ニュートン算","preview":"増える量と減る量","tool":"差・仕事算"},{"id":"profit","title":"損益算","preview":"原価 → 定価 → 売価","tool":"割合・逆算"},{"id":"salt-mix","title":"食塩水の混合・濃縮","preview":"食塩の量を保つ","tool":"割合・質量保存"}]);
 examTopics.push(...[{"id":"multiple-count","title":"倍数の個数と重なり","preview":"共通の倍数を一度だけ","tool":"最小公倍数・集合"},{"id":"grouped-sequence","title":"群数列と積み上げ","preview":"1｜1,2｜1,2,3…","tool":"三角数・累計・逆算"},{"id":"lattice-path","title":"格子の最短経路","preview":"→ ↑　経由・通行不可","tool":"場合の数・表"},{"id":"similarity-area","title":"相似の面積比・逆算","preview":"長さ比 p:q → 面積比 p²:q²","tool":"相似・面積差"},{"id":"trapezoid-cross","title":"台形の対角線と面積比","preview":"4つの三角形を比較","tool":"相似・共通の高さ"},{"id":"tunnel-volume","title":"立体の交差する穴と体積","preview":"2方向の穴・重複","tool":"体積・重なり・逆算"}]);
 const levels=["basic","standard","advanced"];
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 function integer(x,min,max){return Number.isInteger(x)&&x>=min&&x<=max}
 const fmt=x=>String(Math.round(x*1000)/1000);
 function additionalQuestion(id,i,level){
 const l=["basic","standard","advanced"].indexOf(level);let prompt,answer,unit,hints,steps,values;
 if(id==="passage"){
  const speed=15+5*(i%4)+5*l,t=8+i+l*3,dist=speed*t;
  if(l===0){prompt="長さ"+dist+"mの列車が秒速"+speed+"mで電柱の前を通過します。先頭が電柱に着いてから最後尾が通り過ぎるまで何秒？";answer=t;hints=["電柱は点として考える。","先頭が進む距離は列車1本分。"];steps=["進む距離は列車の長さ "+dist+"m。",dist+"÷"+speed+"＝"+t+"秒。"];values={mode:"pole",speed,t,train:dist,bridge:0}}
  else if(l===1){const train=60+10*(i%4),bridge=dist-train;prompt="長さ"+train+"mの列車が秒速"+speed+"mで長さ"+bridge+"mの橋を通過します。先頭が橋に入ってから最後尾が出るまで何秒？";answer=t;hints=["最後尾まで橋を出る必要がある。","列車の長さと橋の長さを足そう。"];steps=[train+"＋"+bridge+"＝"+dist+"m。",dist+"÷"+speed+"＝"+t+"秒。"];values={mode:"bridge",speed,t,train,bridge}}
  else{const otherSpeed=10+5*(i%3),sum=speed+otherSpeed,tt=6+i,all=sum*tt,train=100+10*(i%5),other=all-train;prompt="長さ"+train+"m・秒速"+speed+"mの列車と、長さ"+other+"m・秒速"+otherSpeed+"mの列車が反対方向に走っています。先頭同士がすれ違ってから最後尾同士がすれ違うまで何秒？";answer=tt;hints=["2つの列車の長さを足す。","反対方向なので速さも足す。"];steps=[train+"＋"+other+"＝"+all+"m。",speed+"＋"+otherSpeed+"＝"+sum+"m/秒。",all+"÷"+sum+"＝"+tt+"秒。"];values={mode:"opposite",speed,otherSpeed,train,other}}
  unit="秒";
 }else if(id==="age"){
  const child=7+i%5,k=l===0?3:2;
  if(l!==1){const t=(l===2?18:3)+i%6,parent=k*(child+t)-t;prompt="今、子は"+child+"歳、親は"+parent+"歳です。何年後に親の年齢が子の"+k+"倍になりますか？";answer=t;hints=["何年たっても2人の年齢差は同じ。","差を"+(k-1)+"でわると、そのときの子の年齢。"];steps=["年齢差："+parent+"−"+child+"＝"+(parent-child)+"歳。","そのときの子："+(parent-child)+"÷"+(k-1)+"＝"+(child+t)+"歳。",(child+t)+"−"+child+"＝"+t+"年後。"];values={mode:"future",child,parent,k}}
  else{const t=2+i%4,childNow=12+i%4,ratio=4,parent=ratio*(childNow-t)+t;prompt="今、子は"+childNow+"歳、親は"+parent+"歳です。何年前に親の年齢が子の"+ratio+"倍でしたか？";answer=t;hints=["年齢差は昔も今も同じ。","差を"+(ratio-1)+"でわると、そのときの子の年齢。"];steps=["年齢差："+parent+"−"+childNow+"＝"+(parent-child)+"歳。","当時の子："+(parent-child)+"÷"+(ratio-1)+"＝"+(childNow-t)+"歳。",childNow+"−"+(childNow-t)+"＝"+t+"年前。"];values={mode:"past",child:childNow,parent,k:ratio}}
  unit="年";
 }else if(id==="equivalent"){
  const d=3+i%5,a=1+i%(d-1),k=6+i+l*4;
  if(l===0){const total=d*k,remaining=(d-a)*k;prompt="本の全体の"+a+"/"+d+"を読み、残りが"+remaining+"ページです。本は全部で何ページ？";answer=total;hints=["残りは全体の"+(d-a)+"/"+d+"。","残りを残りの割合でわろう。"];steps=["残りの割合：1−"+a+"/"+d+"＝"+(d-a)+"/"+d+"。",remaining+"÷（"+(d-a)+"/"+d+"）＝"+total+"ページ。"];values={mode:"one",d,a,remaining}}
  else{const e=2+i%3,b=1,total=d*e*k,remaining=(d-a)*(e-b)*k;prompt="本の全体の"+a+"/"+d+"を読み、次に残りの"+b+"/"+e+"を読みました。まだ"+remaining+"ページ残っています。全部で何ページ？";answer=total;hints=["2回目は全体ではなく、1回目の残りを基準にする。","残りの割合は "+(d-a)+"/"+d+" × "+(e-b)+"/"+e+"。"];steps=["1回目の残り："+(d-a)+"/"+d+"。","最後の残り："+(d-a)+"/"+d+" × "+(e-b)+"/"+e+"。",remaining+"÷（"+(d-a)+"/"+d+" × "+(e-b)+"/"+e+"）＝"+total+"ページ。"];values={mode:"two",d,a,e,b,remaining}}
  unit="ページ";
 }else throw RangeError("topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null};
}
 function geometryQuestion(id,i,level){
 const l=["basic","standard","advanced"].indexOf(level);let prompt,answer,unit,hints,steps,values;
 if(id==="similarity"){
  const p=2+i%3,q=p+2+i%2,ub=2*(2+i%4),uh=2+i%5,ab=q*ub,bc=q*uh,ad=p*ub,de=p*uh,full=ab*bc/2,small=ad*de/2;
  const common="図の直角三角形ABC（角ABC＝90°）で、Dは辺AB上、Eは辺AC上にあり、DEはBCと平行です。";
  if(l===0){prompt=common+" AB＝"+ab+"cm、AD＝"+ad+"cm、BC＝"+bc+"cmのとき、DEは何cm？";answer=de;unit="cm";hints=["△ADEと△ABCは相似。対応する辺を探そう。","AD：AB＝DE：BC。"];steps=["相似比は AD：AB＝"+p+"："+q+"。","DE＝"+bc+"×"+p+"÷"+q+"＝"+de+"cm。"]}
  else if(l===1){prompt=common+" AD＝"+ad+"cm、DE＝"+de+"cm、BC＝"+bc+"cmのとき、ABは何cm？";answer=ab;unit="cm";hints=["小さい三角形と大きい三角形の対応を考える。","DE：BC＝AD：AB。"];steps=["小：大＝"+de+"："+bc+"＝"+p+"："+q+"。","AB＝"+ad+"×"+q+"÷"+p+"＝"+ab+"cm。"]}
  else{prompt=common+" AB＝"+ab+"cm、AD＝"+ad+"cm、BC＝"+bc+"cmのとき、四角形DBCEの面積は何cm²？";answer=full-small;unit="cm²";hints=["相似でDEを求める。","全体の三角形から小さい三角形を引く。"];steps=["DE＝"+bc+"×"+p+"÷"+q+"＝"+de+"cm。","△ABC＝"+ab+"×"+bc+"÷2＝"+full+"cm²。","△ADE＝"+ad+"×"+de+"÷2＝"+small+"cm²。","差："+full+"−"+small+"＝"+answer+"cm²。"]}
  values={mode:l,p,q,ab,bc,ad,de,full,small};
 }else if(id==="area-ratio"){
  const p=2+i%4,q=3+(i*3)%5,k=6+i+l*4,s1=p*k,s2=q*k,total=s1+s2;
  const common="三角形ABCの辺BC上にDがあります。BD＝"+p+"cm、DC＝"+q+"cmです。";
  if(l===0){prompt=common+" △ABCの面積は"+total+"cm²です。△ABDの面積は何cm²？";answer=s1;hints=["△ABDと△ADCの高さは同じ。","底辺の比を使って全体を分けよう。"];steps=["面積比 ABD：ADC＝"+p+"："+q+"。","1つ分："+total+"÷"+(p+q)+"＝"+k+"。","△ABD："+k+"×"+p+"＝"+s1+"cm²。"]}
  else if(l===1){prompt=common+" △ABDの面積は"+s1+"cm²です。△ADCの面積は何cm²？";answer=s2;hints=["底辺が何倍か考えよう。","△ABDの面積をBDの長さでわって、DCの長さをかける。"];steps=["共通の高さなので面積は底辺に比例する。",s1+"÷"+p+"＝"+k+"。",k+"×"+q+"＝"+s2+"cm²。"]}
  else{prompt=common+" △ADCの面積は"+s2+"cm²です。△ABCの面積は何cm²？";answer=total;hints=["△ADCから1cmあたりの面積を求める。","底辺BCはBD＋DC。"];steps=[s2+"÷"+q+"＝"+k+"。","BC＝"+p+"＋"+q+"＝"+(p+q)+"cm。",k+"×"+(p+q)+"＝"+total+"cm²。"]}
  unit="cm²";values={mode:l,p,q,k,s1,s2,total};
 }else if(id==="auxiliary"){
  const W=9+i+l*2,H=8+i%5+l*2,w=3+i%4,h=2+i%3+l,mw=W-w,mh=H-h,area=W*H-mw*mh;
  const common="図のL字形は、縦横の辺がすべて直角につながっています。";
  if(l===0){prompt=common+" 全体を囲む長方形は横"+W+"cm、縦"+H+"cmです。右上の欠けた長方形は横"+mw+"cm、縦"+mh+"cmです。L字形の面積は何cm²？";answer=area;unit="cm²";hints=["大きな長方形から欠けた部分を引く。","それぞれの面積を計算しよう。"];steps=[W+"×"+H+"＝"+W*H+"cm²。",mw+"×"+mh+"＝"+mw*mh+"cm²。",W*H+"−"+mw*mh+"＝"+area+"cm²。"]}
  else if(l===1){prompt=common+" 全体の横"+W+"cm、縦"+H+"cm、上の横辺"+w+"cm、右の縦辺"+h+"cmです。L字形の面積は何cm²？";answer=area;unit="cm²";hints=["欠けた長方形の辺は引き算で求められる。","補助線で大きな長方形を作って引こう。"];steps=["欠けた横："+W+"−"+w+"＝"+mw+"cm、縦："+H+"−"+h+"＝"+mh+"cm。",W+"×"+H+"−"+mw+"×"+mh+"＝"+area+"cm²。"]}
  else{prompt=common+" 全体の横"+W+"cm、縦"+H+"cm、上の横辺"+w+"cm、L字形の面積"+area+"cm²です。右の縦辺は何cm？";answer=h;unit="cm";hints=["欠けた長方形の面積を求める。","欠けた幅で面積をわり、全体の縦から引く。"];steps=["欠けた面積："+W+"×"+H+"−"+area+"＝"+mw*mh+"cm²。","欠けた横："+W+"−"+w+"＝"+mw+"cm。","欠けた縦："+mw*mh+"÷"+mw+"＝"+mh+"cm。","右の縦辺："+H+"−"+mh+"＝"+h+"cm。"]}
  values={mode:l,W,H,w,h,mw,mh,area};
 }else throw RangeError("topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null,geometry:id};
}
 function newQuestion(id,i,level){
 const l=["basic","standard","advanced"].indexOf(level);
 let prompt,answer,unit="",hints,steps,values;
 if(id==="divisors"){
  const a=1+i%4,b=1+Math.floor(i/4),c=1+i%2,g=2**a*3**b,fs=l===1?[[2,a],[3,b],[5,c]]:[[2,a],[3,b]],n=l===1?g*5**c:g,x=g*5,y=g*7;
  answer=fs.reduce((z,[p,e])=>z*(e+1),1);unit="個";
  prompt=l===2?x+"と"+y+"の正の公約数は何個ありますか？":n+"の正の約数は何個ありますか？";
  hints=[l===2?"2数の最大公約数の約数を考えよう。":"素数の積に分解しよう。","それぞれの素数の指数を0から最大まで選ぶ。選択肢の数をかける。"];
  steps=[(l===2?"最大公約数は"+g+"。":"") + n+"＝"+fs.map(([p,e])=>p+"の"+e+"乗").join("×")+"。","各指数の選び方をかける："+fs.map(([p,e])=>"("+e+"＋1)").join("×")+"＝"+answer+"個。"];
  values={mode:l,n,x,y,factors:fs};
 }else if(id==="remainders"){
  const a=3+i%3,b=a+1,period=a*b,r=1+i%(a-1);
  if(l===0){const n=50+7*i,k=Math.floor((n-r)/a)+1,last=r+(k-1)*a;prompt="1から"+n+"までの整数で、"+a+"で割ると余りが"+r+"になる数は何個？";answer=k;unit="個";hints=["最初は余りと同じ数。","割る数だけ増える数列を考える。"];steps=["最初は"+r+"、次は"+(r+a)+"、最後は"+last+"。","("+last+"−"+r+")÷"+a+"＋1＝"+k+"個。"];values={mode:l,a,r,n}}
  else{const first=1+(i*7+3)%(period-1),ra=first%a,rb=first%b,n=period*(3+i%4)+i+5,k=Math.floor((n-first)/period)+1,cond=a+"で割ると余りが"+ra+"、"+b+"で割ると余りが"+rb+"になる";
   prompt=l===1?cond+"最小の正の整数は？":"1から"+n+"までの整数のうち、"+cond+"数は何個？";
   answer=l===1?first:k;unit=l===1?"":"個";hints=["片方の余りを満たす数を順に書き出そう。","両方の余りを満たす数は最小公倍数ごとに繰り返される。"];
   steps=["最初に2条件を満たす正の整数は"+first+"。",a+"と"+b+"は連続する整数なので最小公倍数は"+period+"。",l===1?"最初の"+first+"が答え。":"最後は"+(first+(k-1)*period)+"。最初を含めて"+k+"個。"];values={mode:l,a,b,ra,rb,period,first,n}}
 }else if(id==="painted-cube"){
  const n=3+i+l,edge=12*(n-2),face=6*(n-2)**2,inside=(n-2)**3,total=n**3;
  prompt="1辺"+n+"cmの立方体の外側6面すべてに色を塗り、1辺1cmの小立方体に切り分けました。"+["ちょうど2面","ちょうど1面","少なくとも1面"][l]+"に色が付いた小立方体は何個？";unit="個";answer=[edge,face,total-inside][l];
  hints=l===0?["辺の途中に着目。","頂点は3面に色が付くので除く。"]:l===1?["面の内側に着目。","辺と頂点を除くと1面は("+n+"−2)×("+n+"−2)個。"]:["色が付かない内部に着目。","全体から内部の立方体を引く。"];
  steps=l===0?["辺1本は"+n+"−2＝"+(n-2)+"個。","12本の辺で12×"+(n-2)+"＝"+edge+"個。"]:l===1?["各面の内側は"+(n-2)+"×"+(n-2)+"＝"+(n-2)**2+"個。","6面で6×"+(n-2)**2+"＝"+face+"個。"]:["全体は"+n+"の3乗＝"+total+"個、内部は"+(n-2)+"の3乗＝"+inside+"個。",total+"−"+inside+"＝"+answer+"個。"];
  values={mode:l,n,edge,face,inside,total};
 }else if(id==="ordering"){
  const names="ABCDEF".slice(0,4+l).split(""),all=[];function perm(left,p){if(!left.length)all.push(p);else for(const x of left)perm(left.filter(y=>y!==x),[...p,x])}perm(names,[]);
  const p=all[(i*17+l*7)%all.length],conds=l===0?[["before",p[0],p[2]],["before",p[2],p[3]],["adjacent",p[0],p[1]]]:l===1?[["adjacent",p[0],p[1]],["adjacent",p[2],p[3]],["before",p[3],p[4]],["before",p[0],p[2]]]:[["before",p[0],p[3]],["adjacent",p[4],p[5]],["adjacent",p[0],p[1]],["adjacent",p[1],p[2]],["before",p[3],p[4]]];
  const cut=i%conds.length,conditions=[...conds.slice(cut),...conds.slice(0,cut)].reverse(),target=p[1+i%(names.length-2)];answer=p.indexOf(target)+1;unit="番目";
  prompt=names.join("、")+"の"+names.length+"人が1列に並びます。"+conditions.map(([k,a,b])=>a+"は"+b+"の"+(k==="adjacent"?"すぐ前":"前")+"。").join(" ")+target+"は先頭から何番目？";
  const blocks=l===0?[p.slice(0,2),p.slice(2,3),p.slice(3)]:l===1?[p.slice(0,2),p.slice(2,4),p.slice(4)]:[p.slice(0,3),p.slice(3,4),p.slice(4)];
  hints=["すぐ前の関係にある人を1つのまとまりにする。","まとまり同士の前後関係を調べよう。"];
  steps=["連続するまとまり："+blocks.filter(x=>x.length>1).map(x=>x.join("→")).join("、")+"。","前後関係から "+blocks.map(x=>"["+x.join("→")+"]").join("→")+"。","全員の順番は"+p.join("→")+"。"+target+"は"+answer+"番目。"];values={names,conditions,order:p,target};
 }else if(id==="venn"){
  const onlyA=5+i+2*l,onlyB=3+(i*3)%9+l,both=2+(i*2)%8+l,neither=2+i%4+l,A=onlyA+both,B=onlyB+both,N=onlyA+onlyB+both+neither,one=onlyA+onlyB;
  const begin=N+"人に好きなスポーツを聞きました。サッカーが好きな人は"+A+"人、水泳が好きな人は"+B+"人です。";unit="人";
  if(l===0){prompt=begin+" 両方が好きな人は"+both+"人です。少なくともどちらか一方が好きな人は何人？";answer=N-neither;hints=["AとBを足すと両方の人を2回数える。","重なりを1回引こう。"];steps=[A+"＋"+B+"＝"+(A+B)+"人。","重複分を引く："+(A+B)+"−"+both+"＝"+answer+"人。"]}
  else if(l===1){prompt=begin+" どちらも好きではない人は"+neither+"人。両方が好きな人は何人？";answer=both;hints=["全体からどちらでもない人を引く。","2つの円の人数の和との差が重なり。"];steps=["少なくとも一方："+N+"−"+neither+"＝"+(N-neither)+"人。","重なり："+A+"＋"+B+"−"+(N-neither)+"＝"+both+"人。"]}
  else{prompt=begin+" どちらか一方だけが好きな人は"+one+"人です。どちらも好きではない人は何人？";answer=neither;hints=["円の人数の合計は、一方だけの人を1回、両方を2回数える。","両方を求めて、全体から一方だけと両方を引く。"];steps=["両方："+ "("+A+"＋"+B+"−"+one+")÷2＝"+both+"人。","どちらでもない："+N+"−"+one+"−"+both+"＝"+neither+"人。"]}
  values={mode:l,N,A,B,onlyA,onlyB,both,neither,one};
 }else throw RangeError("topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null};
}
 function spatialQuestion(id,i,level){
 const l=["basic","standard","advanced"].indexOf(level);let prompt,answer,unit,hints,steps,values;
 if(id==="reverse-line"){
  const d=4+i%5,p=1+(i*2+Math.floor(i/5))%(d-1),k=8+i*2+l*5,m=l===0?p:l===1?d-p:d+p,known=m*k,whole=d*k;
  if(l===0){unit="m";prompt="ある道の全体の"+p+"/"+d+"の長さが"+known+"mです。道全体の長さは何m？"}
  else if(l===1){unit="円";prompt="定価から定価の"+p+"/"+d+"の金額を値引きしたら"+known+"円になりました。定価は何円？"}
  else{unit="個";prompt="最初の数から最初の数の"+p+"/"+d+"だけ増えた結果、"+known+"個になりました。最初は何個？"}
  answer=whole;hints=["基準にする全体を1としよう。",l===0?"分かっている量は"+p+"/"+d+"に対応する。":l===1?"値引き後は1−"+p+"/"+d+"＝"+m+"/"+d+"に対応する。":"増えた後は1＋"+p+"/"+d+"＝"+m+"/"+d+"に対応する。"];
  steps=["分かっている量に対応する割合は"+m+"/"+d+"。","1/"+d+"に対応する量は"+known+"÷"+m+"＝"+k+unit+"。","全体は"+k+"×"+d+"＝"+whole+unit+"。"];values={mode:l,d,p,m,k,known,whole,unit};
 }else if(id==="sliding-area"){
  const W=8+i+l*2,H=4+i%5,x=2+i%5,single=W*H,overlap=(W-x)*H,union=(W+x)*H;
  const base="横"+W+"cm、縦"+H+"cmの同じ長方形2枚を、縦の位置をそろえて重ねました。";
  if(l===0){prompt=base+" 上の1枚を右へ"+x+"cmずらしました。重なる部分の面積は何cm²？";answer=overlap;hints=["重なる部分の横の長さを求めよう。","横の長さは"+W+"−"+x+"cm。"];steps=["重なりの横："+W+"−"+x+"＝"+(W-x)+"cm。","面積："+(W-x)+"×"+H+"＝"+overlap+"cm²。"]}
  else if(l===1){prompt=base+" 上の1枚を右へ"+x+"cmずらしました。2枚でおおわれる部分全体の面積は何cm²？";answer=union;hints=["全体の横の長さを考えよう。","重なりを2回数えない。"];steps=["全体の横："+W+"＋"+x+"＝"+(W+x)+"cm。","全体の面積："+(W+x)+"×"+H+"＝"+union+"cm²。"]}
  else{prompt=base+" 上の1枚を右へずらしました。ずらした距離は"+W+"cmより短く、2枚でおおわれる全体の面積が"+union+"cm²になりました。何cmずらしましたか？";answer=x;hints=["全体は1つの長方形になっている。","面積を高さで割ると、全体の横の長さ。"];steps=["全体の横："+union+"÷"+H+"＝"+(W+x)+"cm。","ずらした距離："+(W+x)+"−"+W+"＝"+x+"cm。"]}
  unit=l===2?"cm":"cm²";values={mode:l,W,H,x,single,overlap,union};
 }else if(id==="rotation-path"){
  const r=3+i,delta=2+i%4,R=r+delta,angle=l===1?180:90;const arc100=n=>n*314*2*angle/360;const n=l===2?delta:r;answer=arc100(n)/100;unit="cm";
  if(l===0||l===1){prompt="点Oから"+r+"cm離れた点Pを、Oを中心に反時計回りに"+angle+"°回転させます。Pが通る円弧の長さは何cm？（円周率3.14）";hints=["回転の中心から点までの距離が半径。","円周に中心角/360をかけよう。"];steps=["円周："+r+"×2×3.14＝"+(r*628/100)+"cm。","回転角の割合："+angle+"/360＝1/"+(360/angle)+"。","円弧の長さ："+(r*628/100)+"÷"+(360/angle)+"＝"+answer+"cm。"]}
  else{prompt="同じ半直線上に、Oから"+r+"cm離れた点Pと"+R+"cm離れた点Qがあります。2点をOのまわりに反時計回りに90°回転させます。Qの円弧の長さはPより何cm長い？（円周率3.14）";hints=["2点の中心角は同じ。半径だけが違う。","それぞれの円弧の長さを求め、差を考える。"];steps=["Pの円弧："+r+"×2×3.14÷4＝"+arc100(r)/100+"cm。","Qの円弧："+R+"×2×3.14÷4＝"+arc100(R)/100+"cm。","差："+arc100(R)/100+"−"+arc100(r)/100+"＝"+answer+"cm。"]}
  values={mode:l,r,R,delta,angle};
 }else if(id==="prism-cut"){
  const W=10+i*2,D=8+i%5,H=4+l+i%4,a=l===0?W:4+2*(i%3),b=l===0?D:3+i%3,full=W*D*H,removed=a*b*H/2,left=full-removed;
  const common="横"+W+"cm、奥行き"+D+"cm、高さ"+H+"cmの直方体があります。上面の1つの角から隣り合う2辺に沿って取った2点を結び、その線を通る上面に垂直な平面で切ります。";
  if(l===0){prompt=common+" 2点は角からそれぞれ"+a+"cm、"+b+"cm離れた隣の頂点です。切ってできた三角柱1つの体積は何cm³？";answer=removed;hints=["切断面で分かれた立体は三角柱。","三角形の底面積×高さ。"];steps=["底面の三角形："+a+"×"+b+"÷2＝"+a*b/2+"cm²。","三角柱："+a*b/2+"×"+H+"＝"+removed+"cm³。"]}
  else if(l===1){prompt=common+" 2点までの距離は横方向に"+a+"cm、奥行き方向に"+b+"cmです。その角を含む三角柱を取り除くと、残りの体積は何cm³？";answer=left;hints=["全体の直方体と取り除く三角柱を分ける。","取り除く三角柱の底面は直角三角形。"];steps=["全体："+W+"×"+D+"×"+H+"＝"+full+"cm³。","取り除く体積："+a+"×"+b+"÷2×"+H+"＝"+removed+"cm³。","残り："+full+"−"+removed+"＝"+left+"cm³。"]}
  else{prompt=common+" 横方向の点は角から"+a+"cm離れています。角を含む三角柱を取り除いた残りが"+left+"cm³でした。奥行き方向の点は角から何cm離れていますか？";answer=b;hints=["まず取り除いた体積を逆算。","三角柱の体積を高さで割ると三角形の面積。"];steps=["取り除いた体積："+full+"−"+left+"＝"+removed+"cm³。","三角形の面積："+removed+"÷"+H+"＝"+a*b/2+"cm²。","奥行き方向："+a*b/2+"×2÷"+a+"＝"+b+"cm。"]}
  unit=l===2?"cm":"cm³";values={mode:l,W,D,H,a,b,full,removed,left};
 }else if(id==="water-level"){
  const W=20+2*i,D=15+i%5,base=W*D,h0=8+i%4,rise=2+i%3,addRise=l===2?3+i%3:0,stone=base*rise,waterAdded=base*addRise,final=h0+rise+addRise,H=final+5;
  const common="内側の底面が"+W+"cm×"+D+"cm、高さ"+H+"cmの直方体の水そうに、水が底から"+h0+"cmの高さまで入っています。水を吸わない石を完全に水中に沈め、水はこぼれないものとします。";
  if(l===0){prompt=common+" 石の体積が"+stone+"cm³なら、水面は底から何cmになる？";answer=final;hints=["石の体積だけ水面より下の容積が増える。","石の体積÷底面積が水位の上昇。"];steps=["底面積："+W+"×"+D+"＝"+base+"cm²。","上昇："+stone+"÷"+base+"＝"+rise+"cm。","水位："+h0+"＋"+rise+"＝"+final+"cm。"]}
  else if(l===1){prompt=common+" 水面が底から"+final+"cmになりました。石の体積は何cm³？";answer=stone;hints=["増えた高さを求める。","底面積×増えた高さは石が押しのけた体積。"];steps=["水位の差："+final+"−"+h0+"＝"+rise+"cm。","底面積："+W+"×"+D+"＝"+base+"cm²。","石の体積："+base+"×"+rise+"＝"+stone+"cm³。"]}
  else{prompt=common+" 石の体積は"+stone+"cm³です。さらに水を"+waterAdded+"mL加えたとき、水面は底から何cm？（1mL＝1cm³）";answer=final;hints=["水と石の体積を合わせる。","追加した水のmLをcm³に直し、底面積で割る。"];steps=["底面積："+W+"×"+D+"＝"+base+"cm²。","はじめの水："+base+"×"+h0+"＝"+base*h0+"cm³。","水面より下の容積："+base*h0+"＋"+stone+"＋"+waterAdded+"＝"+base*final+"cm³。","水位："+base*final+"÷"+base+"＝"+final+"cm。"]}
  unit=l===1?"cm³":"cm";values={mode:l,W,D,H,base,h0,rise,stone,waterAdded,final};
 }else throw RangeError("topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null};
}
 function specialQuestion(id,i,level){
 const l=levels.indexOf(level);let prompt,answer,unit,hints,steps,values;
 const fraction=(a,b)=>{const g=gcd(Math.abs(a),b);return b/g===1?String(a/g):a/g+"/"+b/g};
 if(id==="stream"){
  const still=50+10*i,c=10+10*(i%3),down=still+c,up=still-c;
  unit="m/分";
  if(l===0){const downstream=i%2===0,speed=downstream?down:up,t=6+i,d=speed*t;prompt="流れのない水で分速"+still+"mの船が、分速"+c+"mの川を"+(downstream?"下ります":"上ります")+"。"+d+"m進むのに何分かかりますか。船と流れの速さは一定とします。";answer=t;unit="分";hints=["船の速さと川の流れの向きに注目。","川を下るときは速さを足し、上るときは引く。"];steps=["地面から見た船の速さ："+still+(downstream?"＋":"−")+c+"＝"+speed+"m/分。",d+"÷"+speed+"＝"+t+"分。"];values={mode:l,still,c,down,up,downstream,d,t}}
  else if(l===1){prompt="川を下る船の速さは分速"+down+"m、同じ船で上る速さは分速"+up+"mです。静水での船の速さと流れの速さが一定のとき、川の流れは分速何mですか。";answer=c;hints=["下りと上りの違いは流れ2つ分。","下りの速さから上りの速さを引いて2で割ろう。"];steps=["速さの差："+down+"−"+up+"＝"+2*c+"m/分。",2*c+"÷2＝"+c+"m/分。"];values={mode:l,still,c,down,up}}
  else{const d=down*up/gcd(down,up)*2,td=d/down,tu=d/up;prompt="同じ川の"+d+"mの区間を、ある船が下ると"+td+"分、上ると"+tu+"分かかります。船の静水での速さと川の流れが一定のとき、静水での船の速さは分速何mですか。";answer=still;hints=["同じ距離でも時間が違う。まず上下の速さを求める。","下りと上りの速さを足すと静水での速さ2つ分。"];steps=["下り："+d+"÷"+td+"＝"+down+"m/分。","上り："+d+"÷"+tu+"＝"+up+"m/分。","("+down+"＋"+up+")÷2＝"+still+"m/分。"];values={mode:l,still,c,down,up,d,td,tu}}
 }else if(id==="clock-angle"){
  unit="分";
  if(l===0){const h=i+1,m=5*(1+i%7),long2=12*m,short2=60*h+m,diff2=Math.abs(long2-short2)%720,small2=Math.min(diff2,720-diff2);prompt=h+"時"+m+"分の時計の長針と短針がつくる小さい方の角は何度ですか。針は一定の速さで動くものとします。";answer=fraction(small2,2);unit="度";hints=["短針も1分に0.5度動く。","長針と短針の角度の差を求め、180度より大きければ360度から引く。"];steps=["12時の方向から長針は "+6*m+"度。","短針は "+30*h+"＋"+m+"×0.5＝"+short2/2+"度。","角度の差は "+diff2/2+"度。小さい方は "+small2/2+"度。"];values={mode:l,h,m,long2,short2}}
  else if(l===1){const h=i+1,n=60*h,d=11;prompt=h+"時ちょうどから何分後に、長針と短針が初めて重なりますか。分数でも答えられます。";answer=fraction(n,d);hints=["はじめの短針と長針の差は30度×時。","長針は1分に6度、短針は0.5度。差は毎分5.5度縮まる。"];steps=["はじめの差："+30*h+"度。","1分あたりの差の変化：6−0.5＝5.5度。",30*h+"÷5.5＝"+answer+"分。"];values={mode:l,h,m:0,n,d}}
  else{const h=1+i%4,m=1+3*Math.floor(i/4)+i%2,n=360+60*h-11*m,d=11;prompt=h+"時"+m+"分から何分後に、長針と短針が初めて反対向き（180度）になりますか。分数でも答えられます。";answer=fraction(n,d);hints=["開始時点でどちらの針が何度先にあるか考えよう。","長針は短針より毎分5.5度ずつ進む。長針が短針より180度先になるまでの差を求めよう。"];steps=["はじめの長針は"+6*m+"度、短針は"+(30*h+m/2)+"度。",(60*h-11*m)>=0?"短針が "+(60*h-11*m)/2+"度先なので、長針は相対的に "+(60*h-11*m)/2+"＋180＝"+n/2+"度進む必要がある。":"長針が "+(11*m-60*h)/2+"度先なので、あと180−"+(11*m-60*h)/2+"＝"+n/2+"度進めばよい。",n/2+"÷5.5＝"+answer+"分。"];values={mode:l,h,m,n,d}}
 }else if(id==="newton"){
  const r=3+i%5,net=2*(2+i%4),u=6+2*i,t1=2*u,t2=u,p1=r+net,p2=r+2*net,initial=net*t1;
  if(l===0){prompt="水そうに"+initial+"Lの水があり、毎分"+r+"Lずつ水が入ります。同時にポンプで毎分"+p1+"Lくみ出すと、何分後に空になりますか。水が空になるまで流入・排出の速さは一定とします。";answer=t1;unit="分";hints=["水は入ると同時に出ている。","1分に実際に減る量＝くみ出す量−入る量。"];steps=["1分に減る量："+p1+"−"+r+"＝"+net+"L。",initial+"÷"+net+"＝"+t1+"分。"];values={mode:l,r,initial,p1,t1}}
  else{const base="同じ初期水量の水そうに、水が一定の割合で流れ込み続けます。毎分"+p1+"Lくみ出すと"+t1+"分で空になり、毎分"+p2+"Lくみ出すと"+t2+"分で空になります。各試行で初期水量と流入速度は同じで、空になるまで流入・排出の速度は一定です。";
   const removed1=p1*t1,removed2=p2*t2;
   if(l===1){prompt=base+" 流れ込む水は毎分何Lですか。";answer=r;unit="L/分";hints=["両方の試行でくみ出した水の総量を求めよう。","総量の差は、試行時間の差だけ余分に流れ込んだ水。"];steps=["くみ出す量："+p1+"×"+t1+"＝"+removed1+"L、"+p2+"×"+t2+"＝"+removed2+"L。","総量の差："+removed1+"−"+removed2+"＝"+(removed1-removed2)+"L。","時間の差："+t1+"−"+t2+"＝"+(t1-t2)+"分。",(removed1-removed2)+"÷"+(t1-t2)+"＝"+r+"L/分。"];values={mode:l,r,initial,p1,p2,t1,t2}}
   else{const t3=u/2,p3=r+initial/t3;prompt=base+" "+t3+"分で空にするには毎分何Lくみ出せばよいですか。";answer=p3;unit="L/分";hints=["2つの試行の排出量の差から流入速度を求める。","初期水量を求め、指定時間で減らす量に流入量を足そう。"];steps=["流入量：("+removed1+"−"+removed2+")÷("+t1+"−"+t2+")＝"+r+"L/分。","初期水量：("+p1+"−"+r+")×"+t1+"＝"+initial+"L。","毎分減らす量："+initial+"÷"+t3+"＝"+initial/t3+"L。","必要な排出速度："+initial/t3+"＋"+r+"＝"+p3+"L/分。"];values={mode:l,r,initial,p1,p2,t1,t2,t3,p3}}
  }
 }else if(id==="profit"){
  const cost=1000+200*i,markup=40+10*(i%3),discount=10+10*(i%2),list=cost*(100+markup)/100,sale=list*(100-discount)/100,profit=sale-cost,mult=(100+markup)*(100-discount);
  unit="円";
  if(l===0){prompt="原価"+cost+"円の商品に、原価の"+markup+"%の利益を見込んで定価をつけます。定価は何円ですか。";answer=list;hints=["基準は原価。","定価は原価の(100＋利益率)%になる。"];steps=["見込む利益："+cost+"×"+markup+"÷100＝"+(list-cost)+"円。",cost+"＋"+(list-cost)+"＝"+list+"円。"];values={mode:l,cost,markup,list}}
  else if(l===1){prompt="原価"+cost+"円の商品に、原価の"+markup+"%の利益を見込んで定価をつけ、定価の"+discount+"%引きで売りました。実際の利益は何円ですか。";answer=profit;hints=["利益率の基準は原価、値引き率の基準は定価。","定価を求めてから売価を求め、原価を引く。"];steps=["定価："+cost+"×"+(100+markup)+"÷100＝"+list+"円。","売価："+list+"×"+(100-discount)+"÷100＝"+sale+"円。","利益："+sale+"−"+cost+"＝"+profit+"円。"];values={mode:l,cost,markup,discount,list,sale,profit}}
  else{prompt="ある商品に原価の"+markup+"%の利益を見込んで定価をつけ、定価の"+discount+"%引きで売ると、利益は"+profit+"円になりました。原価は何円ですか。";answer=cost;hints=["原価を100として定価、売価を表す。","売価が原価の何倍か分かれば、利益が原価の何倍か求められる。"];steps=["原価を1とすると、定価は"+(100+markup)/100+"。","売価は "+(100+markup)/100+"×"+(100-discount)/100+"＝"+fmt(mult/10000)+"。","利益の割合は売価の倍率−1＝"+fmt((mult-10000)/10000)+"。",profit+"÷"+fmt((mult-10000)/10000)+"＝"+cost+"円。"];values={mode:l,cost,markup,discount,list,sale,profit}}
 }else if(id==="salt-mix"){
  unit="%";
  if(l===0){const p=4+i%4,q=p+4,m=100+100*i,s1=m*p/100,s2=m*q/100;answer=(p+q)/2;prompt=p+"%の食塩水"+m+"gと"+q+"%の食塩水"+m+"gを混ぜます。濃度は何%ですか。食塩や水は失われないものとします。";hints=["食塩の量をそれぞれ求めよう。","全体の食塩の重さ÷全体の食塩水の重さ×100。"];steps=["食塩："+s1+"g＋"+s2+"g＝"+(s1+s2)+"g。","食塩水："+m+"＋"+m+"＝"+2*m+"g。",(s1+s2)+"÷"+2*m+"×100＝"+answer+"%。"];values={mode:l,p,q,m,s1,s2}}
  else if(l===1){const p=3+i%3,q=p+6,target=p+2+2*(i%2),total=300+150*i,high=total*(target-p)/(q-p),low=total-high;answer=high;unit="g";prompt=p+"%と"+q+"%の食塩水を混ぜて"+target+"%の食塩水を"+total+"g作ります。"+q+"%の食塩水は何g必要ですか。混合で食塩や水は失われないものとします。";hints=["すべて薄い方だと仮定してみよう。","濃い方に1g置き換えると、食塩が何g増えるか考える。"];steps=["必要な食塩："+total+"×"+target+"÷100＝"+total*target/100+"g。","全部が薄い方なら "+total*p/100+"g。差は "+total*(target-p)/100+"g。","1g置き換えると "+(q-p)+"/100g増える。",total*(target-p)/100+"÷("+((q-p)/100)+")＝"+high+"g。"];values={mode:l,p,q,target,total,high,low}}
  else{const p=4+i%3,q=2*p,m=100+100*i,target=q,salt=m*(p+q)/100,final=m*3/2,evaporated=2*m-final;answer=evaporated;unit="g";prompt=p+"%の食塩水"+m+"gと"+q+"%の食塩水"+m+"gを混ぜた後、水だけを蒸発させて"+target+"%にします。水を何g蒸発させればよいですか。食塩は失われず、全て溶けたままとします。";hints=["混合後の食塩量は、蒸発させても一定。","目標濃度から残る食塩水の重さを逆算する。"];steps=["食塩の合計："+m*p/100+"＋"+m*q/100+"＝"+salt+"g。","目標濃度の食塩水："+salt+"÷("+target+"/100)＝"+final+"g。","蒸発させる水："+2*m+"−"+final+"＝"+evaporated+"g。"];values={mode:l,p,q,m,target,salt,final,evaporated}}
 }else throw RangeError("special topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null};
 }
 function advancedQuestion(id,i,level){
 const l=levels.indexOf(level),fraction=(a,b)=>{const g=gcd(Math.abs(a),b);return b/g===1?String(a/g):a/g+"/"+b/g},tri=n=>n*(n+1)/2;
 let prompt,answer,unit,hints,steps,values;
 if(id==="multiple-count"){
  const [a,b]=[[3,5],[4,6],[5,7],[6,8],[4,9],[6,10],[7,9],[8,12],[9,10],[10,15]][i],lo=l===0?1:11+3*i,hi=120+17*i+l*23,m=a*b/gcd(a,b),cnt=d=>Math.floor(hi/d)-Math.floor((lo-1)/d),A=cnt(a),B=cnt(b),C=cnt(m),N=hi-lo+1,union=A+B-C;
  const common=lo+"以上"+hi+"以下の整数について考えます。";
  if(l===0){prompt=common+a+"の倍数または"+b+"の倍数（両方の倍数も含む）は何個ありますか。";answer=union;hints=["両方の倍数は2回数えられる。","最小公倍数を求め、重複を1回分引こう。"];steps=[a+"の倍数："+hi+"÷"+a+"の商で"+A+"個。"+b+"の倍数は"+B+"個。","最小公倍数は"+m+"。両方の倍数は"+C+"個。",A+"＋"+B+"−"+C+"＝"+answer+"個。"]}
  else if(l===1){prompt=common+a+"の倍数・"+b+"の倍数のうち、どちらか一方だけに当てはまる整数は何個ですか。";answer=A+B-2*C;hints=["下限より小さい倍数を除く。","両方の倍数は、どちらの個数からも除く。"];steps=[hi+"以下の倍数の個数から"+(lo-1)+"以下の倍数の個数を引く。",a+"の倍数"+A+"個、"+b+"の倍数"+B+"個、共通の"+m+"の倍数"+C+"個。","一方だけ："+A+"＋"+B+"−2×"+C+"＝"+answer+"個。"]}
  else{prompt=common+a+"でも"+b+"でも割り切れない整数は何個ありますか。";answer=N-union;hints=["どちらかの倍数の個数を求めよう。","範囲全体の個数は最大−最小＋1。"];steps=["範囲の個数："+hi+"−"+lo+"＋1＝"+N+"個。",a+"の倍数"+A+"個、"+b+"の倍数"+B+"個、共通の倍数"+C+"個。","どちらかの倍数："+A+"＋"+B+"−"+C+"＝"+union+"個。",N+"−"+union+"＝"+answer+"個。"]}
  unit="個";values={mode:l,a,b,lo,hi,m,A,B,C,N,union};
 }else if(id==="grouped-sequence"){
  const k=5+i,r=2+i%3,previous=tri(k-1),end=tri(k),n=previous+r,groupSum=tri(k);
  const base="第1組は「1」、第2組は「1, 2」、第3組は「1, 2, 3」のように、第k組には1からkまでの整数を小さい順に並べます。組を順番につないで1本の数列を作ります。";
  if(l===0){prompt=base+" 第"+k+"組の最後の数は、数列全体の何番目ですか（最初を1番目とする）。";answer=end;unit="番目";hints=["各組に入っている数の個数に注目。","1＋2＋…＋"+k+"を求める。"];steps=["第"+k+"組までの個数は1＋2＋…＋"+k+"。","最初と最後を組にすると、全体は"+k+"×"+(k+1)+"÷2＝"+end+"個。"]}
  else if(l===1){prompt=base+" 数列全体の第"+n+"番目の数は何ですか。";answer=r;unit="";hints=["各組の最後までの個数を順に調べる。","前の組の最後の番号を引けば、その組の何番目か分かる。"];steps=["第"+(k-1)+"組まで："+(k-1)+"×"+k+"÷2＝"+previous+"個。","第"+k+"組まで："+k+"×"+(k+1)+"÷2＝"+end+"個。",previous+"＜"+n+"≦"+end+"なので第"+k+"組の"+(n-previous)+"番目。","第"+k+"組は1から順に並ぶので答えは"+r+"。"]}
  else{prompt=base+" 数列の最初から第"+n+"番目までの数をすべて足すといくつですか。";const sums=Array.from({length:k-1},(_,j)=>tri(j+1)),full=sums.reduce((a,b)=>a+b,0);answer=full+tri(r);unit="";hints=["個数の累計から、最後まで含む組と途中までの組を区別する。","各組の中の数の合計を求めてから、組の合計を足す。"];steps=["第"+(k-1)+"組まで"+previous+"個、第"+k+"組の"+r+"個目までで"+n+"個。","各組の和："+sums.join("＋")+"＝"+full+"。","最後の組からは1〜"+r+"の和 "+tri(r)+"を加える。",full+"＋"+tri(r)+"＝"+answer+"。"]}
  values={mode:l,k,r,previous,end,n,groupSum};
 }else if(id==="lattice-path"){
  const w=4+i%5,h=3+Math.floor(i/5),px=1+i%3,py=1+i%2;
  const choose=(n,r)=>{let x=1;for(let j=1;j<=r;j++)x=x*(n-j+1)/j;return Math.round(x)};
  const full=choose(w+h,w),before=choose(px+py,px),after=choose(w-px+h-py,w-px),through=before*after;
  const base="横"+w+"マス、縦"+h+"マスの長方形の方眼があります。左下の点Sから右上の点Gまで、格子線に沿って最短で進みます。右か上に1マスずつ進むものとします。";
  if(l===0){prompt=base+" 経路は全部で何通りありますか。";answer=full;hints=["右へ進む回数と上へ進む回数は決まっている。","全部の移動のうち、上へ進む位置を選ぶ。"];steps=["右"+w+"回、上"+h+"回、計"+(w+h)+"回。","上へ進む"+h+"回の位置を選ぶと、残りは右への移動。",Array.from({length:h},(_,j)=>w+h-j).join("×")+"÷("+Array.from({length:h},(_,j)=>j+1).join("×")+")＝"+full+"通り。"]}
  else{const common=base+" Sから右へ"+px+"マス、上へ"+py+"マスの位置に点Pがあります。";if(l===1){prompt=common+" Pを通る最短経路は何通りありますか。";answer=through;hints=["SからP、PからGを別々に考える。","2つの区間の経路数をかける。"];steps=["SからP：右"+px+"回、上"+py+"回なので"+before+"通り。","PからG：右"+(w-px)+"回、上"+(h-py)+"回なので"+after+"通り。",before+"×"+after+"＝"+through+"通り。"]}
   else{prompt=common+" Pを通らない最短経路は何通りありますか。";answer=full-through;hints=["すべての経路数と、Pを通る経路数に分ける。","Pを通る経路は2区間の経路数の積。"];steps=["制限なしの最短経路は、右"+w+"回、上"+h+"回の並べ方で"+full+"通り。","SからPは"+before+"通り、PからGは"+after+"通り。","Pを通る経路は"+through+"通り。",full+"−"+through+"＝"+answer+"通り。"]}}
  unit="通り";values={mode:l,w,h,px,py,full,before,after,through};
 }else if(id==="similarity-area"){
  const p=2+i%4,q=p+2+Math.floor(i/4),k=3+i,s=p*p*k,L=q*q*k,d=L-s;
  const base="大小2つの相似な図形の対応する辺の長さの比は、小：大＝"+p+"："+q+"です。";
  if(l===0){prompt=base+" 小さい図形の面積は"+s+"cm²です。大きい図形の面積は何cm²ですか。";answer=L;hints=["面積は長さ×長さで変化する。","面積比は"+p+"²："+q+"²。"];steps=["面積比："+p*p+"："+q*q+"。","面積比の1つ分："+s+"÷"+p*p+"＝"+k+"。","大きい図形："+q*q+"×"+k+"＝"+L+"cm²。"]}
  else if(l===1){prompt=base+" 大きい図形の面積は"+L+"cm²です。大小の面積の差は何cm²ですか。";answer=d;hints=["長さの比の2乗が面積比。","大きい面積から小さい面積を引く。"];steps=["面積比："+p*p+"："+q*q+"。","面積比の1つ分："+L+"÷"+q*q+"＝"+k+"。","差の比："+q*q+"−"+p*p+"＝"+(q*q-p*p)+"。",(q*q-p*p)+"×"+k+"＝"+d+"cm²。"]}
  else{prompt=base+" 大小の面積の差が"+d+"cm²です。小さい図形の面積は何cm²ですか。";answer=s;hints=["面積の差は、面積比の差に対応する。","差の面積から比の1つ分を求める。"];steps=["面積比："+p*p+"："+q*q+"。","差の比："+q*q+"−"+p*p+"＝"+(q*q-p*p)+"。","比の1つ分："+d+"÷"+(q*q-p*p)+"＝"+k+"。","小さい面積："+p*p+"×"+k+"＝"+s+"cm²。"]}
  unit="cm²";values={mode:l,p,q,k,s,L,d};
 }else if(id==="trapezoid-cross"){
  const p=2+i%4,q=p+2+Math.floor(i/4),k=2+i,H=2*(p+q)*k,top=p*p*k,bottom=q*q*k,side=p*q*k,total=(p+q)*(p+q)*k;
  const base="台形ABCDでABとDCは平行、ABが短い底辺です。対角線ACとBDの交点をOとします。";
  if(l===0){prompt=base+" AB＝"+p+"cm、DC＝"+q+"cm、高さ"+H+"cmです。三角形ABOの面積は何cm²ですか。";answer=top;hints=["△ABOと△CDOは相似。","2つの三角形の高さの比もAB：DC。"];steps=["AB：DC＝"+p+"："+q+"なので、OからABまでの高さは"+H+"×"+p+"÷"+(p+q)+"＝"+(2*p*k)+"cm。","△ABO："+p+"×"+(2*p*k)+"÷2＝"+top+"cm²。"]}
  else if(l===1){prompt=base+" AB：DC＝"+p+"："+q+"、台形全体の面積は"+total+"cm²です。三角形AODの面積は何cm²ですか。";answer=side;hints=["対角線でできる4つの三角形の面積比を考える。","△ABO：△AOD：△CDO：△BOC＝p²：pq：q²：pq。"];steps=["△ABOと△CDOは相似。面積比は"+p*p+"："+q*q+"。","△ABOと△AODはAOに対する高さの比がBO：DO＝"+p+"："+q+"なので、面積比は"+p+"："+q+"。","4つの面積比は"+p*p+"："+p*q+"："+q*q+"："+p*q+"、比の合計は"+(p+q)*(p+q)+"。","1つ分："+total+"÷"+(p+q)*(p+q)+"＝"+k+"。△AOD："+p*q+"×"+k+"＝"+side+"cm²。"]}
  else{prompt=base+" AB：DC＝"+p+"："+q+"、三角形CDOの面積は三角形ABOより"+(bottom-top)+"cm²大きいです。台形ABCD全体の面積は何cm²ですか。";answer=total;hints=["相似な上下の三角形の面積比の差を使う。","左右の三角形も含む4つの面積比を求めよう。"];steps=["△ABO：△CDO＝"+p*p+"："+q*q+"。","比の差"+(q*q-p*p)+"が"+(bottom-top)+"cm²なので比の1つ分は"+k+"cm²。","左右の三角形はそれぞれ"+p*q+"つ分。上下と合わせて"+(p+q)*(p+q)+"つ分。",k+"×"+(p+q)*(p+q)+"＝"+total+"cm²。"]}
  unit="cm²";values={mode:l,p,q,k,H,top,bottom,side,total};
 }else if(id==="tunnel-volume"){
  const W=8+i,D=6+i%4,H=5+i%3,a=2+i%3,b=2+i%2,c=2+i%2,full=W*D*H,hole1=W*b*c,hole2=D*a*c,overlap=a*b*c,removed=l===0?hole1:hole1+hole2-overlap,left=full-removed;
  const base="横"+W+"cm、奥行き"+D+"cm、高さ"+H+"cmの直方体があります。左右に貫通する直方体の穴Aは、前から1cmの位置を起点に奥行き方向へ幅"+b+"cmあり、底から1cm上に下端があります。";
  if(l===0){prompt=base+" 穴の高さは"+c+"cmです。穴をあけた後の体積は何cm³ですか。";answer=left;hints=["穴Aは横方向に端から端まで貫通する。","全体から穴の体積を引く。"];steps=["全体："+W+"×"+D+"×"+H+"＝"+full+"cm³。","穴A："+W+"×"+b+"×"+c+"＝"+hole1+"cm³。",full+"−"+hole1+"＝"+left+"cm³。"]}
  else{const common=base+" さらに、前後に貫通する直方体の穴Bを、左から1cmの位置を起点に横方向へ幅"+a+"cmで、穴Aと同じ下端・高さになるようにあけます。";
   if(l===1){prompt=common+" 2つの穴の高さは"+c+"cmです。残った立体の体積は何cm³ですか。";answer=left;hints=["穴Aと穴Bの重なる直方体を考える。","2つの穴の体積の和から重なりを引く。"];steps=["穴A："+W+"×"+b+"×"+c+"＝"+hole1+"cm³、穴B："+D+"×"+a+"×"+c+"＝"+hole2+"cm³。","共通部分："+a+"×"+b+"×"+c+"＝"+overlap+"cm³。","除いた体積："+hole1+"＋"+hole2+"−"+overlap+"＝"+removed+"cm³。",full+"−"+removed+"＝"+left+"cm³。"]}
   else{prompt=common+" 2つの穴をあけた後に残った体積は"+left+"cm³です。穴の共通の高さは何cmですか。";answer=c;hints=["全体から残った体積を引いて、穴全体の体積を求める。","上から見た穴の重なりを含まない面積で割る。"];steps=["除いた体積："+full+"−"+left+"＝"+removed+"cm³。","上から見た穴全体："+W+"×"+b+"＋"+D+"×"+a+"−"+a+"×"+b+"＝"+(W*b+D*a-a*b)+"cm²。",removed+"÷"+(W*b+D*a-a*b)+"＝"+c+"cm。"]}}
  unit=l===2?"cm":"cm³";values={mode:l,W,D,H,a,b,c,full,hole1,hole2,overlap,removed,left};
 }else throw RangeError("advanced topic");
 return {id:id+":"+level+":"+i,topic:id,prompt,answer:String(answer),unit,hints,steps,values,diagram:null};
 }
 function question(id,i,level="basic"){
  if(!examTopics.some(t=>t.id===id)||!integer(i,0,9)||!levels.includes(level))throw RangeError("question");
  if(["multiple-count","grouped-sequence","lattice-path","similarity-area","trapezoid-cross","tunnel-volume"].includes(id))return advancedQuestion(id,i,level);
  if(["stream","clock-angle","newton","profit","salt-mix"].includes(id))return specialQuestion(id,i,level);
  if(["reverse-line","sliding-area","rotation-path","prism-cut","water-level"].includes(id))return spatialQuestion(id,i,level);
  if(["divisors","remainders","painted-cube","ordering","venn"].includes(id))return newQuestion(id,i,level);
  if(["similarity","area-ratio","auxiliary"].includes(id))return geometryQuestion(id,i,level);
  if(["passage","age","equivalent"].includes(id))return additionalQuestion(id,i,level);
  const l=levels.indexOf(level);let prompt,answer,unit,hints,steps,values,diagram=null;
  if(id==="sumdiff"){
   const b=12+(i+1)*3+l*10,d=4+i+l*3,a=b+d,total=a+b;
   prompt="AさんとBさんは合わせて"+total+"枚のカードを持っています。AさんはBさんより"+d+"枚多く持っています。Bさんは何枚？";answer=b;unit="枚";hints=["AとBの同じ長さの部分を考えよう。","合計から差の"+d+"枚を取り除くと、Bさん2人分になる。"];steps=["合計から差を引く："+total+"−"+d+"＝"+2*b,"同じ部分が2つなので："+2*b+"÷2＝"+b+"枚"];values={a,b,d,total};diagram={kind:id,left:"A",right:"B",known:[{role:"total",label:"合計 "+total+"枚"},{role:"difference",label:"差 "+d+"枚"}],need:"Bの枚数",a:2,b:1};
  }else if(id==="ratio"||id==="times"){
   const p=id==="times"?2+i%3+l:2+i%3,q=id==="times"?1:3+(i+l)%4,k=5+i+l*5,g=gcd(p,q),a=p*k,b=q*k,total=a+b;
   prompt=id==="times"?"Aの長さはBの長さの"+p+"倍で、合計"+total+"cmです。Bは何cm？":"AとBの長さの比は"+p+"："+q+"で、合計"+total+"cmです。Aは何cm？";
   answer=id==="times"?b:a;unit="cm";hints=["同じ長さの1つ分を作ろう。","全体を"+(p+q)+"等分したと考えよう。"];steps=["比の数の合計："+p+"＋"+q+"＝"+(p+q), "1つ分："+total+"÷"+(p+q)+"＝"+k+"cm",id==="times"?"Bは1つ分なので "+k+"cm":"Aは"+p+"つ分："+k+"×"+p+"＝"+a+"cm"];values={p,q,k,a,b,total};diagram={kind:id,left:"A",right:"B",known:[{role:"total",label:"合計 "+total+"cm"},{role:"ratio",label:id==="times"?"AはBの"+p+"倍":"A：B＝"+p+"："+q}],need:id==="times"?"Bの長さ":"Aの長さ",a:p/g,b:q/g};
  }else if(id==="crane"){
   const birds=5+i+l*3,turtles=3+(i*2)%8+l,n=birds+turtles,legs=birds*2+turtles*4;
   prompt="つるとかめが合わせて"+n+"匹います。足の合計は"+legs+"本です。かめは何匹？";answer=turtles;unit="匹";hints=["全部つるだと仮定しよう。","かめ1匹に取り替えると足が2本増える。"];steps=["全部つるなら "+n+"×2＝"+2*n+"本","足の差 "+legs+"−"+2*n+"＝"+2*turtles+"本","1匹あたり2本の差："+2*turtles+"÷2＝"+turtles+"匹"];values={n,legs,birds,turtles};
  }else if(id==="travel"){
   const a=60+10*(i%4)+l*15,b=40+5*(i%5)+l*10,t=5+i+l*3,d=(a+b)*t;
   prompt=d+"mはなれた2人が、同時に向かい合って歩きます。Aは分速"+a+"m、Bは分速"+b+"mです。何分後に出会う？";answer=t;unit="分";hints=["1分で2人の間は何m縮む？","向かい合うので速さを足す。"];steps=["1分に縮む距離："+a+"＋"+b+"＝"+(a+b)+"m","出会う時間："+d+"÷"+(a+b)+"＝"+t+"分"];values={a,b,t,d};
  }else if(id==="work"){
   const a=6+2*(i%5)+l*2,b=a*2,common=a*b/gcd(a,b),per=common/a+common/b,t=common/per;
   // Ask exact fraction if the answer is not integral.
   const g=gcd(common,per);answer=common%per===0?common/per:(common/g)+"/"+(per/g);unit="日";
   prompt="同じ仕事をAは"+a+"日、Bは"+b+"日で終えます。2人が同じ速さのまま協力すると何日？（分数でも可）";hints=["仕事全体を2つの日数の最小公倍数と考えよう。","1日に進む仕事の量を足そう。"];steps=["仕事全体を"+common+"とすると、Aは1日に"+common/a+"、Bは"+common/b,"2人で1日に "+common/a+"＋"+common/b+"＝"+per,"必要な日数："+common+"÷"+per+"＝"+answer+"日"];values={a,b,common,per};
  }else if(id==="sequence"){
   const a=2+i,d=3+i%5+l*2,n=12+i+l*6;
   prompt="数が "+[a,a+d,a+2*d,a+3*d].join("、")+"、… と同じ差で増えます。第"+n+"番目の数はいくつ？";answer=a+(n-1)*d;unit="";hints=["となり合う数の差を求めよう。","最初から第"+n+"番目まで、増える回数は"+(n-1)+"回。"];steps=["差："+(a+d)+"−"+a+"＝"+d,"第"+n+"番目："+a+"＋"+d+"×"+(n-1)+"＝"+answer];values={a,d,n};
  }else if(id==="cases"){
   const a=2+i%4+l,b=3+(i*2)%5+l,c=2+i%3;
   prompt="上着が"+a+"種類、ズボンが"+b+"種類、ぼうしが"+c+"種類あります。それぞれ1つずつ選ぶ着こなしは何通り？";answer=a*b*c;unit="通り";hints=["上着を1つ決めたときの組合せを考えよう。","各選択の数をかけ合わせる。"];steps=["上着とズボン："+a+"×"+b+"＝"+a*b,"さらに帽子："+a*b+"×"+c+"＝"+answer+"通り"];values={a,b,c};
  }else if(id==="salt"){
   const mass=100+100*(i%4)+l*100,pct=4+i%7,add=mass,initial=mass*pct/100,total=mass+add;
   prompt=mass+"gの"+pct+"%の食塩水に、水を"+add+"g加えました。よく混ぜた後の濃度は何%？（食塩はこぼれず蒸発しない）";answer=initial/total*100;unit="%";hints=["水を足しても食塩の重さは変わらない。","食塩の重さ÷食塩水全体の重さ×100。"];steps=["食塩の重さ："+mass+"×"+pct+"÷100＝"+initial+"g","混ぜた後の全体："+mass+"＋"+add+"＝"+total+"g","濃度："+initial+"÷"+total+"×100＝"+fmt(answer)+"%"];values={mass,pct,add};
  }
  return {id:id+":"+level+":"+i,topic:id,prompt,answer:typeof answer==="number"?fmt(answer):String(answer),unit,hints,steps,values,diagram};
 }
 // Two blank rows are drawn in discrete units. No lengths are filled in for the learner.
 function emptyDrawing(){return {a:0,b:0,marks:[]}}
 function setLength(state,row,n){if(!["a","b"].includes(row)||!integer(n,0,16))throw RangeError("length");return {...state,[row]:n}}
 function toggleMark(state,role){if(!["total","difference","ratio"].includes(role))throw RangeError("annotation");const marks=new Set(state.marks);if(marks.has(role))marks.delete(role);else marks.add(role);return {...state,marks:[...marks]}}
 function checkDrawing(q,s){if(!q?.diagram||!integer(s?.a,0,16)||!integer(s?.b,0,16)||!Array.isArray(s.marks))return {ok:false,hint:"まず2本の線を描こう。"};if(!s.a||!s.b)return {ok:false,hint:"AとBの両方の線を描こう。"};const needed=q.diagram.known.map(k=>k.role);if(needed.some(k=>!s.marks.includes(k))||s.marks.some(k=>!needed.includes(k)))return {ok:false,hint:"問題に出てくる、分かっている数量を図の正しい場所に付けよう。"};if(q.topic==="sumdiff"){if(s.a<=s.b)return {ok:false,hint:"Aの方が多いので、同じ始点からAを長く描こう。"};return {ok:true,hint:"同じ部分と差を表せたね。長さは数量の関係を表す目安です。"}}if(s.a*q.diagram.b!==s.b*q.diagram.a)return {ok:false,hint:"1つ分を同じ長さにして、AとBの比が合うようにしよう。"};return {ok:true,hint:"比を同じ長さのまとまりで表せたね。"}}
 function drawingGeometry(q,s){
  if(!q?.diagram||!integer(s.a,0,16)||!integer(s.b,0,16))throw RangeError("drawing");
  const start=42,scale=19,max=Math.max(s.a,s.b),aEnd=start+s.a*scale,bEnd=start+s.b*scale,marks=new Set(s.marks);
  const diff=marks.has("difference")&&s.a>0&&s.b>0&&s.a!==s.b?{left:Math.min(aEnd,bEnd),right:Math.max(aEnd,bEnd),label:q.diagram.known.find(k=>k.role==="difference")?.label||"差"}:null;
  const total=marks.has("total")?{x:Math.max(aEnd,bEnd)+12,label:q.diagram.known.find(k=>k.role==="total")?.label||"合計"}:null;
  const ratio=marks.has("ratio")?{label:q.diagram.known.find(k=>k.role==="ratio")?.label||"比",aTicks:[],bTicks:[]}:null;
  if(ratio&&q.topic!=="sumdiff"&&s.a>0&&s.b>0){const aa=q.diagram.a,bb=q.diagram.b;if(s.a*bb===s.b*aa){const unit=s.a/aa;ratio.aTicks=Array.from({length:aa-1},(_,i)=>start+(i+1)*unit*scale);ratio.bTicks=Array.from({length:bb-1},(_,i)=>start+(i+1)*unit*scale)}}
  return {start,aEnd,bEnd,max,diff,total,ratio};
 }
 function parseAnswer(raw){const s=String(raw??"").normalize("NFKC").trim().replace(/−/g,"-");const m=s.match(/^(-?\d+)\/([1-9]\d*)$/);if(m){const n=Number(m[1]),d=Number(m[2]);return Number.isSafeInteger(n)&&Number.isSafeInteger(d)?{n,d}:null}if(!/^-?\d{1,9}(?:\.\d{1,6})?$/.test(s))return null;const [a,b=""]=s.split("."),d=10**b.length,n=Number(a)*d+(s.startsWith("-")?-1:1)*Number(b||0);return {n,d}}
 function correct(raw,expected){const a=parseAnswer(raw),b=parseAnswer(expected);return !!a&&!!b&&BigInt(a.n)*BigInt(b.d)===BigInt(b.n)*BigInt(a.d)}
 const cases=[
 {id:"lever",title:"てこの実験から規則を見つける",domain:"物理・数量関係",intro:"水平なてこを使い、支点からの距離とおもりの重さを調べます。てこ自体の重さは無視し、おもりは同じ種類です。左に60gのおもりを支点から8cmの位置につるします。表は右側を調整したときの架空の実験結果です。",headers:["右のおもり (g)","支点からの距離 (cm)"],rows:[[40,12],[60,8],[80,6],[120,4]],questions:[{prompt:"左側の重さと距離の積はいくつ？（g・cm）",answer:"480",explanation:"60×8＝480。表の右側も同じ積になっています。"},{"prompt":"右側に96gをつるす場合、つり合う距離は何cm？",answer:"5",explanation:"480÷96＝5cm。"},{"prompt":"右側の重さを2倍にすると、つり合う距離をどう変える必要があるか。表の数値を使って説明しよう。",sample:"距離を半分にする。表では40g・12cmと80g・6cmで、どちらも重さ×距離が480となるから。",rubric:["距離は半分になると述べる","表の40gと80gなど具体的な組を示す","重さ×距離が一定である根拠を示す"]}]},
 {id:"solubility",title:"水温と溶ける量を読み取る",domain:"化学・実験条件",intro:"水100gに溶ける物質Xの最大量を温度ごとに調べたという仮想データです。水の蒸発や物質Xの変化はないものとします。温度を十分に保ち、よくかき混ぜて測りました。",headers:["水温 (℃)","最大量 (g / 水100g)"],rows:[[20,12],[40,25],[60,50]],questions:[{prompt:"40℃の水200gに溶けるXの最大量は何g？",answer:"50",explanation:"水の量が2倍なので25×2＝50g。"},{"prompt":"60℃の水100gにXを50g溶かし、20℃まで冷やすと何gが溶けきれずに出てくる？",answer:"38",explanation:"20℃では12gまで。50−12＝38g。"},{"prompt":"温度だけで溶ける量が変わるか調べるとき、そろえる条件を2つ挙げ、その理由を説明しよう。",sample:"水の量と物質の種類をそろえる。これらが違うと溶ける量にも影響し、温度だけの影響か判断できなくなるから。",rubric:["水の量を一定にすると述べる","同じ物質の種類を使うと述べる","温度以外の影響を除くためという理由を述べる"]}]},
 {id:"cooling",title:"保温方法を比べて提案する",domain:"熱・データ比較",intro:"同じ容器に同量の20℃の水を入れ、5℃の部屋に置きました。Aは何も巻かず、Bは布を巻き、Cは断熱材を巻きました。次の表は説明用の仮想測定値です。",headers:["時間 (分)","A (℃)","B (℃)","C (℃)"],rows:[[0,20,20,20],[10,15,18,19],[20,12,16,18],[30,10,14,17]],questions:[{prompt:"30分でAの水温は何℃下がった？",answer:"10",explanation:"20−10＝10℃。"},{"prompt":"30分でCの水温は何℃下がった？",answer:"3",explanation:"20−17＝3℃。"},{"prompt":"この条件で水をなるべく温かいまま保つにはどれを選ぶか。数値を示して理由を説明し、より確かな比較のための工夫を1つ述べよう。",sample:"C。30分後も17℃で下がったのは3℃と最も小さい。同じ条件で何回か測り平均を比べると、偶然の測定差を減らせる。",rubric:["Cを選ぶ","30分後の温度または温度低下の数値を根拠にする","同条件での反復測定など、比較を確かにする工夫を述べる"]}]},
 {id:"plant",title:"植物の成長を公平に調べる",domain:"生物・条件制御",intro:"同じ種類の苗を、同じ土・水・温度で育て、光を当てる時間だけ変えたとします。表は1週間の仮想測定値（各条件3株の平均）です。高さの増加だけで植物全体の健康を断定はしません。",headers:["光の時間 (時間/日)","最初 (cm)","7日後 (cm)"],rows:[[2,5,6],[6,5,9],[10,5,11]],questions:[{prompt:"6時間の条件で、1週間に平均何cm伸びた？",answer:"4",explanation:"9−5＝4cm。"},{"prompt":"10時間の条件の増加は、2時間の条件の何倍？",answer:"6",explanation:"(11−5)÷(6−5)＝6倍。"},{"prompt":"光の時間だけの影響を調べるため、光以外の条件を2つそろえる必要がある。何をそろえ、なぜか説明しよう。",sample:"水の量と温度をそろえる。成長には水や温度も関係するので、それらが違うと光の時間だけの影響と区別できないから。",rubric:["水・温度・土・苗の種類のうち具体的な条件を1つ示す","それと異なる条件をもう1つ示す","光以外の影響を区別するためと説明する"]}]},
 {id:"electric",title:"消費電力と利用時間を考える",domain:"電気・数量モデル",intro:"同じ明るさの照明を比較します。この問題では、消費電力量(Wh)＝消費電力(W)×利用時間(時間)とします。表は計算用の仮想条件です。",headers:["照明","消費電力 (W)","1日の利用時間 (時間)"],rows:[["A",40,5],["B",10,5],["C",8,5]],questions:[{prompt:"Aを1日に使うと何Wh？",answer:"200",explanation:"40×5＝200Wh。"},{"prompt":"AからCに交換すると、1日あたり何Wh減る？",answer:"160",explanation:"Aは200Wh、Cは8×5＝40Wh。差は160Wh。"},{"prompt":"電力量を減らす方法を、器具を交換する方法と交換しない方法の2つで提案し、式を使って説明しよう。",sample:"同じ明るさで消費電力の小さい照明に替える。また、必要のないとき消して利用時間を短くする。電力量は消費電力×利用時間なので、どちらかを減らせば小さくなる。",rubric:["消費電力の小さい器具への交換を示す","利用時間を減らす工夫を示す","電力量＝消費電力×利用時間と関連づける"]}]},
 {id:"rain",title:"雨水タンクの使い方を計画する",domain:"算数・環境・資料活用",intro:"学校の花だんに使う雨水を、容量100Lのタンクにためます。初めに20L入っています。各日の朝に表の量が流入し、満水を超える分はあふれます。その日の午後に表の量を使う計画です。雨以外の増減はありません。",headers:["日","流入 (L)","使用予定 (L)"],rows:[["月",35,15],["火",50,20],["水",40,30]],questions:[{prompt:"月曜日の使用後、タンクに何L残る？",answer:"40",explanation:"20＋35−15＝40L。"},{"prompt":"水曜日の朝、流入時に何Lあふれる？",answer:"10",explanation:"火曜終了は40＋50−20＝70L、水曜朝は70＋40＝110L。容量100Lなので10Lあふれる。"},{"prompt":"木曜日に60L流入する予報が出た。あふれを減らすには水曜の使用後、木曜の流入前にどのような工夫ができるか。必要な空き容量を計算して説明しよう。",sample:"水曜の流入後は満水の100Lなので、使用後は100−30＝70L。空きは30Lで60L入れるには30L足りない。木曜朝までに30L以上を別容器に移すか、必要な用途で使い、空きを60L以上にする。",rubric:["水曜終了70L、空き30Lを算出","不足する空き30Lを算出","30L以上を有効利用または安全に別容器へ移す提案"]}]}
 ];
 cases.push(...[{"id":"pendulum","title":"振り子の長さと周期","domain":"物理・実験と比例でない関係","intro":"おもりを同じにし、振れ幅を小さくして、振り子の長さを変えました。表は20往復にかかった時間の仮想データです。同じ位置から同じ振れ幅で離したとします。","headers":["振り子の長さ (cm)","20往復の時間 (秒)"],"rows":[[25,20],[50,28.4],[100,40]],"chart":{"kind":"bar","xLabel":"長さ (cm)","yLabel":"20往復の時間 (秒)","series":[{"label":"時間","column":1}],"max":50},"questions":[{"prompt":"100cmの振り子は1往復に何秒かかる？","answer":"2","explanation":"40÷20＝2秒。"},{"prompt":"長さを25cmから100cmにすると、1往復の時間は何倍？","answer":"2","explanation":"20往復の時間の比は40÷20＝2。長さは4倍でも周期は2倍。"},{"prompt":"長さだけを変えたときの結果を、具体的な数値を使って説明しよう。さらに、比較を公平にするためにそろえる条件を1つ挙げよう。","sample":"25cmで20秒、100cmで40秒なので、長さを4倍にすると20往復の時間は2倍になった。振れ幅をそろえる。","rubric":["25cmと100cmなど長さの数値を示す","対応する時間を比較して長さと時間の関係を説明","振れ幅・おもりなど長さ以外の条件をそろえる"]}]},{"id":"shadow","title":"太陽の高さと影の長さ","domain":"地学・時系列のグラフ","intro":"晴れた日の同じ場所で、垂直に立てた高さ100cmの棒の影を測りました。表は仮想の観測値です。棒の傾きや地面の傾きはないものとします。","headers":["観測時刻 (時)","影の長さ (cm)"],"rows":[[9,125],[11,75],[13,65],[15,100]],"chart":{"kind":"line","xLabel":"観測時刻 (時)","yLabel":"影の長さ (cm)","series":[{"label":"影","column":1}],"max":150},"questions":[{"prompt":"観測した4時刻のうち、影が最も短い時の長さは何cm？","answer":"65","explanation":"表・グラフで最小の値は13時の65cm。"},{"prompt":"9時から13時までに影の長さは何cm短くなった？","answer":"60","explanation":"125−65＝60cm。"},{"prompt":"観測した時刻の中では、太陽が最も高かったと考えられるのは何時か。根拠を示し、実際に最も高くなる時刻をより細かく調べる方法を説明しよう。","sample":"13時。棒の影が65cmで観測した中で最も短いから。真の最短時刻は4回だけの観測では分からないので、11〜15時の間を例えば10分間隔で同じ棒を測る。","rubric":["観測した4時刻では13時と述べる","65cmが最短で、太陽が高いと影が短い関係を説明","より短い間隔で同じ条件の測定を提案する"]}]},{"id":"sediment","title":"流水の速さと粒の移動","domain":"地学・流水・実験条件","intro":"同じ水路に、れき50g、砂100g、細かい泥50gを置き、水を同じ時間流す実験を想定します。毎回新しい同量の試料に取り替え、流速だけを変えます。表は流された粒の重さの仮想測定値です。","headers":["流速 (cm/秒)","れき (g)","砂 (g)","泥 (g)"],"rows":[[2,0,5,20],[5,0,25,40],[10,5,60,45]],"chart":{"kind":"bar","xLabel":"流速 (cm/秒)","yLabel":"流された重さ (g)","series":[{"label":"れき","column":1},{"label":"砂","column":2},{"label":"泥","column":3}],"max":100},"questions":[{"prompt":"流速5cm/秒では合計何gの粒が流された？","answer":"65","explanation":"0＋25＋40＝65g。"},{"prompt":"流速10cm/秒で流された合計は、2cm/秒の場合より何g多い？","answer":"85","explanation":"10cm/秒では5＋60＋45＝110g。2cm/秒では25g。110−25＝85g。"},{"prompt":"流速5cm/秒で砂と泥の流されやすさを比べよう。最初の試料の量が異なることに気を付け、割合を示して説明しよう。","sample":"砂は25/100＝25%、泥は40/50＝80%流された。同じ流速のこの条件では泥の方が流された割合が高い。","rubric":["砂の割合25%を求める","泥の割合80%を求める","元の量が異なるので割合で比較し、この実験条件内で結論を述べる"]}]},{"id":"germination","title":"発芽の条件を比較する","domain":"生物・条件制御・割合","intro":"同じ種類の種40粒ずつを用い、光などその他の条件をそろえて1週間観察したとします。表は説明用の仮想結果です。「空気が少ない」は酸素が十分に届かない条件を意味します。","headers":["条件","水","空気","温度 (℃)","発芽数 (粒)"],"rows":[["A","あり","十分",20,36],["B","なし","十分",20,0],["C","あり","少ない",20,4],["D","あり","十分",5,8]],"chart":{"kind":"bar","xLabel":"条件","yLabel":"発芽数 (粒)","series":[{"label":"発芽数","column":4}],"max":40},"questions":[{"prompt":"条件Aの発芽率は何%？","answer":"90","explanation":"36÷40×100＝90%。"},{"prompt":"条件AとDでは発芽数に何粒の差がある？","answer":"28","explanation":"36−8＝28粒。"},{"prompt":"水が発芽に関係しているかを調べるには、どの2条件を比べるとよいか。条件と測定結果を根拠に説明しよう。","sample":"AとBを比べる。どちらも空気が十分で20℃、水の有無だけが違う。Aは36粒、Bは0粒発芽したので、この条件では水が発芽に関係すると考えられる。","rubric":["AとBを選ぶ","水以外の条件が同じと述べる","36粒と0粒を根拠に水との関係を説明"]}]}]);
 cases.push(...[{"id":"solar-plan","title":"太陽光発電と教室の電気利用","domain":"電気・環境・複数資料","intro":"理科室で小さな太陽光発電設備を使う計画を立てます。資料Aは1日の発電量を時間帯別に示した学習用の仮想データ、資料Bは器具ごとの消費電力と使用予定時間です。この問題では蓄電池で時間帯のずれを調整でき、充放電の損失はないものとします。電力量(Wh)＝電力(W)×時間(時間)です。","materialTitle":"資料A：時間帯別の発電量（仮想）","headers":["時間帯","晴れ (Wh)","くもり (Wh)"],"rows":[["午前",300,160],["午後",500,240]],"materials":[{"title":"資料B：1日の器具の使用予定","headers":["器具","消費電力 (W)","使用時間 (時間)"],"rows":[["照明",40,5],["送風機",60,4],["実験用機器",30,6]]}],"questions":[{"prompt":"資料Bから、3つの器具が1日に使う電力量の合計は何Wh？","answer":"620","explanation":"照明40×5＝200、送風機60×4＝240、実験用機器30×6＝180。合計620Wh。"},{"prompt":"晴れの日、予定どおり使った後に1日の発電量は何Wh余る？","answer":"180","explanation":"資料Aの晴れは300＋500＝800Wh。資料Bの620Whを引くと180Wh。"},{"prompt":"くもりの日、予定どおり使うには何Wh不足する？","answer":"220","explanation":"資料Aのくもりは160＋240＝400Wh。620−400＝220Wh不足。"},{"prompt":"くもりの日でも発電量400Wh以内にする計画を考えよう。実験用機器は予定どおり6時間使い、照明と送風機の時間だけを減らす。減らす時間と電力量を具体的に示し、2つの資料に合うことを説明しよう。必要な照明や安全のための送風を確保できる場合の計算上の計画とする。","sample":"照明を5時間から4時間、送風機を4時間から1時間にする。40×1＋60×3＝220Wh減る。実験機器は180Whのままで、照明160Wh、送風機60Wh、合計400Wh。くもりの日の発電量400Wh以内になる。","rubric":["照明・送風機の削減時間を予定の範囲内で示し、実験機器6時間を維持","40Wと60Wを使い、220Wh以上削減できると計算する","変更後の合計が資料Aの400Wh以内であることを説明"]}]},{"id":"water-filter","title":"水をこす装置の性能を比べる","domain":"化学・数量比較・複数資料","intro":"同じ濁った水を装置A、B、Cでこす実験を想定します。装置を通す前の水には、1Lあたり測定対象の粒が1000個含まれていました。資料Aは処理後の1Lあたりの粒数、資料Bは1分あたり処理できる水の量の仮想値です。計算上は処理速度と粒数が一定とします。この実験は飲める水の安全性を判定するものではありません。","materialTitle":"資料A：処理後に残った粒の数","headers":["装置","粒の数 (個/L)"],"rows":[["A",100],["B",50],["C",200]],"materials":[{"title":"資料B：処理できる水の量","headers":["装置","処理速度 (L/分)"],"rows":[["A",0.8],["B",0.5],["C",1.2]]}],"questions":[{"prompt":"装置Bで取り除いた粒は、もとの粒の何%？","answer":"95","explanation":"1000−50＝950個。950÷1000×100＝95%。"},{"prompt":"装置Aで6Lを処理するには何分必要？","answer":"7.5","explanation":"資料Bの0.8L/分を用い、6÷0.8＝7.5分。"},{"prompt":"装置Bが10分間に処理できる量は、6Lより何L少ない？","answer":"1","explanation":"0.5×10＝5L。6−5＝1L少ない。"},{"prompt":"10分以内に6L以上を処理し、処理後の粒数を1Lあたり100個以下にしたい。装置を1つ選び、資料A・Bの両方を使って理由を説明しよう。","sample":"Aを選ぶ。資料AでAは100個/Lなので粒数の条件を満たす。資料Bで10分間に0.8×10＝8L処理でき、6L以上になる。Bは粒数を満たしても5Lしか処理できず、Cは12L処理できても200個/Lで粒数の条件を満たさない。","rubric":["Aを選び、100個/Lが100個以下であると示す","0.8×10＝8Lを求め、6L以上を満たすと説明","BとCがそれぞれどちらの条件を満たさないかを資料から示す"]}]},{"id":"electromagnet","title":"電磁石の強さと条件を調べる","domain":"物理・条件制御・複数資料","intro":"同じ鉄心と同じ種類のクリップで、電磁石が一度に持ち上げられるクリップの数を調べたという仮想実験です。資料Aでは電流を0.3Aに保って巻数だけを変え、資料Bでは巻数を100回に保って電流だけを変えました。どちらもその他の実験条件をそろえたものとし、測定値は説明用の仮想データです。","materialTitle":"資料A：電流0.3Aで巻数を変える","headers":["巻数 (回)","持ち上げたクリップ (個)"],"rows":[[50,4],[100,8],[150,11]],"materials":[{"title":"資料B：巻数100回で電流を変える","headers":["電流 (A)","持ち上げたクリップ (個)"],"rows":[[0.2,6],[0.3,8],[0.4,10]]}],"questions":[{"prompt":"資料Aで50回から150回に巻数を変えると、持ち上げたクリップは何個増える？","answer":"7","explanation":"11−4＝7個。"},{"prompt":"資料Bで電流を0.3Aから0.4Aにすると、持ち上げたクリップの数は何倍になる？（分数でも可）","answer":"5/4","explanation":"10÷8＝5/4＝1.25倍。"},{"prompt":"150回・0.3Aと100回・0.4Aを比較すると、前者は後者より何個多く持ち上げた？","answer":"1","explanation":"資料Aの11個と資料Bの10個を比べる。11−10＝1個。"},{"prompt":"巻数だけの影響を調べるためにはどの資料を使えばよいか。変えた条件・そろえた条件を明らかにし、データから読み取れる結果と、測っていない巻数について言えることの限界を説明しよう。","sample":"資料Aを使う。巻数だけを50・100・150回と変え、電流は0.3Aにそろえている。クリップは4・8・11個と増えたので、この範囲では巻数を増やすと持ち上げる数も増えた。ただし、150回の値は50回のちょうど3倍ではなく、測っていない巻数でも比例するとは断定できない。","rubric":["資料Aを選び、巻数を変え、電流0.3Aを一定にしたと説明","4・8・11個など具体的な結果に基づき、測定範囲の傾向を説明","比例関係や未測定条件にまで結果を一般化できないことを説明"]}]}]);
 cases.push(...[{"id":"buoyancy","title":"水に浮く物体と沈む物体","domain":"物理・浮力・密度","category":"physics","intro":"体積が同じで、水を吸わない密閉された物体A・B・Cを水に入れます。資料Aは物体の質量と体積、資料Bは水中に入っている部分の体積の学習用仮想データです。水1cm³の質量は1gとします。静かに浮いている物体では、物体の質量と押しのけた水の質量が等しくなります。物体の密度（1cm³あたりの質量）は質量÷体積で求められます。Cは底に沈み、全部が水中に入っています。","materialTitle":"資料A：物体の質量と体積","headers":["物体","質量 (g)","体積 (cm³)"],"rows":[["A",72,120],["B",108,120],["C",144,120]],"materials":[{"title":"資料B：水中に入った部分","headers":["物体","水中の体積 (cm³)","状態"],"rows":[["A",72,"浮く"],["B",108,"浮く"],["C",120,"底に沈む"]]}],"questions":[{"prompt":"Aの体積のうち、水中に入っている部分は何%？","answer":"60","explanation":"資料Bの72cm³を資料Aの120cm³で割る。72÷120×100＝60%。"},{"prompt":"Cの密度は何g/cm³？","answer":"1.2","explanation":"144÷120＝1.2g/cm³。"},{"prompt":"BはAより何cm³多く水を押しのけていますか？","answer":"36","explanation":"108−72＝36cm³。"},{"prompt":"AとBはどちらも浮いていますが、水中に入っている割合が違います。その理由を資料AとBの数値、浮いている物体の関係を使って説明しましょう。また、同じ関係をCにそのまま使えない理由を述べましょう。","sample":"AとBの全体の体積は120cm³で同じだが、質量はAが72g、Bが108gでBの方が大きい。浮くためには自分の質量と同じ質量の水を押しのけるので、Bは108cm³、Aは72cm³だけ水中に入る。Cは底に接して支えられているので、浮いている場合の関係をそのまま使えない。","rubric":["A・Bは体積が同じで質量が異なると数値で示す","浮いているときの質量と押しのけた水の関係を用い、72cm³と108cm³を説明","Cは底で支えられ、静かに浮く場合とは条件が異なると説明"]}]},{"id":"dew-point","title":"空気中の水と結露","domain":"地学・気象・条件比較","category":"earth","intro":"室温25℃の2つの部屋で、同じ金属の容器の表面温度を少しずつ下げ、結露が見られるかを調べたという仮想実験です。資料Aは室温と相対湿度、資料Bは十分に待って観察した結果です。ここでは容器に最初は水滴がなく、各温度で同じ観察条件を使うものとします。表面温度が露点（空気中の水蒸気が凝結し始める温度）以下になると結露が見られるという理想化したモデルで考えます。","materialTitle":"資料A：室内の条件","headers":["部屋","室温 (℃)","相対湿度 (%)"],"rows":[["A",25,40],["B",25,70]],"materials":[{"title":"資料B：容器の表面の観察結果","headers":["表面温度 (℃)","Aの結露","Bの結露"],"rows":[[22,"なし","なし"],[18,"なし","あり"],[14,"なし","あり"],[10,"あり","あり"],[6,"あり","あり"]]}],"questions":[{"prompt":"資料Aで、Bの相対湿度はAより何パーセントポイント高い？","answer":"30","explanation":"70%−40%＝30パーセントポイント。割合の差を答える。"},{"prompt":"資料Bの観察した温度のうち、Aで結露が見られた最も高い温度は何℃？","answer":"10","explanation":"Aでは22・18・14℃でなし、10・6℃であり。観察した温度では10℃が最も高い。"},{"prompt":"結露が見られた観察温度の最高値をAとBで比べると、BはAより何℃高い？","answer":"8","explanation":"Bは18℃、Aは10℃。18−10＝8℃。"},{"prompt":"AとBのどちらの露点が高いと考えられますか。資料AとBから根拠を示し、露点をより細かく調べる方法を説明しましょう。観察した温度だけでは露点を正確に決められないことにも注意しましょう。","sample":"Bの方が高い。室温は同じ25℃だがBの相対湿度は70%でAの40%より高い。Bでは18℃で結露があり22℃ではなし、Aでは10℃であり14℃ではなし。したがってBの露点は18℃以上22℃未満、Aは10℃以上14℃未満と考えられる。各範囲を1℃ずつ変えて同じ方法で観察すると、範囲を狭められる。","rubric":["Bを選び、室温は同じで湿度が高いと説明","Bの18℃・22℃とAの10℃・14℃など観察結果から根拠を示す","露点が観察間隔内にあることを認識し、温度を細かく変える調査を提案"]}]},{"id":"crystal-recovery","title":"溶けた物質を取り出す計画","domain":"化学・溶解・質量保存","category":"chemistry","intro":"資料Aは仮想物質Xが水100gに最大何g溶けるかを示した学習用データです。資料Bの2つの容器には60℃でXが完全に溶けています。水を冷やす場合は蒸発せず、水を蒸発させる場合はXは蒸発しないものとします。十分に時間をおき、溶けきれないXは固体として取り出せるという計算モデルです。","materialTitle":"資料A：水100gあたりの溶解限度","headers":["温度 (℃)","最大量 (g)"],"rows":[[20,35],[40,50],[60,80]],"chart":{"kind":"line","xLabel":"温度 (℃)","yLabel":"最大量 (g/水100g)","series":[{"label":"最大量","column":1}],"max":100},"materials":[{"title":"資料B：60℃での容器の中身","headers":["容器","水 (g)","溶けたX (g)"],"rows":[["A",100,60],["B",150,90]]}],"questions":[{"prompt":"容器Aを20℃まで冷やすと、溶けきれなくなったXは何g？","answer":"25","explanation":"20℃の水100gには35gまで溶ける。60−35＝25g。"},{"prompt":"容器Bを20℃まで冷やすと、水に溶けたままのXは何g？","answer":"52.5","explanation":"水150gは水100gの1.5倍。35×1.5＝52.5g。"},{"prompt":"容器Bを40℃にして、水だけを50g蒸発させ、40℃に保ちました。固体として取り出せるXは何g？","answer":"40","explanation":"水は150−50＝100g。40℃の水100gには50gまで溶ける。90−50＝40g。"},{"prompt":"容器Bからできるだけ多くのXを取り出す方法として、20℃まで冷やす方法と、40℃で水50gを蒸発させる方法を比較しなさい。取り出せる量を両方求め、取り出す量だけを基準に選びましょう。実際の実験では加熱や作業時間なども考慮する必要があります。","sample":"20℃まで冷やす方法では90−52.5＝37.5g取り出せる。40℃で水50gを蒸発させる方法では90−50＝40g取り出せる。取り出す量だけで比べると後者が2.5g多いので後者を選ぶ。ただし、実際には加熱などの条件も比較する必要がある。","rubric":["冷却の回収量37.5gを求める","蒸発後の水量100gを使い、回収量40gを求める","回収量だけでは後者が2.5g多いと説明し、条件付きの判断を示す"]}]},{"id":"transpiration","title":"葉のどの面から水が失われるか","domain":"生物・蒸散・反復測定","category":"biology","intro":"同じ種類で葉の面積と数がほぼ同じ植物について、葉の表面から水が失われる量を調べる仮想実験です。土の表面と鉢を覆い、鉢などからの水の蒸発は無視できるとします。資料Aは処理の違いです。水を通しにくい膜を塗った面からは水がほとんど出ないと仮定します。資料Bは各条件で別の2株を2時間置いたときの質量の減少量（仮想値）です。光・温度・風などはそろえます。質量減少は葉からの水の損失とみなします。","materialTitle":"資料A：葉の処理","headers":["条件","葉の表","葉の裏"],"rows":[["A","塗らない","塗らない"],["B","膜を塗る","塗らない"],["C","塗らない","膜を塗る"]],"materials":[{"title":"資料B：2時間の質量の減少量","headers":["条件","1株目 (g)","2株目 (g)"],"rows":[["A",8,10],["B",6,8],["C",2,4]]}],"questions":[{"prompt":"Aの質量減少量の平均は何g？","answer":"9","explanation":"(8＋10)÷2＝9g。"},{"prompt":"Bの平均からCの平均を引くと何g？","answer":"4","explanation":"Bは(6＋8)÷2＝7g、Cは(2＋4)÷2＝3g。7−3＝4g。"},{"prompt":"Cの平均の質量減少量は、Aの平均の何分のいくつ？（分数または小数で答える）","answer":"1/3","explanation":"Cの3gをAの9gで割る。3÷9＝1/3。"},{"prompt":"この結果から、この植物の葉では表と裏のどちらから水が多く失われると考えられますか。BとCの処理・平均値を使って説明し、結論をより確かにするための工夫を1つ述べましょう。","sample":"裏から多く失われると考える。Bは表に膜を塗ったので主に裏から水が失われ、平均7g。Cは裏に膜を塗ったので主に表から失われ、平均3gである。より確かにするには同じ条件で測る株数を増やして平均を比べる。この結果は調べた植物・条件についての結論であり、全植物に当てはまるとは限らない。","rubric":["裏と答え、BとCの膜を塗った面の違いを正しく示す","B平均7g、C平均3gを根拠に説明","株数を増やす、条件をさらに厳密にそろえるなど比較の信頼性を高める工夫を述べる"]}]},{"id":"strata","title":"地層の位置を2地点で比べる","domain":"地学・地層・標高","category":"earth","intro":"A地点とB地点で地面の下の地層を調べたという学習用の仮想資料です。資料Aに地面の標高、資料Bに地面から下向きに測った深さを示します。2地点の火山灰Xは同じ噴火のときに積もったものだと確認されているとします。標高＝地面の標高−深さとして考えます。層の厚さが堆積にかかった時間にそのまま比例するとは限りません。","materialTitle":"資料A：地面の標高","headers":["地点","地面の標高 (m)"],"rows":[["A",45],["B",51]],"materials":[{"title":"資料B：地層の深さ（地面から）","headers":["地層","Aの上端 (m)","Aの下端 (m)","Bの上端 (m)","Bの下端 (m)"],"rows":[["砂の層",0,6,0,11],["火山灰X",6,8,11,14],["泥の層",8,15,14,22]]}],"questions":[{"prompt":"B地点の火山灰Xの層の厚さは何m？","answer":"3","explanation":"資料Bの下端14mから上端11mを引く。14−11＝3m。"},{"prompt":"A地点の火山灰Xの上端の標高は何m？","answer":"39","explanation":"資料Aの45mから資料Bの深さ6mを引く。45−6＝39m。"},{"prompt":"火山灰Xの上端の標高は、B地点の方がA地点より何m高い？","answer":"1","explanation":"Bは51−11＝40m、Aは39m。40−39＝1m。"},{"prompt":"深さだけを見た児童が『Bの火山灰XはAより5m低い位置にある』と言いました。この考えが正しくない理由を資料A・Bの計算で説明しましょう。また、2地点の火山灰Xを対応させられる根拠を述べましょう。","sample":"深さはAが6m、Bが11mだが、地面の標高が異なるので深さだけでは比べられない。上端の標高はAが45−6＝39m、Bが51−11＝40mでBの方が1m高い。火山灰Xは同じ噴火で積もったと確認されているので、2地点の層の対応を考える手がかりになる。","rubric":["深さの基準となる地面の標高が異なることを説明","A39m・B40mを計算してBが1m高いと訂正","同じ噴火で積もった火山灰Xが地層の対応の手がかりになると説明"]}]},{"id":"spring-scale","title":"ばねの測定から未知の重さを調べる","domain":"物理・比例・測定の限界","category":"physics","intro":"資料Aは2種類のばねの元の長さと、決められた使用範囲内で比例関係を確認した最大のおもりの質量です。資料Bは同じ場所で静かにつるしたおもりの質量とばね全体の長さ（仮想測定値）です。指定した範囲では、ばねの伸び（全体の長さ−元の長さ）はおもりの質量に比例するとします。範囲外では比例するとは限りません。","materialTitle":"資料A：ばねの仕様（この問題での仮定）","headers":["ばね","元の長さ (cm)","比例を確認した最大質量 (g)"],"rows":[["A",10,150],["B",8,300]],"materials":[{"title":"資料B：測定値（ばね全体の長さ）","headers":["おもり (g)","Aの全体の長さ (cm)","Bの全体の長さ (cm)"],"rows":[[0,10,8],[50,12,9],[100,14,10],[150,16,11],[200,"範囲外",12],[300,"範囲外",14]]}],"questions":[{"prompt":"100gをつるしたばねAの伸びは何cm？","answer":"4","explanation":"資料Bの14cmから資料Aの10cmを引く。14−10＝4cm。"},{"prompt":"ばねBに未知の物体をつるすと、全体の長さが13cmでした。物体の質量は何g？","answer":"250","explanation":"伸びは13−8＝5cm。資料Bで50gあたり1cm伸びるので5×50＝250g。300gの範囲内。"},{"prompt":"同じ100gをつるすとき、Aの伸びはBの伸びの何倍？","answer":"2","explanation":"Aは14−10＝4cm、Bは10−8＝2cm。4÷2＝2倍。"},{"prompt":"200gほどの物体を測る場合、AとBのどちらのばねを選ぶのが適切ですか。感度（同じ質量をつるしたときの伸び）と、比例が確認された質量の範囲の両方を考え、資料を根拠に説明しましょう。","sample":"Bを選ぶ。Aは100gで4cm伸び、Bは2cmなので、同じ質量ならAの方が伸びが大きい。しかしAで比例が確認されているのは150gまでで、200gは範囲外。Bは300gまで確認されていて、200gで全体12cmと測定値もあるので、200gほどを測る条件に適している。","rubric":["Bを選ぶ","100gでAが4cm、Bが2cmなど、Aの方が伸びが大きいことを説明","Aは150gまで、Bは300gまでという範囲を根拠に200gにはBが適切と説明"]}]}]);
 cases.push({"id":"insect-survey","title":"校庭の昆虫観察を公平に比べる","domain":"生物・観察・割合・比較条件","category":"biology","intro":"校庭の2つの場所で花に来る昆虫を観察したという学習用の仮想資料です。各回、同じ広さの範囲を同じ人数・同じ観察方法で調べました。資料Cは訪れた回数で、同じ昆虫が再び訪れた場合も数えます。昆虫の個体数や種類の数とは異なります。","materialTitle":"資料A：観察場所","headers":["場所","周りの環境","観察範囲 (m²)"],"rows":[["A","花の多い場所",10],["B","草の多い場所",10]],"materials":[{"title":"資料B：観察した時間と天気","headers":["場所・回","時間 (分)","天気"],"rows":[["A・1",10,"晴れ"],["A・2",20,"晴れ"],["B・1",20,"くもり"],["B・2",20,"晴れ"]]},{"title":"資料C：花に来た昆虫を数えた結果","headers":["場所・回","訪れた回数 (回)"],"rows":[["A・1",12],["A・2",24],["B・1",12],["B・2",20]]}],"questions":[{"prompt":"Aで昆虫が訪れた回数は、2回の観察を合わせて何回？","answer":"36","explanation":"資料CのA・1とA・2を足す。12＋24＝36回。"},{"prompt":"Bの2回の観察を合わせると、観察時間10分あたり平均で何回訪れたことになる？","answer":"8","explanation":"資料Bでは20＋20＝40分、資料Cでは12＋20＝32回。32÷40×10＝8回。"},{"prompt":"晴れた回だけを集め、場所ごとに合計時間10分あたりの回数を求めます。AはBより10分あたり何回多い？","answer":"2","explanation":"Aは(12＋24)÷(10＋20)×10＝12回。晴れのB・2は20÷20×10＝10回。差は12−10＝2回。"},{"prompt":"『Aの方が花が多いから、昆虫の個体数は必ず多い』と言えるでしょうか。資料A〜Cを根拠に、分かったことと分からないことを分け、次の観察方法を提案しましょう。","sample":"必ず多いとは言えない。同じ10m²を観察したが、晴れた回を10分あたりに直すとAが12回、Bが10回で、この観察ではAの訪問回数が多い。訪問回数は同じ昆虫の再訪も含むので個体数ではない。花の多さ以外にも場所の違いがある。次は同じ時間帯・天気・観察時間をそろえて両方で何日も調べる。","rubric":["資料Aの同じ観察範囲と、晴れの回の10分あたりA12回・B10回を根拠にする","訪問回数と個体数を区別し、花の多さだけが原因とは断定しない","天気・時間帯・観察時間をそろえて反復するなど、公平な調査を提案する"]}]},
 {"id":"school-shade-plan","title":"校庭の地面の温度を下げる計画","domain":"数理・環境・熱・条件の比較","category":"environment","intro":"学校の校庭の一部を整備する計画です。資料AとBは、同じ晴れた日の同じ時刻に、同じ方法で測った地面の表面温度という仮想データです。資料Cは計算用の仮想見積もりです。ここでは整備した40m²全体で資料と同じ表面温度になると仮定し、予算20万円以内、表面温度38℃以下、整備面積30m²以上という3条件で案を選びます。表面温度は気温や熱中症の危険度そのものではありません。","materialTitle":"資料A：日なたの地面の表面温度","headers":["地面","表面温度 (℃)"],"rows":[["アスファルト",50],["芝生",34],["舗装ブロック",43]],"materials":[{"title":"資料B：アスファルトの日なたと日陰","headers":["条件","表面温度 (℃)"],"rows":[["日なた",50],["日陰",37]]},{"title":"資料C：整備の案（すべて40m²）","headers":["案","整備方法","1m²あたりの費用 (円)","面積 (m²)"],"rows":[["A","芝生にする（日なた）",6000,40],["B","アスファルトに日陰を作る",4500,40],["C","舗装ブロックにする（日なた）",3000,40]]}],"questions":[{"prompt":"資料Aの芝生の表面温度は、アスファルトより何℃低い？","answer":"16","explanation":"50−34＝16℃。"},{"prompt":"資料Bでアスファルトの日陰は、日なたより何℃低い？","answer":"13","explanation":"50−37＝13℃。"},{"prompt":"案Bの整備費用は何円？","answer":"180000","explanation":"資料Cの4500×40＝180000円（18万円）。"},{"prompt":"3つの条件をすべて満たす案はどれですか。資料A・B・Cから各案の費用と表面温度を比べて理由を説明し、実際の整備前に確かめたいことを1つ述べましょう。","sample":"案B。Aは34℃で条件を満たすが6000×40＝24万円で予算を超える。Bは37℃で18万円、40m²なので全条件を満たす。Cは12万円で40m²だが43℃で温度条件を満たさない。実際には日陰の位置や面積が時刻で変わるので、別の時刻や日でも表面温度・日陰の範囲を調べたい。表面温度だけで安全とは判断できない。","rubric":["案Bの37℃・18万円・40m²を示し、3条件を満たすと説明","Aは24万円で予算超過、Cは43℃で温度条件を外れることを資料から説明","時刻や日による日陰・表面温度の変化、気温など実際に追加確認する条件を述べる"]}]});
 cases.push(...[
 {
  "id": "pulley-work",
  "title": "かっ車の仕組みと仕事の量を比べる",
  "domain": "物理・力と距離・条件選択",
  "category": "physics",
  "intro": "重さ12Nの同じ荷物を0.5m持ち上げる3つの装置を考えます。表は学習用の仮想測定値です。荷物はゆっくり一定の速さで上げ、引く力も一定とします。この問題では、ひもを引く仕事の量(J)＝引く力(N)×引いた長さ(m)です。N（ニュートン）は力の単位です。資料Cの2条件を同時に満たす装置を選びます。",
  "materialTitle": "資料A：装置とひもを引く力",
  "headers": [
   "装置",
   "仕組み",
   "引く力 (N)"
  ],
  "rows": [
   [
    "A",
    "固定したかっ車1個",
    12
   ],
   [
    "B",
    "動くかっ車を含む装置",
    6.5
   ],
   [
    "C",
    "4本のひもで支える装置",
    3.5
   ]
  ],
  "materials": [
   {
    "title": "資料B：同じ高さまで持ち上げたときの距離",
    "headers": [
     "装置",
     "荷物の上昇 (m)",
     "引いたひもの長さ (m)"
    ],
    "rows": [
     [
      "A",
      0.5,
      0.5
     ],
     [
      "B",
      0.5,
      1
     ],
     [
      "C",
      0.5,
      2
     ]
    ]
   },
   {
    "title": "資料C：装置を選ぶ条件",
    "headers": [
     "項目",
     "上限",
     "単位"
    ],
    "rows": [
     [
      "ひもを引く力",
      7,
      "N"
     ],
     [
      "引くひもの長さ",
      1.2,
      "m"
     ]
    ]
   }
  ],
  "questions": [
   {
    "prompt": "装置Bのひもを引く力は、装置Aより何N小さいですか。",
    "answer": "5.5",
    "explanation": "資料Aより12−6.5＝5.5N。"
   },
   {
    "prompt": "装置Cは、装置Bの何倍の長さのひもを引きますか。",
    "answer": "2",
    "explanation": "資料Bより2÷1＝2倍。"
   },
   {
    "prompt": "装置Bでひもを引く仕事の量は何Jですか。",
    "answer": "6.5",
    "explanation": "資料A・Bより6.5N×1m＝6.5J。"
   },
   {
    "prompt": "資料Cの2条件を満たす装置を選び、A・B・Cの力とひもの長さを比べて理由を説明しましょう。また、引く力が小さくても仕事の量が同じ割合で小さくなるとは限らない理由を説明しましょう。",
    "sample": "Bを選ぶ。Bは6.5N、1mで両方の上限以内。Aは12Nで力の上限を超え、Cは3.5Nだが2mで長さの上限を超える。Bの仕事は6.5J、Cは3.5×2＝7Jで、Cの力は小さいが長く引く必要があるので仕事はBより大きい。",
    "rubric": [
     "Bの6.5N・1mを示し、7N・1.2m以下の両条件を満たすと説明",
     "Aは力、Cはひもの長さの条件を外れることを数値で示す",
     "Bの6.5JとCの7Jなどを比較し、仕事には力と距離の両方が関係すると説明"
    ]
   }
  ]
 },
 {
  "id": "gas-yield",
  "title": "発生する気体の量と実験条件",
  "domain": "化学・反応する量・反復測定",
  "category": "chemistry",
  "intro": "物質Xと液体Yが反応して気体が発生する様子を、仮想データで考えます。すべて同じ温度と圧力で気体の体積を測り、反応が終わるまで待ちました。資料AはYを40mLにそろえた実験、資料BはXを4gにそろえた実験です。資料Cは同じ条件を3回ずつ繰り返した結果です。実在する薬品や実験手順を示すものではありません。",
  "materialTitle": "資料A：Yが40mLのときの気体の体積",
  "headers": [
   "Xの質量 (g)",
   "気体の体積 (mL)"
  ],
  "rows": [
   [
    1,
    30
   ],
   [
    2,
    60
   ],
   [
    3,
    90
   ],
   [
    4,
    90
   ]
  ],
  "materials": [
   {
    "title": "資料B：Xが4gのときの気体の体積",
    "headers": [
     "Yの体積 (mL)",
     "気体の体積 (mL)"
    ],
    "rows": [
     [
      20,
      45
     ],
     [
      40,
      90
     ],
     [
      60,
      120
     ],
     [
      80,
      120
     ]
    ]
   },
   {
    "title": "資料C：Yが60mLのときの反復測定",
    "headers": [
     "Xの質量 (g)",
     "1回目 (mL)",
     "2回目 (mL)",
     "3回目 (mL)"
    ],
    "rows": [
     [
      2,
      59,
      60,
      61
     ],
     [
      4,
      119,
      120,
      121
     ]
    ]
   }
  ],
  "questions": [
   {
    "prompt": "資料AでXを2g使ったとき、発生した気体は何mLですか。",
    "answer": "60",
    "explanation": "資料Aの2gの行より60mL。"
   },
   {
    "prompt": "資料BでYを40mLから60mLに増やすと、発生した気体は何mL増えましたか。",
    "answer": "30",
    "explanation": "120−90＝30mL。Xはどちらも4g。"
   },
   {
    "prompt": "資料CでXが4gのとき、3回の気体の体積の平均は何mLですか。",
    "answer": "120",
    "explanation": "(119＋120＋121)÷3＝120mL。"
   },
   {
    "prompt": "資料AではXを3gから4gに増やしても気体の量が変わりませんでした。『Xを4gに増やしても、どんな条件でも気体は増えない』と言えるでしょうか。資料A・B・Cを根拠に説明し、さらに確かめる実験の条件を提案しましょう。",
    "sample": "言えない。資料AではY40mLでX3g・4gのどちらも90mLだが、資料BではX4gのままYを60mLにすると120mLになる。資料CのX4g・Y60mLの平均も120mLである。Yの量が反応を制限していた可能性がある。X3gと4gでYを60mLにそろえ、温度や圧力、測定方法を同じにして複数回比較したい。",
    "rubric": [
     "資料Aの90mLと資料Bの120mLを示し、Yの量も関係すると説明",
     "資料Cの平均120mLを根拠にし、測定範囲を超えて断定しない",
     "X3gと4gでYなど他条件をそろえ、反復する比較を具体的に提案"
    ]
   }
  ]
 },
 {
  "id": "pollination-fruit",
  "title": "花粉と実のでき方を調べる",
  "domain": "生物・受粉・割合・対照実験",
  "category": "biology",
  "intro": "同じ種類の植物の花を、各グループ20個ずつ調べたという仮想観察です。BとCでは同じ材質の袋を使い、花粉をつける操作以外の条件をそろえました。もともと付いていた花粉の影響を完全に除けたかは未確認です。実ができた花の割合を比べます。資料Cでは、できた実の一部から種子の数を調べました。",
  "materialTitle": "資料A：花を調べる条件",
  "headers": [
   "組",
   "袋",
   "花粉をつける操作",
   "花の数"
  ],
  "rows": [
   [
    "A",
    "なし",
    "自然の状態",
    20
   ],
   [
    "B",
    "あり",
    "しない",
    20
   ],
   [
    "C",
    "あり",
    "する",
    20
   ]
  ],
  "materials": [
   {
    "title": "資料B：実ができた花の数",
    "headers": [
     "組",
     "実ができた花の数"
    ],
    "rows": [
     [
      "A",
      16
     ],
     [
      "B",
      2
     ],
     [
      "C",
      15
     ]
    ]
   },
   {
    "title": "資料C：実の中の種子の数（調べた実のみ）",
    "headers": [
     "組",
     "実1",
     "実2",
     "実3"
    ],
    "rows": [
     [
      "A",
      6,
      8,
      7
     ],
     [
      "B",
      2,
      1,
      "—（実なし）"
     ],
     [
      "C",
      6,
      7,
      8
     ]
    ]
   }
  ],
  "questions": [
   {
    "prompt": "組Aで実ができた花は、調べた花全体の何%ですか。",
    "answer": "80",
    "explanation": "資料A・Bより16÷20×100＝80%。"
   },
   {
    "prompt": "組Cの実ができた割合は、組Bより何パーセントポイント高いですか。",
    "answer": "65",
    "explanation": "Cは15÷20×100＝75%、Bは2÷20×100＝10%。差は75−10＝65ポイント。"
   },
   {
    "prompt": "資料Cで組Cの調べた3つの実に入っていた種子は、1つの実あたり平均何個ですか。",
    "answer": "7",
    "explanation": "(6＋7＋8)÷3＝7個。調べた3つの実についての平均。"
   },
   {
    "prompt": "花粉をつける操作が実のでき方に関係するか調べるには、どの組を比較するとよいですか。資料A・Bから理由を述べましょう。また、この結果だけで自然の状態で花粉を運んだのが昆虫か風かを決められるか説明しましょう。",
    "sample": "BとCを比べる。どちらも袋があり20個の花を使い、花粉をつける操作だけが違う。Bは2個（10%）、Cは15個（75%）の花に実ができたので、この条件では花粉をつける操作が実のでき方に関係すると考えられる。Aは袋がなく、昆虫と風のどちらで花粉が運ばれたかは調べていないため決められない。",
    "rubric": [
     "BとCを選び、花粉をつける操作以外の条件をそろえたと説明",
     "Bの2/20（10%）とCの15/20（75%）を比較して結論を述べる",
     "昆虫と風の影響を分けて調べていないため、運んだ方法を断定できないと述べる"
    ]
   }
  ]
 },
 {
  "id": "river-rain-lag",
  "title": "雨がやんだ後の川の水位を読み取る",
  "domain": "地学・気象・時系列・観測の限界",
  "category": "earth",
  "intro": "同じ川の上流にあるA地点と下流にあるB地点で、雨と水位を1時間ごとに観測したという仮想資料です。資料Aの雨量はその時刻までの1時間に降った量です。水位はそれぞれの観測地点の目盛りを読んだ値で、地点間の目盛りの基準は同じではありません。これは実際の河川の安全判断や避難基準には使用できない学習用データです。",
  "materialTitle": "資料A：1時間ごとの雨量（仮想）",
  "headers": [
   "時刻",
   "直前1時間の雨量 (mm)"
  ],
  "rows": [
   [
    "9時",
    0
   ],
   [
    "10時",
    8
   ],
   [
    "11時",
    20
   ],
   [
    "12時",
    4
   ],
   [
    "13時",
    0
   ],
   [
    "14時",
    0
   ]
  ],
  "materials": [
   {
    "title": "資料B：上流A地点の水位",
    "headers": [
     "時刻",
     "水位 (cm)"
    ],
    "rows": [
     [
      "9時",
      40
     ],
     [
      "10時",
      44
     ],
     [
      "11時",
      60
     ],
     [
      "12時",
      74
     ],
     [
      "13時",
      66
     ],
     [
      "14時",
      52
     ]
    ]
   },
   {
    "title": "資料C：下流B地点の水位",
    "headers": [
     "時刻",
     "水位 (cm)"
    ],
    "rows": [
     [
      "9時",
      50
     ],
     [
      "10時",
      52
     ],
     [
      "11時",
      55
     ],
     [
      "12時",
      65
     ],
     [
      "13時",
      80
     ],
     [
      "14時",
      72
     ]
    ]
   }
  ],
  "questions": [
   {
    "prompt": "9時の観測から12時の観測までの3時間に降った雨は合計何mmですか。",
    "answer": "32",
    "explanation": "資料Aの10・11・12時の行がその3時間の雨量。8＋20＋4＝32mm。"
   },
   {
    "prompt": "A地点の観測した水位が最も高かった時、水位は9時より何cm上がっていましたか。",
    "answer": "34",
    "explanation": "資料Bで観測した最大値は12時の74cm。74−40＝34cm。"
   },
   {
    "prompt": "B地点で観測した水位が最も高かった時刻は、A地点で観測した水位が最も高かった時刻より何時間後ですか。",
    "answer": "1",
    "explanation": "資料Bの最大値は12時、資料Cの最大値は13時。差は1時間。"
   },
   {
    "prompt": "『雨がやめば川の水位はすぐに下がる』という説明は、この資料に合っていますか。雨量とA・B地点の観測値を使い、分かることと、観測だけでは分からないことを述べましょう。",
    "sample": "合っていない。12時から13時までの雨量は0mmだが、Bは12時65cmから13時80cmへ上昇した。観測した最大水位もAは12時、Bは13時で異なる。雨がやんだ後も水位が上がる場合があることは分かるが、1時間ごとの観測では正確な最高水位の時刻や水が移動した速さ、上昇の原因を確定できない。",
    "rubric": [
     "12〜13時の雨量0mmとBの65cmから80cmへの上昇を示す",
     "観測した最大値の時刻がA12時・B13時と異なることを説明",
     "観測間隔や未調査の条件に触れ、正確なピーク時刻・移動速度などを断定しない"
    ]
   }
  ]
 },
 {
  "id": "lunch-waste",
  "title": "給食の食べ残しを減らす計画を評価する",
  "domain": "数理・環境・単位量・公平な比較",
  "category": "environment",
  "intro": "学校で、希望する量を最初に相談して盛り付ける試みを行ったという仮想資料です。試み前後で同じ種類の献立PとQを1日ずつ選び、資料Bは配膳を受けた人数、資料Cは食後に集めた食べ残しの重さを示します。おかわり、体調、食材の好み、実際に食べた量はこの資料では調べていません。無理に食べさせたり、食べ残しで人を評価したりするための調査ではありません。",
  "materialTitle": "資料A：調査した日と献立・取り組み",
  "headers": [
   "日",
   "献立",
   "盛り付けの方法"
  ],
  "rows": [
   [
    "1日目",
    "P",
    "試み前"
   ],
   [
    "2日目",
    "Q",
    "試み前"
   ],
   [
    "3日目",
    "P",
    "希望量を相談"
   ],
   [
    "4日目",
    "Q",
    "希望量を相談"
   ]
  ],
  "materials": [
   {
    "title": "資料B：配膳を受けた人数",
    "headers": [
     "日",
     "人数 (人)"
    ],
    "rows": [
     [
      "1日目",
      200
     ],
     [
      "2日目",
      100
     ],
     [
      "3日目",
      150
     ],
     [
      "4日目",
      150
     ]
    ]
   },
   {
    "title": "資料C：食後の食べ残しの重さ",
    "headers": [
     "日",
     "食べ残し (kg)"
    ],
    "rows": [
     [
      "1日目",
      10
     ],
     [
      "2日目",
      8
     ],
     [
      "3日目",
      4.5
     ],
     [
      "4日目",
      4.5
     ]
    ]
   }
  ],
  "questions": [
   {
    "prompt": "1日目の食べ残しは、配膳を受けた1人あたり何gですか。",
    "answer": "50",
    "explanation": "10kg＝10000g。10000÷200＝50g。"
   },
   {
    "prompt": "試み前の2日間を合わせて、配膳を受けた延べ1人あたりの食べ残しは何gですか。",
    "answer": "60",
    "explanation": "(10＋8)kg＝18000g。延べ200＋100＝300人。18000÷300＝60g。"
   },
   {
    "prompt": "希望量を相談した2日間を合わせて、延べ1人あたりの食べ残しは何gですか。",
    "answer": "30",
    "explanation": "(4.5＋4.5)kg＝9000g。延べ150＋150＝300人。9000÷300＝30g。"
   },
   {
    "prompt": "この試みで食べ残しが減ったと判断するには、同じ献立で1人あたりの食べ残しをどう比べるとよいでしょうか。資料A〜Cを使って説明し、試みの効果をより確かにするための調査方法を提案しましょう。",
    "sample": "献立Pは1日目50gから3日目30g、Qは2日目80gから4日目30gへ減った。人数が異なるので総量だけでなく1人あたりにそろえる。この4日間では両献立で減ったが、献立ごとの観察は各1回であり、試みだけが原因とは断定できない。同じ献立を複数回、人数や盛り付け量なども記録して比較する。",
    "rubric": [
     "献立Pの50gと30g、献立Qの80gと30gを正しく比較",
     "人数の違いを考慮して1人あたりで比べ、この観察では減ったと説明",
     "同じ献立で反復し、盛り付け量なども確認する調査を提案"
    ]
   }
  ]
 }
]);
 const scienceGroups=[{"id":"physics","label":"物理・電気・力","ids":["lever","cooling","electric","pendulum","electromagnet","buoyancy","spring-scale","pulley-work"]},{"id":"chemistry","label":"化学・物質","ids":["solubility","water-filter","crystal-recovery","gas-yield"]},{"id":"biology","label":"生物・植物","ids":["plant","germination","transpiration","insect-survey","pollination-fruit"]},{"id":"earth","label":"地学・気象","ids":["shadow","sediment","dew-point","strata","river-rain-lag"]},{"id":"environment","label":"数理・環境","ids":["rain","solar-plan","school-shade-plan","lunch-waste"]}];
 function scienceCategory(id){return scienceGroups.find(g=>g.ids.includes(id))?.id||null}
 function scienceCases(filter="all"){if(filter==="all")return [...cases];if(filter==="multi")return cases.filter(c=>c.materials?.length>0);return cases.filter(c=>scienceCategory(c.id)===filter)}
 function scienceFilters(){return [{id:"all",label:"すべて"},...scienceGroups.map(({id,label})=>({id,label})),{id:"multi",label:"複数資料"}].map(g=>({...g,count:scienceCases(g.id).length}))}
 return {scienceCategory,scienceCases,scienceFilters,techniques,examTopics,levels,question,emptyDrawing,setLength,toggleMark,checkDrawing,drawingGeometry,parseAnswer,correct,cases};
});
