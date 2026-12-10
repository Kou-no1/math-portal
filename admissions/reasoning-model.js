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
case "cycle":set(`1〜${a}を順に繰り返す。${n}番目は？`,[seq(a).map(i=>i+1).join(" → ")],(n-1)%a+1,`(${n}−1)を${a}で割った余りに1を足す。`,"remainders",{a,n});break;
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
return {id:"NRX-"+kind+"-"+s,kind,seed:s,prompt,visual,answer,steps,route,values,group:checkKinds.includes(kind)?groups[Math.floor(checkKinds.indexOf(kind)/2)]:"複合問題"}}
function check(form){if(!["A","B"].includes(form))throw RangeError("form");return checkKinds.map((k,i)=>question(k,i+(form==="B"?111:10)))}
function compound(seed){return compoundKinds.map(k=>question(k,seed))}
function grade(q,raw){const x=String(raw??"").trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-0xff10));return !x?"blank":!/^\d+$/.test(x)?"invalid":Number(x)===q.answer?"correct":"incorrect"}
function lab(topic,s){if(!Number.isInteger(s)||s<0||s>=1000||!topics.some(x=>x[0]===topic))throw RangeError("lab");const cards=["A","B","C","D"],perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(t=>[x,...t])),p=perm(cards)[s%24];if(topic==="order")return {topic,title:"4枚を条件どおりに並べよう",rules:[p[3]+"は最後",p[1]+"は"+p[0]+"のすぐ後",p[0]+"は"+p[2]+"より前"],items:cards,solution:p,route:"ordering"};
if(topic==="pair"){const items=["A1","A2","A3"].flatMap(a=>["B1","B2","B3"].map(b=>a+"・"+b)),pairs=items.flatMap((x,i)=>items.slice(i+1).map(y=>[x,y])),bad=pairs[s%pairs.length];return {topic,title:"許された組合せをすべて選ぼう",rules:["AとBから1つずつ",bad.join(" と ")+" は禁止"],items,solution:items.filter(x=>!bad.includes(x)),route:"cases"}}
if(topic==="classify"){const shapes=["○","△","□"],target=shapes[s%3],items=seq(8).map(i=>({shape:shapes[(s+i)%3],n:i+1+s%5})),parity=s%2;return {topic,title:"2つの条件でカードを分類しよう",rules:["条件A：形が"+target,"条件B："+(parity?"奇数":"偶数")],items,solution:items.map(x=>{const a=x.shape===target,b=x.n%2===parity;return a&&b?2:a?0:b?1:3}),route:"venn"}}
const configs=[3,4].flatMap(w=>[3,4].flatMap(h=>seq(w-1).flatMap(x=>seq(h-1).map(y=>({w,h,blocked:[x+1,y+1]}))))),{w,h,blocked}=configs[s%configs.length];return {topic,title:"禁止点を通らずゴールへ進もう",rules:[`右・上だけ。右${w}回・上${h}回`,`禁止点 (${blocked.join(",")})`],w,h,blocked,route:"lattice-path"}}
function pathState(l,moves){let x=0,y=0,valid=true;const visited=["0,0"];for(const m of moves){if(m==="R")x++;else if(m==="U")y++;else valid=false;if(x>l.w||y>l.h||x===l.blocked[0]&&y===l.blocked[1])valid=false;visited.push(x+","+y)}return {x,y,valid,visited,complete:valid&&x===l.w&&y===l.h}}
function labCorrect(l,arr){if(l.topic==="path")return pathState(l,arr).complete;if(l.topic==="pair")return new Set(arr).size===l.solution.length&&arr.every(x=>l.solution.includes(x));return arr.length===l.solution.length&&l.solution.every((x,i)=>x===arr[i])}
const science=[
["ramp","斜面の仕事","同じ荷物を高さ1mに引き上げる理想化した仮想資料。仕事(J)＝力(N)×距離(m)。",[["斜面","長さ(m)","力(N)"],["A",2,30],["B",3,20],["C",4,15]],[["場所","使用可能な長さ(m)"],["1",3],["2",5]],[["Aの仕事は何J？",60,"2×30＝60"],["AとBの力の差は何N？",10,"30−20＝10"],["場所1で使える最も小さい力は何N？",20,"長さ3m以内はAとB。Bは20N。"]],"場所2でCを選ぶ理由と実物で確かめる条件を説明。","Cは4mで5m以内、15Nと最小。実物では摩擦などの条件をそろえる。",["距離条件","最小の力","摩擦・測定条件"]],
["dissolve","溶解と回収","架空物質P。水の蒸発・回収時の損失はないと仮定。",[["水温(℃)","水100gに溶ける最大量(g)"],[20,18],[40,30],[60,48]],[["試料","水(g)","P(g)"],["X",200,80],["Y",100,40]],[["40℃でXに最大何g溶ける？",60,"30×2＝60"],["60℃で全量溶けたYを20℃に冷やすと何g出る？",22,"40−18＝22"],["60℃で全量溶けたXを20℃に冷やすと何g出る？",44,"80−18×2＝44"]],"回収量を確かめる条件と測るものを説明。","水の量と物質をそろえ、20℃まで冷やして分離・乾燥した物質の重さを測る。",["水量・物質","温度","回収物の重さ"]],
["seed","発芽と成長","同種の種子を同じ温度・水分で育てた仮想記録。",[["条件","種子数","発芽数"],["明",40,32],["暗",50,35]],[["条件","5日目平均(cm)","10日目平均(cm)"],["明",3,8],["暗",4,6]],[["明条件の発芽率は何％？",80,"32÷40×100"],["暗条件の発芽率は何％？",70,"35÷50×100"],["明条件で5日間の伸びは何cm？",5,"8−3"]],"個数だけで比べられない理由と改善案。","種子数が違うので率80％と70％で比べる。同数の種子で繰り返す。",["母数の違い","率の比較","条件統一・反復"]],
["shadow","影の観測","同じ高さの棒の仮想観測値。影の長さだけでは方角は判断できない。",[["時刻","影(cm)"],["9時",120],["10時",90],["11時",70],["12時",60],["13時",65]],[["時刻","天気"],["9〜12時","晴"],["13時","薄曇り"]],[["9時から12時までに何cm短くなった？",60,"120−60"],["9時は12時の何倍？",2,"120÷60"],["10時から11時に何cm短くなった？",20,"90−70"]],"12時が一日で最短と断定できない理由と追加観測。","時刻の間や他の時間が未観測。細かい間隔で測り天気も記録する。",["観測範囲","測定間隔","条件記録"]],
["water","雨水の利用計画","容量100L、月曜朝の流入前30L。朝流入し上限を超える分はあふれ、午後に使用する仮想計画。",[["日","流入(L)","使用(L)"],["月",40,20],["火",60,30],["水",20,25]],[["追加用途","使用(L)"],["花壇A",10],["花壇B",20],["清掃",15]],[["月曜の使用後の残量は何L？",50,"30＋40−20"],["追加使用しない火曜朝は何Lあふれる？",10,"50＋60−100"],["追加使用しない水曜の使用後は何L？",65,"火曜100−30、水曜70＋20−25"]],"月曜の追加使用を1つ選び、あふれない理由を説明。","花壇Aに10L使うと40＋60＝100L。他の選択も100L以下なら可。",["10L以上","用途と量","100L以下の計算"]],
["energy","教室の電力量","同じ明るさの照明の仮想資料。電力量(Wh)＝電力(W)×時間(h)×台数。",[["照明","1台(W)","台数"],["旧",40,8],["新",15,8]],[["日","時間(h)"],["月",5],["火",4],["水",6]],[["旧照明の月曜の電力量は何Wh？",1600,"40×8×5"],["新照明の月曜の電力量は何Wh？",600,"15×8×5"],["3日で交換により何Wh減る？",3000,"(40−15)×8×15"]],"交換せずに減らす方法と比較条件を説明。","不要な照明を消し使用時間や台数を減らす。必要な明るさや利用条件をそろえる。",["時間・台数","式との関係","必要な明るさ・条件"]]
].map(([id,title,intro,t1,t2,nums,prompt,sample,rubric])=>({id,title,intro,tables:[t1,t2],questions:nums.map(([prompt,answer,steps],i)=>({id:"NRX-S-"+id+"-"+(i+1),prompt,answer,steps,visual:[],route:"unit-rate"})),written:{id:"NRX-S-"+id+"-4",prompt,sample,rubric}}));
function study(q){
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
 if(l.topic==="pair"){const missing=l.solution.filter(x=>!a.includes(x)).length,extra=a.filter(x=>!l.solution.includes(x)).length;return `選び忘れ ${missing}通り、条件外の選択 ${extra}通り。表を1行ずつ確認しよう。`}
 const missing=l.items.filter((_,i)=>!Number.isInteger(a[i])).length,wrong=l.items.filter((_,i)=>Number.isInteger(a[i])&&a[i]!==l.solution[i]).length;return `未分類 ${missing}枚、見直す分類 ${wrong}枚。条件AとBを別々に確かめよう。`}
return {checkKinds,compoundKinds,groups,topics,question,check,compound,grade,lab,pathState,labCorrect,science,study,practiceSeeds,labFeedback};
});
