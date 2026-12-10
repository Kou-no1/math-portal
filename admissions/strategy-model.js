(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"),require("./solution-model.js"));else root.MathStrategy=factory(root.MathAdmissions,root.MathAdmissionSolutions)})(globalThis,function(M,S){
"use strict";const version="R1",units=[
 {
  "topic": "sumdiff",
  "title": "数量の関係を図にする",
  "skill": "合計と差",
  "base": "../ability/#N17",
  "choices": [
   [
    "equal",
    "差を取り除いて同じ2つ分にする",
    true,
    "合計から大きい方の余分を引けば、小さい方が2つ分になります。"
   ],
   [
    "larger",
    "合計に差を足して大きい方2つ分にする",
    true,
    "大きい方を先に求め、その後に差を引いて小さい方を求められます。"
   ],
   [
    "split",
    "合計を半分にした数をそのまま答えにする",
    false,
    "2つの量には差があるので、合計の半分がどちらかの量とは限りません。"
   ],
   [
    "subtract",
    "合計から差を引いた数をそのまま答えにする",
    false,
    "差を引いた後は、小さい方が2つ分残っています。"
   ]
  ],
  "reasons": [
   [
    "common",
    "2つの量は同じ部分と余分な差に分けられる",
    true,
    "同じ部分を基準にすれば、線分図や式で量を整理できます。"
   ],
   [
    "same",
    "2つの量はいつも等しい",
    false,
    "問題では差があることが条件です。"
   ],
   [
    "ratio",
    "差が分かれば合計を使う必要はない",
    false,
    "差だけでは元の2つの量は決まりません。"
   ]
  ]
 },
 {
  "topic": "multiple-count",
  "title": "重なりを整理して数える",
  "skill": "倍数の個数",
  "base": "../foundation/#common-number",
  "choices": [
   [
    "sets",
    "2種類の倍数と共通の倍数を別々に数える",
    true,
    "共通部分を適切に足し引きして、求める区分だけを数えます。"
   ],
   [
    "enumerate",
    "範囲の整数を4つの重ならない区分に分類する",
    true,
    "一つずつ条件を確認する方法でも、重複なく正確に数えられます。"
   ],
   [
    "add",
    "両方の倍数の個数を単純に足すだけ",
    false,
    "両方の倍数を重複して数えます。求める区分によって調整が必要です。"
   ],
   [
    "end",
    "範囲全体の個数をそのまま答えにする",
    false,
    "指定された倍数の条件で選ぶ必要があり、範囲内のすべての数が当てはまるわけではありません。"
   ]
  ],
  "reasons": [
   [
    "common",
    "共通の倍数は最小公倍数の倍数になる",
    true,
    "共通部分を見つけ、求めたい条件に合わせて除いたり加えたりできます。"
   ],
   [
    "prime",
    "2つの倍数には共通の数がない",
    false,
    "最小公倍数やその倍数は共通します。"
   ],
   [
    "span",
    "上限と下限の差だけで倍数の個数が決まる",
    false,
    "範囲の端の位置と、何の倍数かを考える必要があります。"
   ]
  ]
 },
 {
  "topic": "grouped-sequence",
  "title": "まとまりの規則を見抜く",
  "skill": "群数列",
  "base": "./?topic=sequence#exam",
  "choices": [
   [
    "groups",
    "組ごとの個数と累計を表にする",
    true,
    "各組の範囲を確定し、番号と値を区別できます。和を求めるときは組の和も調べます。"
   ],
   [
    "build",
    "必要な組まで実際に並べ、番号と数を確かめる",
    true,
    "数え漏れを防いで、どの組のどの位置か確認できる方法です。"
   ],
   [
    "equal",
    "すべての組に同じ個数があるとして計算する",
    false,
    "第k組にはk個あります。組によって個数が変わります。"
   ],
   [
    "arithmetic",
    "全体を一定の差で増える等差数列とみなす",
    false,
    "組の切れ目で1に戻るため、全体で一定の差にはなりません。"
   ]
  ],
  "reasons": [
   [
    "cumulative",
    "第k組の個数はk個なので、組の最後までの番号は個数の累計",
    true,
    "各組の個数を足すと、全体での位置を求められます。"
   ],
   [
    "index",
    "第k組の最初の数はk",
    false,
    "どの組も1から始まります。"
   ],
   [
    "sum",
    "組の個数と、組の中の数の合計はいつも同じ",
    false,
    "第3組の個数は3、数の和は6です。"
   ]
  ]
 },
 {
  "topic": "lattice-path",
  "title": "経路を漏れなく数える",
  "skill": "格子の最短経路",
  "base": "./?topic=cases#technique",
  "choices": [
   [
    "moves",
    "右・上の移動順の並べ方を数える",
    true,
    "最短経路は移動順に対応します。Pの条件があるときは区間を分けたり全体との差を考えたりします。"
   ],
   [
    "grid",
    "各格子点に来る経路数を左と下から足す",
    true,
    "小さい範囲から順に数えます。通らない点を0とする方法など、条件も反映できます。"
   ],
   [
    "multiply",
    "横マス数×縦マス数を経路数にする",
    false,
    "この積は長方形のマス数です。移動順の組合せの数ではありません。"
   ],
   [
    "distance",
    "SからGまでの最短距離だけを答えにする",
    false,
    "距離が同じでも移動順によって複数の経路があります。"
   ]
  ],
  "reasons": [
   [
    "predecessor",
    "最短経路は右・上だけを使い、各点への到達は左か下からになる",
    true,
    "移動順でも格子点ごとの足し算でも、重複なく経路を数えられます。"
   ],
   [
    "all",
    "最短経路では左や下にも進んでよい",
    false,
    "逆方向へ進むと最短距離を超えます。"
   ],
   [
    "same",
    "点Pの経由条件が指定されていても、横と縦のマス数だけで答えが決まる",
    false,
    "Pを通るかどうかは経路数に影響します。"
   ]
  ]
 },
 {
  "topic": "similarity-area",
  "title": "長さと面積の倍率を区別する",
  "skill": "相似の面積比",
  "base": "./?topic=similarity#exam",
  "choices": [
   [
    "square",
    "対応する長さの比を2乗して面積比を求める",
    true,
    "面積比を使って既知の面積や面積差から未知の面積を逆算します。"
   ],
   [
    "model",
    "同じ相似比の正方形をモデルにして面積の倍率を考える",
    true,
    "形が違っても、相似な図形では同じ長さの倍率から同じ面積倍率が決まります。"
   ],
   [
    "linear",
    "辺の長さの比をそのまま面積比にする",
    false,
    "縦横の両方が同じ倍率で変わるので、面積は倍率の2乗になります。"
   ],
   [
    "difference",
    "辺の比の数の差をそのまま面積の差にする",
    false,
    "比の数と実際の面積は別の量です。面積比に変換してから計算します。"
   ]
  ],
  "reasons": [
   [
    "dimensions",
    "対応する2方向の長さが同じ倍率で変わる",
    true,
    "面積の倍率は長さの倍率を2回かけたものになります。"
   ],
   [
    "perimeter",
    "面積と周の長さの倍率は常に同じ",
    false,
    "周の長さは1次、面積は2次の量です。"
   ],
   [
    "addition",
    "面積倍率は長さ倍率に2を足したもの",
    false,
    "面積の変化は足し算ではなく2乗で表します。"
   ]
  ]
 },
 {
  "topic": "trapezoid-cross",
  "title": "相似と共通の高さを組み合わせる",
  "skill": "台形の対角線",
  "base": "./?topic=area-ratio#exam",
  "choices": [
   [
    "similar",
    "上下の三角形の相似と、隣の三角形の面積比を使う",
    true,
    "平行な底辺から相似が見つかり、共通の高さを使うと4つの三角形の関係が整理できます。"
   ],
   [
    "height",
    "底辺の比と交点までの高さの比から、三角形の面積を整理する",
    true,
    "上下の相似により高さの比が決まるので、面積比や全体との関係から解けます。"
   ],
   [
    "equal",
    "4つの三角形はすべて等しい面積と考える",
    false,
    "上下の底辺の長さが異なり、上下の面積は異なります。"
   ],
   [
    "ratio",
    "上下の三角形の面積比を底辺の比のまま使う",
    false,
    "上下の相似な三角形では面積比は底辺比の2乗です。"
   ]
  ],
  "reasons": [
   [
    "parallel",
    "ABとDCは平行で上下の三角形が相似、隣の三角形は底辺を選べば高さが共通",
    true,
    "相似比と共通の高さの面積比をつなげられます。"
   ],
   [
    "mid",
    "対角線はどんな台形でも互いの中点で交わる",
    false,
    "平行四辺形では成り立ちますが、一般の台形には成り立ちません。"
   ],
   [
    "angles",
    "すべての三角形は直角三角形",
    false,
    "そのような条件は与えられていません。"
   ]
  ]
 },
 {
  "topic": "tunnel-volume",
  "title": "重なる部分を二重に数えない",
  "skill": "交差する穴",
  "base": "../lab/#volume",
  "choices": [
   [
    "subtract",
    "全体から穴の体積を引き、2方向の穴は共通部分を調整する",
    true,
    "穴の体積を求める方法です。2つの穴なら交差部分が二重に数えられないようにします。"
   ],
   [
    "layer",
    "穴がある高さの層と穴がない高さの層に分ける",
    true,
    "同じ断面が続く層ごとに面積×高さで体積を求められます。高さの逆算にも使えます。"
   ],
   [
    "both",
    "穴の条件を確認せず、穴Aと穴Bの体積をいつでも足す",
    false,
    "穴Bがある場合に限って考え、2つの穴が重なる体積は調整します。"
   ],
   [
    "area",
    "上から見た穴の面積をそのまま体積として答える",
    false,
    "面積と体積は単位が違います。穴の高さも考える必要があります。"
   ]
  ],
  "reasons": [
   [
    "layer",
    "穴の体積は断面積×高さで、交差部分は一度だけ数える",
    true,
    "断面の分割でも重なりを引く方法でも、同じ体積を計算できます。"
   ],
   [
    "empty",
    "穴はすべて直方体の底面全体に広がる",
    false,
    "問題の幅と位置によって穴の範囲が決まります。"
   ],
   [
    "surface",
    "穴の高さを変えても体積は変わらない",
    false,
    "断面が一定なら体積は高さに比例します。"
   ]
  ]
 },
 {
  "topic": "auxiliary",
  "title": "補助線を選んで分ける",
  "skill": "L字形の補助線",
  "base": "../lab/#area",
  "choices": [
   [
    "vertical",
    "へこんだ角から下へ線を引く",
    true,
    "左と右下の2つの長方形に分けることができます。"
   ],
   [
    "horizontal",
    "へこんだ角から左へ線を引く",
    true,
    "上左と下全体の2つの長方形に分けることができます。"
   ],
   [
    "complete",
    "へこんだ部分を補って全体の長方形を作る",
    true,
    "全体の長方形と欠けた長方形の差で求められます。"
   ],
   [
    "diagonal",
    "へこんだ角と左下を斜めの線だけで結び、2つの長方形にする",
    false,
    "この斜めの線では2つの長方形になりません。別の分け方なら三角形等を使う解法もあり得ます。"
   ]
  ],
  "reasons": [
   [
    "rectangle",
    "直角の辺に沿って分けるか補うと、長方形の面積で整理できる",
    true,
    "面積を求めたり、分からない辺を面積から逆算したりできます。"
   ],
   [
    "perimeter",
    "周の長さを求めれば面積や辺が必ず分かる",
    false,
    "周の長さだけでは、長方形の面積は一般に決まりません。"
   ],
   [
    "equal",
    "分けた長方形の面積は必ず同じになる",
    false,
    "分割した長方形の大きさは同じとは限りません。"
   ]
  ]
 }
],indices=[0,4,8],levels=M.levels.slice(),other={id:"other",label:"別の考え方を使う／まだ決められない",fit:null,feedback:"この選択だけでは解法の妥当性を判定しません。自分の考え方と解答例を比べましょう。"};
const normalize=(row)=>({id:row[0],label:row[1],fit:row[2],feedback:row[3]});
function shuffle(items,seed){const list=[...items];let x=seed>>>0;for(let i=list.length-1;i>0;i--){x=(Math.imul(1664525,x)+1013904223)>>>0;const j=x%(i+1);[list[i],list[j]]=[list[j],list[i]]}return list}
function seedFor(s){let n=2166136261;for(const c of s){n=Math.imul(n^c.charCodeAt(0),16777619)}return n>>>0}
function item(topic,level,index){const u=units.find(x=>x.topic===topic);if(!u||!levels.includes(level)||!indices.includes(index))throw RangeError("strategy condition");const q=M.question(topic,index,level),id=version+":"+q.id;return {id,topic,level,index,question:q,choices:[...shuffle(u.choices.map(normalize),seedFor(id)),{...other}],reasons:[...shuffle(u.reasons.map(normalize),seedFor(id+":reason")),{...other,label:"自分の理由がある／まだ分からない"}],base:u.base,skill:u.skill}}
function session(topic,level,seed,count=4){if(!levels.includes(level)||!Number.isInteger(seed)||seed<0||seed>4294967295)throw RangeError("session");if(topic!=="mixed"){if(!units.some(u=>u.topic===topic))throw RangeError("topic");return shuffle(indices,seed).map(i=>item(topic,level,i))}if(![4,8].includes(count))throw RangeError("count");return shuffle(units,seed).slice(0,count).map((u,i)=>item(u.topic,level,indices[(seed+i)%indices.length]))}
function evaluate(r,choice,reason,raw,helped=false){const c=r.choices.find(x=>x.id===choice),why=r.reasons.find(x=>x.id===reason);if(!c||!why)throw RangeError("choice");const text=String(raw??"").trim(),valid=!text||!!M.parseAnswer(text);return {route:c.fit,routeFeedback:c.feedback,reason:why.fit,reasonFeedback:why.feedback,numeric:!!text&&valid&&M.correct(text,r.question.answer),answered:!!text,valid,helped:!!helped}}
function detail(r){return S.detail(r.question)}
function auxGeometry(r,choice){if(r.topic!=="auxiliary")return null;const v=r.question.values,W=v.W,H=v.H,w=v.w,h=v.mode===2?H*0.36:v.h,corner=[w,H-h],points=[[0,0],[w,0],corner,[W,H-h],[W,H],[0,H]],lines={vertical:[[corner,[w,H]]],horizontal:[[corner,[0,H-h]]],complete:[[[w,0],[W,0]],[[W,0],[W,H-h]]],diagonal:[[corner,[0,H]]]};return {W,H,w,h,points,lines:lines[choice]||[],schematic:v.mode===2,known:{W,H,w,h:v.mode===2?null:h},missing:v.mode===0?{mw:v.mw,mh:v.mh}:null}}
function auxWorked(r,choice){if(r.topic!=="auxiliary"||!["vertical","horizontal","complete"].includes(choice))return null;const v=r.question.values,{W,H,w,h,mw,mh,area}=v,left=w*H,top=w*mh,lower=W*h,rest=mw*h,full=W*H,missing=mw*mh;let steps,result;
 if(choice==="vertical"){if(v.mode===2){result=(area-left)/mw;steps=["左の長方形の面積："+w+"×"+H+"＝"+left+"cm²。","右下の長方形の面積："+area+"−"+left+"＝"+rest+"cm²。","その幅は"+W+"−"+w+"＝"+mw+"cm。右の縦辺："+rest+"÷"+mw+"＝"+result+"cm。"]}else{result=left+rest;steps=["左の長方形："+w+"×"+H+"＝"+left+"cm²。","右下の長方形："+mw+"×"+h+"＝"+rest+"cm²。","2つを足す："+left+"＋"+rest+"＝"+result+"cm²。"]}}
 else if(choice==="horizontal"){if(v.mode===2){result=(area-w*H)/(W-w);steps=["右の縦辺を□cmとすると、上左の長方形は "+w+"×("+H+"−□)、下全体は"+W+"×□。","上左と下の左側を合わせると"+w+"×"+H+"＝"+left+"cm²。下の右側は("+W+"−"+w+")×□。","面積の差："+area+"−"+left+"＝"+rest+"cm²。□＝"+rest+"÷"+mw+"＝"+result+"cm。"]}else{result=top+lower;steps=["上左の高さ："+H+"−"+h+"＝"+mh+"cm。","上左："+w+"×"+mh+"＝"+top+"cm²、下全体："+W+"×"+h+"＝"+lower+"cm²。",top+"＋"+lower+"＝"+result+"cm²。"]}}
 else{if(v.mode===2){result=H-(full-area)/mw;steps=["全体の長方形："+W+"×"+H+"＝"+full+"cm²。","欠けた面積："+full+"−"+area+"＝"+missing+"cm²。幅は"+W+"−"+w+"＝"+mw+"cm。","欠けた高さ："+missing+"÷"+mw+"＝"+mh+"cm。右の縦辺："+H+"−"+mh+"＝"+result+"cm。"]}else{result=full-missing;steps=["全体の長方形："+W+"×"+H+"＝"+full+"cm²。","欠けた長方形："+mw+"×"+mh+"＝"+missing+"cm²。",full+"−"+missing+"＝"+result+"cm²。"]}}
 return {choice,steps,result:String(result),check:"左と右下の面積は"+left+"＋"+rest+"＝"+area+"cm²、上左と下全体は"+top+"＋"+lower+"＝"+area+"cm²、全体から欠けた部分を引いても"+full+"−"+missing+"＝"+area+"cm²。"};
}
function report(results){return {total:results.length,numericCorrect:results.filter(r=>r.numeric).length,routeFit:results.filter(r=>r.route===true).length,routeUnrated:results.filter(r=>r.route===null).length,reasonFit:results.filter(r=>r.reason===true).length,reasonUnrated:results.filter(r=>r.reason===null).length,helped:results.filter(r=>r.helped).length}}
return {version,units,levels,indices,item,session,evaluate,detail,auxGeometry,auxWorked,report};
});
