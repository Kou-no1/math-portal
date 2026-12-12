(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"),require("./solution-model.js"));else root.MathLearningPack=factory(root.MathAdmissions,root.MathAdmissionSolutions)})(globalThis,function(M,S){
"use strict";
const version="P1",parts=["questions","hints","solutions","guide"],levels=["basic","standard","advanced"],levelLabels={basic:"入門",standard:"標準",advanced:"発展"},definitions=[
{id:"diagram",code:"D",title:"図をかいて考える",subtitle:"線分図・面積図・ダイヤグラムなど8技法",kind:"math",rows:[["sumdiff","和差算・線分図","合計と差を図に書き、同じ部分と余分な部分を区別する。","合計と差はどこに書く？","../ability/#N17","積み木を2つの皿に分け、差を半分ずつ調整する。"],["ratio","比例配分・線分図","比の1つ分を同じ長さで描き、全体と求める部分を対応させる。","1つ分はいくつ？","../foundation/#ratio-share","同じ長さの紙テープを比の個数だけ並べる。"],["times","倍数算・線分図","小さい量を1つ分として、大きい量が何倍かを表す。","どちらを1と見る？","../foundation/#groups","同じ個数のおはじきのまとまりを並べる。"],["crane","つるかめ算・面積図","全てを一方だと仮定した長方形と差の面積を区別する。","1匹替えると何本増える？","../lab/#area","方眼紙に高さ2の長方形を描き、高さ4に置き換える。"],["travel","旅人算・ダイヤグラム","時間と位置を2つの軸にして、出会う地点を表す。","同じ時間でどれだけ進む？","../foundation/#unit-rate","2つのコマを1分ごとの距離だけ動かす。"],["cases","場合の数・樹形図","選択の順番に枝を描き、重複なく数える。","次に選べるものは何種類？","../ability/#R07","色や形の違うカードを組み合わせ、選び方を列挙する。"],["venn","集合・ベン図","両方に入る部分と、片方だけ・どちらでもない部分を分ける。","両方に当てはまるものを二重に数えていない？","../ability/#R03","2つの輪に、2条件のカードを分類する。"],["reverse-line","割合・二重数直線","基準量を1とし、数量と割合の対応を同じ位置に置く。","1に当たる量は何？","../lab/#ratio","100マスの図で全体と部分の割合を確認する。"]],indices:[1,3,5]},
{id:"special",code:"A",title:"特殊算を段階的に攻略する",subtitle:"流水算・時計算・ニュートン算・損益算・濃度算",kind:"math",rows:[["stream","流水算","上下流の速さと船自体の速さを分ける。","地面から見た速さと水から見た速さは同じ？","../ability/#N17","線分を2本並べ、上りと下りの速さの差を分ける。"],["clock-angle","時計算","長針・短針の相対的な速さを考える。","短針も動くとどうなる？","../lab/#angle","紙の時計で1分後の両方の針の位置を考える。"],["newton","ニュートン算","流入と排出を差し引き、初期量と時間の関係を整理する。","1分で実際に何L減る？","../ability/#N08","容器に入れる数・出す数をコインで表す。"],["profit","損益算","利益率・値引き率の基準量を確認する。","何を100%とする？","../lab/#ratio","原価・定価・売価を紙の表に並べる。"],["salt-mix","濃度算","全体の質量と食塩の質量を分けて考える。","水だけを加えたら何が変わらない？","../foundation/#unit-rate","食塩水を実際に作らず、数値を2列の表に整理する。"]],indices:[2,4,6]},
{id:"science",code:"S",title:"資料を読んで根拠を書く",subtitle:"理数5領域の3資料を使う計算・記述",kind:"science",rows:[["pulley-work","かっ車と仕事","複数条件を比較して選び、力と距離の積で説明する。","力だけでなく引く長さも比べた？","../ability/#K04","資料の数字を表に転記して、両方の条件を満たすか確認する。"],["gas-yield","気体の量と実験条件","反応する量の比較から、条件を一つずつ変える提案をする。","どちらの量が同じ条件？","../ability/#K04","家庭では薬品を用いず、表の条件を色分けして比べる。"],["pollination-fruit","受粉と実のでき方","条件の違いと割合を比較し、観察の限界を説明する。","花粉をつける操作だけが違う組は？","../ability/#K04","花を観察し、観察した事実と想像したことを分けて話す。"],["river-rain-lag","雨量と川の水位","時間のずれを見つけ、観測結果と推論を区別する。","雨量と水位は同じ時刻の何を表す？","../lab/#graphs","仮想資料を使って時刻ごとの増減を折れ線で表す。実河川の安全判断に使わない。"],["lunch-waste","給食の食べ残し","人数の違いを補正し、同じ条件で比較する。","総量だけで比較すると何が困る？","../foundation/#unit-rate","日ごとに人数が異なる仮想データを1人あたりに直す。食べる量や健康を評価しない。"]]}
];
const scienceHints={
 "pulley-work": [
  [
   "資料AのA・Bの引く力を見比べる。",
   "大きい力から小さい力を引こう。"
  ],
  [
   "資料BのCとBのひもの長さを見つける。",
   "Cの長さをBの長さで割ろう。"
  ],
  [
   "資料AとBの同じ装置の行を使う。",
   "問題文にある仕事の式へ力と距離を入れる。"
  ],
  [
   "資料Cの上限を2つ確認して、A・B・Cを一つずつ調べる。",
   "選んだ理由と、力×距離の関係を別々の文で説明する。"
  ]
 ],
 "gas-yield": [
  [
   "資料AのXの質量に注目。",
   "指定された質量と同じ行の気体の体積を読む。"
  ],
  [
   "資料Bの2つのYの量に対応する行を読む。",
   "増えた量は、変化後の体積から変化前を引く。"
  ],
  [
   "資料Cの指定されたXの質量の行だけを見る。",
   "3回の体積を足して、測定した回数で割る。"
  ],
  [
   "資料AとBで何を一定にしたか比べる。",
   "資料Cの平均も使い、次はどの量だけ変えるとよいか説明する。"
  ]
 ],
 "pollination-fruit": [
  [
   "資料Aの花の数と資料Bの実ができた花の数を対応させる。",
   "割合は部分÷全体×100。"
  ],
  [
   "BとCそれぞれの実ができた割合を計算する。",
   "割合の差を求めるので、2つの百分率を引く。"
  ],
  [
   "資料Cで指定された組の3つの実の行を使う。",
   "種子数の合計÷調べた実の個数。"
  ],
  [
   "資料Aで、袋の有無が同じで操作だけが異なる組を探す。",
   "資料Bの割合を根拠にし、昆虫と風を区別する観察をしたかも確かめる。"
  ]
 ],
 "river-rain-lag": [
  [
   "資料Aは各時刻までの1時間分の雨量だよ。",
   "9時の直後から12時までに対応する3つの行を足す。"
  ],
  [
   "資料Bの水位をすべて比べ、最大値を見つける。",
   "最大値から9時の水位を引く。"
  ],
  [
   "資料B・Cそれぞれで最大の観測値の行を探す。",
   "2つの時刻の差を求める。"
  ],
  [
   "雨量が0になった時間帯と、その前後のBの水位を照合する。",
   "両地点の最大値の時刻を比較し、1時間ごとの観測で分からないことを書く。"
  ]
 ],
 "lunch-waste": [
  [
   "資料Bの人数と資料Cの重さを対応させる。",
   "kgをgに直してから人数で割る。"
  ],
  [
   "資料Aで試み前の日を選び、2日分の人数と重さを別々に足す。",
   "合計の重さをgに直し、延べ人数で割る。"
  ],
  [
   "希望量を相談した日に絞って資料B・Cを読む。",
   "日ごとの値を単純平均せず、重さの合計÷人数の合計を使う。"
  ],
  [
   "資料Aから同じ献立の前後の組を作る。",
   "各日の1人あたりの量を比べ、原因を確かめるための追加調査を提案する。"
  ]
 ]
},guideDetails={
 "sumdiff": [
  "差を両方の量に足してしまう",
  "同じ長さの部分を指してもらい、差が片方だけにあるか確認する。",
  "同じ部分を2つ作ってから差をつける。"
 ],
 "ratio": [
  "比の数をそのまま実際の長さにしてしまう",
  "全体を比の合計で分けたときの1つ分を説明してもらう。",
  "同じ長さの紙テープの本数と実際の長さを分けて表す。"
 ],
 "times": [
  "何倍かを足し算の差と混同する",
  "基準にする小さい量を指し、同じ大きさが何個あるか尋ねる。",
  "同じ個数のまとまりを数え、合計と1つ分を比べる。"
 ],
 "crane": [
  "全部を仮定したときの数と、実際の差を混同する",
  "面積図の下段と上段が何を表すか説明してもらう。",
  "1匹を置き換える前後の足の本数を具体的に比べる。"
 ],
 "travel": [
  "速さと道のりを同じ量として扱う",
  "横軸と縦軸の単位、同じ時刻の位置を指してもらう。",
  "1分進めるたびに位置を記録する。"
 ],
 "cases": [
  "同じ組合せを繰り返したり、枝を落としたりする",
  "最初の選択を固定し、次の選択をすべて列挙できるか確かめる。",
  "選択を1つ固定して整理した後、別の選択に移る。"
 ],
 "venn": [
  "重なる部分を2回足してしまう",
  "両方に入る人が全体の中で何回数えられているか尋ねる。",
  "2つの輪の重なる部分にカードを1枚ずつ置く。"
 ],
 "reverse-line": [
  "比較する量を基準の1と取り違える",
  "どの量に1が対応するか、2本の数直線上で指してもらう。",
  "100マスの全体と一部を対応させる。"
 ],
 "stream": [
  "上りと下りの速さの差を流速そのものと考える",
  "静水の速さを真ん中にし、流れの分が上下でどう違うか尋ねる。",
  "上下2本の線分に共通部分と差を描く。"
 ],
 "clock-angle": [
  "短針が時の目盛りに止まっていると考える",
  "1分前後の両方の針の進み方を説明してもらう。",
  "紙の時計で短針と長針を別々の速さで進める。"
 ],
 "newton": [
  "排出量だけで水が減ると考える",
  "1分間に入る量と出る量を分けて数えてもらう。",
  "コインを加える操作と取り除く操作を交互に行う。"
 ],
 "profit": [
  "利益率と値引き率の基準が同じだと考える",
  "原価・定価のうち、どれに対する割合か尋ねる。",
  "原価を100とした表で定価と売価を順番に計算する。"
 ],
 "salt-mix": [
  "濃度の単純平均をどんな重さにも使う",
  "2つの食塩水の全体の質量と食塩の質量を分けて書けるか確かめる。",
  "質量の違う2つの仮想食塩水の表を作る。"
 ],
 "pulley-work": [
  "引く力の小ささだけで条件を選ぶ",
  "力と距離を別々に読み、両方の制約を言えるか確かめる。",
  "資料の値を2条件の表に整理し、満たす・満たさないを確認する。"
 ],
 "gas-yield": [
  "一つの条件の頭打ちをすべての条件に当てはめる",
  "資料AとBで一定にした量と変えた量を指してもらう。",
  "紙上で追加比較の条件を一つだけ変更する。実験は行わない。"
 ],
 "pollination-fruit": [
  "袋の有無と受粉操作の違いを混同する",
  "比較する2組で異なる条件を一つずつ言ってもらう。",
  "表の同じ条件と異なる条件をマークする。"
 ],
 "river-rain-lag": [
  "雨量と水位の変化を同じ時点の現象と考える",
  "雨量0の時間帯と水位の測定時点を指してもらう。",
  "仮想データを時刻順に並べ、未観測の時刻を区別する。"
 ],
 "lunch-waste": [
  "人数の異なる日を総量だけで比べる",
  "1人あたりに直した理由と、同じ献立を選ぶ理由を尋ねる。",
  "仮想資料で人数と総量を変え、比較の基準を確かめる。"
 ]
};
const packs=definitions.map(d=>({id:d.id,code:d.code,title:d.title,subtitle:d.subtitle,kind:d.kind,units:d.rows.length,questionCount:d.kind==="science"?d.rows.length*4:d.rows.length*3}));
function parsePack(raw){return packs.some(p=>p.id===raw)?raw:"diagram"}
function parsePart(raw){return parts.includes(raw)?raw:"questions"}
function getPack(id){const d=definitions.find(p=>p.id===id);if(!d)throw RangeError("pack");const p=packs.find(p=>p.id===id);const units=d.rows.map(([topic,title,goal,ask,base,home],u)=>{
const code=version+"-"+d.code+String(u+1).padStart(2,"0"),guide={goal,ask,base,home,observe:guideDetails[topic][0],check:guideDetails[topic][1],retry:guideDetails[topic][2]};
if(d.kind==="science"){const c=M.cases.find(x=>x.id===topic);if(!c)throw Error("missing case "+topic);return {code,title,topic,guide,caseId:c.id,case:c,writtenGuide:S.writtenGuide(c),href:"./?case="+encodeURIComponent(topic)+"#science",items:c.questions.map((q,i)=>({id:code+"-"+(i+1),sourceId:c.id+":"+i,...q,hints:scienceHints[topic][i]}))}}
return {code,title,topic,guide,items:levels.map((level,i)=>{const q=M.question(topic,d.indices[i],level);return {id:code+"-"+(i+1),sourceId:q.id,level,levelLabel:levelLabels[level],hints:[...q.hints],question:q,detail:S.detail(q),href:"./?topic="+encodeURIComponent(topic)+"&level="+level+"&q="+d.indices[i]+(id==="diagram"?"#technique":"#exam")}})}
});
return {...p,version,units}
}
function normalizePaper(raw){if(typeof raw!=="string"||raw.length>32)return null;const s=raw.normalize("NFKC").trim().toUpperCase();return /^P1-[DAS]\d{2}(?:-[1-4])?$/.test(s)?s:null}
function findPaper(raw){const id=normalizePaper(raw);if(!id)return null;for(const def of packs){const p=getPack(def.id);for(const u of p.units){const item=u.items.find(q=>q.id===id);if(u.code!==id&&!item)continue;const result={id,unit:u.code,pack:p.id,title:u.title,kind:p.kind,base:u.guide.base,sourceId:item?.sourceId||u.caseId||null};if(p.kind==="science")return {...result,href:u.href,item:item?{number:u.items.indexOf(item)+1}:null};return {...result,item:item?{number:u.items.indexOf(item)+1}:null,items:(item?[item]:u.items).map(q=>({id:q.id,sourceId:q.sourceId,levelLabel:q.levelLabel,href:q.href}))}}}return null}
return {version,parts,packs,parsePack,parsePart,getPack,normalizePaper,findPaper};
});
