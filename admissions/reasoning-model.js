(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.MathReasoning=factory()})(globalThis,function modelFactory(){
const checkKinds=["ten","reverse","ratio","sumdiff","divisor","lcm","sequence","cycle","pair","union","order","path"];
const compoundKinds=["overlap","group","repeat","via","remainder","budget"];
const groups=["数・計算","割合・逆算","整数","規則","場合の数","条件推理"];
const topics=[["order","順番カード"],["pair","組合せ"],["classify","2条件の分類"],["path","経路"]];
const seq=n=>Array.from({length:n},(_,i)=>i),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),sum=a=>a.reduce((x,y)=>x+y,0);
const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)};
function question(kind,s){if(!Number.isInteger(s)||s<0||s>=1000)throw RangeError("seed");let a=2+s%5,b=3+Math.floor(s/5)%5,n=30+s%71,k=1+Math.floor(s/7)%3,answer,prompt,visual,steps,route,values;
const set=(p,v,ans,st,r,vs)=>{prompt=p;visual=v;answer=ans;steps=st;route=r;values=vs};
switch(kind){
case "ten":set(`10の枠に${a}個あります。あと何個？`,["●".repeat(a)+"□".repeat(10-a)],10-a,`10−${a}`,"make-ten",{a});break;
case "reverse":set(`ある数に${b}を足すと${n}。もとの数は？`,[`□ ＋ ${b} ＝ ${n}`],n-b,`${n}−${b}`,"unknown",{b,n});break;
case "ratio":set(`${(a+b)*k}cmを${a}：${b}に分ける。Aの長さは何cm？`,["A "+ "■".repeat(a),"B "+"■".repeat(b)],a*k,`全体÷${a+b}×${a}`,"ratio",{a,b,k});break;
case "sumdiff":set(`2人で${2*n+b}枚。AはBより${b}枚多い。Bは何枚？`,[`A：同じ部分＋${b}枚`,`B：同じ部分`],n,`(${2*n+b}−${b})÷2`,"sumdiff",{n,b});break;
case "divisor":{const x=2**a*3;set(`${x}の正の約数は何個？`,[`${x}＝2の${a}乗×3`],(a+1)*2,`2の指数${a+1}通り、3の指数2通りをかける。`,"divisors",{x});break}
case "lcm":set(`${a}と${b+5}の最小公倍数は？`,[`${a}, ${2*a}, ${3*a}…`,`${b+5}, ${2*(b+5)}, ${3*(b+5)}…`],lcm(a,b+5),"両方の倍数で最小の数を探す。","common",{a,b:b+5});break;
case "sequence":set(`${a}、${a+b}、${a+2*b}… と同じ数ずつ増える数列の第${k+5}項は？`,[`1 → 2 → 3 → ${k+5}`,`${a} → ${a+b} → ${a+2*b} → □`],a+(k+4)*b,`${a}＋${k+4}×${b}`,"sequence",{a,b,k});break;
case "cycle":set(`1〜${a}を順に繰り返す。${n}番目は何番？`,[seq(a).map(i=>i+1).join(" → ")],(n-1)%a+1,`(${n}−1)を${a}で割った余りに1を足す。`,"remainders",{a,n});break;
case "pair":set(`上着${a}種類、ズボン${b}種類を1つずつ選ぶ。何通り？`,[`${a}種類 × ${b}種類`],a*b,`${a}×${b}`,"cases",{a,b});break;
case "union":set(`Aの条件を満たす人は${n}人、Bは${n+b}人、両方は${a}人。少なくとも一方を満たす人は？`,[`A全体 ${n} ｜重なり ${a} ｜B全体 ${n+b}`],2*n+b-a,`${n}＋${n+b}−${a}`,"venn",{a,b,n});break;
case "order":set(`Aより前に${a}人、AとBの間に${b}人、Bより後に${k}人。AはBより前。全員は何人？`,[`${a}人 → A → ${b}人 → B → ${k}人`],a+b+k+2,`${a}＋1＋${b}＋1＋${k}`,"ordering",{a,b,k});break;
case "path":set(`右へ${a}回、上へ${k+1}回進む最短経路は何通り？`,[`${a}回 →　${k+1}回 ↑`],choose(a+k+1,a),"移動全体の中で右へ進む位置を選ぶ。","lattice-path",{a,k});break;
case "overlap":{b=a+1+k;set(`1から${n}までの整数で${a}または${b}の倍数は何個？`,[`${a}の倍数 ｜共通｜ ${b}の倍数`],Math.floor(n/a)+Math.floor(n/b)-Math.floor(n/lcm(a,b)),`各倍数の個数を足し、最小公倍数${lcm(a,b)}の倍数の個数を1回引く。`,"multiple-count",{a,b,n});break}
case "group":{const g=5+s%20,pos=1+s%g,t=(g-1)*g/2+pos;set(`第1群は1個、第2群は2個…と増えます。全体の${t}番目は、その群の中で何番目？`,["● ｜ ●● ｜ ●●● ｜ …"],pos,`第${g-1}群まで${(g-1)*g/2}個。${t}から引く。`,"grouped-sequence",{t});break}
case "repeat":{const pattern="○".repeat(a)+"△".repeat(b)+"□".repeat(k),len=pattern.length;set(`${pattern} の順を繰り返します。最初の${n}個に△は何個？`,[pattern],Math.floor(n/len)*b+Math.max(0,Math.min(b,n%len-a)),`1周期${len}個。完全な周期と余りに含まれる△を足す。`,"remainders",{pattern,n});break}
case "via":{const w=a+2,h=k+2,x=1+s%(w-1),y=1+s%(h-1);set(`(0,0)から(${w},${h})へ右・上だけで進む。(${x},${y})を必ず通る最短経路は？`,[`始 (0,0) → 経由 (${x},${y}) → 終 (${w},${h})`],choose(x+y,x)*choose(w-x+h-y,w-x),"経由点までの経路数と、経由点から終点までの経路数をかける。","lattice-path",{w,h,x,y});break}
case "remainder":{a=3+s%4;b=a+1+k;k=1+s%(a-1);set(`1から${n}までで${a}で割っても${b}で割っても余り${k}となる数は何個？`,[`${a}で割る→余り${k}`,`${b}で割る→余り${k}`],1+Math.floor((n-k)/lcm(a,b)),`${k}から最小公倍数${lcm(a,b)}ずつ増える数を数える。`,"remainders",{a,b,k,n});break}
case "budget":{const A=[20+a,35+a,50+a],B=[30+b,40+b,55+b,70+b],limit=65+s%51;set(`A・Bから1つずつ選び、合計${limit}円以下になる組合せは何通り？`,["A（円）："+A.join("・"),"B（円）："+B.join("・")],sum(A.map(x=>B.filter(y=>x+y<=limit).length)),"Aの価格ごとに選べるBを数えて足す。","cases",{A,B,limit});break}
default:throw RangeError("kind")}
return {id:"NRX-"+kind+"-"+s,kind,seed:s,prompt,visual,answer,unit:({"ten":"個","reverse":"","ratio":"cm","sumdiff":"枚","divisor":"個","lcm":"","sequence":"","cycle":"番","pair":"通り","union":"人","order":"人","path":"通り","overlap":"個","group":"番目","repeat":"個","via":"通り","remainder":"個","budget":"通り"})[kind],steps,route,values,group:checkKinds.includes(kind)?groups[Math.floor(checkKinds.indexOf(kind)/2)]:"複合問題"}}
function check(form){if(!["A","B"].includes(form))throw RangeError("form");return checkKinds.map((k,i)=>question(k,i+(form==="B"?111:10)))}
function compound(seed){return compoundKinds.map(k=>question(k,seed))}
function grade(q,raw){const x=String(raw??"").trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-0xff10));return !x?"blank":!/^\d+$/.test(x)?"invalid":Number(x)===q.answer?"correct":"incorrect"}
function lab(topic,s){if(!Number.isInteger(s)||s<0||s>=1000||!topics.some(x=>x[0]===topic))throw RangeError("lab");const cards=["A","B","C","D"],perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(t=>[x,...t])),p=perm(cards)[s%24];if(topic==="order")return {topic,title:"4枚を条件どおりに並べよう",rules:[p[3]+"は最後",p[1]+"は"+p[0]+"のすぐ後",p[0]+"は"+p[2]+"より前"],items:cards,solution:p,route:"ordering"};
if(topic==="pair"){const items=["A1","A2","A3"].flatMap(a=>["B1","B2","B3"].map(b=>a+"・"+b)),pairs=items.flatMap((x,i)=>items.slice(i+1).map(y=>[x,y])),bad=pairs[s%pairs.length];return {topic,title:"許された組合せをすべて選ぼう",rules:["AとBから1つずつ",bad.join(" と ")+" は禁止"],items,solution:items.filter(x=>!bad.includes(x)),route:"cases"}}
if(topic==="classify"){const shapes=["○","△","□"],target=shapes[s%3],items=seq(8).map(i=>({shape:shapes[(s+i)%3],n:i+1+s%5})),parity=s%2;return {topic,title:"2つの条件でカードを分類しよう",rules:["条件A：形が"+target,"条件B："+(parity?"奇数":"偶数")],items,solution:items.map(x=>{const a=x.shape===target,b=x.n%2===parity;return a&&b?2:a?0:b?1:3}),route:"venn"}}
const configs=[3,4].flatMap(w=>[3,4].flatMap(h=>seq(w-1).flatMap(x=>seq(h-1).map(y=>({w,h,blocked:[x+1,y+1]}))))),{w,h,blocked}=configs[s%configs.length];return {topic,title:"禁止点を通らずゴールへ進もう",rules:[`右・上だけ。右${w}回・上${h}回`,`禁止点 (${blocked.join(",")})`],w,h,blocked,route:"lattice-path"}}
function pathState(l,moves){let x=0,y=0,valid=true;const visited=["0,0"];for(const m of moves){if(m==="R")x++;else if(m==="U")y++;else valid=false;if(x>l.w||y>l.h||x===l.blocked[0]&&y===l.blocked[1])valid=false;visited.push(x+","+y)}return {x,y,valid,visited,complete:valid&&x===l.w&&y===l.h}}
function labCorrect(l,arr){if(l.topic==="path")return pathState(l,arr).complete;if(l.topic==="pair")return arr.length===l.solution.length&&new Set(arr).size===l.solution.length&&arr.every(x=>l.solution.includes(x));return arr.length===l.solution.length&&l.solution.every((x,i)=>x===arr[i])}
const science=[
["ramp","斜面の仕事","同じ荷物を高さ1mに引き上げる理想化した仮想資料。仕事(J)＝力(N)×距離(m)。",[["斜面","長さ(m)","力(N)"],["A",2,30],["B",3,20],["C",4,15]],[["場所","使用可能な長さ(m)"],["1",3],["2",5]],[["Aの仕事は何J？",60,"2×30＝60"],["AとBの力の差は何N？",10,"30−20＝10"],["場所1で使える最も小さい力は何N？",20,"長さ3m以内はAとB。Bは20N。"]],"場所2でCを選ぶ理由と実物で確かめる条件を説明。","Cは4mで5m以内、15Nと最小。実物では摩擦などの条件をそろえる。",["距離条件","最小の力","摩擦・測定条件"]],
["dissolve","溶解と回収","架空物質P。水の蒸発・回収時の損失はないと仮定。",[["水温(℃)","水100gに溶ける最大量(g)"],[20,18],[40,30],[60,48]],[["試料","水(g)","P(g)"],["X",200,80],["Y",100,40]],[["40℃でXに最大何g溶ける？",60,"30×2＝60"],["60℃で全量溶けたYを20℃に冷やすと何g出る？",22,"40−18＝22"],["60℃で全量溶けたXを20℃に冷やすと何g出る？",44,"80−18×2＝44"]],"回収量を確かめる条件と測るものを説明。","水の量と物質をそろえ、20℃まで冷やして分離・乾燥した物質の重さを測る。",["水量・物質","温度","回収物の重さ"]],
["seed","発芽と成長","同種の種子を同じ温度・水分で育てた仮想記録。",[["条件","種子数","発芽数"],["明",40,32],["暗",50,35]],[["条件","5日目平均(cm)","10日目平均(cm)"],["明",3,8],["暗",4,6]],[["明条件の発芽率は何％？",80,"32÷40×100"],["暗条件の発芽率は何％？",70,"35÷50×100"],["明条件で5日間の伸びは何cm？",5,"8−3"]],"個数だけで比べられない理由と改善案。","種子数が違うので率80％と70％で比べる。同数の種子で繰り返す。",["母数の違い","率の比較","条件統一・反復"]],
["shadow","影の観測","同じ高さの棒の仮想観測値。影の長さだけでは方角は判断できない。",[["時刻","影(cm)"],["9時",120],["10時",90],["11時",70],["12時",60],["13時",65]],[["時刻","天気"],["9〜12時","晴"],["13時","薄曇り"]],[["9時から12時までに何cm短くなった？",60,"120−60"],["9時は12時の何倍？",2,"120÷60"],["10時から11時に何cm短くなった？",20,"90−70"]],"12時が一日で最短と断定できない理由と追加観測。","時刻の間や他の時間が未観測。細かい間隔で測り天気も記録する。",["観測範囲","測定間隔","条件記録"]],
["water","雨水の利用計画","容量100L、月曜朝の流入前30L。朝流入し上限を超える分はあふれ、午後に使用する仮想計画。",[["日","流入(L)","使用(L)"],["月",40,20],["火",60,30],["水",20,25]],[["追加用途","使用(L)"],["花壇A",10],["花壇B",20],["清掃",15]],[["月曜の使用後の残量は何L？",50,"30＋40−20"],["追加使用しない火曜朝は何Lあふれる？",10,"50＋60−100"],["追加使用しない水曜の使用後は何L？",65,"火曜100−30、水曜70＋20−25"]],"月曜午後の通常使用後、火曜朝の流入前に追加用途を1つ選び、火曜朝にあふれない理由を説明。","花壇Aに10L追加で使うと残り40L。火曜朝は40＋60＝100Lであふれない。ほかの用途も合計100L以下なら可。",["10L以上","用途と量","100L以下の計算"]],
["energy","教室の電力量","同じ明るさの照明の仮想資料。電力量(Wh)＝電力(W)×時間(h)×台数。",[["照明","1台(W)","台数"],["旧",40,8],["新",15,8]],[["日","時間(h)"],["月",5],["火",4],["水",6]],[["旧照明の月曜の電力量は何Wh？",1600,"40×8×5"],["新照明の月曜の電力量は何Wh？",600,"15×8×5"],["3日で交換により何Wh減る？",3000,"(40−15)×8×15"]],"交換せずに減らす方法と比較条件を説明。","不要な照明を消し使用時間や台数を減らす。必要な明るさや利用条件をそろえる。",["時間・台数","式との関係","必要な明るさ・条件"]]
].map(([id,title,intro,t1,t2,nums,prompt,sample,rubric])=>({id,title,intro,tables:[t1,t2],questions:nums.map(([prompt,answer,steps],i)=>({id:"NRX-S-"+id+"-"+(i+1),prompt,answer,unit:({"ramp":["J","N","N"],"dissolve":["g","g","g"],"seed":["％","％","cm"],"shadow":["cm","倍","cm"],"water":["L","L","L"],"energy":["Wh","Wh","Wh"]})[id][i],steps,visual:[],route:"unit-rate"})),written:{id:"NRX-S-"+id+"-4",prompt,sample,rubric}}));
function checkStudy(q){
 const v=q.values,a=q.answer;let hints,steps,check;
 switch(q.kind){
 case "ten":hints=["10の枠の空きを数えよう。","10から入っている数を引こう。"];steps=[`10−${v.a}＝${a}個。`];check=`入っている${v.a}個と空き${a}個を合わせると、${v.a}＋${a}＝10個。`;break;
 case "reverse":hints=["結果と足した数を確認しよう。","結果から足した数を引こう。"];steps=[`${v.n}−${v.b}＝${a}。`];check=`求めた数に足した数を戻すと、${a}＋${v.b}＝${v.n}。`;break;
 case "ratio":{const total=(v.a+v.b)*v.k;hints=["比の合計は何つ分になるかな？","1つ分の長さにAの比の数をかけよう。"];steps=[`${total}÷(${v.a}＋${v.b})＝${v.k}cm（1つ分）。`,`${v.k}×${v.a}＝${a}cm（A）。`];check=`Bは${v.k*v.b}cm。${a}＋${v.k*v.b}＝${total}cm。`;break}
 case "sumdiff":hints=["同じ部分と余分な部分を分けよう。","合計から差を引いて2等分する。"];steps=[`${2*v.n+v.b}−${v.b}＝${2*v.n}枚。`,`${2*v.n}÷2＝${a}枚（B）。`];check=`Aは${a+v.b}枚。${a+v.b}＋${a}＝${2*v.n+v.b}枚。`;break;
 case "divisor":{let e=0,x=v.x;while(x%2===0){e++;x/=2}hints=["素因数分解の指数に注目。","それぞれ0乗から選ぶ指数の個数をかける。"];steps=[`${v.x}＝2の${e}乗×3。指数の選び方は${e+1}通りと2通り。`,`${e+1}×2＝${a}個。`];const divisors=Array.from({length:v.x},(_,i)=>i+1).filter(d=>v.x%d===0);check=`正の約数：${divisors.join("、")}（${divisors.length}個）。`;break}
 case "lcm":{const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(v.a,v.b);hints=["2つの数の倍数を順に並べよう。","初めて共通する正の数を探す。"];steps=[`最大公約数は${g}。`,`${v.a}×${v.b}÷${g}＝${a}。`];check=`${a}は${v.a}の${a/v.a}倍、${v.b}の${a/v.b}倍。それより小さい正の共通の倍数はない。`;break}
 case "sequence":hints=["隣り合う項の差を見よう。","第1項から何回増えるかな？"];steps=[`第${v.k+5}項までは${v.k+4}回増える。`,`${v.a}＋${v.k+4}×${v.b}＝${a}。`];check=`第1項から${v.b}を順に足すと、第${v.k+5}項は${a}。`;break;
 case "cycle":{const remainder=(v.n-1)%v.a;hints=["1周期の長さを確認しよう。","番目から1を引いた数を周期で割る。"];steps=[`(${v.n}−1)÷${v.a}の余りは${remainder}。`,`${remainder}＋1＝${a}番。`];check=`${v.n-a}は${v.a}の倍数。${v.n}番目と${a}番目は同じ番号。`;break}
 case "pair":hints=["上着を1種類に決めるとズボンは何通り？","上着の種類の数だけ繰り返そう。"];steps=[`上着1種類につき${v.b}通り。`,`${v.a}×${v.b}＝${a}通り。`];check=`${v.a}行×${v.b}列の組合せ表で${a}マス。`;break;
 case "union":hints=["両方に入る人を2回数えていないかな？","重複を1回だけ引こう。"];steps=[`${v.n}＋${v.n+v.b}＝${2*v.n+v.b}人。`,`${2*v.n+v.b}−${v.a}＝${a}人。`];check=`Aだけ${v.n-v.a}人、両方${v.a}人、Bだけ${v.n+v.b-v.a}人を足すと${a}人。`;break;
 case "order":hints=["AとB本人も1人ずつ数える。","前・A・間・B・後の5部分を足そう。"];steps=[`${v.a}＋1＋${v.b}＋1＋${v.k}＝${a}人。`];check=`Aは前から${v.a+1}番目、Bは前から${v.a+v.b+2}番目。Bの後ろの${v.k}人も足すと${a}人。`;break;
 case "path":{const w=v.a,h=v.k+1;hints=["右と上の合計は何回？","各交点への経路数は左と下から来る数を足そう。"];steps=[`右${w}回、上${h}回。左端・下端へ着く道はそれぞれ1通り。`,`各交点に着く数を左と下の和で順に求めると終点は${a}通り。`];check=`右・上の並べ方は合計${w+h}回のうち右へ進む${w}回を選ぶので${a}通り。`;break}
 default:throw RangeError("check kind");
 }
 return {hints,steps,check}
}
function study(q){
 if(q.reviewStudy)return q.reviewStudy;
 if(checkKinds.includes(q.kind))return checkStudy(q);
 const v=q.values;if(!v)return {hints:[],steps:[q.steps],check:"資料の数値を式に戻して確認しよう。"};
 const range=n=>Array.from({length:n},(_,i)=>i+1),sum=x=>x.reduce((a,b)=>a+b,0),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),choose=(n,k)=>{let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return Math.round(z)};
 let hints=[],steps=[],check="";
 switch(q.kind){
 case "overlap":{const a=Math.floor(v.n/v.a),b=Math.floor(v.n/v.b),c=Math.floor(v.n/lcm(v.a,v.b));hints=["それぞれの倍数を別々に数えてみよう。","両方の倍数になる数を1回分だけ引こう。"];steps=[`${v.n}÷${v.a} の商は${a}、${v.n}÷${v.b} の商は${b}。`,`共通の倍数は最小公倍数${lcm(v.a,v.b)}の倍数で${c}個。`,`${a}＋${b}−${c}＝${q.answer}個。`];check=`1から${v.n}までを列挙して少なくとも一方で割り切れる数を数えると${range(v.n).filter(x=>x%v.a===0||x%v.b===0).length}個。`;break}
 case "group":{let g=1,t=v.t;while(t>g)t-=g++;const prev=(g-1)*g/2;hints=["群の個数を1、2、3…と足して、目標の位置を含む群を探そう。","その群の直前までの合計を、全体の位置から引こう。"];steps=[`第${g-1}群まで${prev}個、第${g}群まで${prev+g}個。`,` ${prev}＜${v.t}≦${prev+g} なので第${g}群。`,`${v.t}−${prev}＝${t}番目。`];check=`前の群まで${prev}個＋群内${t}番目＝${v.t}番目。`;break}
 case "repeat":{const len=v.pattern.length,b=[...v.pattern].filter(x=>x==="△").length,full=Math.floor(v.n/len),rest=v.n%len,tail=[...v.pattern.slice(0,rest)].filter(x=>x==="△").length;hints=["同じ並びが何個で一周するか確認しよう。","完全な周期と、最後の余りにある△を別々に数えよう。"];steps=[`1周期${len}個のうち△は${b}個。`,`${v.n}÷${len}＝${full}余り${rest}。`,`余りの並びは${rest?v.pattern.slice(0,rest):"なし"}で△${tail}個。`,`${full}×${b}＋${tail}＝${q.answer}個。`];check=`実際に${v.n}個を繰り返し並べて△を数えると${range(v.n).filter(i=>v.pattern[(i-1)%len]==="△").length}個。`;break}
 case "via":{const a=choose(v.x+v.y,v.x),b=choose(v.w-v.x+v.h-v.y,v.w-v.x);hints=["始点から経由点までと、経由点から終点までの2区間に分けよう。","それぞれの区間で、右へ進む回の位置の選び方を数えよう。"];steps=[`前半：右${v.x}回、上${v.y}回なので${a}通り。`,`後半：右${v.w-v.x}回、上${v.h-v.y}回なので${b}通り。`,`${a}×${b}＝${q.answer}通り。`];check="各交点への経路数は左と下から来る数の和。経由点までと経由点から先の表を別々に作って積を確認できる。";break}
 case "remainder":{const L=lcm(v.a,v.b),last=v.k+Math.floor((v.n-v.k)/L)*L;hints=["両方の数で割ると同じ余りになることに注目しよう。","余りを引くと、両方の数の公倍数になる。"];steps=[`対象の数から${v.k}を引くと${v.a}と${v.b}の公倍数。`,`最小公倍数は${L}なので、${v.k}から${L}ずつ増える。`,`最後は${last}。(${last}−${v.k})÷${L}＋1＝${q.answer}個。`];check=`実際に両方の割り算の余りを確認すると ${range(v.n).filter(x=>x%v.a===v.k&&x%v.b===v.k).join("、")}。`;break}
 case "budget":{const counts=v.A.map(a=>v.B.filter(b=>a+b<=v.limit).length);hints=["Aの品物を1つずつ固定して考えよう。","予算からAの価格を引き、その金額以下のBを数えよう。"];steps=v.A.map((a,i)=>`Aが${a}円ならBは${v.limit-a}円以下：${counts[i]}通り。`);steps.push(`${counts.join("＋")}＝${sum(counts)}通り。`);check=`表の各組合せの合計が${v.limit}円以下かを1つずつ確かめると${v.A.flatMap(a=>v.B.map(b=>a+b)).filter(x=>x<=v.limit).length}通り。`;break}
 default:return {hints:[],steps:[q.steps],check:"答えを元の条件に戻し、図や式と一致するか確かめよう。"}
 }
 return {hints,steps,check};
}
function practiceSeeds(kind,level){
 if(!compoundKinds.includes(kind)||!["small","standard","large"].includes(level))throw RangeError("practice");
 const rank=q=>{const v=q.values;switch(kind){case"overlap":return v.n+v.a+v.b;case"group":return v.t;case"repeat":return v.n+v.pattern.length*2;case"via":return v.w+v.h;case"remainder":return v.n+v.a+v.b;case"budget":return v.limit+v.A.reduce((a,b)=>a+b,0)+v.B.reduce((a,b)=>a+b,0);default:return 0}};
 const unique=new Map();for(let s=0;s<1000;s++){const q=question(kind,s);if(!unique.has(q.prompt))unique.set(q.prompt,q)}
 const ordered=[...unique.values()].sort((a,b)=>rank(a)-rank(b)||a.seed-b.seed),len=ordered.length;
 const start=level==="small"?0:level==="standard"?Math.floor(len/2)-5:len-10;
 return ordered.slice(start,start+10).map(q=>q.seed);
}
function labFeedback(l,a){if(l.topic==="path"){const p=pathState(l,a);return p.complete?"右と上の回数も禁止点の条件も満たした。別の経路も探そう。":!p.valid?"禁止点を通ったか、盤面から外れていないか確かめよう。":"まだ終点に着いていない。残りの右・上の回数を確かめよう。"}
 if(l.topic==="order"){if(a.length<4)return "4枚をすべて並べよう。";const bad=l.rules.filter((_,i)=>i===0?a[3]!==l.solution[3]:i===1?a.indexOf(l.solution[1])!==a.indexOf(l.solution[0])+1:a.indexOf(l.solution[0])>=a.indexOf(l.solution[2]));return bad.length?"もう一度確かめる条件："+bad.join("／"):"3つの条件をすべて満たした。"}
 if(l.topic==="pair"){const missing=l.solution.filter(x=>!a.includes(x)).length,extra=a.filter(x=>!l.solution.includes(x)).length,duplicates=a.length-new Set(a).size;return `選び忘れ ${missing}通り、条件外の選択 ${extra}通り。${duplicates?`重複 ${duplicates}通り。`:""}表を1行ずつ確認しよう。`}
 const classified=x=>Number.isInteger(x)&&x>=0&&x<=3;const missing=l.items.filter((_,i)=>!classified(a[i])).length,wrong=l.items.filter((_,i)=>classified(a[i])&&a[i]!==l.solution[i]).length;return `未分類 ${missing}枚、見直す分類 ${wrong}枚。条件AとBを別々に確かめよう。`}
