(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"),require("./learning-pack-model.js"));else root.MathTransfer=factory(root.MathAdmissions,root.MathLearningPack)})(globalThis,function(M,P){
"use strict";const version="T1",definitions=[
 {
  "code": "D01",
  "topic": "sumdiff",
  "title": "合計と差",
  "kind": "math",
  "tasks": [
   {
    "prompt": "2つの箱にカードが合わせて94枚あります。Aの箱にはBより18枚多く入っています。Bの箱には何枚ありますか。",
    "answer": "38",
    "unit": "枚",
    "steps": [
     "差18枚を合わせた94枚から引くと、Bと同じ枚数が2つ分になる。",
     "(94−18)÷2＝38枚。"
    ],
    "check": "Aは56枚。56＋38＝94、56−38＝18。",
    "audit": {
     "kind": "sumdiff",
     "total": 94,
     "diff": 18,
     "ask": "small"
    }
   },
   {
    "prompt": "2本のリボンの長さの合計は156cmで、長い方は短い方より24cm長いです。長い方は何cmですか。",
    "answer": "90",
    "unit": "cm",
    "steps": [
     "短い方と同じ長さを長い方から取り出すと、差24cmが残る。",
     "長い方2本分は156＋24＝180cm。180÷2＝90cm。"
    ],
    "check": "短い方66cm。90＋66＝156、90−66＝24。",
    "audit": {
     "kind": "sumdiff",
     "total": 156,
     "diff": 24,
     "ask": "large"
    }
   }
  ]
 },
 {
  "code": "D02",
  "topic": "ratio",
  "title": "同じ1つ分で分ける",
  "kind": "math",
  "tasks": [
   {
    "prompt": "2人で72枚の折り紙を4：5の比で分けます。4にあたる人は何枚ですか。",
    "answer": "32",
    "unit": "枚",
    "steps": [
     "4＋5＝9つ分。",
     "72÷9＝8枚が1つ分。8×4＝32枚。"
    ],
    "check": "32：40＝4：5、合計72枚。",
    "audit": {
     "kind": "ratio",
     "total": 72,
     "p": 4,
     "q": 5,
     "ask": "first"
    }
   },
   {
    "prompt": "900mの遊歩道を、花壇の区間と池の区間に3：7の長さの比で分けます。池の区間は何mですか。",
    "answer": "630",
    "unit": "m",
    "steps": [
     "全体を3＋7＝10つ分に分ける。",
     "900÷10＝90m。池は7つ分で90×7＝630m。"
    ],
    "check": "270＋630＝900、270：630＝3：7。",
    "audit": {
     "kind": "ratio",
     "total": 900,
     "p": 3,
     "q": 7,
     "ask": "second"
    }
   }
  ]
 },
 {
  "code": "D03",
  "topic": "times",
  "title": "倍の関係",
  "kind": "math",
  "tasks": [
   {
    "prompt": "兄の持つシールは弟の4倍で、2人で85枚です。弟は何枚ですか。",
    "answer": "17",
    "unit": "枚",
    "steps": [
     "弟を1つ分とすると兄は4つ分、合計5つ分。",
     "85÷5＝17枚。"
    ],
    "check": "兄68枚、弟17枚で合計85枚。",
    "audit": {
     "kind": "times",
     "total": 85,
     "k": 4,
     "ask": "small"
    }
   },
   {
    "prompt": "大小2つの容器に水が合わせて48L入っています。大きい容器の水は小さい容器の5倍です。大きい容器には何L入っていますか。",
    "answer": "40",
    "unit": "L",
    "steps": [
     "小さい方を1つ分とすると全部で6つ分。",
     "48÷6＝8L、大きい方は8×5＝40L。"
    ],
    "check": "40÷8＝5、40＋8＝48。",
    "audit": {
     "kind": "times",
     "total": 48,
     "k": 5,
     "ask": "large"
    }
   }
  ]
 },
 {
  "code": "D04",
  "topic": "crane",
  "title": "仮定して差を考える",
  "kind": "math",
  "tasks": [
   {
    "prompt": "つるとかめが合わせて23匹いて、足の合計は68本です。かめは何匹ですか。",
    "answer": "11",
    "unit": "匹",
    "steps": [
     "全部つるだとすると23×2＝46本。",
     "足の差68−46＝22本。かめ1匹につき2本増えるので22÷2＝11匹。"
    ],
    "check": "つる12匹・かめ11匹で24＋44＝68本。",
    "audit": {
     "kind": "assume",
     "n": 23,
     "low": 2,
     "high": 4,
     "total": 68,
     "ask": "high"
    }
   },
   {
    "prompt": "120円のノートと80円の鉛筆を合わせて15個買い、合計1440円でした。ノートは何個買いましたか。",
    "answer": "6",
    "unit": "個",
    "steps": [
     "全部鉛筆なら80×15＝1200円。",
     "ノートに替えると1個40円増える。差240円÷40＝6個。"
    ],
    "check": "120×6＋80×9＝1440円。",
    "audit": {
     "kind": "assume",
     "n": 15,
     "low": 80,
     "high": 120,
     "total": 1440,
     "ask": "high"
    }
   }
  ]
 },
 {
  "code": "D05",
  "topic": "travel",
  "title": "同じ時間に進む量",
  "kind": "math",
  "tasks": [
   {
    "prompt": "1260m離れた2地点から、Aは分速70m、Bは分速110mで同時に互いに向かって歩きます。何分後に出会いますか。",
    "answer": "7",
    "unit": "分",
    "steps": [
     "1分で2人の間の距離が70＋110＝180m縮まる。",
     "1260÷180＝7分。"
    ],
    "check": "490＋770＝1260m。",
    "audit": {
     "kind": "meeting",
     "gap": 1260,
     "a": 70,
     "b": 110,
     "ask": "time"
    }
   },
   {
    "prompt": "先に出た自転車は分速180mで進み、後ろの自転車は分速260mで同じ方向に進みます。後ろの自転車が出発したとき、間は640mです。何分後に追いつきますか。",
    "answer": "8",
    "unit": "分",
    "steps": [
     "同じ向きなので速さの差260−180＝80m/分で間が縮まる。",
     "640÷80＝8分。"
    ],
    "check": "先頭は出発地点から640＋1440＝2080m、後ろも260×8＝2080m。",
    "audit": {
     "kind": "meeting",
     "gap": 640,
     "a": 260,
     "b": -180,
     "ask": "time"
    }
   }
  ]
 },
 {
  "code": "D06",
  "topic": "cases",
  "title": "選択を重複なく数える",
  "kind": "math",
  "tasks": [
   {
    "prompt": "サンドイッチ4種類、飲み物3種類、デザート2種類から、それぞれ1つずつ選ぶセットは何通りですか。",
    "answer": "24",
    "unit": "通り",
    "steps": [
     "サンドイッチ1つに飲み物3種類、デザート2種類で6通り。",
     "サンドイッチ4種類なので4×6＝24通り。"
    ],
    "check": "選ぶ順序を変えても3×2×4＝24。",
    "audit": {
     "kind": "product",
     "counts": [
      4,
      3,
      2
     ]
    }
   },
   {
    "prompt": "A・B・C・Dの4人から委員長と副委員長を1人ずつ選びます。同じ人が両方を兼ねないとき、役割の組合せは何通りですか。",
    "answer": "12",
    "unit": "通り",
    "steps": [
     "委員長は4通り。",
     "委員長を固定すると副委員長は残る3人。4×3＝12通り。"
    ],
    "check": "4人それぞれを委員長とした3通りが重ならず12通り。",
    "audit": {
     "kind": "ordered",
     "n": 4,
     "k": 2
    }
   }
  ]
 },
 {
  "code": "D07",
  "topic": "venn",
  "title": "重なりを一度だけ数える",
  "kind": "math",
  "tasks": [
   {
    "prompt": "32人のクラスでサッカーが好きな人は18人、水泳が好きな人は14人、両方好きな人は6人です。少なくともどちらかが好きな人は何人ですか。",
    "answer": "26",
    "unit": "人",
    "steps": [
     "18＋14では両方の6人を2回数えている。",
     "18＋14−6＝26人。"
    ],
    "check": "サッカーだけ12、水泳だけ8、両方6で26人。",
    "audit": {
     "kind": "venn",
     "n": 32,
     "a": 18,
     "b": 14,
     "both": 6,
     "ask": "union"
    }
   },
   {
    "prompt": "図書室に30冊の本があり、動物の本が17冊、写真が多い本が16冊あります。どちらにも当てはまる本は9冊です。どちらにも当てはまらない本は何冊ですか。",
    "answer": "6",
    "unit": "冊",
    "steps": [
     "どちらかに当てはまる本は17＋16−9＝24冊。",
     "30−24＝6冊。"
    ],
    "check": "動物のみ8、写真のみ7、両方9、どちらでもない6、合計30。",
    "audit": {
     "kind": "venn",
     "n": 30,
     "a": 17,
     "b": 16,
     "both": 9,
     "ask": "neither"
    }
   }
  ]
 },
 {
  "code": "D08",
  "topic": "reverse-line",
  "title": "基準量を逆算する",
  "kind": "math",
  "tasks": [
   {
    "prompt": "ある数の3/8は27です。ある数はいくつですか。",
    "answer": "72",
    "unit": "",
    "steps": [
     "全体を8等分した3つ分が27。",
     "1つ分27÷3＝9、8つ分9×8＝72。"
    ],
    "check": "72×3÷8＝27。",
    "audit": {
     "kind": "base",
     "part": 27,
     "p": 3,
     "q": 8
    }
   },
   {
    "prompt": "公園の整備が全体の35%まで終わり、整備済み面積は84m²です。整備予定の全体は何m²ですか。",
    "answer": "240",
    "unit": "m²",
    "steps": [
     "35%は全体を100とした35。",
     "84÷35×100＝240m²。"
    ],
    "check": "240×35÷100＝84m²。",
    "audit": {
     "kind": "base",
     "part": 84,
     "p": 35,
     "q": 100
    }
   }
  ]
 },
 {
  "code": "A01",
  "topic": "stream",
  "title": "速さの和と差",
  "kind": "math",
  "tasks": [
   {
    "prompt": "川を下る船の速さは分速132m、上る速さは分速84mです。流れの速さが一定のとき、川は分速何mで流れていますか。",
    "answer": "24",
    "unit": "m/分",
    "steps": [
     "上下の速さの差は流速2つ分。",
     "(132−84)÷2＝24m/分。"
    ],
    "check": "静水108m/分、108＋24＝132、108−24＝84。",
    "audit": {
     "kind": "opposed",
     "fast": 132,
     "slow": 84,
     "ask": "difference"
    }
   },
   {
    "prompt": "動く歩道を同じ歩く速さで進みます。歩道が動く方向へ歩くと地面から見て秒速2.4m、逆方向へ歩くと秒速0.8mです。歩道が動かない場合の歩く速さは秒速何mですか。",
    "answer": "1.6",
    "unit": "m/秒",
    "steps": [
     "順方向は歩く速さ＋歩道の速さ。逆方向は歩く速さ−歩道の速さ。",
     "2つを足して2で割る。(2.4＋0.8)÷2＝1.6m/秒。"
    ],
    "check": "歩道0.8m/秒、1.6＋0.8＝2.4、1.6−0.8＝0.8。",
    "audit": {
     "kind": "opposed",
     "fast": 2.4,
     "slow": 0.8,
     "ask": "mean"
    }
   }
  ]
 },
 {
  "code": "A02",
  "topic": "clock-angle",
  "title": "相対的な角度の変化",
  "kind": "math",
  "tasks": [
   {
    "prompt": "3時10分から何分後に長針と短針が初めて重なりますか。針は一定の速さで動きます。分数で答えてもかまいません。",
    "answer": "70/11",
    "unit": "分",
    "steps": [
     "3時10分の長針は60度、短針は95度の位置。短針が35度先にある。",
     "長針は毎分6度、短針は0.5度進む。35÷5.5＝70/11分。"
    ],
    "check": "5.5×70/11＝35度。開始時の差をちょうど埋める。",
    "audit": {
     "kind": "relative",
     "gap": 35,
     "fast": 6,
     "slow": 0.5
    }
   },
   {
    "prompt": "2本の針が同じ向きに回る模型を考えます。遅い針が速い針より120度先にあります。速い針は毎秒9度、遅い針は毎秒4度回ります。初めて重なるのは何秒後ですか。",
    "answer": "24",
    "unit": "秒",
    "steps": [
     "相対的な速さは9−4＝5度/秒。",
     "120÷5＝24秒。"
    ],
    "check": "速い針216度、遅い針96度進み、差120度が埋まる。",
    "audit": {
     "kind": "relative",
     "gap": 120,
     "fast": 9,
     "slow": 4
    }
   }
  ]
 },
 {
  "code": "A03",
  "topic": "newton",
  "title": "増加と減少",
  "kind": "math",
  "tasks": [
   {
    "prompt": "水が一定の割合で入る水そうを、毎分15L排出すると18分、毎分21L排出すると9分で空にできます。初期水量は同じです。毎分何L流入していますか。",
    "answer": "9",
    "unit": "L/分",
    "steps": [
     "排出の総量は15×18＝270L、21×9＝189L。",
     "差81Lは9分間の追加流入。81÷9＝9L/分。"
    ],
    "check": "(15−9)×18＝108L、(21−9)×9＝108L。",
    "audit": {
     "kind": "newton",
     "p1": 15,
     "t1": 18,
     "p2": 21,
     "t2": 9,
     "ask": "inflow"
    }
   },
   {
    "prompt": "印刷待ちの用紙が96枚あります。毎分4枚ずつ新しい用紙が加わり、毎分12枚ずつ印刷します。待ちがなくなるまで何分かかりますか。",
    "answer": "12",
    "unit": "分",
    "steps": [
     "1分に実際に減る待ち用紙は12−4＝8枚。",
     "96÷8＝12分。"
    ],
    "check": "初期96＋4×12＝144枚、印刷12×12＝144枚。",
    "audit": {
     "kind": "net",
     "initial": 96,
     "add": 4,
     "remove": 12
    }
   }
  ]
 },
 {
  "code": "A04",
  "topic": "profit",
  "title": "割合の基準を区別する",
  "kind": "math",
  "tasks": [
   {
    "prompt": "原価1500円の商品に原価の40%の利益を見込んで定価をつけ、その定価から20%引きで売りました。実際の利益は何円ですか。",
    "answer": "180",
    "unit": "円",
    "steps": [
     "定価1500×1.4＝2100円。",
     "売価2100×0.8＝1680円。利益1680−1500＝180円。"
    ],
    "check": "見込み利益600円−値引き420円＝180円。",
    "audit": {
     "kind": "profit",
     "cost": 1500,
     "markup": 40,
     "discount": 20,
     "ask": "profit"
    }
   },
   {
    "prompt": "ある会場の入場料をもとの料金より25%値上げした後、変更後の料金を20%引きにしたところ1200円になりました。もとの料金は何円ですか。",
    "answer": "1200",
    "unit": "円",
    "steps": [
     "変更後はもとの1.25倍。そこから20%引くので0.8倍。",
     "1.25×0.8＝1。最終料金はもとと同じ1200円。"
    ],
    "check": "1200×1.25＝1500、1500×0.8＝1200。",
    "audit": {
     "kind": "factor",
     "final": 1200,
     "p": 25,
     "d": 20
    }
   }
  ]
 },
 {
  "code": "A05",
  "topic": "salt-mix",
  "title": "全体と部分の質量",
  "kind": "math",
  "tasks": [
   {
    "prompt": "6%の食塩水300gと10%の食塩水100gを混ぜます。食塩や水が失われないとき、濃度は何%ですか。",
    "answer": "7",
    "unit": "%",
    "steps": [
     "食塩は300×6÷100＝18gと100×10÷100＝10g。",
     "合計28gを400gで割って100をかける。28÷400×100＝7%。"
    ],
    "check": "400×0.07＝28g。",
    "audit": {
     "kind": "weighted",
     "m1": 300,
     "p1": 6,
     "m2": 100,
     "p2": 10
    }
   },
   {
    "prompt": "赤いビーズが全体の20%入った箱に150個、赤いビーズが40%入った箱に50個あります。2箱のビーズをすべて合わせると、赤いビーズは全体の何%ですか。",
    "answer": "25",
    "unit": "%",
    "steps": [
     "赤いビーズは30個と20個。全体は200個。",
     "(30＋20)÷200×100＝25%。"
    ],
    "check": "200×0.25＝50個。",
    "audit": {
     "kind": "weighted",
     "m1": 150,
     "p1": 20,
     "m2": 50,
     "p2": 40
    }
   }
  ]
 },
 {
  "code": "S01",
  "topic": "pulley-work",
  "title": "2つの条件と力×距離",
  "kind": "science",
  "tasks": [
   {
    "intro": "同じ荷物を同じ高さまで上げる装置の仮想測定です。引く仕事は力(N)×距離(m)で求めます。",
    "headers": [
     "装置",
     "引く力(N)",
     "ひも(m)"
    ],
    "rows": [
     [
      "A",
      16,
      0.5
     ],
     [
      "B",
      9,
      1
     ],
     [
      "C",
      5,
      2
     ]
    ],
    "prompt": "装置Bでひもを引く仕事は何Jですか。",
    "answer": "9",
    "unit": "J",
    "steps": [
     "Bの行から力9N、距離1mを読む。",
     "9×1＝9J。"
    ],
    "check": "力×距離の単位はN・m＝J。",
    "audit": {
     "kind": "tableProduct",
     "row": 1,
     "cols": [
      1,
      2
     ]
    },
    "written": {
     "prompt": "力10N以下・ひも1.5m以下の条件を満たす装置を選び、Cより引く力が大きくても仕事が必ず大きくなるわけではない理由を述べよう。",
     "sample": "Bは9N・1mで条件内。Aは力、Cは長さの条件を外れる。Bは9J、Cは10Jで、仕事は力と距離の積だから力だけでは決まらない。",
     "rubric": [
      "Bと2条件の数値を示す",
      "A・Cが外れる条件を示す",
      "仕事を9Jと10Jで比較する"
     ]
    }
   },
   {
    "intro": "同じ高さの台に同じ荷物を上げる2種類の坂を考えます。一定の力で押すと仮定した学習用データです。",
    "headers": [
     "坂",
     "押す力(N)",
     "進む距離(m)"
    ],
    "rows": [
     [
      "短い坂",
      30,
      0.5
     ],
     [
      "長い坂",
      12,
      1.5
     ]
    ],
    "prompt": "長い坂で荷物を押す仕事は何Jですか。",
    "answer": "18",
    "unit": "J",
    "steps": [
     "長い坂の行から12Nと1.5mを読む。",
     "12×1.5＝18J。"
    ],
    "check": "短い坂は30×0.5＝15J。",
    "audit": {
     "kind": "tableProduct",
     "row": 1,
     "cols": [
      1,
      2
     ]
    },
    "written": {
     "prompt": "押す力20N以下で選ぶとどちらの坂か。仕事の量も比較し、力が小さいだけで仕事が小さいとは言えない理由を述べよう。",
     "sample": "長い坂は12Nで条件を満たし、短い坂は30Nなので満たさない。長い坂18J、短い坂15Jで、長い坂では押す距離が長いため、力が小さくても仕事が大きい。",
     "rubric": [
      "長い坂を選び12Nと上限を示す",
      "短い坂15J・長い坂18Jを比較する",
      "距離と力の両方が関係すると説明する"
     ]
    }
   }
  ]
 },
 {
  "code": "S02",
  "topic": "gas-yield",
  "title": "条件を一つずつ比べる",
  "kind": "science",
  "tasks": [
   {
    "intro": "物質Xと液体Yの反応が終わったときの気体の体積を、同じ温度と圧力で測った仮想資料です。実際の薬品の実験ではありません。",
    "headers": [
     "X(g)",
     "Y(mL)",
     "気体(mL)"
    ],
    "rows": [
     [
      2,
      30,
      40
     ],
     [
      4,
      30,
      60
     ],
     [
      6,
      30,
      60
     ],
     [
      6,
      60,
      100
     ]
    ],
    "prompt": "Xが6gの2条件で、Yを30mLから60mLに変えたとき、気体は何mL増えましたか。",
    "answer": "40",
    "unit": "mL",
    "steps": [
     "X6gの行を2つ選ぶ。",
     "100−60＝40mL。"
    ],
    "check": "変えた条件はYの体積。",
    "audit": {
     "kind": "tableDiff",
     "a": 3,
     "b": 2,
     "col": 2
    },
    "written": {
     "prompt": "Xを4gから6gにしてもY30mLでは気体が増えない。この結果だけでXの量は関係しないと言えるか。資料を使って説明し、追加の比較を提案しよう。",
     "sample": "言えない。Y30mLでは4g・6gとも60mLだが、X6gでY60mLでは100mLに増える。Yを60mLにそろえてX4gと6gを同じ温度などで何回か比べたい。",
     "rubric": [
      "同条件の60mLと別条件の100mLを示す",
      "量の影響を断定しない",
      "Yを固定してXだけ変える比較を提案する"
     ]
    }
   },
   {
    "intro": "水温を一定にしたとき、物質Zを加えて十分混ぜた後に溶けた量の仮想測定です。",
    "headers": [
     "水(g)",
     "加えたZ(g)",
     "溶けたZ(g)"
    ],
    "rows": [
     [
      100,
      15,
      15
     ],
     [
      100,
      25,
      20
     ],
     [
      100,
      35,
      20
     ],
     [
      200,
      35,
      35
     ]
    ],
    "prompt": "Zを35g加えた2条件では、水を100gから200gに変えると溶けた量は何g増えましたか。",
    "answer": "15",
    "unit": "g",
    "steps": [
     "加えたZが35gの行だけ比べる。",
     "35−20＝15g。"
    ],
    "check": "加えた量ではなく、溶けた量の差。",
    "audit": {
     "kind": "tableDiff",
     "a": 3,
     "b": 2,
     "col": 2
    },
    "written": {
     "prompt": "水100gでZ25gと35gを加えたとき、溶けた量は同じだった。どんな水の量でも20gまでしか溶けないと言えるか。次に調べる条件も述べよう。",
     "sample": "言えない。水100gでは20gだが、水200gでZ35gを加えると35g溶けている。水200gで水温や混ぜ方を同じにして、加えるZの量を変え、溶け残る量を調べる。",
     "rubric": [
      "20gと35gの測定値を示す",
      "水の量を変えたら結果が違うと述べる",
      "水量・水温などを固定しZの量だけ変える提案"
     ]
    }
   }
  ]
 },
 {
  "code": "S03",
  "topic": "pollination-fruit",
  "title": "公平な比較と割合",
  "kind": "science",
  "tasks": [
   {
    "intro": "各組25個の花を用いた仮想観察です。B・Cでは花粉をつける操作以外をそろえました。",
    "headers": [
     "組",
     "袋",
     "花粉をつける",
     "実ができた花"
    ],
    "rows": [
     [
      "A",
      "なし",
      "自然",
      20
     ],
     [
      "B",
      "あり",
      "しない",
      5
     ],
     [
      "C",
      "あり",
      "する",
      18
     ]
    ],
    "prompt": "組Cで実ができた花の割合は何%ですか。",
    "answer": "72",
    "unit": "%",
    "steps": [
     "25個のうち18個。",
     "18÷25×100＝72%。"
    ],
    "check": "25×72÷100＝18個。",
    "audit": {
     "kind": "percent",
     "numerator": 18,
     "denominator": 25
    },
    "written": {
     "prompt": "花粉をつける操作の影響を調べるにはどの組を比較するか。数値を用い、この資料から風と昆虫のどちらが花粉を運んだと断定できるか述べよう。",
     "sample": "BとC。袋などが同じで操作だけが違い、Bは5個、Cは18個。運び方を区別する観察はしていないので、風か昆虫かは決められない。",
     "rubric": [
      "B・Cを選び同じ条件を示す",
      "5個と18個を根拠にする",
      "運び方は断定できないと述べる"
     ]
    }
   },
   {
    "intro": "同じ種類の種子を各30粒用いた発芽の仮想観察です。A・Bは水以外、A・Cは温度以外の条件が同じです。",
    "headers": [
     "組",
     "水",
     "温度(℃)",
     "発芽数"
    ],
    "rows": [
     [
      "A",
      "あり",
      20,
      27
     ],
     [
      "B",
      "なし",
      20,
      3
     ],
     [
      "C",
      "あり",
      5,
      9
     ]
    ],
    "prompt": "Aの発芽率はBより何パーセントポイント高いですか。",
    "answer": "80",
    "unit": "ポイント",
    "steps": [
     "Aは27÷30×100＝90%。Bは3÷30×100＝10%。",
     "90−10＝80ポイント。"
    ],
    "check": "割合の差であり、80倍ではない。",
    "audit": {
     "kind": "percentDiff",
     "a": 27,
     "b": 3,
     "n": 30
    },
    "written": {
     "prompt": "水の影響を比べる組と理由を述べ、温度の影響を調べるならどの組を比べるか説明しよう。",
     "sample": "水の影響はA・B。温度20℃で水だけ違い、90%と10%だった。温度は水ありのA・Cを比べる。比較する他の条件が同じことを確認する。",
     "rubric": [
      "A・Bを選び温度が同じと説明する",
      "90%・10%または27粒・3粒を根拠にする",
      "A・Cを選び他の条件も確認する"
     ]
    }
   }
  ]
 },
 {
  "code": "S04",
  "topic": "river-rain-lag",
  "title": "時系列と観測の限界",
  "kind": "science",
  "tasks": [
   {
    "intro": "1時間ごとの雨量とある川の水位の仮想観測です。雨量は直前1時間の量です。実際の安全判断には使えません。",
    "headers": [
     "時刻",
     "雨量(mm)",
     "水位(cm)"
    ],
    "rows": [
     [
      "10時",
      6,
      30
     ],
     [
      "11時",
      16,
      43
     ],
     [
      "12時",
      2,
      60
     ],
     [
      "13時",
      0,
      68
     ],
     [
      "14時",
      0,
      51
     ]
    ],
    "prompt": "12時から13時までに川の水位は何cm上がりましたか。",
    "answer": "8",
    "unit": "cm",
    "steps": [
     "12時60cmと13時68cmを読む。",
     "68−60＝8cm。"
    ],
    "check": "13時の雨量は0mmでも水位は上がっている。",
    "audit": {
     "kind": "tableDiff",
     "a": 3,
     "b": 2,
     "col": 2
    },
    "written": {
     "prompt": "雨がやんだ直後には水位が下がるという説明は資料に合うか。観測値と観測間隔を使って説明しよう。",
     "sample": "合わない。12〜13時の雨量は0mmだが水位は60cmから68cmに上がった。13時の値は観測中の最大だが、1時間ごとの観測から正確な最高水位の時刻は分からない。",
     "rubric": [
      "雨量0mmと60→68cmを示す",
      "雨の後も水位が上がると述べる",
      "正確なピーク時刻は分からないと述べる"
     ]
    }
   },
   {
    "intro": "晴れた日の校庭で日射の強さと気温を1時間ごとに観測したという仮想資料です。日射の数値は学習用の相対値です。",
    "headers": [
     "時刻",
     "日射(相対値)",
     "気温(℃)"
    ],
    "rows": [
     [
      "11時",
      70,
      25
     ],
     [
      "12時",
      95,
      27
     ],
     [
      "13時",
      100,
      28
     ],
     [
      "14時",
      80,
      30
     ],
     [
      "15時",
      55,
      29
     ]
    ],
    "prompt": "観測した気温の最大値は13時の気温より何℃高いですか。",
    "answer": "2",
    "unit": "℃",
    "steps": [
     "気温の最大値は14時の30℃。",
     "30−28＝2℃。"
    ],
    "check": "観測した日射の最大は13時。気温の最大と時刻が異なる。",
    "audit": {
     "kind": "maxDiff",
     "col": 2,
     "row": 2
    },
    "written": {
     "prompt": "日射が最も強い観測時刻に気温も最も高いと言えるか。資料を根拠に、観測から分からないことも述べよう。",
     "sample": "言えない。日射の最大は13時の100、気温の最大は14時の30℃。1時間ごとの値なので正確な最大時刻は分からず、気温に影響した原因もこれだけでは断定できない。",
     "rubric": [
      "日射13時と気温14時を数値で比較する",
      "観測最大の時刻が違うと述べる",
      "観測間隔や未調査の要因に触れる"
     ]
    }
   }
  ]
 },
 {
  "code": "S05",
  "topic": "lunch-waste",
  "title": "1人あたりの量で比較する",
  "kind": "science",
  "tasks": [
   {
    "intro": "同じ献立の2日間で給食の食べ残しを調べた仮想資料です。児童の摂取量や健康を評価するものではありません。",
    "headers": [
     "日",
     "人数",
     "食べ残し(kg)"
    ],
    "rows": [
     [
      "試み前",
      240,
      12
     ],
     [
      "試み後",
      150,
      6
     ]
    ],
    "prompt": "試み後の食べ残しは、1人あたり何gですか。",
    "answer": "40",
    "unit": "g",
    "steps": [
     "6kg＝6000g。",
     "6000÷150＝40g。"
    ],
    "check": "150×40＝6000g。",
    "audit": {
     "kind": "per",
     "amount": 6,
     "n": 150,
     "scale": 1000
    },
    "written": {
     "prompt": "試みの前後で、1人あたりの食べ残しを比較して分かったことと、これだけでは分からないことを述べよう。",
     "sample": "前は12000÷240＝50g、後は40g。1人あたり10g減った。ただし各1日なので、試みだけが原因か、実際に食べた量がどう変化したかは分からない。同じ献立を複数回調べたい。",
     "rubric": [
      "前50g・後40gを示す",
      "1人あたり10gの減少を述べる",
      "原因や摂取量は断定せず反復の提案をする"
     ]
    }
   },
   {
    "intro": "2つの学級が同じ時間、花だんの手入れに参加したときの使用水量の仮想資料です。人数が異なります。",
    "headers": [
     "学級",
     "参加人数",
     "使用水量(L)"
    ],
    "rows": [
     [
      "A",
      24,
      36
     ],
     [
      "B",
      18,
      30
     ]
    ],
    "prompt": "Aの1人あたりの使用水量は何Lですか。",
    "answer": "1.5",
    "unit": "L",
    "steps": [
     "使用した36Lを24人で割る。",
     "36÷24＝1.5L。"
    ],
    "check": "24×1.5＝36L。",
    "audit": {
     "kind": "per",
     "amount": 36,
     "n": 24,
     "scale": 1
    },
    "written": {
     "prompt": "総使用水量が少ないBの方が、1人あたりの量も少ないと言えるか。計算し、実際の節水効果を調べるためにそろえる条件を述べよう。",
     "sample": "言えない。Aは1.5L、Bは30÷18＝5/3L（約1.67L）で、Bの方が1人あたり多い。花だんの面積・植物の種類・天気などをそろえ、複数回比べたい。",
     "rubric": [
      "A1.5LとB5/3Lまたは約1.67Lを示す",
      "総量と1人あたりの結果が異なると説明する",
      "花だんや天気などをそろえた比較を提案する"
     ]
    }
   }
  ]
 }
];
const packMap={D:"diagram",A:"special",S:"science"},stages=["near","context"],stageLabels={near:"近い場面",context:"別の場面"};
const pairs=definitions.map(d=>({id:version+"-"+d.code,unit:"P1-"+d.code,topic:d.topic,title:d.title,kind:d.kind,pack:packMap[d.code[0]],tasks:d.tasks.map((q,i)=>({...q,id:version+"-"+d.code+"-"+(i+1),stage:stages[i],stageLabel:stageLabels[stages[i]]}))}));
function pair(raw){return pairs.find(p=>p.id===raw||p.unit===raw)||null}
function selectPack(raw){return ["all","diagram","special","science"].includes(raw)?raw:"all"}
function parsePart(raw){return ["practice","questions","solutions"].includes(raw)?raw:"practice"}
function book(pack){return pairs.filter(p=>pack==="all"||p.pack===pack)}
function answer(q){const a=q.audit;
 switch(a.kind){
 case "sumdiff":{const v=[];for(let x=0;x<=a.total;x++){const y=a.total-x;if(y-x===a.diff)v.push(a.ask==="small"?x:y)}if(v.length!==1)throw Error("sumdiff");return v[0]}
 case "ratio":return a.total*(a.ask==="first"?a.p:a.q)/(a.p+a.q);
 case "times":return a.total*(a.ask==="small"?1:a.k)/(1+a.k);
 case "assume":{const v=[];for(let h=0;h<=a.n;h++)if(h*a.high+(a.n-h)*a.low===a.total)v.push(a.ask==="high"?h:a.n-h);if(v.length!==1)throw Error("assume");return v[0]}
 case "meeting":return a.gap/(a.a+a.b);
 case "product":return a.counts.reduce((x,y)=>x*y,1);
 case "ordered":{let n=0;function count(used){if(used.length===a.k){n++;return}for(let i=0;i<a.n;i++)if(!used.includes(i))count([...used,i])}count([]);return n}
 case "venn":return a.ask==="union"?a.a+a.b-a.both:a.n-a.a-a.b+a.both;
 case "base":return a.part*a.q/a.p;
 case "opposed":return a.ask==="difference"?(a.fast-a.slow)/2:(a.fast+a.slow)/2;
 case "relative":return a.gap/(a.fast-a.slow);
 case "newton":return (a.p1*a.t1-a.p2*a.t2)/(a.t1-a.t2);
 case "net":return a.initial/(a.remove-a.add);
 case "profit":return a.cost*((100+a.markup)*(100-a.discount)/10000-1);
 case "factor":return a.final*10000/((100+a.p)*(100-a.d));
 case "weighted":return (a.m1*a.p1+a.m2*a.p2)/(a.m1+a.m2);
 case "tableProduct":return q.rows[a.row][a.cols[0]]*q.rows[a.row][a.cols[1]];
 case "tableDiff":return q.rows[a.a][a.col]-q.rows[a.b][a.col];
 case "percent":return 100*a.numerator/a.denominator;
 case "percentDiff":return 100*(a.a-a.b)/a.n;
 case "maxDiff":return Math.max(...q.rows.map(r=>r[a.col]))-q.rows[a.row][a.col];
 case "per":return a.amount*a.scale/a.n;
 default:throw Error("audit "+a.kind)
 }}
function grade(p,answers,seen={}){if(!p||!pair(p.id))throw RangeError("pair");return p.tasks.map(q=>{const raw=String(answers[q.id]?.numeric??"").trim(),written=String(answers[q.id]?.written??"").trim(),valid=!raw||!!M.parseAnswer(raw);return {id:q.id,stage:q.stage,seen:seen[q.id]===true?"seen":seen[q.id]===false?"not-seen-reported":"unknown",answered:!!raw,valid,correct:!!raw&&valid&&M.correct(raw,q.answer),writtenAnswered:q.written?!!written:null}})}
function support(p){const source=P.findPaper(p.unit);return {practice:"./learning-pack.html?pack="+p.pack+"&part=questions#"+p.unit+(p.kind==="science"?"-M":""),hints:"./learning-pack.html?pack="+p.pack+"&part=hints#"+p.unit+"-H",guide:"./learning-pack.html?pack="+p.pack+"&part=guide#"+p.unit+"-G",base:source.base}}
return {version,pairs,pair,book,selectPack,parsePart,answer,grade,support};
});
