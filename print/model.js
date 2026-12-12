(function(root,factory){const m=factory();if(typeof module==='object'&&module.exports)module.exports=m;else root.MathWorksheet=m;})(globalThis,function worksheetFactory(){
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a||1};
 const fraction=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):n/g+"/"+d/g};
 const spec=(id,grade,title,preview,description)=>({id,grade,title,preview,description});
 const topics=[
 spec("add20",1,"20までのたしざん","8＋7","くりあがりのあるたしざんもれんしゅう"),
 spec("sub20",1,"20までのひきざん","15−8","くりさがりのあるひきざんもれんしゅう"),
 spec("add100",2,"2けたのたし算","46＋27","筆算でくり上がりをたしかめる"),
 spec("times",2,"九九","7×8","2〜9のだんを練習"),
 spec("division",3,"あまりのあるわり算","27÷4","商とあまりを求める"),
 spec("sub1000",3,"3けたのひき算","502−268","筆算でくり下がりをたしかめる"),
 spec("area",4,"長方形の面積","8cm×6cm","縦と横の長さから面積を求める"),
 spec("longdiv",4,"2けたでわる筆算","156÷12","あまりのないわり算"),
 spec("fractionadd",5,"分数のたし算","1/3＋1/4","通分して計算、約分まで"),
 spec("percent",5,"百分率とくらべる量","80の25%","もとにする量と割合から求める"),
 spec("fractionmul",6,"分数のかけ算","2/3×3/5","分数どうしのかけ算"),
 spec("fractiondiv",6,"分数のわり算","2/3÷3/5","逆数を使って計算"),
 spec("count10",1,"10までの数をくらべる","7 と 4","どちらが大きいか考える"),
 spec("missing10",1,"10までの数のまとまり","6 ＋ □ ＝ 10","5〜10をつくる数を考える"),
 spec("sub100",2,"2けたのひき算","72−48","筆算でくり下がりを練習"),
 spec("length",2,"長さのたんい","5cm 8mm","cmとmmの関係を練習"),
 spec("decimaladd",3,"小数のたし算","2.3＋1.8","0.1のまとまりで計算"),
 spec("time",3,"時こくと時間","9時15分から35分後","時刻の計算を練習"),
 spec("angle",4,"角の大きさ","90°−35°","直角や一直線の角度を使う"),
 spec("rectangleperimeter",4,"長方形のまわりの長さ","横8cm・縦6cm","長さと面積を区別する"),
 spec("volume",5,"直方体の体積","3cm×4cm×5cm","横・奥行き・高さから体積を求める"),
 spec("average",5,"平均","12・16・20","合計を個数で割る"),
 spec("proportion",6,"比例","y＝3x、x＝5","式に数を当てはめる"),
 spec("inverse",6,"反比例","y＝24÷x、x＝4","xとyの積を一定にする")
 ];
 const row=(prompt,answer,explanation)=>({prompt,answer:String(answer),explanation});
 const pools=new Map();
 function pool(id){
  if(pools.has(id))return pools.get(id);
  if(!topics.some(t=>t.id===id))throw RangeError("unknown topic");
  const list=[],put=(p,a,e)=>list.push(row(p,a,e));
  switch(id){
  case "count10":for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)if(a!==b)put(a+" と "+b+" の大きい方",Math.max(a,b),Math.max(a,b)+"のほうが大きい");break;
  case "missing10":for(let total=5;total<=10;total++)for(let a=1;a<total;a++)put(a+" ＋ □ ＝ "+total,total-a,total+"−"+a+"＝"+(total-a));break;
  case "sub100":for(let a=11;a<=99;a++)for(let b=10;b<a;b++)put(a+" − "+b,a-b,a+"−"+b+"＝"+(a-b));break;
  case "length":for(let cm=1;cm<=20;cm++)for(let mm=0;mm<=9;mm++)put(cm+"cm "+mm+"mm ＝ □mm",cm*10+mm+" mm",cm+"×10＋"+mm+"＝"+(cm*10+mm)+"（mm）");break;
  case "decimaladd":for(let a=1;a<=49;a++)for(let b=1;b<=49;b++)put((a/10).toFixed(1)+" ＋ "+(b/10).toFixed(1),(a+b)/10,"0.1のまとまりが"+a+"こ＋"+b+"こ＝"+(a+b)+"こ");break;
  case "time":for(let h=7;h<=16;h++)for(let m=0;m<60;m+=15)for(let d=10;d<=55;d+=5){const t=h*60+m+d;put(h+"時"+String(m).padStart(2,"0")+"分 の "+d+"分後",Math.floor(t/60)+"時"+String(t%60).padStart(2,"0")+"分",m+"＋"+d+"＝"+(m+d)+"分。60分で1時間")}break;
  case "angle":for(const total of [90,180])for(let a=5;a<total;a+=5)put(total+"° − "+a+"°",total-a+"°",total+"−"+a+"＝"+(total-a)+"°");break;
  case "rectangleperimeter":for(let w=2;w<=15;w++)for(let h=2;h<=15;h++)put("横 "+w+"cm・縦 "+h+"cm の周り",2*(w+h)+" cm","（"+w+"＋"+h+"）×2＝"+2*(w+h)+"（cm）");break;
  case "volume":for(let w=2;w<=9;w++)for(let d=2;d<=8;d++)for(let h=2;h<=7;h++)put("横 "+w+"cm・奥行き "+d+"cm・高さ "+h+"cm",w*d*h+" cm³",w+"×"+d+"×"+h+"＝"+w*d*h+"（cm³）");break;
  case "average":for(let a=2;a<=30;a+=2)for(let b=3;b<=30;b+=3)for(let c=1;c<=30;c+=2)if((a+b+c)%3===0)put(a+"、"+b+"、"+c+" の平均",(a+b+c)/3,"（"+a+"＋"+b+"＋"+c+"）÷3＝"+(a+b+c)/3);break;
  case "proportion":for(let k=2;k<=9;k++)for(let x=1;x<=12;x++)put("y＝"+k+"×x、x＝"+x,k*x,k+"×"+x+"＝"+k*x);break;
  case "inverse":for(let k=12;k<=96;k+=12)for(let x=2;x<=12;x++)if(k%x===0)put("y＝"+k+"÷x、x＝"+x,k/x,k+"÷"+x+"＝"+k/x);break;

  case "add20":for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)put(a+" ＋ "+b,a+b,a+"＋"+b+"＝"+(a+b));break;
  case "sub20":for(let a=11;a<=18;a++)for(let b=2;b<=9;b++)put(a+" − "+b,a-b,a+"−"+b+"＝"+(a-b));break;
  case "add100":for(let a=12;a<=89;a++)for(let b=11;b<=89;b++)if(a+b<=100)put(a+" ＋ "+b,a+b,a+"＋"+b+"＝"+(a+b));break;
  case "times":for(let a=2;a<=9;a++)for(let b=1;b<=9;b++)put(a+" × "+b,a*b,a+"が"+b+"つで"+a*b);break;
  case "division":for(let d=2;d<=9;d++)for(let q=1;q<=9;q++)for(let r=1;r<d;r++)put((d*q+r)+" ÷ "+d,q+" あまり "+r,d+"×"+q+"＋"+r+"＝"+(d*q+r)+"、あまりは"+d+"より小さい");break;
  case "sub1000":for(let a=101;a<=999;a+=7)for(let b=101;b<=a;b+=13)put(a+" − "+b,a-b,a+"−"+b+"＝"+(a-b));break;
  case "area":for(let w=2;w<=15;w++)for(let h=2;h<=15;h++)put("横 "+w+"cm・縦 "+h+"cm",w*h+" cm²",w+"×"+h+"＝"+w*h+"（cm²）");break;
  case "longdiv":for(let d=11;d<=39;d++)for(let q=3;q<=24;q++)put(d*q+" ÷ "+d,q,d+"×"+q+"＝"+d*q);break;
  case "fractionadd":for(let b=2;b<=9;b++)for(let d=b+1;d<=10;d++)for(let a=1;a<b;a++)for(let c=1;c<d;c++)if(gcd(a,b)===1&&gcd(c,d)===1){const k=b*d/gcd(b,d),x=a*k/b,y=c*k/d;put(a+"/"+b+" ＋ "+c+"/"+d,fraction(x+y,k),x+"/"+k+"＋"+y+"/"+k+"＝"+(x+y)+"/"+k+" → "+fraction(x+y,k))}break;
  case "percent":for(let base=20;base<=200;base+=20)for(let pct=5;pct<=95;pct+=5)put(base+" の "+pct+"%",base*pct/100,base+"×"+pct+"/100＝"+base*pct/100);break;
  case "fractionmul":case "fractiondiv":for(let b=2;b<=9;b++)for(let d=2;d<=9;d++)for(let a=1;a<b;a++)for(let c=1;c<d;c++)if(gcd(a,b)===1&&gcd(c,d)===1){
   const div=id==="fractiondiv",n=a*(div?d:c),den=b*(div?c:d);
   put(a+"/"+b+(div?" ÷ ":" × ")+c+"/"+d,fraction(n,den),a+"/"+b+(div?"×"+d+"/"+c:"×"+c+"/"+d)+"＝"+n+"/"+den+" → "+fraction(n,den));
  }break;
  }
  const unique=[...new Map(list.map(x=>[x.prompt,x])).values()];
  pools.set(id,unique);return unique;
 }
 function normalizeSeed(seed){
  if(!Number.isSafeInteger(seed)||seed<1||seed>4294967295)throw RangeError("seed must be a uint32 except zero");
  return seed>>>0;
 }
 function generate(id,count,seed){
  if(![10,20].includes(count))throw RangeError("10 or 20 questions");
  let s=normalizeSeed(seed);const list=pool(id),idx=Array.from({length:list.length},(_,i)=>i);
  if(idx.length<count)throw RangeError("insufficient unique questions");
  for(let i=0;i<count;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;const j=i+s%(idx.length-i);[idx[i],idx[j]]=[idx[j],idx[i]]}
  return idx.slice(0,count).map(i=>({...list[i]}));
 }
 return {topics,gcd,fraction,pool,generate,normalizeSeed};
});
