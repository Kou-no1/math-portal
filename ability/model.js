(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathAbility=m})(globalThis,function(){
 "use strict";
 const source={version:"0.2",date:"2026-12-10",totalNodes:100,scope:"math-portal subset",status:"design-proposal"};
 const nodes=[
 {
  "id": "Q01",
  "name": "大きさ・長さの直接比較",
  "prerequisites": [],
  "parent_id": null,
  "goal": "長さや大きさを比較する"
 },
 {
  "id": "Q02",
  "name": "間接比較と任意単位",
  "prerequisites": [
   "Q01"
  ],
  "parent_id": null,
  "goal": "共通の道具を介して比較する"
 },
 {
  "id": "Q05",
  "name": "重さの比較とつり合い",
  "prerequisites": [
   "Q01",
   "N02"
  ],
  "parent_id": null,
  "goal": "重さの大小と等しさを予測する"
 },
 {
  "id": "N01",
  "name": "一対一対応・計数",
  "prerequisites": [],
  "parent_id": null,
  "goal": "一つずつ対応づけて最後の数を全体の数と捉える"
 },
 {
  "id": "N02",
  "name": "同数・多少・差",
  "prerequisites": [
   "N01"
  ],
  "parent_id": null,
  "goal": "配置に惑わされず数を比較する"
 },
 {
  "id": "N03",
  "name": "数の保存",
  "prerequisites": [
   "N01",
   "N02"
  ],
  "parent_id": null,
  "goal": "並べ替え後も個数が変わらないと理解する"
 },
 {
  "id": "N04",
  "name": "数の合成・分解",
  "prerequisites": [
   "N01"
  ],
  "parent_id": null,
  "goal": "5や10などのまとまりを複数の方法で作る"
 },
 {
  "id": "N05",
  "name": "増減・差の更新",
  "prerequisites": [
   "N02",
   "N04"
  ],
  "parent_id": null,
  "goal": "ものを追加・除去し結果を考える"
 },
 {
  "id": "N06",
  "name": "一対多対応・まとまり",
  "prerequisites": [
   "N01",
   "N04"
  ],
  "parent_id": null,
  "goal": "同数のグループを単位として扱う"
 },
 {
  "id": "N07",
  "name": "等分・包含・余り",
  "prerequisites": [
   "N06",
   "N02"
  ],
  "parent_id": null,
  "goal": "同じ数ずつ配る・何組作れるかを考える"
 },
 {
  "id": "N08",
  "name": "移動と総数保存",
  "prerequisites": [
   "N03",
   "N05"
  ],
  "parent_id": null,
  "goal": "グループ間の移動で総数と差の変化を区別する"
 },
 {
  "id": "N09",
  "name": "逆思考",
  "prerequisites": [
   "N05",
   "N04"
  ],
  "parent_id": null,
  "goal": "結果と変化から最初の数を求める"
 },
 {
  "id": "N10",
  "name": "連続量の等分",
  "prerequisites": [
   "Q01",
   "N02"
  ],
  "parent_id": null,
  "goal": "同じ大きさに分けることを考える"
 },
 {
  "id": "N12",
  "name": "補数・不足分",
  "prerequisites": [
   "N04",
   "N02"
  ],
  "parent_id": "N04",
  "goal": "目標数と既知部分から不足数を考える"
 },
 {
  "id": "N14",
  "name": "変化量と結果の区別",
  "prerequisites": [
   "N02",
   "N05"
  ],
  "parent_id": "N05",
  "goal": "増減した数と変化後の数を区別する"
 },
 {
  "id": "N16",
  "name": "移動による双方の更新",
  "prerequisites": [
   "N08",
   "N14"
  ],
  "parent_id": "N08",
  "goal": "一方から移すと他方が増えると理解する"
 },
 {
  "id": "N17",
  "name": "二群の均等化",
  "prerequisites": [
   "N16",
   "N12"
  ],
  "parent_id": "N08",
  "goal": "移動だけで同数にする方法を考える"
 },
 {
  "id": "S01",
  "name": "自分の上下前後左右",
  "prerequisites": [],
  "parent_id": null,
  "goal": "身体を基準に方向を捉える"
 },
 {
  "id": "S02",
  "name": "他者基準と方向切替",
  "prerequisites": [
   "S01"
  ],
  "parent_id": null,
  "goal": "相手や物の向きを基準に位置を捉える"
 },
 {
  "id": "S03",
  "name": "位置の対応・座標の準備",
  "prerequisites": [
   "S01"
  ],
  "parent_id": null,
  "goal": "別の盤面の同じ位置を対応させる"
 },
 {
  "id": "S04",
  "name": "経路と順序",
  "prerequisites": [
   "S01",
   "S03"
  ],
  "parent_id": null,
  "goal": "指示を順番に実行し位置を更新する"
 },
 {
  "id": "S05",
  "name": "視点変換",
  "prerequisites": [
   "S02",
   "S03"
  ],
  "parent_id": null,
  "goal": "観察者の位置からの見え方を予測する"
 },
 {
  "id": "S06",
  "name": "遮蔽・奥行き",
  "prerequisites": [
   "S03"
  ],
  "parent_id": null,
  "goal": "見える部分と隠れた部分を区別する"
 },
 {
  "id": "S07",
  "name": "立体の投影",
  "prerequisites": [
   "S05",
   "S06",
   "G01"
  ],
  "parent_id": null,
  "goal": "方向別の輪郭を予測する"
 },
 {
  "id": "S08",
  "name": "立体を構成する単位",
  "prerequisites": [
   "S06",
   "N01"
  ],
  "parent_id": null,
  "goal": "見えない支持部分も考えて個数を求める"
 },
 {
  "id": "G01",
  "name": "形の識別・属性",
  "prerequisites": [],
  "parent_id": null,
  "goal": "輪郭の特徴を捉える"
 },
 {
  "id": "G02",
  "name": "形の不変性・同定",
  "prerequisites": [
   "G01"
  ],
  "parent_id": null,
  "goal": "位置や向きが変わっても同じ形と捉える"
 },
 {
  "id": "G03",
  "name": "模写・位置再現",
  "prerequisites": [
   "G01",
   "S03"
  ],
  "parent_id": null,
  "goal": "端点・辺・位置関係を再現する"
 },
 {
  "id": "G04",
  "name": "図形の分解",
  "prerequisites": [
   "G01",
   "G02"
  ],
  "parent_id": null,
  "goal": "全体を部分に分けて形を捉える"
 },
 {
  "id": "G05",
  "name": "図形の構成",
  "prerequisites": [
   "G02",
   "G04"
  ],
  "parent_id": null,
  "goal": "部分から全体を構成する"
 },
 {
  "id": "G06",
  "name": "重なりと輪郭追跡",
  "prerequisites": [
   "G01",
   "S06"
  ],
  "parent_id": null,
  "goal": "複数の図形の輪郭を追う"
 },
 {
  "id": "G07",
  "name": "平行移動・重ね合わせ",
  "prerequisites": [
   "G03",
   "G06"
  ],
  "parent_id": null,
  "goal": "基準をそろえて図形を合成する"
 },
 {
  "id": "G08",
  "name": "反転・線対称",
  "prerequisites": [
   "S02",
   "G03"
  ],
  "parent_id": null,
  "goal": "軸を基準に位置と向きを反転する"
 },
 {
  "id": "G11",
  "name": "平面と立体の変換",
  "prerequisites": [
   "G05",
   "S07"
  ],
  "parent_id": null,
  "goal": "立体を面に分けて組み戻す"
 },
 {
  "id": "L01",
  "name": "語彙・動作語",
  "prerequisites": [],
  "parent_id": null,
  "goal": "もの・動作を言葉で表す"
 },
 {
  "id": "L04",
  "name": "特徴・関係語",
  "prerequisites": [
   "L01"
  ],
  "parent_id": null,
  "goal": "共通点・反対語・位置語を表す"
 },
 {
  "id": "R01",
  "name": "単一属性の分類",
  "prerequisites": [
   "G01"
  ],
  "parent_id": null,
  "goal": "共通の特徴でまとめる"
 },
 {
  "id": "R02",
  "name": "異同と分類基準",
  "prerequisites": [
   "R01",
   "L04"
  ],
  "parent_id": null,
  "goal": "共通点と相違点を別々に説明する"
 },
 {
  "id": "R03",
  "name": "複数属性・基準変更",
  "prerequisites": [
   "R02"
  ],
  "parent_id": null,
  "goal": "二つの条件で分類し基準を切り替える"
 },
 {
  "id": "R04",
  "name": "規則性・系列",
  "prerequisites": [
   "G01",
   "N01"
  ],
  "parent_id": null,
  "goal": "反復や変化の規則を見つける"
 },
 {
  "id": "R05",
  "name": "条件適用と探索",
  "prerequisites": [
   "R04",
   "S04"
  ],
  "parent_id": null,
  "goal": "ルールに従い選択肢を絞る"
 },
 {
  "id": "R07",
  "name": "複合条件・計画",
  "prerequisites": [
   "R03",
   "R05"
  ],
  "parent_id": null,
  "goal": "複数条件を保ちながら解法を考える"
 },
 {
  "id": "K04",
  "name": "予測・観察・検証",
  "prerequisites": [
   "Q02",
   "L04"
  ],
  "parent_id": null,
  "goal": "予測を実験・観察で確かめる"
 },
 {
  "id": "G14",
  "name": "点と線の対応",
  "prerequisites": [
   "S03"
  ],
  "parent_id": "G03",
  "goal": "指定点を結び線の接続を再現する"
 },
 {
  "id": "G15",
  "name": "線分の方向と間隔",
  "prerequisites": [
   "G14"
  ],
  "parent_id": "G03",
  "goal": "横・縦・斜めの方向と間隔を再現する"
 },
 {
  "id": "G19",
  "name": "軸からの距離対応",
  "prerequisites": [
   "S03",
   "G15"
  ],
  "parent_id": "G08",
  "goal": "鏡映された点の位置を軸から等距離に置く"
 },
 {
  "id": "G20",
  "name": "鏡映時の方向変換",
  "prerequisites": [
   "G19",
   "G02"
  ],
  "parent_id": "G08",
  "goal": "非対称の部品の位置と向きを反転する"
 }
];
 const groups=[
 {
  "id": "number",
  "title": "数・たし算・ひき算",
  "preview": "●●● ＋ ●●",
  "description": "数える・分ける・増えた数を考える",
  "ids": [
   "N01",
   "N02",
   "N03",
   "N04",
   "N12",
   "N05",
   "N14",
   "N09"
  ]
 },
 {
  "id": "groups",
  "title": "かけ算・わり算・割合",
  "preview": "●● ／ ●● ／ ●●",
  "description": "まとまり・等分・移動を考える",
  "ids": [
   "N06",
   "N07",
   "N08",
   "N16",
   "N17",
   "N10"
  ]
 },
 {
  "id": "shape",
  "title": "長さ・図形・立体",
  "preview": "△ ＋ △ → ◇",
  "description": "くらべる・分ける・組み立てる",
  "ids": [
   "Q01",
   "Q02",
   "Q05",
   "G01",
   "G04",
   "G07",
   "G08",
   "G19",
   "G20",
   "G11",
   "S08"
  ]
 },
 {
  "id": "thinking",
  "title": "文章題・規則・資料",
  "preview": "3 → 6 → 9 → □",
  "description": "数量の関係や条件、根拠を整理する",
  "ids": [
   "R04",
   "R03",
   "R05",
   "R07",
   "K04"
  ]
 }
];
 const activities=[
 {
  "primary_id": "N01",
  "secondary_ids": [],
  "title": "10までの数を数える",
  "url": "../foundation/#count",
  "home": "コインを一つずつ動かして数え、最後の数が全部の数か説明する。",
  "status": "related-practice"
 },
 {
  "primary_id": "N02",
  "secondary_ids": [
   "N01"
  ],
  "title": "多い方と差を見つける",
  "url": "./number-lab.html?skill=N02",
  "home": "ボタンを2列に並べ、1つずつ対応させて多い方と差を確かめる。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "N03",
  "secondary_ids": [
   "N02"
  ],
  "title": "並べ替えて数を確かめる",
  "url": "./number-lab.html?skill=N03",
  "home": "同じ6個の積み木を並べ直す。数える前に個数が変わるか予想し、数えて確かめる。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "N04",
  "secondary_ids": [
   "N01",
   "N12"
  ],
  "title": "位取りブロックでまとまりを作る",
  "url": "../lab/#place",
  "home": "7個の積み木を2つの皿に分け、分け方を変えても全体は7個だと確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "N12",
  "secondary_ids": [
   "N04"
  ],
  "title": "10にするための不足分を考える",
  "url": "../foundation/#make-ten",
  "home": "10マスの紙に7個のボタンを置き、あといくつで10かを確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "N05",
  "secondary_ids": [
   "N04"
  ],
  "title": "合わせる場面を足し算にする",
  "url": "../foundation/#first-add",
  "home": "皿に4個、別の皿に3個を用意し、加える前と後を声に出して表す。",
  "status": "related-practice"
 },
 {
  "primary_id": "N14",
  "secondary_ids": [
   "N05",
   "N02"
  ],
  "title": "取り去る場面と引き算",
  "url": "../foundation/#first-sub",
  "home": "8個から3個を取り、取った数と残った数を別々に指す。",
  "status": "related-practice"
 },
 {
  "primary_id": "N09",
  "secondary_ids": [
   "N05",
   "N04"
  ],
  "title": "□を使った式で逆に考える",
  "url": "../foundation/#unknown",
  "home": "箱にいくつか入れ、2個足して7個にする。最初の個数を予想して確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "N06",
  "secondary_ids": [
   "N04"
  ],
  "title": "かけ算をまとまりから考える",
  "url": "../foundation/#groups",
  "home": "2個ずつ4皿に配り、1皿の数・皿の数・全体の数を別々に言う。",
  "status": "related-practice"
 },
 {
  "primary_id": "N07",
  "secondary_ids": [
   "N06",
   "N02"
  ],
  "title": "3年生の文章題（等分・余りなど）",
  "url": "../story/?grade=3",
  "home": "14個を3皿に同じ数ずつ配り、余った数を確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "N08",
  "secondary_ids": [
   "N03",
   "N05"
  ],
  "title": "移動の前後で全部の数と差を比べる",
  "url": "./number-lab.html?skill=N08",
  "home": "2つの皿に5個と3個。1個を移す前後で全部の個数と両方の差を比べる。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "N16",
  "secondary_ids": [
   "N08",
   "N14"
  ],
  "title": "移動したあとの両方の数を考える",
  "url": "./number-lab.html?skill=N16",
  "home": "4個と2個の皿を用意し、左から右に1個移して両方の個数を別々に書く。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "N17",
  "secondary_ids": [
   "N16",
   "N12"
  ],
  "title": "2つの皿を同じ数にする",
  "url": "./number-lab.html?skill=N17",
  "home": "8個と4個の皿から、数を増減せず両方を同じ数にする方法を試す。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "N10",
  "secondary_ids": [
   "Q01",
   "N02"
  ],
  "title": "分数を図でくらべる",
  "url": "../lab/#fractions",
  "home": "同じ大きさの紙をそれぞれ2等分と4等分し、半分の大きさを重ねて確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "Q01",
  "secondary_ids": [],
  "title": "端をそろえて長さをくらべる",
  "url": "../foundation/#compare-length",
  "home": "鉛筆2本を片端でそろえ、どちらがどれだけ長いか比べる。",
  "status": "related-practice"
 },
 {
  "primary_id": "Q02",
  "secondary_ids": [
   "Q01"
  ],
  "title": "かさの単位を考える",
  "url": "../foundation/#capacity",
  "home": "同じカップを使って2つの容器の水の量を比較する。こぼれない場所で大人と行う。",
  "status": "related-practice"
 },
 {
  "primary_id": "Q05",
  "secondary_ids": [
   "Q01",
   "N02"
  ],
  "title": "重さの単位を考える",
  "url": "../foundation/#mass",
  "home": "安全な小物2つを家庭用はかりで量り、予想と結果を比べる。",
  "status": "related-practice"
 },
 {
  "primary_id": "G01",
  "secondary_ids": [],
  "title": "三角形を辺の特徴で見分ける",
  "url": "../foundation/#triangle",
  "home": "紙に描いた形から辺や角の数が同じものを集める。",
  "status": "related-practice"
 },
 {
  "primary_id": "G04",
  "secondary_ids": [
   "G01",
   "G02"
  ],
  "title": "補助線を使って面積を求める",
  "url": "../admissions/?topic=auxiliary#exam",
  "home": "方眼紙にL字を描き、2つの長方形に分ける方法を考える。",
  "status": "related-practice"
 },
 {
  "primary_id": "G07",
  "secondary_ids": [
   "G03",
   "G06"
  ],
  "title": "移動した図形の重なりを考える",
  "url": "../admissions/?topic=sliding-area#exam",
  "home": "同じ四角い紙を少しずらして重ね、重なった部分と重ならない部分を指す。",
  "status": "related-practice"
 },
 {
  "primary_id": "G08",
  "secondary_ids": [
   "S02",
   "G03"
  ],
  "title": "点や三角形を折り目の向こうにうつす",
  "url": "./mirror-lab.html?skill=G08",
  "home": "紙を半分に折って折り目を付け、開いて左右の点を折り目から同じ距離に打つ。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "G11",
  "secondary_ids": [
   "G05",
   "S07"
  ],
  "title": "展開図から立方体を組み立てる",
  "url": "../lab/#net",
  "home": "空き箱を観察し、どの面が隣り合うかを予想する。",
  "status": "related-practice"
 },
 {
  "primary_id": "S08",
  "secondary_ids": [
   "S06",
   "N01"
  ],
  "title": "立方体を積んで体積を考える",
  "url": "../lab/#volume",
  "home": "積み木を3段に積み、見えない部分も含めて何個あるか予想してから数える。",
  "status": "related-practice"
 },
 {
  "primary_id": "R04",
  "secondary_ids": [
   "N01"
  ],
  "title": "数列の規則を見つける",
  "url": "../admissions/?topic=sequence#exam",
  "home": "2、4、6と書いたカードの次を予想し、どんな規則か話す。",
  "status": "related-practice"
 },
 {
  "primary_id": "R03",
  "secondary_ids": [
   "R02"
  ],
  "title": "2つの条件をベン図で整理する",
  "url": "../admissions/?topic=venn#technique",
  "home": "赤いものと丸いものを紙の2つの円に分け、両方に当てはまるものを中央に置く。",
  "status": "related-practice"
 },
 {
  "primary_id": "R05",
  "secondary_ids": [
   "R04",
   "S04"
  ],
  "title": "順序の条件から候補を絞る",
  "url": "../admissions/?topic=ordering#exam",
  "home": "3枚の名前カードを用意し、AはBより前、Cは最後、などの条件で並べる。",
  "status": "related-practice"
 },
 {
  "primary_id": "R07",
  "secondary_ids": [
   "R03",
   "R05"
  ],
  "title": "温度・予算・面積の条件で選ぶ",
  "url": "../admissions/?case=school-shade-plan#science",
  "home": "3つのおやつの価格を書き、予算と個数の2条件を同時に満たす組合せを探す。",
  "status": "related-practice"
 },
 {
  "primary_id": "K04",
  "secondary_ids": [
   "Q02",
   "L04"
  ],
  "title": "観察の時間・天気をそろえて比べる",
  "url": "../admissions/?case=insect-survey#science",
  "home": "同じ長さの時間で2か所を観察し、数え方や条件が同じか確かめる。",
  "status": "related-practice"
 },
 {
  "primary_id": "G19",
  "secondary_ids": [
   "S03",
   "G15"
  ],
  "title": "折り目から同じ距離に点を置く",
  "url": "./mirror-lab.html?skill=G19",
  "home": "方眼紙を半分に折り、折り目から2マスの点を打つ。反対側にも2マスの点を打って重なるか確かめる。",
  "status": "dedicated-practice"
 },
 {
  "primary_id": "G20",
  "secondary_ids": [
   "G19",
   "G02"
  ],
  "title": "対応する3つの点で三角形を反転する",
  "url": "./mirror-lab.html?skill=G20",
  "home": "方眼紙に三角形を描き、折り目の反対側に対応する3点を打つ。紙を折って辺の向きも重なるか確かめる。",
  "status": "dedicated-practice"
 }
];
 const byId=new Map(nodes.map(n=>[n.id,n])),byActivity=new Map(activities.map(a=>[a.primary_id,a]));
 function node(id){return byId.get(id)||null}
 function activity(id){return byActivity.get(id)||null}
 function prerequisites(id){return (node(id)?.prerequisites||[]).map(node)}
 function next(id){return nodes.filter(n=>n.prerequisites.includes(id)&&byActivity.has(n.id))}
 function parseHash(hash){const id=String(hash||"").replace(/^#/,"");return byId.has(id)?id:null}
 return {source,nodes,groups,activities,node,activity,prerequisites,next,parseHash};
});
