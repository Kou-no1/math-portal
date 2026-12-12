(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathStory=m;})(globalThis,function storyFactory(){
 const specs=[
 ["join",1,"あわせて いくつ","3＋4","../foundation/#first-add"],
 ["take",1,"のこりは いくつ","9−3","../foundation/#first-sub"],
 ["compare",1,"ちがいは いくつ","8−5","../foundation/#count"],
 ["groups",2,"同じ数ずつのまとまり","4×6","../foundation/#groups"],
 ["shopping",2,"買い物のおつり","100−30−20","../lab/#column"],
 ["duration",2,"何分かかったかな","9:20 → 10:05","../foundation/#time-gap"],
 ["sharing",3,"同じ数ずつ分ける","36÷4","../#path-multiplication"],
 ["remainder",3,"あまりも入れる","25÷4 → 7箱","../review/?grade=3&topic=division"],
 ["decimal-length",3,"長さをつなぐ","1.2＋2.4","../foundation/#decimal"],
 ["rectangle",4,"花だんの広さ","8×6","../lab/#area"],
 ["seat-groups",4,"班に分ける","156÷12","../review/?grade=4&topic=longdiv"],
 ["fraction-left",4,"分数で残りを考える","1−3/8","../foundation/#mixed-fraction"],
 ["unit-price",5,"1個あたりで比べる","360÷4","../foundation/#unit-rate"],
 ["discount",5,"値引き後の値段","800×0.75","../lab/#ratio"],
 ["box",5,"箱に入る立方体","4×5×6","../lab/#volume"],
 ["ratio",6,"比に合わせて分ける","40÷5×2","../foundation/#ratio-share"],
 ["scale",6,"縮尺から実際の長さ","3×1000","../#path-ratio"],
 ["work",6,"反比例する時間","24÷6","../lab/#relation"]
 ];
 const families=specs.map(([id,grade,title,preview,related])=>({id,grade,title,preview,related})),levels=["basic","challenge"];
 const fmt=n=>String(Math.round(n*100)/100),clock=t=>Math.floor(t/60)+"時"+String(t%60).padStart(2,"0")+"分";
 function rand(seed){if(!Number.isSafeInteger(seed)||seed<1||seed>4294967295)throw RangeError("seed");let s=seed>>>0;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}}
 function shuffle(a,r){const x=[...a];for(let i=x.length-1;i>0;i--){const j=r(i+1);[x[i],x[j]]=[x[j],x[i]]}return x}
 function make(id,i,level="basic"){
  const f=families.find(x=>x.id===id);if(!f||!Number.isInteger(i)||i<0||i>=10||!levels.includes(level))throw RangeError("question settings");
  const high=level==="challenge",j=i+1;let text,labels,expression,candidates,value,answer,unit,hint,values,kind="cards",fractionDen=null;
  const set=(t,l,e,v,w,u,h,nums,k="cards")=>{text=t;labels=l;expression=e;value=v;candidates=w;unit=u;hint=h;values=nums;kind=k};
  switch(id){
   case "join":{const a=high?6+i%4:1+i%4,b=high?5+i%6:1+(i*3+Math.floor(i/4))%(10-a);set("こうえんに "+a+"にん います。"+b+"にん きました。ぜんぶで なんにん？",["はじめ "+a+"にん","きた "+b+"にん"],a+" ＋ "+b,a+b,[[a+" − "+b,a-b],[b+" − "+a,b-a],[a+" ＋ "+(b+1),a+b+1]],"にん","2つの まとまりを あわせよう。",[a,b],"dots");break}
   case "take":case "compare":{const a=high?11+i%8:5+i%5,b=1+(i*3+Math.floor(i/5))%(a-1),take=id==="take";set(take?"りんごが "+a+"こ あります。"+b+"こ たべました。のこりは なんこ？":"Aさんは "+a+"まい、Bさんは "+b+"まい カードを もっています。Aさんは Bさんより なんまい おおい？",take?["はじめ "+a+"こ","たべた "+b+"こ"]:["A "+a+"まい","B "+b+"まい"],a+" − "+b,a-b,[[a+" ＋ "+b,a+b],[a+" − "+(b-1),a-b+1],[b+" ＋ 1",b+1]],take?"こ":"まい",take?"はじめの かずから たべた かずを ひこう。":"おおい ほうから すくない ほうを ひこう。",[a,b],"dots");break}
   case "groups":{const a=high?6+i%4:2+i%5,b=2+(i*3+Math.floor(i/5))%(high?8:5);set("1ふくろに"+a+"こずつ おかしが 入っています。"+b+"ふくろでは全部で何こ？",["1ふくろ "+a+"こ",b+"ふくろ"],a+" × "+b,a*b,[[a+" ＋ "+b,a+b],[a+" × "+(b+1),a*(b+1)],[a+" × "+(b-1),a*(b-1)]],"こ","1つ分の数 × いくつ分。",[a,b],"groups");break}
   case "shopping":{const budget=high?200:100,a=(high?45:10)+5*i,b=5+5*(i%4);set(budget+"円を持っています。"+a+"円のえんぴつと"+b+"円のけしゴムを買います。おつりは何円？",["持っている "+budget+"円","えんぴつ "+a+"円","けしゴム "+b+"円"],budget+" − "+a+" − "+b,budget-a-b,[[budget+" − "+a+" ＋ "+b,budget-a+b],[budget+" − "+b,budget-b]],"円","2つの代金を持っているお金からひこう。",[budget,a,b]);break}
   case "duration":{const hour=8+i%3,m=high?35+i%10:5+3*i,elapsed=high?30+3*i:10+2*i,start=hour*60+m,end=start+elapsed,em=end%60,across=Math.floor(end/60)!==hour;set(clock(start)+"から"+clock(end)+"まで本を読みました。何分読んだ？",["はじめ "+clock(start),"おわり "+clock(end)],across?"(60 − "+m+") ＋ "+em:em+" − "+m,elapsed,across?[[m+" ＋ "+em,m+em],[60+" − "+em,60-em],[60+" ＋ "+em,60+em]]:[[em+" ＋ "+m,em+m],[60+" − "+m,60-m],[em+" − "+(m-1),elapsed+1]],"分","1時間は60分。時をまたぐなら、次のちょうどの時こくまでと、その後の分を合わせよう。",[start,end]);break}
   case "sharing":case "seat-groups":case "work":{const b=id==="seat-groups"?(high?18:11)+i:high?6+i%4:2+i%5,q=high?11+i:3+i,a=b*q;const t=id==="sharing"?a+"このシールを"+b+"人で同じ数ずつ分けます。1人分は何こ？":id==="seat-groups"?a+"人を1班"+b+"人に分けます。何班できる？":"1台で"+a+"分かかる仕事を、同じ速さの機械"+b+"台で同時に行います。何分かかる？（準備時間は考えない）";set(t,[id==="work"?"1台なら "+a+"分":"全体 "+a,id==="work"?b+"台":"分ける数 "+b],a+" ÷ "+b,q,[[a+" − "+b,a-b],[a+" × "+b,a*b],[a+" ÷ "+(b+1),a/(b+1)]],id==="sharing"?"こ":id==="seat-groups"?"班":"分",id==="work"?"台数×時間が一定になるよ。":"全体を、分ける数でわろう。",[a,b]);break}
   case "remainder":{const b=high?6+i%4:3+i%4,q=3+i,r=1+i%(b-1),a=b*q+r;set(a+"このボールを1箱に"+b+"こまで入れます。全部を入れるには少なくとも何箱必要？",["ボール "+a+"こ","1箱 "+b+"こまで"],a+" ÷ "+b+" の商 ＋ 1",q+1,[[a+" ÷ "+b+" の商",q],[a+" ÷ "+b+" の商 ＋ 2",q+2]],"箱","あまりのボールにも箱が1つ必要だよ。",[a,b]);break}
   case "decimal-length":{const a=(high?18:10)+i,b=(high?15:1)+(i*3)%9,x=fmt(a/10),y=fmt(b/10);set(x+"mのリボンと"+y+"mのリボンを重ねずにつなぎます。全部の長さは何m？",["リボンA "+x+"m","リボンB "+y+"m"],x+" ＋ "+y,(a+b)/10,[[x+" − "+y,(a-b)/10],[x+" × "+y,a*b/100],[x+" ＋ "+fmt((b+1)/10),(a+b+1)/10]],"m","0.1mのまとまりに直して足そう。",[a,b]);break}
   case "rectangle":{const w=(high?12:4)+i,h=3+i%5;set("横"+w+"m、縦"+h+"mの長方形の花だんです。面積は何㎡？",["横 "+w+"m","縦 "+h+"m"],w+" × "+h,w*h,[["("+w+" ＋ "+h+") × 2",2*(w+h)],[w+" ＋ "+h,w+h],[w+" × "+(h+1),w*(h+1)]],"㎡","面積は横×縦。周りの長さと区別しよう。",[w,h],"rectangle");break}
   case "fraction-left":{const d=(high?9:4)+i%5,a=1+(i*3+Math.floor(i/5))%(d-1);fractionDen=d;set("1Lのジュースから"+a+"/"+d+"Lを使いました。残りは何L？（同じ分母で答える）",["全体 1L","使った "+a+"/"+d+"L"],d+"/"+d+" − "+a+"/"+d,(d-a)/d,[[d+"/"+d+" ＋ "+a+"/"+d,(d+a)/d],[(d+1)+"/"+d+" − "+a+"/"+d,(d+1-a)/d]],"L","1Lを"+d+"/"+d+"Lと考えよう。",[d,a],"fraction");break}
   case "unit-price":{const a=2+i%5,b=3+i%4,p=(high?85:40)+5*i,d=5+5*(i%3),pa=a*p,pb=b*(p+d);set("Aは"+a+"個で"+pa+"円、Bは"+b+"個で"+pb+"円です。Aの1個あたりの値段はBより何円安い？",["A "+a+"個 "+pa+"円","B "+b+"個 "+pb+"円"],pb+"÷"+b+" − "+pa+"÷"+a,d,[[pb+" − "+pa,pb-pa],[pa+"÷"+a+" ＋ "+pb+"÷"+b,2*p+d],[pb+"÷"+b,p+d]],"円","それぞれ1個あたりの値段を求めてから比べよう。",[pa,a,pb,b]);break}
   case "discount":{const a=(high?1200:400)+100*i,p=[10,20,25,30,40][i%5];set(a+"円の品物が"+p+"%引きです。値引き後の値段は何円？",["もとの値段 "+a+"円",p+"%引き"],a+" × (100 − "+p+") ÷ 100",a*(100-p)/100,[[a+" × "+p+" ÷ 100",a*p/100],[a+" − "+p,a-p],[a+" ＋ "+p,a+p]],"円","値引き後は100−"+p+"%の値段。",[a,p],"percent");break}
   case "box":{const w=(high?7:2)+i%5,d=2+(i*3)%5,h=3+i%4;set("内側の横"+w+"cm、奥行き"+d+"cm、高さ"+h+"cmの箱に1辺1cmの立方体をすき間なく入れます。全部で何個？",["横 "+w+"cm","奥行き "+d+"cm","高さ "+h+"cm"],w+" × "+d+" × "+h,w*d*h,[[w+" × "+d,w*d],[w+" ＋ "+d+" ＋ "+h,w+d+h],[w+" × "+h,w*h]],"個","1段分の個数に段数をかけよう。",[w,d,h]);break}
   case "ratio":{const a=1+i%5,b=high?6+i%4:2+i%4,k=(high?12:4)+i,t=(a+b)*k;set(t+"本の色えんぴつをAさんとBさんで"+a+"："+b+"の比に分けます。Aさんは何本？",["全部 "+t+"本","A : B = "+a+" : "+b],t+" ÷ ("+a+" ＋ "+b+") × "+a,a*k,[[t+" ÷ ("+a+" ＋ "+b+") × "+b,b*k],[t+" ÷ "+a,t/a],[t+" ÷ ("+a+" ＋ "+b+")",k],[t+" × "+a,t*a]],"本","全体を比の合計でわり、Aの比の数をかけよう。",[t,a,b],"ratio");break}
   case "scale":{const s=(high?[2500,5000,10000,20000,25000]:[100,200,500,1000,2000])[i%5],cm=2+i;set("縮尺1："+s+"の地図で道の長さは"+cm+"cmでした。実際の長さは何m？",["地図 "+cm+"cm","縮尺 1："+s],cm+" × "+s+" ÷ 100",cm*s/100,[[cm+" × "+s,cm*s],[cm+" ÷ "+s+" × 100",cm/s*100]],"m","縮尺の分母をかけてcmを求め、100でわってmに直そう。",[cm,s]);break}
  }
  answer=fractionDen!==null?Math.round(value*fractionDen)+"/"+fractionDen:fmt(value);
  const same=(a,b)=>Math.abs(a-b)<1e-8;
  const incorrect=[];for(const [s,v] of candidates){if(!same(v,value)&&!incorrect.some(x=>same(x[1],v)||x[0]===s)&&s!==expression)incorrect.push([s,v]);if(incorrect.length===2)break}
  // Use distinct mathematical outcomes even if two natural distractors coincide.
  for(const n of [1,2,3])if(incorrect.length<2&&!incorrect.some(x=>same(x[1],value+n)))incorrect.push(["("+expression+") ＋ "+n,value+n]);
  const formulas=[expression,...incorrect.map(x=>x[0])],formulaValues=[value,...incorrect.map(x=>x[1])];
  const nums=[fractionDen!==null?Math.round(value*fractionDen):value],step=fractionDen!==null||Number.isInteger(value)?1:.1;
  for(const n of [nums[0]+step,nums[0]-step,nums[0]+2*step,nums[0]-2*step])if(nums.length<3&&n>=0&&(fractionDen===null||n<=fractionDen)&&!nums.some(x=>same(x,n)))nums.push(n);
  const options=nums.map(n=>fractionDen!==null?n+"/"+fractionDen:fmt(n));
  if(formulas.length!==3||new Set(formulas).size!==3||options.length!==3||new Set(options).size!==3||!options.includes(answer)||!text||!Number.isFinite(value))throw Error("invalid "+id+":"+i);
  return {id:id+":"+level+":"+i,family:id,title:f.title,grade:f.grade,text,labels,expression,formulas,formulaValues,answer,value,unit,options,hint,explanation:expression+" ＝ "+answer+" "+unit,values,kind,related:f.related};
 }
 function generate(grade,level,count,seed){if(!Number.isInteger(grade)||grade<1||grade>6||!levels.includes(level)||![6,12].includes(count))throw RangeError("settings");const r=rand(seed),fs=shuffle(families.filter(f=>f.grade===grade),r),pools=new Map(fs.map(f=>[f.id,shuffle(Array.from({length:10},(_,i)=>i),r)])),rows=[];for(let i=0;i<count;i++){const f=fs[i%3],q=make(f.id,pools.get(f.id).pop(),level);rows.push({...q,formulas:shuffle(q.formulas,r),options:shuffle(q.options,r)})}return rows}
 return {families,levels,make,generate};
});