function reviewData(form,kind){
 if(!["A","B"].includes(form))throw RangeError("form");
 const b=form==="B"?1:0,route={ten:"make-ten",reverse:"unknown",ratio:"ratio",sumdiff:"sumdiff",divisor:"divisors",lcm:"common",sequence:"sequence",cycle:"remainders",pair:"cases",union:"venn",order:"ordering",path:"lattice-path"}[kind];
 if(!route)throw RangeError("kind");
 const make=(stage,prompt,answer,unit,visual,hints,steps,check,values,grid=null)=>({id:"NRX-R-"+form+"-"+kind+"-"+stage,kind:"review-"+kind,stage,route,prompt,answer,unit,visual,reviewStudy:{hints,steps,check},reviewValues:values,reviewGrid:grid});
 const q=(...x)=>make("base",...x),t=(...x)=>make("transfer",...x),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
 switch(kind){
 case "ten":{const a=6+b,c=3+b,d=2;return [q(`10個入るケースに${a}個のビーズを入れました。空きはいくつ？`,10-a,"個",["●".repeat(a)+"□".repeat(10-a)],["全部で10になる。","10から入っている個数を引こう。"],[`10−${a}＝${10-a}個。`],`${a}＋${10-a}＝10。`,{a}),t(`10席のベンチに先に${c}人、あとから${d}人座りました。空いている席はいくつ？`,10-c-d,"席",[`先に${c}人 → あとから${d}人`,"全部10席"],["座っている人数を先に求めよう。","10から座っている人数を引こう。"],[`${c}＋${d}＝${c+d}人。`,`10−${c+d}＝${10-c-d}席。`],`${c+d}＋${10-c-d}＝10。`,{c,d})]}
 case "reverse":{const a=4+b,c=11+2*b,d=6+b,n=17+2*b;return [q(`□＋${a}＝${c} の□に入る数は？`,c-a,"",[`□ ＋ ${a} ＝ ${c}`],["結果と足した数を比べよう。","結果から足した数を引く。"],[`${c}−${a}＝${c-a}。`],`${c-a}＋${a}＝${c}。`,{a,c}),t(`水そうから${d}Lくみ出すと${n}L残りました。くみ出す前は何L？`,d+n,"L",[`はじめ□L → ${d}L減る → ${n}L`],["減る前を求める問題。","残りに取り出した分を戻す。"],[`${n}＋${d}＝${n+d}L。`],`${n+d}−${d}＝${n}。`,{d,n})]}
 case "ratio":{const a=2+b,c=3+b,x=4+b,n=a*x;return [q(`赤と青の長さの比は${a}：${c}。同じ長さのブロックで表すと、合わせて何個分？`,a+c,"個分",["赤 "+"■".repeat(a),"青 "+"■".repeat(c)],["比は同じ長さのいくつ分かを表す。","2つの比の数を足そう。"],[`${a}＋${c}＝${a+c}個分。`],"1個分は共通の長さ。",{a,c}),t(`ジュースを原液：水＝${a}：${c}で作ります。原液${n}mLなら水は何mL？`,c*x,"mL",[`原液 ${a}つ分＝${n}mL`,`水 ${c}つ分＝□mL`],["原液から1つ分を求めよう。","水の比の数をかけよう。"],[`${n}÷${a}＝${x}mL。`,`${x}×${c}＝${c*x}mL。`],`${n}：${c*x}＝${a}：${c}。`,{a,c,n})]}
 case "sumdiff":{const a=18+4*b,d=4+2*b,n=36+6*b,c=8+2*b;return [q(`AとBは合わせて${a}枚。AはBより${d}枚多い。余分な${d}枚を取り除いた合計は何枚？`,a-d,"枚",[`A：同じ部分＋${d}枚`,"B：同じ部分"],["Aの余分な部分だけ取り除く。","合計から差を引こう。"],[`${a}−${d}＝${a-d}枚。`],"残りは等しい2つ分。",{a,d}),t(`2箱で${n}個。大きい箱には小さい箱より${c}個多く入っています。大きい箱は何個？`,(n+c)/2,"個",[`大きい箱：小さい箱＋${c}個`,`合計 ${n}個`],["同じ部分と余分な部分を分けよう。","小さい箱の数を求めて差を足す。"],[`${n}−${c}＝${n-c}。`,`${n-c}÷2＝${(n-c)/2}個（小さい箱）。`,`${(n-c)/2}＋${c}＝${(n+c)/2}個。`],`${(n+c)/2}＋${(n-c)/2}＝${n}。`,{n,c})]}
 case "divisor":{const n=12+6*b,d=24+12*b,vs=[2,3,4,5,6,7,8].filter(x=>d%x===0);return [q(`${n}枚のタイルを余りなく並べるとき、1段が1、2、3、4枚のいずれかになる並べ方は何通り？`,[1,2,3,4].filter(x=>n%x===0).length,"通り",["1段の枚数候補：1｜2｜3｜4"],["候補の数で順に割ってみる。","余り0の候補だけ数える。"],[[1,2,3,4].map(x=>`${n}÷${x}の余りは${n%x}`).join("、")+"。","余り0の候補を数える。"],"全タイルを使い切れることが条件。",{n}),t(`${d}人を1班2〜8人で同じ人数に分けます。余りが出ない1班の人数は何種類？`,vs.length,"種類",["候補：2｜3｜4｜5｜6｜7｜8"],["候補を順に確認しよう。","約数のうち指定範囲だけ数える。"],[`割り切れる人数は${vs.join("、")}人。`,`${vs.length}種類。`],vs.map(x=>`${x}×${d/x}＝${d}`).join("、")+"。",{d})]}
 case "lcm":{const a=3+b,c=4+b,x=4+b,y=6+b;return [q(`${a}と${c}の両方の倍数で、0より大きい最小の数は？`,lcm(a,c),"", [`${a}の倍数：${a}, ${2*a}, ${3*a}…`,`${c}の倍数：${c}, ${2*c}, ${3*c}…`],["倍数を並べてみよう。","最初に共通する正の数を探す。"],[`${a}と${c}の最小公倍数は${lcm(a,c)}。`],"より小さい共通の正の倍数がない。",{a,c}),t(`今日2種類の点検を同時にしました。Aは${x}日ごと、Bは${y}日ごと。次に同時に点検するのは何日後？`,lcm(x,y),"日後",[`A：${x}日ごと`,`B：${y}日ごと`,"今日（0日後）は両方"],["それぞれの点検日を数直線で考えよう。","0より後の最小公倍数を探す。"],[`${x}と${y}の最小公倍数は${lcm(x,y)}。`],`${lcm(x,y)}は両方の周期で割り切れる。`,{x,y})]}
 case "sequence":{const a=5+b,d=3+b,n=8+b,c=4+2*b;return [q(`${a}、${a+d}、${a+2*d}と同じ数ずつ増えます。1回でいくつ増える？`,d,"", [`${a} → ${a+d} → ${a+2*d}`],["隣り合う数に注目。","後の数から前の数を引こう。"],[`${a+d}−${a}＝${d}。`,`${a+2*d}−${a+d}＝${d}。`],"差はどちらも同じ。",{a,d}),t(`発表会のいすは1列目${c}脚、次の列から1列ごとに${d}脚ずつ増えます。${n}列目は何脚？`,c+(n-1)*d,"脚",[`列 1｜2｜3｜…｜${n}`,`脚数 ${c}｜${c+d}｜${c+2*d}｜…｜□`],["1列目から何回増えるか。","増えた合計を1列目に足そう。"],[`${n}−1＝${n-1}回。`,`${c}＋${n-1}×${d}＝${c+(n-1)*d}脚。`],`1列目から${d}脚ずつ${n-1}回足す。`,{c,d,n})]}
 case "cycle":{const a=3+b,n=8+2*b,start=2+b,m=4+b,z=18+3*b;return [q(`1から${a}までを順番に繰り返します。${n}番目は何番？`,(n-1)%a+1,"番",[Array.from({length:a},(_,i)=>i+1).join(" → ")+" → 繰り返し"],["1周期の長さを確認。","番目から1を引いて余りを使う。"],[`(${n}−1)÷${a}の余りは${(n-1)%a}。`,`${(n-1)%a}＋1＝${(n-1)%a+1}。`],"周期分だけ戻って同じ番号か確認。",{a,n}),t(`${m}人の当番は1〜${m}の順に交代します。1日目は${start}番。${m}番の次は1番。${z}日目は何番？`,(start+z-2)%m+1,"番",[`1日目 ${start}番 → 2日目 ${start%m+1}番 → …`],["最初の番号が1ではない。","1日目から何回交代するか考えよう。"],[`${z}−1＝${z-1}回交代。`,`(${start}−1＋${z-1})を${m}で割った余りに1を足す。`],"当番番号を日ごとにたどれる。",{start,m,z})]}
 case "pair":{const a=2+b,c=3+b,x=3+b,y=4+b;return [q(`色${a}種類、形${c}種類から1つずつ選びます。全部で何通り？`,a*c,"通り",[`色 ${a}種類 × 形 ${c}種類`],["色を1つ決めると形は何通り？","色の数だけ同じ組合せがある。"],[`${a}×${c}＝${a*c}通り。`],"色ごとに分けて数える。",{a,c}),t(`サンドイッチ${x}種類と飲み物${y}種類から1つずつ選びます。ただしサンドイッチAと飲み物1の組だけは選べません。何通り？`,x*y-1,"通り",[`サンドイッチ${x}種類｜飲み物${y}種類`,"禁止：Aと1"],["禁止がない場合の組合せを数える。","選べない組はちょうど1通り。"],[`${x}×${y}＝${x*y}。`,`${x*y}−1＝${x*y-1}通り。`],`Aの行は${y-1}通り、他の行は各${y}通り。`,{x,y})]}
 case "union":{const a=5+b,c=4+b,d=2+b,n=20+2*b,x=12+b,y=13+b;return [q(`Aだけ${a}人、Bだけ${c}人、両方${d}人。少なくとも一方に当てはまる人は何人？`,a+c+d,"人",[`Aだけ ${a} ｜両方 ${d} ｜Bだけ ${c}`],["3つの部分に重複はない。","3つの人数を足そう。"],[`${a}＋${d}＋${c}＝${a+c+d}人。`],"両方の人は1回だけ数える。",{a,c,d}),t(`少なくともどちらかのクラブに入っている人は${n}人。音楽クラブ${x}人、科学クラブ${y}人。両方に入る人は何人？`,x+y-n,"人",[`音楽 全体${x}人`,`科学 全体${y}人`,`少なくとも一方${n}人`],["2つを足すと両方の人を2回数える。","その重複分を差から求める。"],[`${x}＋${y}＝${x+y}人。`,`${x+y}−${n}＝${x+y-n}人。`],`${x}＋${y}−${x+y-n}＝${n}。`,{x,y,n})]}
 case "order":{const a=3+b,c=4+b,x=8+b,y=5+b;return [q(`Aの前に${a}人、Aの後ろに${c}人。Aも含めて何人？`,a+c+1,"人",[`前 ${a}人 → A → 後ろ ${c}人`],["A自身も1人として数える。","前・A・後ろを足そう。"],[`${a}＋1＋${c}＝${a+c+1}人。`],"Aを1回だけ数えたか確認。",{a,c}),t(`1列に並んでいます。ある人は前から${x}番目、後ろから${y}番目。全員で何人？`,x+y-1,"人",[`前から ${x}番目`,`後ろから ${y}番目`],["2つの番目には同じ本人が含まれる。","足してから重複した1人を引こう。"],[`${x}＋${y}−1＝${x+y-1}人。`],`前${x-1}人、本人1人、後ろ${y-1}人。`,{x,y})]}
 case "path":{const w=2+b,h=1,W=3+b,H=2,x=1+b,y=1;const count=(w,h)=>{let z=1;for(let i=1;i<=h;i++)z=z*(w+i)/i;return Math.round(z)};return [q(`右に${w}回、上に${h}回だけ進む最短経路は何通り？`,w+1,"通り",[],["上へ進む1回をどこに入れる？","移動回数の分だけ選べる。"],[`${w}＋1＝${w+1}回のうち上への1回を選ぶ。`,`${w+1}通り。`],"右と上の回数が合うか確かめる。",{w,h},{w,h}),t(`左下から右上まで右に${W}回、上に${H}回だけ進みます。点(${x},${y})を必ず通る最短経路は何通り？`,count(x,y)*count(W-x,H-y),"通り",[],["経由点の前と後に分けよう。","前半の行き方ごとに後半の行き方がある。"],[`前半 ${count(x,y)}通り。`,`後半 ${count(W-x,H-y)}通り。`,`${count(x,y)}×${count(W-x,H-y)}＝${count(x,y)*count(W-x,H-y)}通り。`],"格子の交点で左と下からの経路数を足して確かめる。",{w:W,h:H,x,y},{w:W,h:H,x,y})]}
 default:throw RangeError("kind")
 }
}
function reviewPlan(form,kind){
 if(!["A","B"].includes(form)||!checkKinds.includes(kind))throw RangeError("review");
 const seen=new Set(check("A").concat(check("B")).filter(q=>q.kind===kind).map(q=>q.prompt)),variants=[];
 const fixed=reviewData(form,kind);
 for(let s=200;s<1000&&variants.length<2;s++){const q=question(kind,s);if(!seen.has(q.prompt)){seen.add(q.prompt);variants.push(q)}}
 if(variants.length!==2)throw Error("variants");
 const original=variants[form==="A"?0:1];
 const variant={...original,reviewStudy:checkStudy(original)};
 return [{stage:"base",label:"基礎を確かめる",question:fixed[0]},{stage:"variant",label:"似た問題で試す",question:variant},{stage:"transfer",label:"別の場面で使う",question:fixed[1]}]
}
function reviewCandidates(form,states){
 const qs=check(form);if(!Array.isArray(states)||states.length!==qs.length||states.some(x=>!["correct","incorrect","blank"].includes(x)))throw RangeError("results");
 const rank={incorrect:0,blank:1,correct:2};return qs.map((q,i)=>({kind:q.kind,route:q.route,group:q.group,state:states[i],position:i+1})).sort((a,b)=>rank[a.state]-rank[b.state]||a.position-b.position)
}
function reviewStatus(r){
 if(!r||!r.first)return r?.revealed?"解説を確認":r?.hints?"ヒントを確認":"未実施";
 return (r.first==="correct"?"初回正答":"初回は見直し")+(r.firstSupport?"（支援あり）":"（支援なし）")+(r.latest!==r.first?"・再回答："+(r.latest==="correct"?"正答":"見直し"):"")
}
const reviewGuideRows=[["ten","10のまとまり","全部を10にそろえて、空きと入っている数を区別する。","10マスにおはじきを何個か置いて、空いている場所を指さす。置く個数を変える。","今ある数と、あと必要な数はどこ？","空きを一つずつ数える方法と、10から引く方法を比べる。"],["reverse","逆思考","変化の前・変化量・変化の後を区別する。","箱の中に積み木を入れ、数を見せずに3個加え、最後の数からはじめの数を予想する。","知りたいのは変化の前？後？","逆の操作で元の数に戻ることを実物で確かめる。"],["ratio","比","共通の1つ分をそろえ、比の数と実際の量を区別する。","同じ長さの紙を2本と3本並べ、1本の長さを変えて全体を比較する。","1つ分は同じ長さになっている？","比を保ちながら実際の長さが変わることを説明する。"],["sumdiff","和差算","同じ部分・差・合計を分けて数量関係を整理する。","長さの異なる紙テープを端からそろえ、余分な部分を折る。","どこが同じ部分で、どこが差？","合計から差を除いたあとに等しい2つ分が残るか見る。"],["divisor","約数","余りなく同じ数ずつ分けられる条件を確認する。","12個ほどの積み木を同じ個数の列に並べる。列の長さを変える。","余りが出ない並べ方はどれ？","列数と1列の個数の積が元の個数と一致するか見る。"],["lcm","公倍数","繰り返しが重なる位置を見つけ、最小の正の数を考える。","紙に数直線を描き、3ずつと4ずつの位置に異なる記号を付ける。","2種類の記号が初めて重なるところは？","0を除き、より手前に重なる位置がないか見る。"],["sequence","等差数列","隣り合う項の差と、増えた回数を区別する。","積み木を1列ずつ同じ個数増やして並べる。","何番目までに何回増えた？","第1項から差を繰り返し足す方法と式を比較する。"],["cycle","周期","1周期の長さと繰り返した回数・余りを整理する。","○△□のカードを繰り返し並べ、始めの位置を変える。","どこからどこまでが1周期？","最初の番号が変わると対応する位置も変わることを見る。"],["pair","組合せ","選択を一つずつ固定し、重複・抜け・禁止条件を確認する。","3種類の上着と2種類の下着の絵を紙に描き、組合せを表にする。","1種類を固定すると、もう片方はいくつ選べる？","表のすべてのますを確認してから条件外を除く。"],["union","集合","片方だけ・両方・どちらでもないを区別する。","形と数字を書いたカードを2条件で分け、両方に当てはまる場所を作る。","両方に当てはまるものを2回数えていない？","3領域を別々に数えて全体と一致するか見る。"],["order","順序","位置の番号と人数を区別し、本人を重複なく数える。","人形やカードを1列に並べ、同じカードの前・後ろからの番号を調べる。","本人はどの数に含まれている？","前の人数＋本人＋後ろの人数で確認する。"],["path","最短経路","右と上への移動回数を保ち、経由点で区間を分ける。","方眼紙の交点を始点・終点にし、右と上だけで行ける道を何通りか描く。","同じ道を2回数えていない？経由点の前と後は分けられる？","小さい格子で各交点へ着く経路数を数えて確かめる。"]];
function reviewGuide(kind){const x=reviewGuideRows.find(r=>r[0]===kind);if(!x)throw RangeError("review guide");const [id,title,goal,home,prompt,observe]=x;return {id,title,goal,home,prompt,observe}}
function reviewBook(form,scope,kind){
 if(!["A","B"].includes(form)||!["topic","group","all"].includes(scope)||!checkKinds.includes(kind))throw RangeError("review book");
 const index=checkKinds.indexOf(kind),selected=scope==="all"?checkKinds:scope==="group"?checkKinds.slice(Math.floor(index/2)*2,Math.floor(index/2)*2+2):[kind];
 return selected.map(k=>({id:"NRP1-"+form+"-"+k,form,kind:k,guide:reviewGuide(k),entries:reviewPlan(form,k)}))
}
function reviewPaperLookup(id){if(typeof id!=="string"||id.length>100)return null;for(const form of ["A","B"])for(const sheet of reviewBook(form,"all","ten")){const entry=sheet.entries.find(s=>s.question.id===id);if(entry)return {form,kind:sheet.kind,stage:entry.stage,sheetId:sheet.id,question:entry.question}}return null}
function reviewVisual(q){
 if(!q.reviewStudy)return null;
 const fixed=!!q.reviewValues,v=q.reviewValues||q.values,stage=q.stage||"variant",t=stage==="transfer",k=fixed?q.kind.slice(7):q.kind;
 const table=(caption,rows)=>({type:"table",caption,rows});
 const strip=(caption,items)=>({type:"strip",caption,items});
 const frame=(caption,cells)=>({type:"frame",caption,cells});
 const ratio=(caption,rows)=>({type:"ratio",caption,rows});
 const seq=n=>Array.from({length:n},(_,i)=>i+1);
 switch(k){
 case "ten":return frame("10のわく（●と△は入っている数）",seq(10).map(i=>t?i<=v.c?"●":i<=v.c+v.d?"△":"":i<=v.a?"●":""));
 case "reverse":return t?strip("水の量の変化",["はじめ □L","−"+v.d+"L","残り "+v.n+"L"]):strip("数の変化",["はじめ □","＋"+(fixed?v.a:v.b),"結果 "+(fixed?v.c:v.n)]);
 case "ratio":return ratio("同じ幅の1つ分",[{label:t?"原液 "+v.n+"mL":fixed?"赤":"A",count:v.a},{label:t?"水 □mL":fixed?"青":"B",count:fixed?v.c:v.b}]);
 case "sumdiff":{const d=fixed?(t?v.c:v.d):v.b,total=fixed?(t?v.n:v.a):2*v.n+v.b;return {type:"bars",caption:"同じ部分と差（模式図・縮尺なし）",delta:d,total}}
 case "divisor":{const n=fixed?(t?v.d:v.n):v.x;if(!fixed){let a=0,x=n;while(x%2===0){a++;x/=2}return table("素因数分解 "+n+"＝2の"+a+"乗×3",[["素因数","指数を選ぶ範囲","選び方の数"],["2","0〜"+a,"□"],["3","0〜1","□"]])}return table("余りなく分けられる候補を調べる",[[t?"1班の人数":"1段の枚数",...((t?seq(8).slice(1):seq(4)).map(String))],["割り切れる？",...(t?seq(7):seq(4)).map(()=>"□")]])}
 case "lcm":{const a=fixed?(t?v.x:v.a):v.a,b=fixed?(t?v.y:v.c):v.b;return table("倍数を順に並べる",[["数","1倍","2倍","3倍","4倍","…"],[a,a,a*2,"□","□","…"],[b,b,b*2,"□","□","…"]])}
 case "sequence":{const a=fixed?(t?v.c:v.a):v.a,d=fixed?v.d:v.b;if(fixed&&!t)return table("隣り合う数の差を考える",[["番号","1","2","3"],["数",a,a+d,a+2*d]]);return table(t?"列といすの脚数":"隣り合う項の関係",[[t?"列":"番号","1","2","3","…",t?v.n:v.k+5],[t?"脚数":"数",a,a+d,a+2*d,"…","□"]])}
 case "cycle":{const n=t?v.m:v.a,start=t?v.start:1;return {type:"pattern",caption:"繰り返す1周期（左から順）",cells:seq(n).map(i=>(start+i-2)%n+1)}}
 case "pair":{const a=t?v.x:v.a,b=t?v.y:fixed?v.c:v.b;return table(t?"サンドイッチと飲み物（×は選べない）":fixed?"色と形の組合せ":"上着とズボンの組合せ",[[t?"サンドイッチ＼飲み物":fixed?"色＼形":"上着＼ズボン",...seq(b).map(String)],...seq(a).map(i=>[String.fromCharCode(64+i),...seq(b).map(j=>t&&i===1&&j===1?"×":"□")])])}
 case "union":return fixed?(t?table("全体と重なりを区別する",[["音楽全体","科学全体","少なくとも一方"],[v.x,v.y,v.n],["両方","□",""]]):{type:"regions",caption:"重ならない3つの領域",items:["Aだけ "+v.a,"両方 "+v.d,"Bだけ "+v.c]}):table("2つの集まりと共通部分",[["A全体","B全体","両方"],[v.n,v.n+v.b,v.a]]);
 case "order":return fixed?(t?table("前からも後ろからも同じ本人を含む",[["数える向き","本人を含む位置"],["前から",v.x+"番目"],["後ろから",v.y+"番目"]]):strip("前と後ろの人数",[v.a+"人","A（1人）",v.c+"人"])):strip("列を5つの部分に分ける",[v.a+"人","A",v.b+"人","B",v.k+"人"]);
 case "path":return {type:"grid",caption:"右と上だけに進む格子",grid:fixed?q.reviewGrid:{w:v.a,h:v.k+1}};
 default:return null;
 }
}
function reviewPrintPlan(sheet,part){
 if(!sheet||!Array.isArray(sheet.entries)||sheet.entries.length!==3||!["questions","hints","answers","guide"].includes(part))throw RangeError("review print plan");
 const pages=part==="guide"?[sheet.entries]:[sheet.entries.slice(0,2),sheet.entries.slice(2)];
 return pages.map((entries,i)=>({id:sheet.id+"-P"+(i+1),sheetId:sheet.id,index:i+1,total:pages.length,part,entries}));
}
return {checkKinds,compoundKinds,groups,topics,question,check,compound,grade,lab,pathState,labCorrect,science,study,practiceSeeds,labFeedback,reviewPlan,reviewCandidates,reviewStatus,reviewGuide,reviewBook,reviewPaperLookup,reviewVisual,reviewPrintPlan};
});
