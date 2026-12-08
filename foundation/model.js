(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.MathFoundation=model;})(globalThis,function foundationFactory(){
 const entry=(id,grade,title,preview,goal,domain,path)=>({id,grade,title,preview,goal,domain,path});
 const units=[
 entry("count",1,"10までの かずを かぞえよう","● ● ● ●","ものを一つずつ数え、数と個数をつなげる。","A(1)","numbers"),
 entry("order",1,"なんばんめ？","● ● ★ ● ●","左・右から数えた順番を考える。","A(1)","numbers"),
 entry("make-ten",1,"10の まとまりを つくろう","7 ＋ □ ＝ 10","10になる数の組み合わせを見つける。","A(1)","numbers"),
 entry("first-add",1,"あわせて いくつ？","3 ＋ 2","合わせる場面と足し算をつなげる。","A(2)","addition"),
 entry("first-sub",1,"のこりは いくつ？","8 − 3","取り去る場面と引き算をつなげる。","A(2)","addition"),
 entry("compare-length",1,"どちらが ながい？","▰▰▰　▰▰","端をそろえ、同じ単位で長さを比べる。","C(1)","measure"),
 entry("large-number",3,"万の位を読み取ろう","2万 3000","万・千・百・十・一のまとまりを読む。","A(1)","numbers"),
 entry("multiply",3,"大きな数のかけ算","23 × 4","十の位と一の位などに分けて積を求める。","A(3)","multiplication"),
 entry("decimal",3,"小数のしくみと計算","1.2 ＋ 0.4","0.1を単位に小数の足し算・引き算を考える。","A(5)","decimals"),
 entry("fraction",3,"分数のしくみと計算","2/5 ＋ 1/5","同じ分母の分数を単位分数の個数で考える。","A(6)","fractions"),
 entry("unknown",3,"□を使った式","□ ＋ 18 ＝ 43","式の関係を使って未知の数を求める。","A(7)","thinking"),
 entry("abacus",3,"そろばんで数を表そう","五珠 ＋ 一珠","五珠と一珠の組み合わせから数を読む。","A(8)","numbers"),
 entry("triangle",3,"三角形のなかま","△　△","辺の長さの関係から正三角形・二等辺三角形を考える。","B(1)","shapes"),
 entry("circle",3,"円の半径と直径","○ ──","中心から円周までの長さと直径の関係を考える。","B(1)","shapes"),
 entry("mass",3,"重さの単位を考えよう","1kg ＝ 1000g","gとkgの関係を使って換算・比較する。","C(1)","measure")
 ];
 const ids=units.map(u=>u.id);
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a||1};
 const num=n=>String(n);
 function numericOptions(answer,offsets=[1,-1,2,-2,3,10]){
  const v=[answer];for(const delta of offsets){const x=answer+delta;if(x>=0&&!v.includes(x))v.push(x);if(v.length===3)break}if(v.length!==3)throw Error("options");return v.map(num);
 }
 function makeQuestion(id,i){
  if(!ids.includes(id)||!Number.isInteger(i)||i<0||i>9)throw RangeError("unknown unit or question");
  let prompt,answer,choices,diagram,hint,explanation;
  const n=[4,7,2,9,5,10,1,8,3,6][i];
  const choose=(a,opts)=>{answer=String(a);choices=opts.map(String)};
  const pickNumber=(a,d)=>{answer=String(a);choices=numericOptions(a,d)};
  switch(id){
   case "count":prompt="●は なんこ あるかな？";pickNumber(n);diagram={kind:"dots",groups:[{n,label:""}]};hint="左から1つずつ かぞえよう。";explanation="1つずつ数えると "+n+"こ だね。";break;
   case "order":{const total=6+i%3,pos=1+(i*3+1)%total,right=i%2===1,a=right?total-pos+1:pos;prompt=(right?"みぎ":"ひだり")+"から なんばんめが ★ かな？";pickNumber(a,[1,-1,2,-2]);diagram={kind:"order",total,pos};hint=(right?"みぎ":"ひだり")+"の はしを1ばんめに かぞえよう。";explanation=(right?"みぎ":"ひだり")+"から "+a+"ばんめ だね。";break}
   case "make-ten":{const a=n;prompt=a+" ＋ □ ＝ 10。□には なにが はいる？";pickNumber(10-a);diagram={kind:"ten",n:a};hint="10この ますの あいている ところを かぞえよう。";explanation=a+"と"+(10-a)+"を あわせると10になるね。";break}
   case "first-add":{const a=1+i%5,b=1+(i*3+Math.floor(i/5))%5;prompt="あわせて なんこ？";pickNumber(a+b);diagram={kind:"dots",groups:[{n:a,label:"はじめ"},{n:b,label:"ふえた"}]};hint="2つの まとまりを いっしょに かぞえよう。";explanation=a+" ＋ "+b+" ＝ "+(a+b)+"こ。";break}
   case "first-sub":{const a=4+i%7,b=1+(i*3+Math.floor(i/7))%(a-1);prompt="のこりは なんこ？";pickNumber(a-b);diagram={kind:"dots",groups:[{n:a,cross:b,label:"ばつを つけた ぶんを のぞく"}]};hint="ばつが ついていない まるを かぞえよう。";explanation=a+" − "+b+" ＝ "+(a-b)+"こ。";break}
   case "compare-length":{const a=2+i%5,b=i%3===0?a:a+(i%2===0?1:-1);prompt="AとB、どちらが ながい？";choose(a===b?"おなじ":a>b?"A":"B",["A","B","おなじ"]);diagram={kind:"length",a,b};hint="ひだりの はしを そろえて、ますの かずを くらべよう。";explanation="Aは"+a+"ます、Bは"+b+"ます。"+(a===b?"おなじ ながさ。":(a>b?"A":"B")+"が ながいね。");break}
   case "large-number":{const a=1+i%9,b=(i*7)%10,c=(i*3)%10,d=(i*5)%10,e=(i*9)%10,v=a*10000+b*1000+c*100+d*10+e;prompt="この数は いくつ？";pickNumber(v,[1000,-1000,10000]);diagram={kind:"place",digits:[a,b,c,d,e]};hint="万の位は10000のまとまり。右へ1つずつ位が小さくなるよ。";explanation=a+"×10000＋"+b+"×1000＋"+c+"×100＋"+d+"×10＋"+e+"＝"+v;break}
   case "multiply":{const a=[23,36,48,105,214,326,25,42,61,123][i],b=[4,7,3,6,3,2,12,15,21,12][i],v=a*b;prompt=a+" × "+b+" ＝ ？";pickNumber(v,[10,-10,100,-100]);diagram={kind:"product",a,b};hint="かける数を十の位と一の位に分けたり、かけられる数を位ごとに分けたりしよう。";explanation=b>=10?a+"×"+(Math.floor(b/10)*10)+"＋"+a+"×"+(b%10)+"＝"+v:(Math.floor(a/10)*10)+"×"+b+"＋"+(a%10)+"×"+b+"＝"+v;break}
   case "decimal":{const a=8+i*3,b=1+(i*7)%17,sub=i%2===1,top=sub?Math.max(a,b):a,other=sub?Math.min(a,b):b,v=sub?top-other:top+other;prompt=(top/10).toFixed(1)+(sub?" − ":" ＋ ")+(other/10).toFixed(1)+" ＝ ？";answer=String(v/10);choices=numericOptions(v).map(x=>String(Number(x)/10));diagram={kind:"tenths",a:top,b:other,sub};hint="0.1が何こあるかに直して計算しよう。";explanation="0.1のまとまり "+top+(sub?"−":"＋")+other+"＝"+v+"こ。答えは"+v/10+"。";break}
   case "fraction":{const d=3+i%6,a=1+i%(d-1),sub=i%2===1,b=sub?1+(i*2)%a:1+(i*3)%(d-a),v=sub?a-b:a+b;const fmt=x=>x===0?"0":x===d?"1":x+"/"+d;prompt=a+"/"+d+(sub?" − ":" ＋ ")+b+"/"+d+" ＝ ？（分母はそのまま）";answer=fmt(v);choices=[...new Set([v,v+1<=d?v+1:v-1,v>=2?v-2:v+2<=d?v+2:d])].filter(x=>x>=0&&x<=d).map(fmt);for(let j=0;choices.length<3&&j<=d;j++)if(!choices.includes(fmt(j)))choices.push(fmt(j));diagram={kind:"fraction",a,b,d,sub};hint="同じ大きさの1/"+d+"を何こ集めたかを考えよう。";explanation="1/"+d+"が "+a+(sub?"−":"＋")+b+"＝"+v+"こ。答えは "+answer+"。";break}
   case "unknown":{const a=13+i*4,b=6+i*3,v=a+b,sub=i%2===1;prompt=sub?"□ − "+b+" ＝ "+a:"□ ＋ "+b+" ＝ "+v;pickNumber(sub?v:a,[b,-b,1,-1]);diagram={kind:"unknown",a,b,v,sub};hint=sub?"ひき算とたし算の関係を使おう。":"たし算とひき算の関係を使おう。";explanation=sub?a+"＋"+b+"＝"+v:v+"−"+b+"＝"+a;break}
   case "abacus":{const value=[13,27,50,86,109,204,357,602,895,970][i];prompt="そろばんが表す数は？";pickNumber(value,[10,-10,100,-100]);diagram={kind:"abacus",value};hint="はりに近づいた五珠は5、一珠は1。右から一・十・百の位。";explanation="各けたの五珠と一珠を合わせると "+value+"。";break}
   case "triangle":{const triplets=[[3,3,3],[4,4,3],[3,4,5],[5,5,6],[6,6,6],[4,5,6],[5,7,7],[7,7,7],[3,5,6],[6,6,4]],s=triplets[i];const same=new Set(s).size;prompt="辺の長さから、この三角形のなかまを選ぼう。";choose(same===1?"正三角形":same===2?"二等辺三角形（正三角形以外）":"どちらでもない",["正三角形","二等辺三角形（正三角形以外）","どちらでもない"]);diagram={kind:"triangle",s};hint="3つの辺、または2つの辺の長さが同じか考えよう。";explanation=same===1?"3辺が同じなので正三角形。":same===2?"2辺が同じで、3辺全部は同じではない二等辺三角形。":"3辺の長さがすべて違う三角形。";break}
   case "circle":{const r=2+i,askRadius=i%2===1;prompt=askRadius?"半径は何cm？":"直径は何cm？";pickNumber(askRadius?r:r*2,[r,-r,1,-1]);diagram={kind:"circle",r,askRadius};hint="直径は中心を通り、半径2つ分の長さ。";explanation=askRadius?"直径"+2*r+"÷2＝"+r+"cm。":"半径"+r+"×2＝"+2*r+"cm。";break}
   case "mass":{const kg=1+i%5,g=(i*137)%1000,total=kg*1000+g;prompt=kg+"kg "+g+"g は全部で何g？";pickNumber(total,[1000,-1000,100,-100]);diagram={kind:"mass",kg,g};hint="1kg＝1000g。kgをgに直してから足そう。";explanation=kg+"×1000＋"+g+"＝"+total+"g。";break}
  }
  const unique=[...new Set(choices)];if(unique.length!==3||!unique.includes(answer))throw Error("invalid choices "+id+" "+i);
  const wrong=unique.filter(x=>x!==answer),pos=(i*7+ids.indexOf(id))%3;wrong.splice(pos,0,answer);
  return {id,index:i,prompt,answer,choices:wrong,diagram,hint,explanation};
 }
 function questionRoute(hash){const id=String(hash||"").replace(/^#/,"");return ids.includes(id)?id:null}
 return {units,makeQuestion,questionRoute,gcd};
});
