(()=>{"use strict";const M=globalThis.MathDiagramTools;if(!M)return;const NS="http://www.w3.org/2000/svg",E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n};function S(tag,attrs,text){const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=String(text);return n}
function mount(root,q,options){
 const k=M.kind(q);root.replaceChildren();root.hidden=!k;if(!k)return null;const spec=M.config[k],fields=M.fields(q);let state=M.initial(q),selectedA=1,selectedB=1;
 const heading=E("h3","① "+spec.title),intro=E("p",spec.intro),controls=E("div",undefined,"tool-controls"),figure=S("svg",{viewBox:"0 0 400 250",role:"img","aria-label":spec.title,id:"tool-figure"}),summary=E("p",undefined,"micro"),feedback=E("p",undefined,"result-note");feedback.id="tool-feedback";feedback.setAttribute("role","status");
 const btn=(label,fn)=>{const n=E("button",label);n.type="button";n.addEventListener("click",fn);return n};const inputs=new Map(),fieldButtons=[];
 function set(id,n){if(!options.canEdit())return;const next=M.change(q,state,id,n);if(next===state)return;state=next;feedback.textContent="";options.onChange();render()}
 for(const f of fields){const box=E("div",undefined,"tool-field"),label=E("label",f.label),input=E("input");input.id="tool-"+f.id;input.type="number";input.inputMode="numeric";input.min=0;input.max=f.max;input.step=1;input.dataset.toolField=f.id;label.htmlFor=input.id;inputs.set(f.id,input);
 const row=E("div",undefined,"tool-stepper"),minus=btn("−",()=>set(f.id,Math.max(0,state[f.id]-f.step))),plus=btn("＋",()=>set(f.id,Math.min(f.max,state[f.id]+f.step)));minus.setAttribute("aria-label",f.label+"を減らす");plus.setAttribute("aria-label",f.label+"を増やす");row.append(minus,input,plus);fieldButtons.push({f,minus,plus});input.addEventListener("change",()=>{const n=Number(input.value);if(Number.isInteger(n)&&n>=0&&n<=f.max)set(f.id,n);render()});box.append(label,row);controls.append(box)}
 const branchControls=E("div",undefined,"tool-branch-controls"),aSelect=E("div"),bSelect=E("div");branchControls.append(aSelect,bSelect);branchControls.hidden=k!=="cases";
 const actions=E("div",undefined,"work-top"),clear=btn("図を描き直す",()=>{if(!options.canEdit())return;state=M.initial(q);selectedA=selectedB=1;feedback.textContent="";options.onChange();render()}),verify=btn("図を確かめる",()=>{if(!options.canEdit())return;const r=M.check(q,state);feedback.textContent=r.hint;options.onChecked?.(r);if(r.ok)options.onVerified()});clear.className="secondary";verify.className="primary";verify.id="tool-check";actions.append(clear,verify);
 root.append(heading,intro,controls,figure,branchControls,summary,actions,feedback);
 const line=(x1,y1,x2,y2,color="#234b7a",width=1.8,dash)=>{const a={x1,y1,x2,y2,stroke:color,"stroke-width":width,"stroke-linecap":"round"};if(dash)a["stroke-dasharray"]=dash;figure.append(S("line",a))};
 const text=(x,y,t,size=12,anchor="middle",color="#172b42")=>figure.append(S("text",{x,y,"font-size":size,"font-weight":700,"text-anchor":anchor,fill:color},t));
 const rect=(x,y,w,h,fill)=>figure.append(S("rect",{x,y,width:w,height:h,fill,stroke:"#234b7a","stroke-width":.8}));
 function area(z){
  const left=36,top=32,bottom=204,w=324,dx=w/z.n,dy=20;for(let i=0;i<z.n;i++){for(let j=0;j<z.base;j++)rect(left+i*dx,bottom-(j+1)*dy,dx,dy,"#dbe9fa");if(i<z.wide)for(let j=0;j<z.extra;j++)rect(left+i*dx,bottom-(z.base+j+1)*dy,dx,dy,"#f5d69d")}
  line(left,bottom,left+w,bottom);line(left,bottom,left,bottom-8*dy);for(let i=0;i<=8;i+=2)text(left-8,bottom-i*dy+4,i,11,"end");text(16,top-10,"足",11);text(left+w/2,227,"全体 "+z.n+" 匹");text(left+w/2,18,"図の足の合計 "+z.total+" 本 ／ 問題 "+z.expectedTotal+" 本",12);
  summary.textContent="青：全体をつるとした部分。橙：かめに替える分。現在の面積（足の合計） "+z.total+"本。";
  figure.setAttribute("aria-label","面積図、幅"+z.n+"匹、下の高さ"+z.base+"、上の高さ"+z.extra+"、上の幅"+z.wide+"匹、合計"+z.total+"本");
 }
 function travel(z){
  const x0=44,y0=205,w=326,h=165,D=z.domain.distance,T=z.domain.time,px=t=>x0+w*t/T,py=d=>y0-h*d/D;
  for(let t=0;t<=T;t+=4){line(px(t),y0,px(t),y0-h,"#c1d0df",1);text(px(t),223,t,11)}
  for(let i=0;i<=4;i++){const v=D*i/4;line(x0,py(v),x0+w,py(v),"#c1d0df",1);text(x0-5,py(v)+4,Number(v.toFixed(2)),10,"end")}
  line(x0,y0,x0+w,y0,"#172b42",2);line(x0,y0,x0,y0-h,"#172b42",2);text(60,20,"位置 (m)",11);text(333,242,"時間 (分)",11);
  const colors=["#234b7a","#a84620"];for(const [i,s] of [z.a,z.b].entries()){if(s.speed>0){const t=Math.min(T,D/s.speed);line(px(0),py(s.from),px(t),py(s.from+(i===0?1:-1)*s.speed*t),colors[i],3)}}
  text(x0+8,y0-6,"A",12,"start",colors[0]);text(x0+8,y0-h+12,"B",12,"start",colors[1]);if(z.meeting>0){const x=px(z.meeting);line(x,y0,x,y0-h,"#21664c",2,"5 3");text(x,32,z.meeting+"分",12);for(const [i,d] of [z.a.atMeeting,z.b.atMeeting].entries())if(d>=0&&d<=D)figure.append(S("circle",{cx:x,cy:py(d),r:4,fill:colors[i],stroke:"white","stroke-width":1}))}
  summary.textContent="縦軸はAの出発地点からの位置。Aは増え、Bは減る。時刻の印は入力欄またはグラフを押して置けます。";
  figure.setAttribute("aria-label","時間と位置のグラフ、Aの速さ"+z.a.speed+"、Bの速さ"+z.b.speed+"、選んだ時刻"+z.meeting+"分");
 }
 function tree(z){
  const [a,b,c]=z.counts;selectedA=Math.max(1,Math.min(a||1,selectedA));selectedB=Math.max(1,Math.min(b||1,selectedB));const xs=n=>Array.from({length:n},(_,i)=>28+(i+.5)*344/Math.max(n,1));const ys=[24,79,145,211],x1=xs(a),x2=xs(b),x3=xs(c);const node=(x,y,l,active)=>{figure.append(S("circle",{cx:x,cy:y,r:12,fill:active?"#f5d69d":"#dbe9fa",stroke:"#234b7a","stroke-width":1.5}));text(x,y+4,l,10)};
  node(200,ys[0],"始",true);for(const [i,x] of x1.entries()){line(200,ys[0]+12,x,ys[1]-12);node(x,ys[1],"A"+(i+1),i+1===selectedA)}
  if(a&&b){const x=x1[selectedA-1];for(const [i,y] of x2.entries()){line(x,ys[1]+12,y,ys[2]-12,"#21664c");node(y,ys[2],"B"+(i+1),i+1===selectedB)}}
  if(a&&b&&c){const x=x2[selectedB-1];for(const [i,y] of x3.entries()){line(x,ys[2]+12,y,ys[3]-12,"#a84620");node(y,ys[3],"C"+(i+1),false)}}
  function group(root,n,which,selected){root.replaceChildren(E("p",which==="a"?"上着の枝を開く":"ズボンの枝を開く"));for(let i=1;i<=n;i++){const b=btn((which==="a"?"A":"B")+i,()=>{if(which==="a"){selectedA=i;selectedB=1}else selectedB=i;render();root.querySelector('[data-branch-index="'+i+'"]')?.focus()});b.dataset.branchIndex=i;b.setAttribute("aria-pressed",String(i===selected));root.append(b)}}
  group(aSelect,a,"a",selectedA);group(bSelect,a?b:0,"b",selectedB);
  summary.textContent="展開中：A"+selectedA+" → B"+selectedB+"（他の枝も同じ選択数）。全体の枝の組合せ："+z.paths[2]+"通り。";
  figure.setAttribute("aria-label","樹形図、上着"+a+"枝、各上着にズボン"+b+"枝、各ズボンに帽子"+c+"枝、代表の枝を展開。全体"+z.paths[2]+"通り");
 }

 function venn(z){
  rect(12,12,376,218,"#fff");
  figure.append(S("circle",{cx:146,cy:110,r:82,fill:"#bcd8f3","fill-opacity":.65,stroke:"#234b7a","stroke-width":2}),S("circle",{cx:254,cy:110,r:82,fill:"#f5d69d","fill-opacity":.65,stroke:"#a84620","stroke-width":2}));
  text(116,44,"サッカー",12);text(286,44,"水泳",12);text(112,99,"だけ",11);text(200,99,"両方",11);text(288,99,"だけ",11);
  text(112,130,z.onlyA+"人",20);text(200,130,z.both+"人",20);text(288,130,z.onlyB+"人",20);text(20,217,"どちらでもない "+z.neither+"人",13,"start");text(382,217,"全体 "+z.total+"人",13,"end");
  summary.textContent="サッカー合計 "+z.A+"人／水泳合計 "+z.B+"人。4領域の合計 "+z.total+"人（問題："+q.values.N+"人）。円の広さは人数に比例しません。";
  figure.setAttribute("aria-label","ベン図、サッカーだけ"+z.onlyA+"人、両方"+z.both+"人、水泳だけ"+z.onlyB+"人、どちらでもない"+z.neither+"人");
 }

 function numberLine(z){
  const n=Math.max(1,z.wholeTicks,z.knownTicks),x0=28,w=344,px=i=>x0+w*i/n;
  text(20,24,"割合",12,"start");text(20,135,"量 ("+z.unit+")",12,"start");
  for(const y of [62,169]){line(x0,y,x0+w,y,"#234b7a",2);for(let i=0;i<=n;i++)line(px(i),y-5,px(i),y+5,"#7892ad",1)}
  text(x0,82,"0",11);text(x0,189,"0",11);
  for(const [key,k,col] of [["whole",z.wholeTicks,"#21664c"],["known",z.knownTicks,"#a84620"]])if(k>0){const x=px(k);line(x,62,x,169,col,1.6,"4 3");figure.append(S("circle",{cx:x,cy:62,r:5,fill:col}),S("circle",{cx:x,cy:169,r:5,fill:col}));}
  if(z.wholeTicks>0){text(px(z.wholeTicks),48,"1",13);text(px(z.wholeTicks),197,z.perTick?z.whole+" "+z.unit:"？",12)}
  if(z.knownTicks>0){text(px(z.knownTicks),100,z.wholeTicks?z.knownTicks+"/"+z.wholeTicks:"？",12);text(px(z.knownTicks),154,z.perTick?z.known+" "+z.unit:"？",12)}
  text(200,229,"同じ1目盛りは "+(z.perTick||"？")+" "+z.unit,13);
  summary.textContent="分かっている量は"+q.values.known+z.unit+"。現在の図では"+z.known+z.unit+"、割合1の量は"+z.whole+z.unit+"。緑は1の位置、橙は分かっている量の位置。";
  figure.setAttribute("aria-label","二重数直線。割合1まで"+z.wholeTicks+"目盛り、既知量まで"+z.knownTicks+"目盛り、1目盛り"+z.perTick+z.unit);
 }
 function render(){for(const f of fields){const input=inputs.get(f.id);input.value=state[f.id];input.disabled=!options.canEdit()}for(const {f,minus,plus} of fieldButtons){minus.disabled=!options.canEdit()||state[f.id]===0;plus.disabled=!options.canEdit()||state[f.id]===f.max}clear.disabled=verify.disabled=!options.canEdit();figure.replaceChildren();const z=M.scene(q,state);if(k==="crane")area(z);else if(k==="travel")travel(z);else if(k==="venn")venn(z);else if(k==="reverse-line")numberLine(z);else tree(z)}
 if(k==="travel")figure.addEventListener("click",e=>{const r=figure.getBoundingClientRect();if(!r.width)return;const x=(e.clientX-r.left)/r.width*400,t=Math.round((x-44)/326*24);set("meeting",Math.max(0,Math.min(24,t)))});
 render();return {freeze:render};
}
globalThis.MathDiagramUI={mount};
})();