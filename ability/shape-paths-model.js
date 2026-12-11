(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapePaths=m})(globalThis,function(){
"use strict";
const version="SH1",raw=[
 {
  "id": "position",
  "title": "ばしょ・みち",
  "desc": "同じマスや、矢印で進む場所を考える",
  "ability": [
   "S01",
   "S02",
   "S03",
   "S04"
  ],
  "steps": [
   [
    "おなじ ばしょ",
    "お手本と同じ場所をタップ。",
    "./shape-start.html?topic=position&level=1",
    "タップ"
   ],
   [
    "やじるし みち",
    "矢印の順番に1マスずつ進もう。",
    "./shape-start.html?topic=path&level=1",
    "タップ"
   ],
   [
    "ながい みち",
    "2つ以上の矢印を順番にたどる。",
    "./shape-start.html?topic=path&level=2",
    "タップ"
   ]
  ]
 },
 {
  "id": "copy",
  "title": "てん・せん・かたち",
  "desc": "見た形をまねして、じぶんで作る",
  "ability": [
   "G01",
   "G03",
   "G14",
   "G15"
  ],
  "steps": [
   [
    "マスを ぬる",
    "お手本と同じマスをぬろう。",
    "./shape-start.html?topic=copy&level=1",
    "タップ"
   ],
   [
    "てんを つなぐ",
    "点を2つ選んで線を作る。",
    "./shape-start.html?topic=connect&level=1",
    "線を引く"
   ],
   [
    "むずかしい かたち",
    "斜めの線を含む図をまねして作る。",
    "./shape-start.html?topic=connect&level=2",
    "線を引く"
   ]
  ]
 },
 {
  "id": "rotate",
  "title": "まわす・うごかす",
  "desc": "形が回ったり、ずれたりしたときを考える",
  "ability": [
   "G02",
   "G07"
  ],
  "steps": [
   [
    "まわした かたち",
    "90°回した形を選ぶ。",
    "./shape-start.html?topic=turn&level=1",
    "タップ"
   ],
   [
    "すべらせて 重ねる",
    "図形を動かして点線に重ねる。",
    "./shape-workshop.html?topic=slide&level=1",
    "ドラッグ"
   ],
   [
    "回して 重ねる",
    "回転と移動を組み合わせる。",
    "./shape-workshop.html?topic=rotate&level=2",
    "ドラッグ・回転"
   ]
  ]
 },
 {
  "id": "mirror",
  "title": "かがみの かたち",
  "desc": "折り目の向こうの形を想像する",
  "ability": [
   "G08",
   "G19",
   "G20"
  ],
  "steps": [
   [
    "反対の かたち",
    "お手本を裏返した形を見つける。",
    "./shape-start.html?topic=mirror&level=1",
    "タップ"
   ],
   [
    "点を うつす",
    "折り目から同じ距離に点を置く。",
    "./mirror-lab.html?skill=G19",
    "点を置く"
   ],
   [
    "かたちを うつす",
    "3つの点を対応させ、折り返して確かめる。",
    "./mirror-lab.html?skill=G20",
    "点を置く・折る"
   ]
  ]
 },
 {
  "id": "compose",
  "title": "かたちを つくる",
  "desc": "パーツを組み合わせて新しい形にする",
  "ability": [
   "G05",
   "G06"
  ],
  "steps": [
   [
    "パーツを えらぶ",
    "2つのパーツでお手本を作る。",
    "./shape-start.html?topic=parts&level=1",
    "タップ"
   ],
   [
    "うごかして 作る",
    "パーツを移動・回転して重ねる。",
    "./shape-workshop.html?topic=assemble&level=1",
    "ドラッグ"
   ],
   [
    "三角形の パズル",
    "2枚の三角形で大きな図形を作る。",
    "./shape-puzzle.html?topic=triangles&level=1",
    "ドラッグ・回転"
   ]
  ]
 },
 {
  "id": "space",
  "title": "立体・見え方",
  "desc": "積み木や箱を違う方向から見る",
  "ability": [
   "S05",
   "S06",
   "S07",
   "S08",
   "G11"
  ],
  "steps": [
   [
    "横から 見る",
    "積み木を見て、正面の形を選ぶ。",
    "./shape-start.html?topic=view&level=1",
    "タップ"
   ],
   [
    "三面図を 考える",
    "上・正面・右側の見え方を比べる。",
    "../admissions/solid-thinking.html?topic=three-views&support=guide",
    "立体を操作"
   ],
   [
    "箱を 折ってみる",
    "展開図から向かい合う面を予想する。",
    "../admissions/spatial-advanced.html?topic=net-opposite&support=guide",
    "折る・回す"
   ]
  ]
 },
 {
  "id": "area",
  "title": "分ける・面積",
  "desc": "形を分けたり合わせたりして面積を考える",
  "ability": [
   "G04"
  ],
  "steps": [
   [
    "面積を たしかめる",
    "正方形の数と長方形の面積を考える。",
    "../lab/#area",
    "図を操作"
   ],
   [
    "補助線を 引く",
    "L字形を長方形に分ける。",
    "../admissions/geometry-builder.html?topic=l-three&support=guide",
    "線を引く"
   ],
   [
    "面積の 類題",
    "分け方を考え、別の問題を解く。",
    "../admissions/geometry-check.html?practice=l-three&band=1#gc-practice",
    "問題・プリント"
   ]
  ]
 },
 {
  "id": "create",
  "title": "パズル・作品・紙",
  "desc": "7枚の形で遊び、自由に作品を作る",
  "ability": [],
  "steps": [
   [
    "7まいの パズル",
    "正方形や大きな三角形を作る。",
    "./shape-puzzle.html?topic=tangram&level=1",
    "ドラッグ・回転"
   ],
   [
    "自由に 作品を つくる",
    "好きな形を作って作品カードにする。",
    "./tangram-studio.html",
    "自由作成"
   ],
   [
    "紙の タングラム",
    "7枚を切り取り、紙でシルエットに挑戦。",
    "./tangram-studio.html?mode=paper&part=pack",
    "印刷"
   ]
  ]
 }
];
const stages=["まずは","つぎは","できたら"],goals=raw.map(g=>({...g,steps:g.steps.map(([title,description,href,operation],i)=>({id:g.id+"-"+(i+1),stage:stages[i],title,description,href,operation}))}));
function goal(id){return goals.find(g=>g.id===id)||null}
function parseGoal(id){return goal(id)?.id||null}
function forAbility(id){return goals.find(g=>g.ability.includes(id))||null}
function plan(id,count){const g=goal(id);return g?g.steps.slice(0,[1,2,3].includes(count)?count:3):[]}
// Accept only catalogued route metadata, never a user-supplied return URL.
function context(id,count,step){const g=goal(id);if(!g||![1,2,3].includes(count))return null;const i=g.steps.findIndex(s=>s.id===step);return i>=0&&i<count?{goal:id,count,step,index:i}:null}
function parseContext(params){const keys=["shpGoal","shpCount","shpStep"];if(keys.some(k=>params.getAll(k).length!==1)||!["1","2","3"].includes(params.get("shpCount")))return null;return context(params.get("shpGoal"),Number(params.get("shpCount")),params.get("shpStep"))}
function stepHref(id,count,step){const c=context(id,count,step);if(!c)return null;const raw=goal(id).steps[c.index].href,[before,hash]=raw.split("#");return before+(before.includes("?")?"&":"?")+"shpGoal="+id+"&shpCount="+count+"&shpStep="+step+(hash?"#"+hash:"")}
function returnHref(c){if(!c||!context(c.goal,c.count,c.step))return null;return "./shape-paths.html?goal="+c.goal+"&count="+c.count+"&step="+c.step+"#shp-plan"}
return {version,goals,stages,goal,parseGoal,forAbility,plan,context,parseContext,stepHref,returnHref};
});
