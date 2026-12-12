(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MathNumberRoute=factory()})(globalThis,function(){
"use strict";const version="NR1",stages=[
 {
  "id": "sense",
  "title": "数の土台",
  "description": "数える・比べる・10のまとまり",
  "number": "01"
 },
 {
  "id": "operations",
  "title": "計算の意味と逆思考",
  "description": "まとまり・移動・未知の数",
  "number": "02"
 },
 {
  "id": "relations",
  "title": "量と割合・数量関係",
  "description": "分数・比・線分図・逆算",
  "number": "03"
 },
 {
  "id": "patterns",
  "title": "整数と規則性",
  "description": "約数・倍数・周期・群数列",
  "number": "04"
 },
 {
  "id": "logic",
  "title": "場合の数・条件推理",
  "description": "樹形図・順序・集合・経路",
  "number": "05"
 },
 {
  "id": "applications",
  "title": "複数条件の受験算数",
  "description": "量の変化・条件整理・検算",
  "number": "06"
 }
],goals=[
 {
  "id": "all",
  "title": "基礎から全部",
  "desc": "6段階を順に学ぶ"
 },
 {
  "id": "number",
  "title": "数と計算の意味",
  "desc": "数・計算・割合・逆算"
 },
 {
  "id": "pattern",
  "title": "整数と規則を見つける",
  "desc": "倍数・周期・数列"
 },
 {
  "id": "logic",
  "title": "条件を整理して解く",
  "desc": "場合の数・推理・複数条件"
 }
],lessons=[
 {
  "id": "count",
  "stage": "sense",
  "title": "数を一つずつ数える",
  "goal": "最後の数と全体の個数をつなぐ。",
  "check": "並び方が変わっても数えられる？",
  "home": "積み木を一つずつ移して数える。",
  "href": "../foundation/#count",
  "primary_id": "N01",
  "secondary_ids": [],
  "prerequisites": [],
  "tags": [
   "number",
   "pattern",
   "logic"
  ],
  "preview": "● ● ● ●\n1  2  3  4"
 },
 {
  "id": "compare",
  "stage": "sense",
  "title": "多さと差を見つける",
  "goal": "一対一対応で差を捉える。",
  "check": "対応しない分は何個？",
  "home": "ボタンを上下2列に並べて比べる。",
  "href": "../ability/number-lab.html?skill=N02",
  "primary_id": "N02",
  "secondary_ids": [
   "N01"
  ],
  "prerequisites": [
   "count"
  ],
  "tags": [
   "number"
  ],
  "preview": "● ● ● ●\n○ ○ ○"
 },
 {
  "id": "conserve",
  "stage": "sense",
  "title": "並べ方と数の保存",
  "goal": "間隔と個数を区別する。",
  "check": "並べ直すだけで数は変わる？",
  "home": "同じ5個を詰めたり離したりする。",
  "href": "../ability/number-lab.html?skill=N03",
  "primary_id": "N03",
  "secondary_ids": [
   "N02"
  ],
  "prerequisites": [
   "compare"
  ],
  "tags": [
   "number"
  ],
  "preview": "●●●●●\n●　●　●　●　●"
 },
 {
  "id": "make-ten",
  "stage": "sense",
  "title": "10のまとまり",
  "goal": "不足分と全体を考える。",
  "check": "7と何を合わせると10？",
  "home": "10マスに7個置き空きを数える。",
  "href": "../foundation/#make-ten",
  "primary_id": "N04",
  "secondary_ids": [
   "N12"
  ],
  "prerequisites": [
   "count"
  ],
  "tags": [
   "number",
   "pattern"
  ],
  "preview": "■■■■■\n■■□□□"
 },
 {
  "id": "add",
  "stage": "sense",
  "title": "合わせる場面",
  "goal": "別々の数を一つの全体にする。",
  "check": "何と何を合わせた式？",
  "home": "2皿のおはじきを合わせる。",
  "href": "../foundation/#first-add",
  "primary_id": "N05",
  "secondary_ids": [
   "N04"
  ],
  "prerequisites": [
   "make-ten"
  ],
  "tags": [
   "number"
  ],
  "preview": "●●● ＋ ●● → ●●●●●"
 },
 {
  "id": "sub",
  "stage": "sense",
  "title": "取り去る場面",
  "goal": "減らした数と残りを区別する。",
  "check": "引く数と残りは同じ意味？",
  "home": "8個から3個を別の皿に移す。",
  "href": "../foundation/#first-sub",
  "primary_id": "N14",
  "secondary_ids": [
   "N05"
  ],
  "prerequisites": [
   "add"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "8個 → 3個を取る → 残り □"
 },
 {
  "id": "place",
  "stage": "sense",
  "title": "位取りとまとまり",
  "goal": "10個を一つのまとまりにする。",
  "check": "10が3つと1が4つで何？",
  "home": "10個ずつ束にする。",
  "href": "../lab/#place",
  "primary_id": "N06",
  "secondary_ids": [
   "N04"
  ],
  "prerequisites": [
   "make-ten"
  ],
  "tags": [
   "number",
   "pattern"
  ],
  "preview": "十 十 十 ｜一 一 一 一"
 },
 {
  "id": "groups",
  "stage": "operations",
  "title": "かけ算の意味",
  "goal": "一つ分といくつ分を区別する。",
  "check": "3個ずつ4皿をどう表す？",
  "home": "同じ数ずつ皿に配る。",
  "href": "../foundation/#groups",
  "primary_id": "N06",
  "secondary_ids": [
   "N04"
  ],
  "prerequisites": [
   "place"
  ],
  "tags": [
   "number",
   "pattern"
  ],
  "preview": "●●●｜●●●｜●●●｜●●●"
 },
 {
  "id": "divide",
  "stage": "operations",
  "title": "等分・余りの文章題",
  "goal": "同数ずつ配り余りを扱う。",
  "check": "配り切れない分はどう表す？",
  "home": "14個を3皿に等分する。",
  "href": "../story/?grade=3",
  "primary_id": "N07",
  "secondary_ids": [
   "N06"
  ],
  "prerequisites": [
   "groups"
  ],
  "tags": [
   "number",
   "pattern"
  ],
  "preview": "○ ○ ○（3皿）\n14個 → 同じ数ずつ＋余り"
 },
 {
  "id": "move",
  "stage": "operations",
  "title": "移動しても全体は同じ",
  "goal": "移動で総数と差を比べる。",
  "check": "一方が減ると他方は？",
  "home": "5個と3個の皿で1個移す。",
  "href": "../ability/number-lab.html?skill=N08",
  "primary_id": "N08",
  "secondary_ids": [
   "N03",
   "N05"
  ],
  "prerequisites": [
   "conserve",
   "sub"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "左5　→1個→　右3"
 },
 {
  "id": "update",
  "stage": "operations",
  "title": "移動後の両方の数",
  "goal": "両方の数を同時に更新する。",
  "check": "移した数と差の変化は同じ？",
  "home": "左4・右2から左の1個を右へ。",
  "href": "../ability/number-lab.html?skill=N16",
  "primary_id": "N16",
  "secondary_ids": [
   "N08",
   "N14"
  ],
  "prerequisites": [
   "move"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "左4 −1 ｜右2 ＋1"
 },
 {
  "id": "equalize",
  "stage": "operations",
  "title": "2つの群を同じ数に",
  "goal": "移動だけで同数にする。",
  "check": "差をどう変えれば同じ数？",
  "home": "6個と2個を同じ数にする。",
  "href": "../ability/number-lab.html?skill=N17",
  "primary_id": "N17",
  "secondary_ids": [
   "N16",
   "N12"
  ],
  "prerequisites": [
   "update"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "●●●●●● ⇄ ●●"
 },
 {
  "id": "unknown",
  "stage": "operations",
  "title": "□を使った逆思考",
  "goal": "結果から元の数を求める。",
  "check": "何を逆に計算する？",
  "home": "箱に2個足して7個にする。",
  "href": "../foundation/#unknown",
  "primary_id": "N09",
  "secondary_ids": [
   "N05",
   "N04"
  ],
  "prerequisites": [
   "add",
   "sub"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "□ ＋ 2 ＝ 7"
 },
 {
  "id": "decimal",
  "stage": "relations",
  "title": "小数の単位",
  "goal": "0.1のいくつ分か考える。",
  "check": "0.4は0.1の何個分？",
  "home": "10等分した紙テープを使う。",
  "href": "../foundation/#decimal",
  "primary_id": "N10",
  "secondary_ids": [
   "N06"
  ],
  "prerequisites": [
   "place",
   "groups"
  ],
  "tags": [
   "number"
  ],
  "preview": "■■■■□□□□□□（10等分）"
 },
 {
  "id": "fraction",
  "stage": "relations",
  "title": "分数の単位",
  "goal": "等分した部分を数える。",
  "check": "分母と分子は何を表す？",
  "home": "同じ長さの紙を5等分する。",
  "href": "../foundation/#fraction",
  "primary_id": "N10",
  "secondary_ids": [
   "N07"
  ],
  "prerequisites": [
   "divide"
  ],
  "tags": [
   "number"
  ],
  "preview": "■■□□□（5等分のうち2つ）"
 },
 {
  "id": "unit-rate",
  "stage": "relations",
  "title": "単位量あたり",
  "goal": "一つ分をそろえて比較する。",
  "check": "量が違うとき何をそろえる？",
  "home": "同じ品物の個数と値段を比べる。",
  "href": "../foundation/#unit-rate",
  "primary_id": "N07",
  "secondary_ids": [
   "N06",
   "Q02"
  ],
  "prerequisites": [
   "divide"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "4個＝360円\n1個＝□円"
 },
 {
  "id": "ratio",
  "stage": "relations",
  "title": "比で分ける",
  "goal": "全体を共通の単位で表す。",
  "check": "2：3の全体は何つ分？",
  "home": "紙テープを2：3に分ける。",
  "href": "../foundation/#ratio-share",
  "primary_id": "N10",
  "secondary_ids": [
   "N06"
  ],
  "prerequisites": [
   "fraction",
   "unit-rate"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "A　■■\nB　■■■"
 },
 {
  "id": "reverse-line",
  "stage": "relations",
  "title": "割合を数直線で逆算",
  "goal": "基準量1と対応する量をそろえる。",
  "check": "1に対応する量は何？",
  "home": "0と1の位置をそろえた数直線を描く。",
  "href": "./?topic=reverse-line&level=basic#exam",
  "primary_id": "N09",
  "secondary_ids": [
   "N10"
  ],
  "prerequisites": [
   "ratio",
   "unknown"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "量　：0 ─ □ ─ ？\n割合：0 ─ 0.5 ─ 1"
 },
 {
  "id": "sumdiff",
  "stage": "relations",
  "title": "和差算と線分図",
  "goal": "合計と差から同じ部分を考える。",
  "check": "合計から差を取り除く理由は？",
  "home": "紙テープで同じ部分と差を表す。",
  "href": "./?topic=sumdiff&level=basic#exam",
  "primary_id": "N09",
  "secondary_ids": [
   "N02",
   "N04"
  ],
  "prerequisites": [
   "compare",
   "unknown"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "A ━━━━━━\nB ━━━━"
 },
 {
  "id": "times",
  "stage": "relations",
  "title": "倍数算と線分図",
  "goal": "基準となる一つ分を決める。",
  "check": "3倍と1倍の全体は何倍？",
  "home": "同じ長さの紙を1本と3本並べる。",
  "href": "./?topic=times&level=basic#exam",
  "primary_id": "N06",
  "secondary_ids": [
   "N10",
   "N09"
  ],
  "prerequisites": [
   "ratio",
   "sumdiff"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "A ■■■\nB ■"
 },
 {
  "id": "equivalent",
  "stage": "relations",
  "title": "相当算",
  "goal": "残った割合から全体を求める。",
  "check": "残りは全体のどれだけ？",
  "home": "5等分した紙の2つを隠す。",
  "href": "./?topic=equivalent&level=basic#exam",
  "primary_id": "N09",
  "secondary_ids": [
   "N10"
  ],
  "prerequisites": [
   "reverse-line"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "■■■□□（全体5つ分）"
 },
 {
  "id": "common",
  "stage": "patterns",
  "title": "公倍数・公約数",
  "goal": "共通する倍数と約数を探す。",
  "check": "両方に現れる倍数は？",
  "home": "3と4の倍数を数直線に印す。",
  "href": "../foundation/#common-number",
  "primary_id": "R04",
  "secondary_ids": [
   "N06",
   "R03"
  ],
  "prerequisites": [
   "groups",
   "divide"
  ],
  "tags": [
   "pattern"
  ],
  "preview": "3,6,9,12…\n4,8,12…"
 },
 {
  "id": "divisors",
  "stage": "patterns",
  "title": "約数の個数",
  "goal": "積の組合せを漏れなく探す。",
  "check": "同じ積になる組をどう数える？",
  "home": "12個のタイルで長方形を作る。",
  "href": "./?topic=divisors&level=basic#exam",
  "primary_id": "R05",
  "secondary_ids": [
   "N06",
   "R04"
  ],
  "prerequisites": [
   "common"
  ],
  "tags": [
   "pattern",
   "logic"
  ],
  "preview": "12＝1×12＝2×6＝3×4"
 },
 {
  "id": "sequence",
  "stage": "patterns",
  "title": "等差の規則性",
  "goal": "差から何番目の数か考える。",
  "check": "増え方は一定？",
  "home": "積み木を毎回2個ずつ増やす。",
  "href": "./?topic=sequence&level=basic#exam",
  "primary_id": "R04",
  "secondary_ids": [
   "N05"
  ],
  "prerequisites": [
   "add",
   "groups"
  ],
  "tags": [
   "pattern"
  ],
  "preview": "3 → 5 → 7 → □"
 },
 {
  "id": "remainders",
  "stage": "patterns",
  "title": "余りと周期",
  "goal": "周期と位置を対応させる。",
  "check": "一周した後はどこに戻る？",
  "home": "3種類の形を順に並べる。",
  "href": "./?topic=remainders&level=basic#exam",
  "primary_id": "R04",
  "secondary_ids": [
   "N07"
  ],
  "prerequisites": [
   "divide",
   "sequence"
  ],
  "tags": [
   "pattern",
   "logic"
  ],
  "preview": "△ ○ □ ｜△ ○ □ ｜△ …"
 },
 {
  "id": "multiple-count",
  "stage": "patterns",
  "title": "倍数の重なり",
  "goal": "共通部分を二重に数えない。",
  "check": "2の倍数と3の倍数の重なりは？",
  "home": "1から20の両方の倍数に印す。",
  "href": "./?topic=multiple-count&level=basic#exam",
  "primary_id": "R03",
  "secondary_ids": [
   "R04",
   "N06"
  ],
  "prerequisites": [
   "common",
   "divisors"
  ],
  "tags": [
   "pattern",
   "logic"
  ],
  "preview": "2: 2,4,6,8…\n3: 3,6,9…"
 },
 {
  "id": "grouped-sequence",
  "stage": "patterns",
  "title": "群数列と累計",
  "goal": "群の長さと累計から位置を探す。",
  "check": "何群までで何個になる？",
  "home": "1個、2個、3個と並べる。",
  "href": "./?topic=grouped-sequence&level=basic#exam",
  "primary_id": "R04",
  "secondary_ids": [
   "N06",
   "N09"
  ],
  "prerequisites": [
   "sequence",
   "groups"
  ],
  "tags": [
   "pattern",
   "logic"
  ],
  "preview": "1 ｜1 2 ｜1 2 3 ｜…"
 },
 {
  "id": "cases",
  "stage": "logic",
  "title": "場合の数と樹形図",
  "goal": "枝を作り抜けと重複を防ぐ。",
  "check": "最初の選択ごとに数えられる？",
  "home": "2種類の上着と3種類の下着を組み合わせる。",
  "href": "./?topic=cases&level=basic#exam",
  "primary_id": "R05",
  "secondary_ids": [
   "R03",
   "N06"
  ],
  "prerequisites": [
   "groups"
  ],
  "tags": [
   "logic"
  ],
  "preview": "A → 1・2・3\nB → 1・2・3"
 },
 {
  "id": "ordering",
  "stage": "logic",
  "title": "論理的推理と順序",
  "goal": "条件を満たす順序を絞る。",
  "check": "どの条件が順序を決める？",
  "home": "記号カードを並べ替える。",
  "href": "./?topic=ordering&level=basic#exam",
  "primary_id": "R07",
  "secondary_ids": [
   "R05"
  ],
  "prerequisites": [
   "cases"
  ],
  "tags": [
   "logic"
  ],
  "preview": "AはBより前\n□ → □ → □"
 },
 {
  "id": "venn",
  "stage": "logic",
  "title": "集合と重なり",
  "goal": "2集合の共通部分を区別する。",
  "check": "両方に当てはまる部分は？",
  "home": "2条件でカードを分ける。",
  "href": "./?topic=venn&level=basic#exam",
  "primary_id": "R03",
  "secondary_ids": [
   "R02",
   "N02"
  ],
  "prerequisites": [
   "compare",
   "cases"
  ],
  "tags": [
   "logic"
  ],
  "preview": "Aだけ ｜ AとB ｜ Bだけ"
 },
 {
  "id": "lattice-path",
  "stage": "logic",
  "title": "格子の最短経路",
  "goal": "右・上への移動を数える。",
  "check": "途中の点までの経路数をどう足す？",
  "home": "方眼紙で経路を描く。",
  "href": "./?topic=lattice-path&level=basic#exam",
  "primary_id": "S04",
  "secondary_ids": [
   "R07",
   "R05"
  ],
  "prerequisites": [
   "cases",
   "ordering"
  ],
  "tags": [
   "logic"
  ],
  "preview": "┌─┬─┐\n├─┼─┤  ↑→\n└─┴─┘"
 },
 {
  "id": "work",
  "stage": "applications",
  "title": "仕事算",
  "goal": "全体を共通の量として一日分を考える。",
  "check": "全体の仕事を何単位とおく？",
  "home": "作業カードを日ごとに分ける。",
  "href": "./?topic=work&level=basic#exam",
  "primary_id": "N06",
  "secondary_ids": [
   "N07",
   "R05"
  ],
  "prerequisites": [
   "common",
   "unit-rate"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "全体の仕事：□□□□□□\n1日分 → □"
 },
 {
  "id": "newton",
  "stage": "applications",
  "title": "ニュートン算",
  "goal": "増える量と減る量を別に扱う。",
  "check": "正味の変化はどう求める？",
  "home": "毎回同じ数を足し別の数を取る。",
  "href": "./?topic=newton&level=basic#exam",
  "primary_id": "N14",
  "secondary_ids": [
   "N09",
   "R07"
  ],
  "prerequisites": [
   "update",
   "work"
  ],
  "tags": [
   "logic"
  ],
  "preview": "前の量 ＋ 増加 − 減少 → 次の量"
 },
 {
  "id": "profit",
  "stage": "applications",
  "title": "損益算",
  "goal": "原価・定価・売価の基準を区別する。",
  "check": "何を100%とする？",
  "home": "架空の買い物で基準量を図にする。",
  "href": "./?topic=profit&level=basic#exam",
  "primary_id": "N09",
  "secondary_ids": [
   "N10",
   "R05"
  ],
  "prerequisites": [
   "reverse-line",
   "ratio"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "原価 → 定価 → 売価\n　　基準を確認"
 },
 {
  "id": "salt-mix",
  "stage": "applications",
  "title": "食塩水の混合と濃度",
  "goal": "食塩の量と全体の重さを区別する。",
  "check": "混合前後で保存される量は？",
  "home": "表で全体と食塩の重さを整理する。",
  "href": "./?topic=salt-mix&level=basic#exam",
  "primary_id": "N08",
  "secondary_ids": [
   "N10",
   "R07"
  ],
  "prerequisites": [
   "fraction",
   "ratio",
   "move"
  ],
  "tags": [
   "number",
   "logic"
  ],
  "preview": "食塩水A ＋ 食塩水B\n食塩の重さ：A＋B"
 }
],byId=new Map(lessons.map(l=>[l.id,l])),counts=[1,2,3];
function lesson(id){return byId.get(id)||null}
function parseGoal(raw){return goals.some(g=>g.id===raw)?raw:"all"}
function route(goal){const g=parseGoal(goal),selected=new Set();function visit(id){if(selected.has(id))return;const l=lesson(id);if(!l)throw Error("unknown lesson "+id);selected.add(id);for(const p of l.prerequisites)visit(p)}for(const l of lessons)if(g==="all"||l.tags.includes(g))visit(l.id);return lessons.filter(l=>selected.has(l.id))}
function stageGroups(goal){const selected=route(goal);return stages.map(s=>({...s,lessons:selected.filter(l=>l.stage===s.id)})).filter(s=>s.lessons.length)}
function plan(goal,start,count){const list=route(goal),n=counts.includes(count)?count:3,i=Math.max(0,list.findIndex(l=>l.id===start));return list.slice(i,i+n)}
function parseStart(goal,raw){const list=route(goal);return list.some(l=>l.id===raw)?raw:list[0]?.id||null}
return {version,stages,goals,lessons,counts,lesson,parseGoal,route,stageGroups,plan,parseStart};
});
