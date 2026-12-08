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
 spec("fractiondiv",6,"分数のわり算","2/3÷3/5","逆数を使って計算")
 ];
 const row=(prompt,answer,explanation)=>({prompt,answer:String(answer),explanation});
 const pools=new Map();
 function pool(id){
  if(pools.has(id))return pools.get(id);
  if(!topics.some(t=>t.id===id))throw RangeError("unknown topic");
  const list=[],put=(p,a,e)=>list.push(row(p,a,e));
  switch(id){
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
