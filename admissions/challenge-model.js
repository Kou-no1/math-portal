(function(root,factory,C){if(typeof module==='object'&&module.exports)module.exports=factory(require('./model.js'),require('./solution-model.js'),C);else root.MathEntranceChallenge=factory(root.MathAdmissions,root.MathAdmissionSolutions,C);})(globalThis,function challengeFactory(M,S,C){
 const rng=seed=>{if(!Number.isSafeInteger(seed)||seed<1||seed>4294967295)throw RangeError("seed");let s=seed>>>0;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}};
 function shuffle(a,r){const z=[...a];for(let i=z.length-1;i>0;i--){const j=r(i+1);[z[i],z[j]]=[z[j],z[i]]}return z}
 function computed(q){const v=q.audit;switch(v.type){
  case "ratio-spend":return (v.a-v.b)*(v.p+v.q)/(v.p-v.q);
  case "delay":return (v.d-v.a*v.delay)/(v.a+v.b);
  case "saltmix":return (v.m1*v.p1+v.m2*v.p2)/v.target-v.m1-v.m2;
  case "cycle":{let n=0;for(let i=1;i<=v.n;i++)if(i%v.period===v.remainder&&i%v.mark===0)n++;return n}
  case "tickets":return (v.paid+v.discount-v.n*v.child)/(v.adult-v.child);
  case "work":return v.solo+(1-v.solo/v.a)/(1/v.a+1/v.b);
  case "digits":{let n=0;for(const a of v.digits)for(const b of v.digits)for(const c of v.digits)if(new Set([a,b,c]).size===3&&100*a+10*b+c>v.threshold&&c%2===0)n++;return n}
  case "area-share":return v.base*v.height/2*v.p/(v.p+v.q)*(100-v.remove)/100;
  case "fraction-chain":return v.remaining/v.fractions.reduce((x,[a,b])=>x*a/b,1);
  case "budget":{let best=0;for(let i=1;i<v.n;i++)if(i*v.exp+(v.n-i)*v.cheap<=v.budget)best=i;return best}
  case "displace":return (v.litres*1000+v.stone)/(v.w*v.d);
  case "roundtrip":return 2*v.d/(v.d/v.a+v.d/v.b+v.rest);
  default:throw RangeError("unknown audit");
 }}
 function checkCompound(q){const a=M.parseAnswer(q.answer);return !!a&&Math.abs(a.n/a.d-computed(q))<1e-9&&q.steps.length>=2&&q.alternate.length>=2&&q.hints.length>=2&&!!q.check}
 function mixedRandom(seed){let s=seed>>>0;return n=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return Math.floor(((t^(t>>>14))>>>0)/4294967296*n)}}
 function generate(mode,level,count,seed){
  const r=rng(seed);
  if(mode==="compound"){if(![6,12].includes(count))throw RangeError("count");return shuffle(C,r).slice(0,count).map(q=>({...q,compound:true}))}
  if(mode!=="mixed"||!M.levels.includes(level)||![10,15].includes(count))throw RangeError("settings");
  const pick=mixedRandom(seed);return shuffle(M.examTopics,pick).slice(0,count).map(t=>M.question(t.id,pick(10),level));
 }
 function detail(q){return q.compound?{method:"複数の条件を整理して、既習の考え方を組み合わせよう。",alternate:q.alternate,check:q.check,result:q.answer}:S.detail(q)}
 function report(rows,answers,hints){
  const details=rows.map(q=>{const raw=String(answers[q.id]??"").trim(),answered=!!raw,correct=answered&&M.correct(raw,q.answer);return {id:q.id,answered,correct,hinted:!!hints[q.id],raw}});
  return {total:rows.length,correct:details.filter(d=>d.correct).length,independentCorrect:details.filter(d=>d.correct&&!d.hinted).length,unanswered:details.filter(d=>!d.answered).length,hintUsed:details.filter(d=>d.hinted).length,retry:details.filter(d=>!d.correct||d.hinted).map(d=>d.id),details};
 }
 return {compound:C,computed,checkCompound,generate,detail,report};
},[
  {
    "id": "C01",
    "title": "買い物と配分",
    "topic": "ratio",
    "prompt": "AさんとBさんはお金を3：2の比で持っています。Aさんが360円の品物を、Bさんが160円の品物を買うと、残金が同じになりました。最初に2人が持っていたお金の合計は何円？",
    "answer": "1000",
    "unit": "円",
    "hints": [
      "残金が等しいので、最初の金額の差は使った金額の差。",
      "3：2の差の1つ分は360−160円。"
    ],
    "steps": [
      "最初の金額の差は360−160＝200円。",
      "比の差3−2＝1より、1つ分は200円。",
      "合計は(3＋2)×200＝1000円。"
    ],
    "alternate": [
      "Bの最初の金額を2つ分、Aを3つ分と表す。",
      "Aが360円、Bが160円使って同額なので、1つ分は200円。Aは600円、Bは400円。"
    ],
    "check": "600−360＝240、400−160＝240。残金は等しく、600：400＝3：2。",
    "audit": {
      "type": "ratio-spend",
      "p": 3,
      "q": 2,
      "a": 360,
      "b": 160
    }
  },
  {
    "id": "C02",
    "title": "速さと出発時刻",
    "topic": "travel",
    "prompt": "1.8km離れた地点から、Aさんが分速60mでBさんの方へ出発しました。Aさんの出発から5分後、Bさんも分速90mでAさんに向かって出発します。Bさんが出発してから何分後に2人は出会う？",
    "answer": "10",
    "unit": "分",
    "hints": [
      "Aさんが先に進んだ分だけ、間の距離が短くなる。",
      "Bの出発時の距離は1800−60×5m。"
    ],
    "steps": [
      "1.8km＝1800m。",
      "先に進んだ距離：60×5＝300m。",
      "残り1500mを毎分60＋90＝150mずつ縮める。",
      "1500÷150＝10分。"
    ],
    "alternate": [
      "Bが出発した後の時間を□分とする。",
      "Aは□＋5分、Bは□分歩く。60×(□＋5)＋90×□＝1800。",
      "300mを除いた1500mが毎分150mなので□＝10。"
    ],
    "check": "Aの距離60×15＝900m、Bの距離90×10＝900m、合計1800m。",
    "audit": {
      "type": "delay",
      "d": 1800,
      "a": 60,
      "b": 90,
      "delay": 5
    }
  },
  {
    "id": "C03",
    "title": "食塩水の混合",
    "topic": "salt",
    "prompt": "8%の食塩水250gと、4%の食塩水150gを混ぜました。さらに水を何g加えると、濃度が5%になりますか。こぼれたり蒸発したりしないものとします。",
    "answer": "120",
    "unit": "g",
    "hints": [
      "混ぜた後も、加える水に食塩は含まれない。",
      "食塩の合計の重さを求め、5%になる全体の重さを逆算。"
    ],
    "steps": [
      "食塩：250×8÷100＝20g、150×4÷100＝6g。",
      "食塩合計26g、混合した全体は400g。",
      "5%の食塩水の全体：26÷0.05＝520g。",
      "加える水：520−400＝120g。"
    ],
    "alternate": [
      "5%の400gには20gの食塩が必要。",
      "実際には26gなので、余分な6gに対応する5%の全体は6÷0.05＝120g。水を加えて全体を増やせばよい。"
    ],
    "check": "26÷(250＋150＋120)×100＝5%。",
    "audit": {
      "type": "saltmix",
      "m1": 250,
      "p1": 8,
      "m2": 150,
      "p2": 4,
      "target": 5
    }
  },
  {
    "id": "C04",
    "title": "周期と余り",
    "topic": "sequence",
    "prompt": "赤・青・黄・緑の順に4色のカードを繰り返し並べます。さらに、7枚目、14枚目、21枚目のように7の倍数の位置のカードには星を付けます。1枚目から120枚目までに、青で星が付いているカードは何枚ありますか？",
    "answer": "4",
    "unit": "枚",
    "hints": [
      "青は2、6、10…枚目。星は7の倍数。",
      "28枚ごとに色と星の条件が同じになる。"
    ],
    "steps": [
      "7の倍数のうち、4で割った余りが2になる最初の数は14。",
      "次に同じ条件になるのは14＋28＝42。",
      "120以下では14、42、70、98の4枚。"
    ],
    "alternate": [
      "28枚を1まとまりにすると、星付きの青は14枚目の1枚。",
      "120＝28×4＋8。余り8枚の中に14枚目に対応する位置はない。",
      "4まとまりで4枚。"
    ],
    "check": "星の位置14、42、70、98はすべて7で割り切れ、4で割ると余り2。次は126で範囲外。",
    "audit": {
      "type": "cycle",
      "n": 120,
      "period": 4,
      "remainder": 2,
      "mark": 7
    }
  },
  {
    "id": "C05",
    "title": "料金と人数",
    "topic": "crane",
    "prompt": "大人と子ども合わせて24人が施設に入ります。大人の入場料は700円、子どもは400円です。全員の入場料から一律1200円の団体割引を引いた支払額が11400円でした。大人は何人ですか？",
    "answer": "10",
    "unit": "人",
    "hints": [
      "まず割引前の合計額を考えよう。",
      "全員を子どもと仮定すると差が求められる。"
    ],
    "steps": [
      "割引前：11400＋1200＝12600円。",
      "全員子どもなら24×400＝9600円。",
      "大人に1人替えると300円増える。",
      "(12600−9600)÷300＝10人。"
    ],
    "alternate": [
      "全員大人なら24×700＝16800円。",
      "子ども1人で300円減る。子どもは(16800−12600)÷300＝14人。",
      "大人は24−14＝10人。"
    ],
    "check": "10×700＋14×400−1200＝11400円。",
    "audit": {
      "type": "tickets",
      "n": 24,
      "adult": 700,
      "child": 400,
      "paid": 11400,
      "discount": 1200
    }
  },
  {
    "id": "C06",
    "title": "仕事の途中交代",
    "topic": "work",
    "prompt": "同じ仕事をAさん1人なら12日、Bさん1人なら18日で終えます。Aさんが最初の4日間だけ作業し、その後は2人で協力します。仕事を始めてから何日で終わりますか？（分数でも可）",
    "answer": "44/5",
    "unit": "日",
    "hints": [
      "仕事全体を12と18の最小公倍数で表してみよう。",
      "4日間で進んだ量を全体から引き、残りを2人の1日分で割る。"
    ],
    "steps": [
      "仕事全体を36とする。Aは1日3、Bは1日2。",
      "Aが4日で12進め、残りは24。",
      "2人で1日に5進めるので、残り24÷5＝24/5日。",
      "合計4＋24/5＝44/5日。"
    ],
    "alternate": [
      "全体を1とすると最初の4日で4/12＝1/3終了。",
      "残り2/3を、1/12＋1/18＝5/36ずつ進める。",
      "2/3÷(5/36)＝24/5日。最初の4日を足す。"
    ],
    "check": "Aの4日分12と、2人の24/5日分24で仕事全体36になる。",
    "audit": {
      "type": "work",
      "a": 12,
      "b": 18,
      "solo": 4
    }
  },
  {
    "id": "C07",
    "title": "重なりを除く数え方",
    "topic": "cases",
    "prompt": "1、2、3、4、5の5枚の数字カードから異なる3枚を選び、3けたの整数を作ります。偶数で、しかも300より大きい整数は何個できますか？",
    "answer": "15",
    "unit": "個",
    "hints": [
      "一の位が2か4でなければ偶数にならない。",
      "百の位が3、4、5の場合を分け、同じ数字を2回使わない。"
    ],
    "steps": [
      "百の位3：一の位は2か4、十の位は残り3種類。2×3＝6個。",
      "百の位4：一の位は2だけ、十の位は3種類。1×3＝3個。",
      "百の位5：一の位は2か4、十の位は3種類。2×3＝6個。",
      "6＋3＋6＝15個。"
    ],
    "alternate": [
      "一の位2の場合、百の位は3、4、5の3種類。十の位は各3種類なので9個。",
      "一の位4の場合、百の位は3、5の2種類。十の位は各3種類なので6個。",
      "9＋6＝15個。"
    ],
    "check": "百の位別6＋3＋6＝15。一の位別9＋6＝15。重複しない。",
    "audit": {
      "type": "digits",
      "digits": [
        1,
        2,
        3,
        4,
        5
      ],
      "threshold": 300
    }
  },
  {
    "id": "C08",
    "title": "面積と割合",
    "topic": "area-ratio",
    "prompt": "底辺18cm、高さ12cmの三角形ABCがあります。辺BCを底辺とし、BC上にDを取り、BD：DC＝2：1としました。三角形ABDの面積から、その面積の25%にあたる部分を取り除くと、残りは何cm²ですか？",
    "answer": "54",
    "unit": "cm²",
    "hints": [
      "ABDとADCは高さが同じ。面積比は底辺の比。",
      "まずABDの面積を求め、残る割合75%を掛ける。"
    ],
    "steps": [
      "全体の面積：18×12÷2＝108cm²。",
      "ABD：108×2÷3＝72cm²。",
      "残り：72×75÷100＝54cm²。"
    ],
    "alternate": [
      "BD＝18×2÷3＝12cm。",
      "ABDの面積は12×12÷2＝72cm²。",
      "取り除く面積は72÷4＝18cm²。72−18＝54cm²。"
    ],
    "check": "取り除く18と残り54を足すと72cm²。全体108の2/3と一致。",
    "audit": {
      "type": "area-share",
      "base": 18,
      "height": 12,
      "p": 2,
      "q": 1,
      "remove": 25
    }
  },
  {
    "id": "C09",
    "title": "残りの割合と差",
    "topic": "equivalent",
    "prompt": "ある本の1/4を月曜日に読み、火曜日に残りの1/3を読みました。水曜日に残りの半分を読んだところ、まだ45ページ残りました。本は全部で何ページですか？",
    "answer": "180",
    "unit": "ページ",
    "hints": [
      "それぞれ何を基準にした分数かに注意。",
      "最後から逆向きに戻すと分かりやすい。"
    ],
    "steps": [
      "水曜終了の45ページは水曜開始時の1/2。水曜開始時は90ページ。",
      "火曜終了の90ページは火曜開始時の2/3。火曜開始時は135ページ。",
      "月曜終了の135ページは全体の3/4。全体は135×4÷3＝180ページ。"
    ],
    "alternate": [
      "最後に残る割合は(3/4)×(2/3)×(1/2)＝1/4。",
      "45ページが全体の1/4なので、45×4＝180ページ。"
    ],
    "check": "180→135→90→45ページとなり、条件に合う。",
    "audit": {
      "type": "fraction-chain",
      "remaining": 45,
      "fractions": [
        [
          3,
          4
        ],
        [
          2,
          3
        ],
        [
          1,
          2
        ]
      ]
    }
  },
  {
    "id": "C10",
    "title": "予算内の組合せ",
    "topic": "cases",
    "prompt": "1000円以内でノート（120円）、えんぴつ（80円）を合わせて9個買います。どちらも1個以上買うとき、買えるノートの最大の個数は何個ですか？",
    "answer": "7",
    "unit": "個",
    "hints": [
      "9個全部を安いえんぴつにすると720円。",
      "ノートに1個替えるごとに40円増える。予算を超えない最大を求める。"
    ],
    "steps": [
      "9×80＝720円。",
      "残り予算は1000−720＝280円。",
      "ノートへの置き換えは1個40円なので、280÷40＝7個。",
      "えんぴつ2個となり、どちらも1個以上。"
    ],
    "alternate": [
      "ノートの個数を9個から減らして考える。",
      "8個のノートと1本のえんぴつは1040円で予算超過。",
      "7個のノートと2本のえんぴつは1000円。"
    ],
    "check": "7×120＋2×80＝1000円。8×120＋1×80＝1040円。",
    "audit": {
      "type": "budget",
      "budget": 1000,
      "n": 9,
      "exp": 120,
      "cheap": 80
    }
  },
  {
    "id": "C11",
    "title": "容積と割合",
    "topic": "auxiliary",
    "prompt": "内側の底面が30cm×20cm、高さ25cmの直方体の水そうに水が12L入っています。水を入れたまま、体積1800cm³の石を完全に水中に沈めました。水はこぼれないとき、水面は底から何cmの高さになりますか？（1L＝1000cm³）",
    "answer": "23",
    "unit": "cm",
    "hints": [
      "水面より下の容積は、水の体積と沈めた石の体積の合計。",
      "水そうの底面積は600cm²。"
    ],
    "steps": [
      "水の体積12L＝12000cm³。",
      "水と石の体積合計12000＋1800＝13800cm³。",
      "底面積30×20＝600cm²。",
      "高さ13800÷600＝23cm。"
    ],
    "alternate": [
      "石を入れる前の水面は12000÷600＝20cm。",
      "石が押しのける1800cm³で水面が1800÷600＝3cm上がる。",
      "20＋3＝23cm。"
    ],
    "check": "600×23＝13800cm³。高さ25cm以下で、こぼれない条件に合う。",
    "audit": {
      "type": "displace",
      "w": 30,
      "d": 20,
      "h": 25,
      "litres": 12,
      "stone": 1800
    }
  },
  {
    "id": "C12",
    "title": "比例・速さ・時間",
    "topic": "travel",
    "prompt": "A地点からB地点まで2400mあります。行きは分速80mで歩き、B地点で10分休憩し、帰りは分速120mで歩きました。休憩時間も含めた往復全体の平均の速さは分速何mですか？",
    "answer": "80",
    "unit": "m/分",
    "hints": [
      "速さの平均を(80＋120)÷2にしてはいけない。",
      "全体の道のり÷休憩を含む全時間で求める。"
    ],
    "steps": [
      "行き2400÷80＝30分。帰り2400÷120＝20分。",
      "休憩10分も含めて30＋10＋20＝60分。",
      "往復の道のりは4800m。",
      "4800÷60＝80m/分。"
    ],
    "alternate": [
      "往復1時間で4800m進んだので、1分あたりは4800÷60。",
      "休憩を含む平均の速さは分速80m。"
    ],
    "check": "平均80m/分×60分＝4800mで往復の道のりと一致。",
    "audit": {
      "type": "roundtrip",
      "d": 2400,
      "a": 80,
      "b": 120,
      "rest": 10
    }
  }
]);
