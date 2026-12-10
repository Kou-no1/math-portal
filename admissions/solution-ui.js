(()=>{"use strict";const S=globalThis.MathAdmissionSolutions;if(!S)return;const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n};
function svg(tag,attrs,text){const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=String(text);return n}
function diagram(root,q,reveal){
 root.replaceChildren();const v=q.values,t=q.topic,s=svg("svg",{viewBox:"0 0 420 245",role:"img","aria-label":"数量関係を表す図"});const ink="#234b7a",accent="#a84620",green="#21664c";
 const line=(x1,y1,x2,y2,stroke=ink,w=2,dash)=>{const a={x1,y1,x2,y2,stroke,"stroke-width":w,"stroke-linecap":"round"};if(dash)a["stroke-dasharray"]=dash;s.append(svg("line",a))};
 const text=(x,y,val,size=12,anchor="middle",fill="#172b42")=>s.append(svg("text",{x,y,fill,"font-size":size,"font-weight":700,"text-anchor":anchor},val));
 const poly=(points,fill="#dbe9fa")=>s.append(svg("polygon",{points:points.map(p=>p.join(",")).join(" "),fill,stroke:ink,"stroke-width":2}));
 const rect=(x,y,w,h,fill)=>s.append(svg("rect",{x,y,width:w,height:h,fill,stroke:ink,"stroke-width":1}));
 let label="";
 if(t==="similarity"){
  // Use one common scale for x and y so the triangle and corresponding edges remain geometrically exact.
  const scale=Math.min(310/v.ab,160/v.bc),x=44,y=202,ab=v.ab*scale,bc=v.bc*scale,ad=v.ad*scale,de=v.de*scale;
  poly([[x,y],[x+ab,y],[x+ab,y-bc]],"#e8f0ff");poly([[x,y],[x+ad,y],[x+ad,y-de]],reveal?"#f5d69d":"#dbe9fa");line(x+ad,y,x+ad,y-de,accent,2);line(x+ab,y,x+ab,y-bc,ink,2);line(x+ab-8,y,x+ab-8,y-8,ink,1);line(x+ab-8,y-8,x+ab,y-8,ink,1);
  text(x-10,y+4,"A");text(x+ab+10,y+4,"B");text(x+ab+8,y-bc-8,"C");text(x+ad,y+15,"D");text(x+ad-8,y-de-8,"E");
  const abLabel=v.mode===1&&!reveal?"？":v.ab+"cm",deLabel=v.mode===0&&!reveal?"？":(v.mode===2&&!reveal?"DE":v.de+"cm");
  text(x+ab/2,236,"AB "+abLabel,12);text(x+ad/2,y+15,"AD "+v.ad+"cm",11);text(x+ab+14,y-bc/2,"BC "+v.bc+"cm",11,"start");text(x+ad-7,y-de/2,deLabel,11,"end");label="直角三角形ABCとADE、DEとBCが平行。AB "+abLabel+"、AD "+v.ad+"cm、BC "+v.bc+"cm、DE "+deLabel;
 }else if(t==="area-ratio"){
  const x=38,y=196,w=344,split=x+w*v.p/(v.p+v.q),top=split*.75+210*.25;
  poly([[top,35],[x,y],[split,y]],"#dbe9fa");poly([[top,35],[split,y],[x+w,y]],"#f5d69d");if(reveal){line(top,35,top,y,green,1.5,"5 3");text(top+9,116,"高さ "+2*v.k+"cm",11,"start",green)}
  text(top,25,"A");text(x-9,y+12,"B");text(split,y+13,"D");text(x+w+9,y+12,"C");text((x+split)/2,228,v.p+"cm");text((split+x+w)/2,228,v.q+"cm");
  const left=reveal||v.mode===1?v.s1+"cm²":"？",right=reveal||v.mode===2?v.s2+"cm²":"？";text((x+split+top)/3,148,left,12);text((split+x+w+top)/3,148,right,12);label="三角形ABC、辺BC上のD、BD "+v.p+"cm、DC "+v.q+"cm。"+(reveal?"面積 "+v.s1+"と"+v.s2+"平方cm。":"共通の高さ。");
 }else if(t==="auxiliary"){
  const scale=Math.min(310/v.W,160/v.H),x=42,y=36,w=v.W*scale,h=v.H*scale,l=v.w*scale,low=v.h*scale;
  poly([[x,y],[x+l,y],[x+l,y+h-low],[x+w,y+h-low],[x+w,y+h],[x,y+h]],"#dbe9fa");
  if(reveal){line(x+l,y+h-low,x+l,y+h,accent,2,"5 3");line(x+l,y,x+w,y,green,1,"4 3");line(x+w,y,x+w,y+h-low,green,1,"4 3");text(x+l/2,y+h*.55,v.w+"×"+v.H,12);text(x+(l+w)/2,y+h-low/2,(v.W-v.w)+"×"+v.h,12)}
  text(x+w/2,y+h+21,"全体 "+v.W+"cm");text(x-5,y+h/2,v.H+"cm",11,"end");if(v.mode!==0||reveal)text(x+l/2,y-9,v.w+"cm");if(v.mode===0&&!reveal){text(x+(l+w)/2,y+h-low-9,v.mw+"cm",11);text(x+l+8,y+(h-low)/2,v.mh+"cm",11,"start")}else text(x+w+5,y+h-low/2,v.mode===2&&!reveal?"？":v.h+"cm",11,"start");
  label="L字形、全体横"+v.W+"cm縦"+v.H+"cm。"+(reveal?"補助線で左右2つの長方形に分割。":"与えられた辺は問題文参照。");
 }else if(t==="lattice-path"){
  const k=Math.min(325/v.w,155/v.h),x=45,y=200,X=n=>x+n*k,Y=n=>y-n*k;
  for(let i=0;i<=v.w;i++)line(X(i),Y(0),X(i),Y(v.h),"#7892ad",1);
  for(let j=0;j<=v.h;j++)line(X(0),Y(j),X(v.w),Y(j),"#7892ad",1);
  for(const [a,b,name] of [[0,0,"S"],[v.w,v.h,"G"],...(v.mode?[[v.px,v.py,"P"]]:[])]){s.append(svg("circle",{cx:X(a),cy:Y(b),r:4,fill:name==="P"?accent:ink}));text(X(a)+(name==="S"?-14:11),Y(b)-9,name,13)}
  if(reveal){const ways=Array.from({length:v.h+1},()=>Array(v.w+1).fill(0));for(let j=0;j<=v.h;j++)for(let i=0;i<=v.w;i++){if(v.mode===2&&i===v.px&&j===v.py)continue;ways[j][i]=i===0&&j===0?1:(i?ways[j][i-1]:0)+(j?ways[j-1][i]:0)}if(v.mode!==1)for(let j=0;j<=v.h;j++)for(let i=0;i<=v.w;i++){if((i===0&&j===0)||(i===v.w&&j===v.h)||(v.mode&&i===v.px&&j===v.py))continue;text(X(i)+6,Y(j)-6,ways[j][i],9,"start")}text(210,232,"答え "+q.answer+"通り",13)}
  else text(210,232,"右・上に1マスずつ",12);
  label="横"+v.w+"マス、縦"+v.h+"マス。左下S、右上G。"+(v.mode?"点Pは右"+v.px+"、上"+v.py+"。":"")+(reveal?"答え"+q.answer+"通り。":"");
 }else if(t==="similarity-area"){
  const max=155,k=max/v.q,small=v.p*k;
  rect(70,196-small,small,small,"#dbe9fa");rect(215,196-max,max,max,"#e8f0ff");
  text(70+small/2,210,"小 "+v.p+"（比）",12);text(215+max/2,210,"大 "+v.q+"（比）",12);
  const sl=reveal||v.mode===0?v.s+"cm²":"？",ll=reveal||v.mode===1?v.L+"cm²":"？";
  text(70+small/2,196-small/2,sl,12);text(215+max/2,196-max/2,ll,12);if(reveal||v.mode===2)text(210,233,"面積差 "+v.d+"cm²",12);
  label="面積比を示す正方形モデル。辺の比"+v.p+"："+v.q+"。実際の図形の形は指定されていない。"+(reveal?"小"+v.s+"、大"+v.L+"平方cm。":"");
 }else if(t==="trapezoid-cross"){
  const w=304,hh=150,baseX=58,y=191,topW=w*v.p/v.q,x1=baseX+(w-topW)/2,x2=x1+topW,topY=y-hh,ox=baseX+w/2,oy=topY+hh*v.p/(v.p+v.q);
  if(reveal){poly([[x1,topY],[x2,topY],[ox,oy]],"#dbe9fa");poly([[baseX,y],[baseX+w,y],[ox,oy]],"#f5d69d");poly([[x1,topY],[baseX,y],[ox,oy]],"#e0f4e9");poly([[x2,topY],[baseX+w,y],[ox,oy]],"#e0f4e9")}else poly([[x1,topY],[x2,topY],[baseX+w,y],[baseX,y]],"#f6f9fc");
  line(x1,topY,baseX+w,y);line(x2,topY,baseX,y);
  for(const [x0,y0,n] of [[x1-8,topY-8,"A"],[x2+8,topY-8,"B"],[baseX+w+10,y+12,"C"],[baseX-10,y+12,"D"],[ox+11,oy-8,"O"]])text(x0,y0,n,12);
  text(ox,25,v.mode===0?"AB "+v.p+"cm":"AB "+v.p+"（比）",12);text(ox,230,v.mode===0?"DC "+v.q+"cm":"DC "+v.q+"（比）",12);
  if(reveal){text(ox,(topY*2+oy)/3,v.top,11);text(ox,(y*2+oy)/3,v.bottom,11);text((x1+baseX+ox)/3,(topY+y+oy)/3,v.side,11);text((x2+baseX+w+ox)/3,(topY+y+oy)/3,v.side,11)}
  label="台形ABCD。ABとDCは平行。対角線の交点O。底辺比"+v.p+"："+v.q+"。"+(reveal?"上"+v.top+"、下"+v.bottom+"、左右各"+v.side+"平方cm。":"");
 }else if(t==="tunnel-volume"){
  const k=Math.min(290/v.W,145/v.D),x=65,y=44,W=v.W*k,D=v.D*k;
  rect(x,y,W,D,"#f1f5f9");rect(x,y+D-(1+v.b)*k,W,v.b*k,"#dbe9fa");
  if(v.mode){rect(x+k,y,v.a*k,D,"#f5d69d");rect(x+k,y+D-(1+v.b)*k,v.a*k,v.b*k,"#b9c5d4")}
  text(x+W/2,25,"横 "+v.W+"cm",12);text(x+W+9,y+D/2,"奥行 "+v.D+"cm",11,"start");text(x+W/2,y+D-(1+v.b/2)*k+4,"A 幅"+v.b+"cm",11);
  if(v.mode)text(x+k+v.a*k/2,y+13,"B",11);text(x+W/2,y+D+18,"上から見た図（穴のある高さの層）",12);
  text(210,234,"高さ "+(v.mode===2&&!reveal?"？":v.c+"cm")+(reveal?" ／ 答え "+q.answer+q.unit:""),12);
  label="直方体の穴のある層の平面図。穴Aは横方向に貫通、幅"+v.b+"cm。"+(v.mode?"穴Bは奥行き方向に貫通、幅"+v.a+"cm、交差部分あり。":"")+(reveal?"穴の高さ"+v.c+"cm。":"");
 }else if(!reveal){return false}
 else if(["sumdiff","ratio","times"].includes(t)){
  const a=v.a,b=v.b,scale=285/Math.max(a,b),x=36;
  for(const [key,n,y,col] of [["A",a,67,"#dbe9fa"],["B",b,130,"#e0f4e9"]]){text(14,y+15,key);rect(x,y,n*scale,26,col);text(x+n*scale/2,y+18,n+" "+q.unit);if(t!=="sumdiff"){const units=key==="A"?v.p:v.q;for(let i=1;i<units;i++)line(x+n*scale*i/units,y,x+n*scale*i/units,y+26,ink,1)}}
  if(t==="sumdiff"){line(x+b*scale,53,x+a*scale,53,accent,2);line(x+b*scale,46,x+b*scale,61,accent);line(x+a*scale,46,x+a*scale,61,accent);text(x+(a+b)*scale/2,43,"差 "+v.d+"枚",11);line(x+b*scale,95,x+b*scale,130,accent,1,"4 3")}
  else text(210,35,"A：B＝"+v.p+"："+v.q,14);
  const ex=x+Math.max(a,b)*scale+12;line(ex,80,ex+9,80);line(ex+9,80,ex+9,143);line(ex,143,ex+9,143);text(210,199,"合計 "+v.total+" "+q.unit,14);label="解答例の線分図。A "+a+"、B "+b+"、合計 "+v.total+"。";
 }else if(t==="crane"){
  const x=34,w=342,y=186,dx=w/v.n,dy=30;for(let i=0;i<v.n;i++){for(let j=0;j<2;j++)rect(x+i*dx,y-(j+1)*dy,dx,dy,"#dbe9fa");if(i<v.turtles)for(let j=0;j<2;j++)rect(x+i*dx,y-(3+j)*dy,dx,dy,"#f5d69d")}text(210,29,"足の合計 "+v.legs+"本",14);text(x+dx*v.turtles/2,57,"差の部分",11);text(210,212,"全体 "+v.n+"匹");text(210,232,"上に足した幅＝かめ "+v.turtles+"匹");label="面積図。全体"+v.n+"匹に足2本、かめ"+v.turtles+"匹分にさらに足2本。";
 }else if(t==="travel"){
  const x=45,y=196,w=318,h=155,T=v.t*1.25,px=t=>x+w*t/T,py=d=>y-h*d/v.d;
  line(x,y,x+w,y);line(x,y,x,y-h);text(x,27,"位置(m)",11);text(x+w,232,"時間(分)",11);text(x-8,y-h+4,v.d,10,"end");text(x-8,y+4,"0",10,"end");
  const aEnd=Math.min(T,v.d/v.a),bEnd=Math.min(T,v.d/v.b);line(x,y,px(aEnd),py(v.a*aEnd),ink,3);line(x,y-h,px(bEnd),py(v.d-v.b*bEnd),accent,3);const meetX=px(v.t),meetY=py(v.a*v.t);line(meetX,y,meetX,meetY,green,1.8,"4 3");s.append(svg("circle",{cx:meetX,cy:meetY,r:5,fill:green}));text(meetX,y+18,v.t+"分",12);text(meetX+9,meetY-10,"出会い",12,"start",green);text(x+12,y-9,"A",12);text(x+12,y-h+13,"B",12);label="時間と位置のグラフ。2人が"+v.t+"分に同じ位置で出会う。";
 }else if(t==="cases"){
  const xs=n=>Array.from({length:n},(_,i)=>32+(i+.5)*356/n),a=xs(v.a),b=xs(v.b),c=xs(v.c),ys=[25,82,145,207];const node=(x,y,name)=>{s.append(svg("circle",{cx:x,cy:y,r:11,fill:"#dbe9fa",stroke:ink}));text(x,y+4,name,10)};
  node(210,ys[0],"始");for(const [i,x] of a.entries()){line(210,ys[0]+11,x,ys[1]-11,ink,1.2);node(x,ys[1],"A"+(i+1))}
  for(const [i,x] of b.entries()){line(a[0],ys[1]+11,x,ys[2]-11,green,1.2);node(x,ys[2],"B"+(i+1))}
  for(const [i,x] of c.entries()){line(b[0],ys[2]+11,x,ys[3]-11,accent,1.2);node(x,ys[3],"C"+(i+1))}
  text(210,240,"代表の枝を展開："+v.a+"×"+v.b+"×"+v.c+"＝"+q.answer+"通り",12);label="代表の枝を展開した樹形図。各段の数 "+v.a+"、"+v.b+"、"+v.c+"。";

 }else if(t==="venn"){
  rect(12,12,396,218,"#fff");s.append(svg("circle",{cx:155,cy:111,r:83,fill:"#bcd8f3","fill-opacity":.65,stroke:ink,"stroke-width":2}),svg("circle",{cx:265,cy:111,r:83,fill:"#f5d69d","fill-opacity":.65,stroke:accent,"stroke-width":2}));
  text(122,45,"サッカー",13);text(300,45,"水泳",13);for(const [x,name,n] of [[120,"だけ",v.onlyA],[210,"両方",v.both],[300,"だけ",v.onlyB]]){text(x,98,name,12);text(x,128,n+"人",19)}
  text(25,216,"どちらでもない "+v.neither+"人",13,"start");text(397,216,"全体 "+v.N+"人",13,"end");label="ベン図。サッカーだけ"+v.onlyA+"人、両方"+v.both+"人、水泳だけ"+v.onlyB+"人、どちらでもない"+v.neither+"人。";
 }else if(t==="painted-cube"){
  const n=v.n,scale=Math.min(7/n,1),p=(x,y,z)=>[25+(16*x+10*y)*scale,91+(-7*y+12*z)*scale];poly([p(0,0,0),p(n,0,0),p(n,n,0),p(0,n,0)],"#e0f4e9");poly([p(0,0,0),p(n,0,0),p(n,0,n),p(0,0,n)],"#dbe9fa");poly([p(n,0,0),p(n,n,0),p(n,n,n),p(n,0,n)],"#f5d69d");
  const seg=(a,b)=>line(...a,...b,ink,.7);for(let j=1;j<n;j++){seg(p(j,0,0),p(j,n,0));seg(p(0,j,0),p(n,j,0));seg(p(j,0,0),p(j,0,n));seg(p(0,0,j),p(n,0,j));seg(p(n,j,0),p(n,j,n));seg(p(n,0,j),p(n,n,j))}
  text(300,41,"1辺 "+n+"cm",13);text(300,82,"3面：8個",12);text(300,103,"2面："+v.edge+"個",12);text(300,124,"1面："+v.face+"個",12);text(300,145,"0面："+v.inside+"個",12);text(210,230,"頂点・辺・面の内側・内部に分ける",13);label="立方体。色の付く面数3面8個、2面"+v.edge+"個、1面"+v.face+"個、0面"+v.inside+"個。";
 }else if(t==="ordering"){
  const n=v.order.length,gap=360/n;text(210,29,"条件を全部満たす並び",15);for(const [i,name] of v.order.entries()){const x=30+i*gap;rect(x,82,gap-6,60,name===v.target?"#f5d69d":"#dbe9fa");text(x+(gap-6)/2,106,(i+1)+"番",12);text(x+(gap-6)/2,130,name,19)}text(210,186,v.target+"は先頭から"+(v.order.indexOf(v.target)+1)+"番目",15);label="先頭から"+v.order.join("、")+"。";

 }else if(t==="reverse-line"){
  const n=Math.max(v.d,v.m),x0=30,w=355,X=i=>x0+w*i/n;for(const y of [65,168]){line(x0,y,x0+w,y,ink,2);for(let i=0;i<=n;i++)line(X(i),y-5,X(i),y+5,ink,1)}text(x0,25,"割合",12,"start");text(x0,130,"量 ("+v.unit+")",12,"start");text(x0,83,"0",11);text(x0,188,"0",11);line(X(v.d),65,X(v.d),168,green,1.6,"4 3");line(X(v.m),65,X(v.m),168,accent,1.6,"4 3");text(X(v.d),48,"1",13);text(X(v.m),99,v.m+"/"+v.d,12);text(X(v.d),198,v.whole+" "+v.unit,13);text(X(v.m),153,v.known+" "+v.unit,12);text(210,231,"1目盛り＝"+v.k+" "+v.unit,14);label="数直線で割合1に対応する量は"+v.whole+v.unit+"。分かっている量"+v.known+v.unit+"は"+v.m+"/"+v.d+"に対応する。";
 }else if(t==="sliding-area"){
  const k=Math.min(350/(v.W+v.x),120/v.H),x=35,y=55,w=v.W*k,h=v.H*k,dx=v.x*k;
  rect(x,y,w,h,"#dbe9fa");rect(x+dx,y,w,h,"#f5d69d");rect(x+dx,y,w-dx,h,"#b8dcd0");
  line(x+dx,y,x+dx,y+h,ink,1.5,"3 3");line(x+w,y,x+w,y+h,ink,1.5,"3 3");text(x+dx/2,y+h/2,"A",13);text(x+(dx+w)/2,y+h/2,"重なり",12);text(x+w+dx/2,y+h/2,"B",13);
  text(x+w/2,y-12,"1枚 "+v.W+"cm");text(x+(w+dx)/2,y+h+23,"全体 "+(v.W+v.x)+"cm");text(210,226,"移動 "+v.x+"cm ／ 重なり "+v.overlap+"cm²",13);label="横"+v.W+"cm縦"+v.H+"cmの長方形2枚。移動"+v.x+"cm、重なり"+v.overlap+"平方cm、全体"+v.union+"平方cm。";
 }else if(t==="rotation-path"){
  const max=v.mode===2?v.R:v.r,sc=115/max,cx=210,cy=160;line(cx-128,cy,cx+128,cy,"#7892ad",1,"3 3");line(cx,cy,cx,cy-128,"#7892ad",1,"3 3");s.append(svg("circle",{cx,cy,r:4,fill:ink}));text(cx,cy+20,"O",13);
  const arc=(radius,col,name)=>{const r=radius*sc,theta=v.angle*Math.PI/180,ex=cx+r*Math.cos(theta),ey=cy-r*Math.sin(theta);line(cx,cy,cx+r,cy,col,1.4);line(cx,cy,ex,ey,col,1.4,"3 3");s.append(svg("path",{d:"M"+(cx+r)+" "+cy+" A"+r+" "+r+" 0 0 0 "+ex+" "+ey,fill:"none",stroke:col,"stroke-width":4}));text(cx+r+10,cy+16,name,12);text(ex-10,ey-8,name+"′",12);};arc(v.r,ink,"P");if(v.mode===2)arc(v.R,accent,"Q");text(210,25,v.angle+"°の回転",15);text(210,228,"答え："+q.answer+"cm",14);label="半径"+v.r+"cm"+(v.mode===2?"と"+v.R+"cm":"")+"の円弧。中心角"+v.angle+"度。";
 }else if(t==="prism-cut"){
  const k=Math.min(230/v.W,145/v.D),x=40,y=43,w=v.W*k,d=v.D*k,a=v.a*k,b=v.b*k;
  rect(x,y,w,d,"#dbe9fa");poly([[x,y],[x+a,y],[x,y+b]],"#f5d69d");line(x+a,y,x,y+b,accent,2.5);text(x+w/2,y-11,"横 "+v.W+"cm",12);text(x+w+8,y+d/2,"奥行 "+v.D+"cm",11,"start");text(x+a/2,y+18,v.a+"cm",11);text(x+8,y+b/2,v.b+"cm",11,"start");text(210,218,"上から見た図 × 高さ"+v.H+"cm",13);text(210,237,"切り取る三角柱 "+v.removed+"cm³",12);label="上面図。直角三角形の2辺"+v.a+"cmと"+v.b+"cm、高さ"+v.H+"cmの三角柱を切り取る。";
 }else if(t==="water-level"){
  const h=156/v.H,top=30,y=186,W=115;
  for(const [x,level,name] of [[54,v.h0,"はじめ"],[236,v.final,"変化後"]]){rect(x,top,W,156,"#fff");rect(x,y-level*h,W,level*h,"#bcd8f3");line(x,y-level*h,x+W,y-level*h,ink,2);text(x+W/2,y-level*h-8,level+"cm",12);text(x+W/2,207,name,13)}
  const blockH=Math.min(v.final*h*.50,37),blockW=55;rect(266,y-blockH,blockW,blockH,"#f5d69d");text(293,y-blockH/2+4,"石",12);text(210,226,"底面積 "+v.base+"cm² ／ 石 "+v.stone+"cm³",12);text(210,242,v.waterAdded?"追加の水 "+v.waterAdded+"mL":"水の量は変わらない",11);label="水そうの模式図。水位は"+v.h0+"cmから"+v.final+"cm。石の体積"+v.stone+"立方cm。";
 }else return false;
 s.setAttribute("aria-label",label);root.append(s);root.append(E("p",reveal?"解法の図。辺や面積の寸法は模式図として示す場合があります。":"問題の図。分かっていない量は表示しません。","micro"));return true;
}
function supplementary(root,q){const d=S.detail(q);root.replaceChildren();root.append(E("h4","この考え方のポイント"),E("p",d.method));if(d.table){const wrap=E("div",undefined,"table-wrap"),table=E("table",undefined,"data-table"),head=E("thead"),hr=E("tr"),body=E("tbody");table.append(E("caption","数量関係を整理する表"));for(const v of d.table.headers){const th=E("th",v);th.scope="col";hr.append(th)}head.append(hr);for(const row of d.table.rows){const tr=E("tr");for(const [i,v] of row.entries()){const cell=E(i===0?"th":"td",v);if(i===0)cell.scope="row";tr.append(cell)}body.append(tr)}table.append(head,body);wrap.append(table);root.append(wrap)}const figure=E("div",undefined,"answer-figure");if(diagram(figure,q,true)){root.append(E("h4","図を使った解答例"),figure)}root.append(E("h4","別解・別の考え方"));const ol=E("ol");for(const step of d.alternate)ol.append(E("li",step));root.append(ol,E("h4","答えの確かめ"),E("p",d.check,"answer-check"))}
globalThis.MathAdmissionSolutionUI={diagram,supplementary};
})();