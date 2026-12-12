(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathGeometryLessons=m})(globalThis,function(){
"use strict";
const version="GL1",aims=[
 {
  "id": "position",
  "icon": "● → □",
  "title": "位置・経路",
  "objective": "行と列を対応させ、矢印の順序に沿って位置を説明する。",
  "intro": "机の上で鉛筆を上・下・右・左に動かし、基準となる位置を確かめる。",
  "activities": [
   [
    "おなじ ばしょ",
    "../ability/shape-start.html?topic=position&level=1",
    "同じマスを選び、上から何番目・左から何番目かを話す。"
   ],
   [
    "やじるし みち",
    "../ability/shape-start.html?topic=path&level=2",
    "進む前に到着位置を予想し、回答後の段階図解で確かめる。"
   ]
  ],
  "materials": [
   "方眼紙",
   "おはじき"
  ],
  "classTask": "ペアで方眼上の位置を伝える。聞き手は指示どおりに置き、互いの位置を照合する。",
  "homeTask": "方眼紙とおはじきで位置を伝え合う。親子で出題する役を交代する。",
  "prompt": "上から何番目、左から何番目？ 矢印の順番を変えるとどうなる？",
  "observe": "基準と行・列を指差しや言葉で対応させられるか。"
 },
 {
  "id": "direction",
  "icon": "↑ ↶",
  "title": "左右・視点",
  "objective": "自分と相手の向きを区別し、見る位置が変わったときの位置関係を考える。",
  "intro": "同じ向き・向かい合う向きで右手を示し、誰の右かを確かめる。",
  "activities": [
   [
    "ロボットの 左・右",
    "../ability/direction-lab.html?topic=relative&level=1",
    "ロボットの前を指差し、ロボットの左右を予想して答える。"
   ],
   [
    "見る ばしょを 変える",
    "../ability/direction-lab.html?topic=viewpoint&level=2",
    "見る人の位置を基準にした方眼の変換を確認する。"
   ]
  ],
  "materials": [
   "矢印を書いた紙",
   "小さな目印"
  ],
  "classTask": "ペアで矢印カードの向きを変え、カードの右側に目印を置く。",
  "homeTask": "親子で矢印カードを回し、カードの左右に目印を置きながら考える。",
  "prompt": "誰の右かな？ 見る人が反対側にいるとどうなる？",
  "observe": "自分の左右とロボットの左右を区別できるか。"
 },
 {
  "id": "transform",
  "icon": "↻ ｜",
  "title": "回転・反転",
  "objective": "回転の中心と反転の軸を基準に、図形の位置・向きの変化を区別する。",
  "intro": "紙に描いた非対称の形を回す場合と裏返す場合を見比べる。",
  "activities": [
   [
    "くるっと まわす",
    "../ability/shape-start.html?topic=turn&level=1",
    "中心から見た向きを予想し、回答後の5段階図解で確かめる。"
   ],
   [
    "かがみの かたち",
    "../ability/shape-start.html?topic=mirror&level=1",
    "折り目を基準にして反転した形を選び、図解を見比べる。"
   ]
  ],
  "materials": [
   "非対称の紙の形",
   "方眼紙"
  ],
  "classTask": "形を回す・裏返す操作を交互に行い、対応するマスをペアで指差す。",
  "homeTask": "紙の形を90度回す・裏返す。予想と実物を見比べる。",
  "prompt": "どこを中心に回した？ 裏返すと何が変わった？",
  "observe": "回転と反転の違いを具体的な操作で示せるか。"
 },
 {
  "id": "compose",
  "icon": "△ ＋ □",
  "title": "形の組み合わせ",
  "objective": "分解と合成を通して、すき間・重なり・辺の対応を考える。",
  "intro": "紙の三角形を2枚並べ、組み合わせ方を予想する。",
  "activities": [
   [
    "かたちの工房",
    "../ability/shape-workshop.html?topic=assemble&level=1",
    "2つのパーツを動かし、すき間と重なりを確かめる。"
   ],
   [
    "三角形の パズル",
    "../ability/shape-puzzle.html?topic=triangles&level=1",
    "三角形を回転・移動して目標の図形を作る。"
   ]
  ],
  "materials": [
   "紙の図形パーツ",
   "方眼紙"
  ],
  "classTask": "同じパーツで別の形を作り、辺の合わせ方をペアに説明する。",
  "homeTask": "紙の図形パーツで別の形を作り、どう組み合わせたか話す。",
  "prompt": "どの辺を合わせるとすき間がなくなる？ 別の作り方はある？",
  "observe": "重なりやすき間を見つけ、位置を直せるか。"
 },
 {
  "id": "solid",
  "icon": "▣ → ▦",
  "title": "立体の見え方",
  "objective": "見る方向と積み木の列を対応させ、正面図や側面図を説明する。",
  "intro": "小さな積み木を並べ、正面と横から実際に見比べる。",
  "activities": [
   [
    "積み木の 見え方",
    "../ability/shape-start.html?topic=view&level=1",
    "正面図を予想し、回答後に高さ表と列の重なりを確認する。"
   ],
   [
    "三面図を 考える",
    "../admissions/solid-thinking.html?topic=three-views&support=guide",
    "上・正面・右からの見え方の違いを操作しながら確かめる。"
   ]
  ],
  "materials": [
   "同じ大きさの積み木",
   "方眼紙"
  ],
  "classTask": "ペアで積み木を積み、別の向きから見た形を方眼に記録して比べる。",
  "homeTask": "積み木や同じ大きさの箱を積み、見る位置を変えて形を描く。",
  "prompt": "手前の積み木に隠れるのはどれ？ その列の一番高いところは？",
  "observe": "同じ列の高さを比較し、見える形を説明できるか。"
 },
 {
  "id": "area",
  "icon": "▦ ＝ ▱",
  "title": "分け方・面積",
  "objective": "同じ単位で面積を比べ、図形の分け方と計算を結びつける。",
  "intro": "方眼に長方形を描き、単位正方形の個数を数える。",
  "activities": [
   [
    "面積の操作",
    "../lab/#area",
    "長方形を操作し、たて・横と面積の関係を確かめる。"
   ],
   [
    "L字形の補助線",
    "../admissions/geometry-builder.html?topic=l-three&support=guide",
    "L字形を長方形に分け、重なりなく面積を足す考え方を確かめる。"
   ]
  ],
  "materials": [
   "方眼紙",
   "定規"
  ],
  "classTask": "同じL字形を別の分け方で求め、面積が一致する理由を話し合う。",
  "homeTask": "方眼紙でL字形を作り、分け方を変えて面積を比べる。",
  "prompt": "どの部分を足した？ 重なったり数え忘れたりしていない？",
  "observe": "分けた図形と式の各部分を対応させられるか。"
 },
 {
  "id": "route",
  "icon": "↑ ↷ ★",
  "title": "命令・経路",
  "objective": "命令を順に実行し、進むこととその場で回転することを区別する。",
  "intro": "机の上で矢印カードを回し、回転と前進の違いを確かめる。",
  "activities": [
   [
    "ロボットみちパズル",
    "../ability/robot-route.html?level=1",
    "前進・回転の命令を並べ、1つずつ実行して修正する。"
   ],
   [
    "ロボットみちパズル 発展編",
    "../ability/robot-route-plus.html?topic=repeat",
    "繰り返しカードと展開した命令数の違いを確かめる。"
   ]
  ],
  "materials": [
   "矢印カード",
   "方眼紙とコマ"
  ],
  "classTask": "命令カードをペアで並べ、一人が読み上げ、もう一人がコマを動かす。",
  "homeTask": "方眼紙で命令を並べ、親子でコマを交代して動かす。",
  "prompt": "今どちらを向いている？ 回転だけではどこが変わる？",
  "observe": "命令を順番に追い、誤りがあった命令を見直せるか。"
 },
 {
  "id": "create",
  "icon": "◇ ★",
  "title": "自由制作・問題交換",
  "objective": "自分で形や迷路を作り、作り方やルールを相手に伝える。",
  "intro": "完成させたい形や迷路を考え、守る条件を一つ決める。",
  "activities": [
   [
    "タングラム自由工房",
    "../ability/tangram-studio.html",
    "7枚のピースで自由に形を作り、重なりを確認する。"
   ],
   [
    "ロボット迷路工房",
    "../ability/robot-maze.html",
    "迷路を作り、解けるか確認して試遊する。必要なら問題コードやプリントを使う。"
   ]
  ],
  "materials": [
   "紙と鉛筆",
   "必要に応じて事前印刷したピース・迷路"
  ],
  "classTask": "作品や問題をペアで交換する。迷路は可解性を確認してから渡す。",
  "homeTask": "作品を見せ合い、作った迷路を親子で解く。印刷は必要な場合だけ行う。",
  "prompt": "どんな工夫をした？ 相手にも分かるルールになっている？",
  "observe": "自分で条件を考え、相手の反応から作品や問題を直せるか。"
 }
],contexts=[{id:"class",title:"授業・学級"},{id:"home",title:"家庭・個別"}],durations=[5,10,20,45];
const schedules={5:[1,3,1],10:[2,6,2],20:[3,7,7,3],45:[5,12,12,10,6]};
const parseAim=id=>aims.some(a=>a.id===id)?id:"position",parseContext=id=>contexts.some(c=>c.id===id)?id:"class",parseDuration=raw=>durations.includes(Number(raw))?Number(raw):10;
function plan(id,context,minutes){if(!aims.some(a=>a.id===id)||!contexts.some(c=>c.id===context)||!durations.includes(minutes))throw RangeError("lesson selection");const a=aims.find(x=>x.id===id),physical=context==="class"?a.classTask:a.homeTask,parts=[{kind:"intro",title:"予想・導入",minutes:schedules[minutes][0],instruction:a.intro}];
 const activity=(i,m)=>({kind:"activity",title:a.activities[i][0],minutes:m,href:a.activities[i][1],instruction:a.activities[i][2]});
 parts.push(activity(0,schedules[minutes][1]));if(minutes===45)parts.push(activity(1,schedules[minutes][2]));if(minutes===20||minutes===45)parts.push({kind:"physical",title:"具体物で 試す",minutes:schedules[minutes][minutes===45?3:2],instruction:physical});parts.push({kind:"reflect",title:"説明・振り返り",minutes:schedules[minutes].at(-1),instruction:a.prompt+" "+a.observe});
 return {id,context,minutes,title:a.title,objective:a.objective,materials:[...a.materials],parts,observe:a.observe,prompt:a.prompt,notes:["時間は指導案の目安です。全問を解き終える必要はありません。","児童の様子に合わせて中断・変更して構いません。能力診断や学年配当ではありません。",...(context==="home"&&minutes===45?["家庭では長時間を一度に行わず、休憩や日を分けても構いません。"]:[])]}
}
return {version,aims,contexts,durations,parseAim,parseContext,parseDuration,plan};
});
