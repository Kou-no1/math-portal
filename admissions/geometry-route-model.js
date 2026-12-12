(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MathGeometryRoute=factory()})(globalThis,function(){
"use strict";const version="GR1",stages=[
 {
  "id": "observe",
  "title": "形と向きの土台",
  "description": "形の特徴・位置・角度を見て説明する。",
  "number": "01"
 },
 {
  "id": "measure",
  "title": "長さと面積を考える",
  "description": "単位・底辺・高さ・比・移動の関係を整理する。",
  "number": "02"
 },
 {
  "id": "planar",
  "title": "補助線と相似",
  "description": "部分に分け、面積の関係を自分で組み立てる。",
  "number": "03"
 },
 {
  "id": "solid",
  "title": "立体を組み立てる",
  "description": "見えない部分・見え方・展開図を対応させる。",
  "number": "04"
 },
 {
  "id": "space",
  "title": "断面と空間の発展",
  "description": "切る・折る・回すことで空間の関係を捉える。",
  "number": "05"
 },
 {
  "id": "exam",
  "title": "受験図形へつなぐ",
  "description": "条件を読み、使える考え方を選び、計算で確かめる。",
  "number": "06"
 }
],goals=[
 {
  "id": "all",
  "title": "基礎から全部",
  "desc": "順番に図形を学ぶ"
 },
 {
  "id": "plane",
  "title": "平面図形を強くする",
  "desc": "面積・補助線・相似を中心に"
 },
 {
  "id": "solid",
  "title": "立体図形を強くする",
  "desc": "積み木・三面図・展開図・切断を中心に"
 },
 {
  "id": "entrance",
  "title": "中学受験の図形",
  "desc": "発展問題とその前提になる教材"
 }
],lessons=[
 {
  "id": "length",
  "stage": "observe",
  "title": "長さをそろえて比べる",
  "goal": "端をそろえて長さを比較する。",
  "check": "どうして端をそろえると比べられる？",
  "home": "鉛筆2本を同じ位置から並べる。",
  "href": "../foundation/#compare-length",
  "primary_id": "Q01",
  "secondary_ids": [],
  "prerequisites": [],
  "tags": [
   "plane",
   "solid"
  ]
 },
 {
  "id": "triangle",
  "stage": "observe",
  "title": "三角形のなかま",
  "goal": "辺の長さや形の特徴で分類する。",
  "check": "向きが変わっても同じ種類だと言える？",
  "home": "紙の三角形を回して分類する。",
  "href": "../foundation/#triangle",
  "primary_id": "G01",
  "secondary_ids": [
   "G02"
  ],
  "prerequisites": [
   "length"
  ],
  "tags": [
   "plane",
   "solid"
  ]
 },
 {
  "id": "quadrilateral",
  "stage": "observe",
  "title": "四角形のなかま",
  "goal": "平行・直角・辺の長さに注目する。",
  "check": "長方形と平行四辺形の共通点と違いは？",
  "home": "紙に四角形を描いて辺を比べる。",
  "href": "../foundation/#quadrilateral",
  "primary_id": "G01",
  "secondary_ids": [
   "G02",
   "G15"
  ],
  "prerequisites": [
   "triangle"
  ],
  "tags": [
   "plane",
   "solid"
  ]
 },
 {
  "id": "angle",
  "stage": "observe",
  "title": "角度を操作する",
  "goal": "辺の長さではなく開き具合を捉える。",
  "check": "辺を長くしても角度が変わらないのはなぜ？",
  "home": "紙の2辺を動かし、角度の開きを比べる。",
  "href": "../lab/#angle",
  "primary_id": "G15",
  "secondary_ids": [
   "G01"
  ],
  "prerequisites": [
   "triangle"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "mirror-point",
  "stage": "observe",
  "title": "線対称・点の位置",
  "goal": "折り目から同じ距離に点を置く。",
  "check": "対応する点は折り目から何マス離れる？",
  "home": "方眼紙を折り、対応点を重ねる。",
  "href": "../ability/mirror-lab.html?skill=G19",
  "primary_id": "G19",
  "secondary_ids": [
   "S03",
   "G15"
  ],
  "prerequisites": [
   "length"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "mirror-shape",
  "stage": "observe",
  "title": "線対称・図形の向き",
  "goal": "3点を対応させて反転した形を作る。",
  "check": "点の位置だけでなく向きも反転する？",
  "home": "紙を折って三角形の対応を確かめる。",
  "href": "../ability/mirror-lab.html?skill=G20",
  "primary_id": "G20",
  "secondary_ids": [
   "G19",
   "G02"
  ],
  "prerequisites": [
   "mirror-point",
   "triangle"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "rectangle-area",
  "stage": "measure",
  "title": "長方形の面積",
  "goal": "1cm四方の正方形を単位として面積を考える。",
  "check": "縦×横で面積が求められる理由は？",
  "home": "方眼紙に長方形を描き、マスを数える。",
  "href": "../lab/#area",
  "primary_id": "G05",
  "secondary_ids": [
   "Q02",
   "N06"
  ],
  "prerequisites": [
   "quadrilateral"
  ],
  "tags": [
   "plane",
   "solid"
  ]
 },
 {
  "id": "triangle-area",
  "stage": "measure",
  "title": "三角形・平行四辺形の面積",
  "goal": "底辺と高さを使う。",
  "check": "斜めの辺と高さを混同していない？",
  "home": "平行四辺形の端を切って長方形に移す（安全な紙作業）。",
  "href": "../foundation/#triangle-area",
  "primary_id": "G04",
  "secondary_ids": [
   "G05",
   "Q02"
  ],
  "prerequisites": [
   "rectangle-area"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "circle",
  "stage": "measure",
  "title": "円の半径と直径",
  "goal": "中心からの距離に注目する。",
  "check": "直径と半径の関係を説明できる？",
  "home": "円形の紙を半分に折って中心を探す。",
  "href": "../foundation/#circle",
  "primary_id": "G01",
  "secondary_ids": [
   "Q01"
  ],
  "prerequisites": [
   "length"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "circle-area",
  "stage": "measure",
  "title": "円の面積",
  "goal": "半径から面積を求める。",
  "check": "半径が2倍の円は面積が何倍？",
  "home": "大小の円を描いて面積の違いを予想する。",
  "href": "../foundation/#circle-area",
  "primary_id": "G04",
  "secondary_ids": [
   "G05",
   "Q02"
  ],
  "prerequisites": [
   "circle",
   "rectangle-area"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "ratio",
  "stage": "measure",
  "title": "比で分ける",
  "goal": "比の1つ分を共通の単位として考える。",
  "check": "比が2：3のとき全体は何つ分？",
  "home": "同じ長さの紙テープを2本・3本並べる。",
  "href": "../foundation/#ratio-share",
  "primary_id": "N10",
  "secondary_ids": [
   "N06",
   "Q01"
  ],
  "prerequisites": [
   "length"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "overlap",
  "stage": "measure",
  "title": "ずらした図形の重なり",
  "goal": "重なりと全体の面積を区別する。",
  "check": "重なる部分を二重に数えていない？",
  "home": "同じ長方形の紙をずらして重ねる。",
  "href": "./?topic=sliding-area&level=basic#exam",
  "primary_id": "G07",
  "secondary_ids": [
   "G06",
   "G04"
  ],
  "prerequisites": [
   "rectangle-area"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "auxiliary",
  "stage": "planar",
  "title": "補助線を選ぶ",
  "goal": "L字形を長方形に分ける・補う方法を比較する。",
  "check": "縦と横、どちらの補助線でも求められる？",
  "home": "L字形を描き、別の補助線を試す。",
  "href": "./strategy.html?topic=auxiliary&level=basic",
  "primary_id": "G04",
  "secondary_ids": [
   "G05",
   "G14"
  ],
  "prerequisites": [
   "rectangle-area"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "l-three",
  "stage": "planar",
  "title": "L字形を3つに分ける",
  "goal": "点を結んで2本の補助線を作る。",
  "check": "3つの部分に重なりやすき間がない？",
  "home": "方眼紙に同じ図を描いて2本の線を引く。",
  "href": "./geometry-builder.html?topic=l-three&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "G14",
   "G05"
  ],
  "prerequisites": [
   "auxiliary"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "same-height",
  "stage": "planar",
  "title": "共通の高さを見つける",
  "goal": "三角形の底辺と面積の関係を説明する。",
  "check": "高さが同じなら面積比は何の比？",
  "home": "同じ高さの三角形を3つ描く。",
  "href": "./geometry-builder.html?topic=same-height&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "G15",
   "N10"
  ],
  "prerequisites": [
   "triangle-area",
   "ratio"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "similarity",
  "stage": "planar",
  "title": "相似と対応する辺",
  "goal": "平行線から相似な三角形を見つける。",
  "check": "どの辺が対応するか指さして説明できる？",
  "home": "大きさの違う相似な三角形を紙に描く。",
  "href": "./?topic=similarity&level=basic#exam",
  "primary_id": "G02",
  "secondary_ids": [
   "G15",
   "N10"
  ],
  "prerequisites": [
   "triangle-area",
   "ratio"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "parallel-bands",
  "stage": "planar",
  "title": "平行な2本の補助線",
  "goal": "2つの相似な三角形の差を利用する。",
  "check": "中央の四角形をどの面積の差で表せる？",
  "home": "三角形を平行な線2本で分ける。",
  "href": "./geometry-builder.html?topic=parallel-bands&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "G02",
   "G15"
  ],
  "prerequisites": [
   "similarity",
   "same-height"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "trapezoid-diagonals",
  "stage": "planar",
  "title": "台形の対角線",
  "goal": "4つの三角形の相似・面積比を考える。",
  "check": "上下の面積比は底辺の比とどう関係する？",
  "home": "台形の対角線を描き、共通の高さを探す。",
  "href": "./geometry-builder.html?topic=trapezoid-diagonals&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "G02",
   "G15"
  ],
  "prerequisites": [
   "parallel-bands"
  ],
  "tags": [
   "plane"
  ]
 },
 {
  "id": "volume",
  "stage": "solid",
  "title": "直方体の体積",
  "goal": "1cmの立方体を数え、1層×層数で考える。",
  "check": "底面積×高さで体積を求められる理由は？",
  "home": "積み木を同じ数ずつ積む。",
  "href": "../lab/#volume",
  "primary_id": "S08",
  "secondary_ids": [
   "N06",
   "G05"
  ],
  "prerequisites": [
   "rectangle-area"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "stacks",
  "stage": "solid",
  "title": "見えない積み木",
  "goal": "高さの表から全体と隠れた部分を数える。",
  "check": "真上から見えない個数はどう求める？",
  "home": "高さの違う積み木を真上から見て数える。",
  "href": "./solid-thinking.html?topic=stacks&support=guide",
  "primary_id": "S08",
  "secondary_ids": [
   "S06",
   "N01"
  ],
  "prerequisites": [
   "volume"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "three-views",
  "stage": "solid",
  "title": "三面図と立体の構成",
  "goal": "3方向からの見え方を満たす立体をつくる。",
  "check": "同じ三面図でも積み方が違うことがある？",
  "home": "積み木を並べ、向きごとの見え方を描く。",
  "href": "./solid-thinking.html?topic=three-views&support=guide",
  "primary_id": "S07",
  "secondary_ids": [
   "S05",
   "S08"
  ],
  "prerequisites": [
   "stacks"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "net",
  "stage": "solid",
  "title": "展開図から立方体をつくる",
  "goal": "正方形6枚を組み合わせ、折ってできる形を考える。",
  "check": "6枚ならどんな形でも立方体になる？",
  "home": "空き箱を観察し、紙の展開図を折る。",
  "href": "../lab/#net",
  "primary_id": "G11",
  "secondary_ids": [
   "G05",
   "S07"
  ],
  "prerequisites": [
   "quadrilateral",
   "three-views"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "sections",
  "stage": "solid",
  "title": "水平・垂直断面",
  "goal": "切る方向と位置による断面積の変化を考える。",
  "check": "切断面と厚さ1cmの層を区別できる？",
  "home": "積み木を1層ずつ外し、面を比べる。",
  "href": "./solid-thinking.html?topic=sections&support=guide",
  "primary_id": "S07",
  "secondary_ids": [
   "S08",
   "G04"
  ],
  "prerequisites": [
   "stacks",
   "three-views"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "painted",
  "stage": "space",
  "title": "色を塗った立方体",
  "goal": "頂点・辺・面・内部の小立方体を区別する。",
  "check": "色が付かない積み木はどこにある？",
  "home": "積み木の外側だけを指で示す。",
  "href": "./?topic=painted-cube&level=basic#exam",
  "primary_id": "S08",
  "secondary_ids": [
   "S06",
   "G05"
  ],
  "prerequisites": [
   "volume",
   "stacks"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "holes",
  "stage": "space",
  "title": "交差する穴",
  "goal": "除いた部分の重なりを一度だけ数える。",
  "check": "2つの穴の体積を足すだけではなぜいけない？",
  "home": "紙に穴のある層の方眼図を描く。",
  "href": "./solid-thinking.html?topic=cross-holes&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "S08",
   "G06"
  ],
  "prerequisites": [
   "sections",
   "overlap"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "prism",
  "stage": "space",
  "title": "立体の切断と体積",
  "goal": "上面図の三角形と高さから三角柱の体積を求める。",
  "check": "底面積と高さをどこから読み取る？",
  "home": "紙に上面図と側面図を描く。",
  "href": "./?topic=prism-cut&level=basic#exam",
  "primary_id": "S07",
  "secondary_ids": [
   "G04",
   "S08"
  ],
  "prerequisites": [
   "sections",
   "triangle-area"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "corner-cut",
  "stage": "space",
  "title": "斜め切断の形",
  "goal": "立方体の辺と切断面の交点を数える。",
  "check": "平面が頂点を通るとき、同じ交点を重複して数えていない？",
  "home": "立方体の図に切る位置を紙上で描く。",
  "href": "./spatial-advanced.html?topic=corner-cut&support=guide",
  "primary_id": "S07",
  "secondary_ids": [
   "G14",
   "G04"
  ],
  "prerequisites": [
   "sections"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "vertical-cut",
  "stage": "space",
  "title": "斜めの垂直切断",
  "goal": "真上の図と三角柱の体積を対応させる。",
  "check": "切る位置を動かしても全体の体積は変わらない？",
  "home": "正方形に斜めの線を描き、両側の面積を比べる。",
  "href": "./spatial-advanced.html?topic=vertical-cut&support=guide",
  "primary_id": "G04",
  "secondary_ids": [
   "S07",
   "S08"
  ],
  "prerequisites": [
   "prism",
   "corner-cut"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "opposite",
  "stage": "space",
  "title": "展開図の向かい合う面",
  "goal": "折り上げる前に反対側の面を予測する。",
  "check": "向かい合う面は辺を共有する？",
  "home": "面に文字を書いた紙の展開図を折る。",
  "href": "./spatial-advanced.html?topic=net-opposite&support=predict",
  "primary_id": "G11",
  "secondary_ids": [
   "S05",
   "S07"
  ],
  "prerequisites": [
   "net"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "corner-face",
  "stage": "space",
  "title": "同じ頂点に集まる面",
  "goal": "印を付けた角に集まる3面を予測する。",
  "check": "1つの頂点に集まる面は何枚？",
  "home": "紙の展開図の角に印を付けて折る。",
  "href": "./spatial-advanced.html?topic=net-corner&support=predict",
  "primary_id": "G11",
  "secondary_ids": [
   "G14",
   "S05"
  ],
  "prerequisites": [
   "opposite"
  ],
  "tags": [
   "solid"
  ]
 },
 {
  "id": "area-ratio",
  "stage": "exam",
  "title": "三角形の面積比・逆算",
  "goal": "共通の高さを使い、未知の面積を求める。",
  "check": "底辺の比から全体の面積を逆算できる？",
  "home": "底辺の比を変えた三角形を描いて説明する。",
  "href": "./?topic=area-ratio&level=advanced#exam",
  "primary_id": "G04",
  "secondary_ids": [
   "N10",
   "N09"
  ],
  "prerequisites": [
   "same-height"
  ],
  "tags": [
   "plane",
   "entrance"
  ]
 },
 {
  "id": "similarity-area",
  "stage": "exam",
  "title": "相似の面積比",
  "goal": "長さの比の2乗と面積差から逆算する。",
  "check": "長さ2倍と面積2倍を混同していない？",
  "home": "1辺2倍の正方形を方眼紙で比べる。",
  "href": "./?topic=similarity-area&level=advanced#exam",
  "primary_id": "G02",
  "secondary_ids": [
   "G04",
   "N10"
  ],
  "prerequisites": [
   "similarity",
   "parallel-bands"
  ],
  "tags": [
   "plane",
   "entrance"
  ]
 },
 {
  "id": "trapezoid-cross",
  "stage": "exam",
  "title": "台形の面積比・逆算",
  "goal": "上下・左右の面積の関係から未知量を求める。",
  "check": "底辺比から4つの三角形の面積比を言える？",
  "home": "台形の図に4つの面積比を記入する。",
  "href": "./?topic=trapezoid-cross&level=advanced#exam",
  "primary_id": "G04",
  "secondary_ids": [
   "G02",
   "N10"
  ],
  "prerequisites": [
   "trapezoid-diagonals",
   "similarity-area"
  ],
  "tags": [
   "plane",
   "entrance"
  ]
 },
 {
  "id": "rotation-path",
  "stage": "exam",
  "title": "回転する点の道のり",
  "goal": "半径と中心角から円弧の長さを考える。",
  "check": "中心から遠い点の方が長く移動する理由は？",
  "home": "紙に同心円を描き、同じ角度の円弧を比べる。",
  "href": "./?topic=rotation-path&level=advanced#exam",
  "primary_id": "Q01",
  "secondary_ids": [
   "G15",
   "G02"
  ],
  "prerequisites": [
   "angle",
   "circle"
  ],
  "tags": [
   "plane",
   "entrance"
  ]
 },
 {
  "id": "lattice-path",
  "stage": "exam",
  "title": "格子の最短経路",
  "goal": "点を通る・通らない経路を条件別に数える。",
  "check": "右・上だけの移動で、なぜ左や下へ行かない？",
  "home": "方眼紙に経路を描き、重複しないよう数える。",
  "href": "./?topic=lattice-path&level=advanced#exam",
  "primary_id": "S04",
  "secondary_ids": [
   "R07",
   "S03"
  ],
  "prerequisites": [
   "quadrilateral"
  ],
  "tags": [
   "plane",
   "entrance"
  ]
 },
 {
  "id": "tunnel-volume",
  "stage": "exam",
  "title": "交差する穴の高さを逆算",
  "goal": "体積の差を断面積で割り、未知の高さを求める。",
  "check": "穴の共通部分を一度だけ数え、体積から高さを戻せる？",
  "home": "方眼図で2方向の穴が重なる部分を示す。",
  "href": "./?topic=tunnel-volume&level=advanced#exam",
  "primary_id": "G04",
  "secondary_ids": [
   "S08",
   "N09"
  ],
  "prerequisites": [
   "holes",
   "prism"
  ],
  "tags": [
   "solid",
   "entrance"
  ]
 }
],byId=new Map(lessons.map(l=>[l.id,l])),counts=[1,2,3];
function lesson(id){return byId.get(id)||null}
function parseGoal(raw){return goals.some(g=>g.id===raw)?raw:"all"}
function route(goal){const g=parseGoal(goal),selected=new Set();function visit(id){if(selected.has(id))return;const l=lesson(id);if(!l)throw Error("unknown lesson "+id);selected.add(id);for(const p of l.prerequisites)visit(p)}for(const l of lessons)if(g==="all"||l.tags.includes(g))visit(l.id);return lessons.filter(l=>selected.has(l.id))}
function stageGroups(goal){const selected=route(goal);return stages.map(s=>({...s,lessons:selected.filter(l=>l.stage===s.id)})).filter(s=>s.lessons.length)}
function plan(goal,start,count){const list=route(goal),n=counts.includes(count)?count:3,i=Math.max(0,list.findIndex(l=>l.id===start));return list.slice(i,i+n)}
function parseStart(goal,raw){const list=route(goal);return list.some(l=>l.id===raw)?raw:list[0]?.id||null}
// A short review plan ends at the requested lesson. Prefer its direct prerequisites,
// then the nearest earlier prerequisites of those lessons, never unrelated topics.
function prerequisitePlan(goal,start,count){
 const list=route(goal),target=lesson(parseStart(goal,start));if(!target)return [];
 const n=counts.includes(count)?count:3,ancestors=new Set();
 function visit(id){if(ancestors.has(id))return;const l=lesson(id);if(!l)return;ancestors.add(id);for(const p of l.prerequisites)visit(p)}
 for(const p of target.prerequisites)visit(p);
 const direct=list.filter(l=>target.prerequisites.includes(l.id)),chosen=new Set(direct.slice(-Math.max(0,n-1)).map(l=>l.id));
 if(n===1)chosen.clear();
 for(const l of [...list].reverse()){if(chosen.size>=n-1)break;if(ancestors.has(l.id))chosen.add(l.id)}
 return [...list.filter(l=>chosen.has(l.id)),target];
}
return {version,stages,goals,lessons,counts,lesson,parseGoal,route,stageGroups,plan,parseStart,prerequisitePlan};
});
