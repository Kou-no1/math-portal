(() => {
"use strict";
const M=globalThis.MathLabModel;if(!M)return;
const $=id=>document.getElementById(id);
const panels=[...document.querySelectorAll("[data-panel]")];
let topic=M.topicFromHash(location.hash),mode="explore",index=0,firstCorrect=0,attempts=0,answered=false,finished=false;
const free={a:{n:1,d:2},b:{n:2,d:4},clock:210,w:4,h:3,place:123,angle:60,base:100,pct:25,ca:278,cb:145,cop:"add",cstep:0,ln:1,ld:2,vw:3,vd:2,vh:4,layers:2,netCells:M.nets[0],fold:0,rkind:"direct",rk:2,rx:3,gkind:"bar",gvalues:[5,9,12,7,10]};
let state={...free,a:{...free.a},b:{...free.b}};
const qCount=10;
const activePanel=()=>panels.find(p=>p.dataset.panel===topic);
function focus(el){el.focus({preventScroll:true});el.scrollIntoView({block:"nearest"})}
function setFeedback(text,next=false){$("quiz-feedback").hidden=false;$("feedback-text").textContent=text;$("next-question").hidden=!next}
function clearFeedback(){$("quiz-feedback").hidden=true;$("feedback-text").textContent="";$("next-question").hidden=true}
function resetSession(){
 index=0;firstCorrect=0;attempts=0;answered=false;finished=false;clearFeedback();$("quiz-result").hidden=true;
 if(mode==="quiz")loadQuestion();else {state={...free,a:{...free.a},b:{...free.b}};if(topic==="column")syncColumnForm()}
 render();
}
function loadQuestion(){
 attempts=0;answered=false;clearFeedback();
 if(topic==="fractions"){const q=M.fractionQuestions[index];state.a={...q.a};state.b={...q.b}}
 else if(topic==="clock"){state.clock=0;$("clock-target").textContent=M.clockParts(M.clockQuestions[index]).label+" をつくろう"}
 else if(topic==="area"){const [w,h]=M.areaQuestions[index];state.w=w;state.h=h;$("area-answer").value=""}
 else if(topic==="place"){state.place=M.placeQuestions[index];$("place-answer").value=""}
 else if(topic==="angle"){state.angle=M.angleQuestions[index];$("angle-answer").value=""}
 else if(topic==="ratio"){[state.base,state.pct]=M.ratioQuestions[index];$("ratio-answer").value=""}
 else if(topic==="column"){[state.ca,state.cb,state.cop]=M.columnQuestions[index];state.cstep=0;$("column-answer").value=""}
 else if(topic==="numberline"){[state.ln,state.ld]=M.lineQuestions[index];$("numberline-answer").value=""}
 else if(topic==="volume"){[state.vw,state.vd,state.vh]=M.volumeQuestions[index];state.layers=state.vh;$("volume-answer").value=""}
 else if(topic==="net"){state.netCells=M.netQuestions[index].cells;state.fold=0}
 else if(topic==="relation"){[state.rkind,state.rk,state.rx]=M.relationQuestions[index];$("relation-answer").value=""}
 else {state.gkind=M.graphQuestions[index].kind;state.gvalues=[...M.graphQuestions[index].values];$("graphs-answer").value=""}
}
function changeTopic(next,move=false){
 if(next===topic&&move)return;
 topic=next;mode="explore";resetSession();
 if(move){const h=activePanel().querySelector("h2");focus(h)}
}
function setMode(next){if(mode===next&&!finished)return;mode=next;resetSession();focus(activePanel().querySelector("h2"))}
function renderFraction(side){
 const f=state[side];$(side+"-n").textContent=f.n;$(side+"-d").textContent=f.d;
 $(side+"-n-out").textContent=f.n;$(side+"-d-out").textContent=f.d;
 const bar=$(side+"-bar");bar.style.gridTemplateColumns="repeat("+f.d+",minmax(0,1fr))";
 bar.setAttribute("aria-label",(side==="a"?"A":"B")+"、"+f.d+"等分したうち"+f.n+"つをぬった分数、"+f.d+"分の"+f.n);
 bar.replaceChildren(...Array.from({length:f.d},(_,i)=>{const cell=document.createElement("span");cell.className=i<f.n?"filled":"";cell.setAttribute("aria-hidden","true");return cell}));
}
function renderClock(){
 const p=M.clockParts(state.clock);
 $("hour-hand").style.transform="rotate("+p.hourAngle+"deg)";
 $("minute-hand").style.transform="rotate("+p.minuteAngle+"deg)";
 $("clock-face").setAttribute("aria-label","時計、"+p.label);
 $("clock-readout").textContent=p.label;
 $("clock-readout").hidden=mode==="quiz"&&!answered;
}
function renderArea(){
 const {w,h}=state,grid=$("area-grid");
 grid.style.setProperty("--w",w);grid.style.setProperty("--h",h);
 $("area-w-label").textContent="横 "+w+"cm";$("area-h-label").textContent="縦 "+h+"cm";
 $("area-w-out").textContent=w;$("area-h-out").textContent=h;
 $("area-board").setAttribute("aria-label","横"+w+"cm、縦"+h+"cm、1cm四方のマスで区切った長方形");
 grid.replaceChildren(...Array.from({length:M.area(w,h)},()=>document.createElement("span")));
 $("area-insight").hidden=mode==="quiz"&&!answered;
 $("area-insight").textContent=h+" × "+w+" = "+M.area(w,h)+"㎠。1段に"+w+"マス、それが"+h+"段あるね。";
}
function renderPlace(){
 const parts=M.placeParts(state.place);
 $("place-total").textContent=String(state.place);$("place-total").hidden=mode==="quiz"&&!answered;
 for(const k of ["hundreds","tens","ones"]){
  const count=parts[k],label={hundreds:"百",tens:"十",ones:"一"}[k];
  $("place-count-"+k).textContent=count+"こ";
  const root=$("place-blocks-"+k);root.setAttribute("aria-label",label+"のまとまりが"+count+"こ");
  root.replaceChildren(...Array.from({length:count},()=>{const cell=document.createElement("span");cell.className="place-block "+k;cell.setAttribute("aria-hidden","true");return cell}));
  if(count===0){const none=document.createElement("span");none.className="micro";none.textContent="0こ";root.append(none)}
 }
 $("place-insight").hidden=mode==="quiz"&&!answered;
 $("place-insight").textContent=parts.hundreds+"×100 ＋ "+parts.tens+"×10 ＋ "+parts.ones+"×1 ＝ "+state.place+"。10こで次の位の1つ分だよ。";
}
const svgNS="http://www.w3.org/2000/svg";
function svgEl(tag,attrs,text){
 const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=String(text);return el;
}
function createAngle(){
 const root=$("angle-ticks");
 for(let a=0;a<=180;a+=5){
  const out=M.anglePoint(a,120),inside=M.anglePoint(a,a%30===0?105:a%10===0?110:115);
  root.append(svgEl("line",{x1:out.x,y1:out.y,x2:inside.x,y2:inside.y,stroke:"#455970","stroke-width":a%30===0?2:1}));
  if(a%30===0){const label=M.anglePoint(a,94);root.append(svgEl("text",{x:label.x,y:label.y-4,"text-anchor":"middle","dominant-baseline":"central","font-size":12,"font-weight":700,fill:"#172b42"},a))}
 }
}
function renderAngle(){
 const a=state.angle,p=M.anglePoint(a,119),arc=M.anglePoint(a,37);
 $("angle-ray").setAttribute("x2",p.x);$("angle-ray").setAttribute("y2",p.y);
 $("angle-arc").setAttribute("d",a===0?"":"M 197 162 A 37 37 0 0 0 "+arc.x+" "+arc.y);
 $("angle-diagram").setAttribute("aria-label","右を0度とする分度器。動く辺は"+a+"度の位置。");
 $("angle-total").textContent=a+"°";$("angle-total").hidden=mode==="quiz"&&!answered;
 $("angle-insight").hidden=mode==="quiz"&&!answered;
 $("angle-insight").textContent=a===0?"辺が重なると0°。":a<90?"90°より小さい角だね。":a===90?"90°は直角だよ。":a<180?"直角より大きく、180°より小さい角だね。":"180°まで開くと一直線になるよ。";
 for(const btn of document.querySelectorAll("[data-angle-preset]"))btn.setAttribute("aria-pressed",String(Number(btn.dataset.anglePreset)===a));
}
function renderRatio(){
 const {base,pct,amount,decimal}=M.percentInfo(state.base,state.pct);
 $("ratio-base").textContent=base;$("ratio-amount").textContent=amount;
 const grid=$("ratio-grid");grid.setAttribute("aria-label","100マスのうち"+pct+"マスに色がついています");
 grid.replaceChildren(...Array.from({length:100},(_,i)=>{const cell=document.createElement("span");if(i<pct)cell.className="filled";cell.setAttribute("aria-hidden","true");return cell}));
 $("ratio-total").textContent=pct+"%";$("ratio-total").hidden=mode==="quiz"&&!answered;
 $("ratio-insight").hidden=mode==="quiz"&&!answered;
 $("ratio-insight").textContent=amount+" ÷ "+base+" ＝ "+decimal+"。小数の割合を100倍すると"+pct+"%。";
}
const positionNames=["一の位","十の位","百の位"];
let pendingOp="add";
function columnState(){return M.columnMath(state.ca,state.cb,state.cop)}
function renderColumn(){
 const m=columnState(),shown=mode==="quiz"?(answered?m.width:0):state.cstep;
 const root=$("column-grid");root.replaceChildren();root.style.setProperty("--columns",m.width);
 const rows=[
 {label:"位",values:m.steps.map(s=>positionNames[s.pos]),kind:"places"},
 {label:m.op==="add"?"くり上がり":"右の位へ貸した数",values:m.steps.map(s=>s.pos<=shown&&s.pos>0&&s.incoming?"1":""),kind:"carry"},
 {label:"上の数",values:m.steps.map(s=>s.pos<String(m.a).length?s.top:""),kind:"top"},
 {label:m.op==="add"?"＋":"−",values:m.steps.map(s=>s.pos<String(m.b).length?s.bottom:""),kind:"bottom"},
 {label:"答え",values:m.steps.map(s=>s.pos<shown?(s.pos>=String(m.result).length&&shown===m.width?"":s.digit):"?"),kind:"result"}
 ];
 for(const row of rows){
  const line=document.createElement("div");line.className="column-row "+row.kind;line.setAttribute("role","row");
  const label=document.createElement("span");label.className="column-row-label";label.setAttribute("role","rowheader");label.textContent=row.label;line.append(label);
  for(let i=m.width-1;i>=0;i--){const cell=document.createElement("span");cell.setAttribute("role",row.kind==="places"?"columnheader":"cell");cell.className="column-digit"+(mode==="explore"&&i===Math.min(shown,m.width-1)?" current":"");cell.textContent=String(row.values[i]);line.append(cell)}
  root.append(line);
 }
 $("column-progress").textContent=mode==="quiz"&&!answered?"一の位から計算しよう。":shown+" / "+m.width+" 位を確認したよ。";
 $("column-prev").disabled=shown===0;$("column-next").disabled=shown>=m.width;
 $("column-next").textContent=shown>=m.width?"すべて確認したよ":positionNames[shown]+"を計算する";
 const insight=$("column-insight");insight.hidden=mode==="quiz"&&!answered;
 if(shown===0)insight.textContent="位をそろえたら、一の位から計算するボタンを押そう。";
 else if(mode==="quiz")insight.textContent=m.a+(m.op==="add"?" ＋ ":" − ")+m.b+" ＝ "+m.result+"。位をそろえて一の位から考えよう。";
 else{
  const s=m.steps[shown-1],prefix=positionNames[s.pos]+"：";
  if(m.op==="add")insight.textContent=prefix+s.top+"＋"+s.bottom+(s.incoming?"＋くり上がりの1":"")+"＝"+s.raw+"。"+s.digit+"を書き"+(s.outgoing?"、左の位へ1くり上げよう。":"ます。");
  else insight.textContent=prefix+s.top+(s.incoming?"−右の位に貸した1":"")+"−"+s.bottom+"＝"+s.raw+"。"+(s.outgoing?"左の位から10を借りると"+s.digit+"になるよ。":s.digit+"を書こう。");
  if(shown===m.width)insight.textContent+=" 答えは"+m.result+"。";
 }
}
function syncColumnForm(){
 $("column-a").value=state.ca;$("column-b").value=state.cb;pendingOp=state.cop;
 for(const btn of document.querySelectorAll("[data-column-op]"))btn.setAttribute("aria-pressed",String(btn.dataset.columnOp===pendingOp));
 $("column-custom-status").textContent="";
}
function setColumn(a,b,op){
 if(!M.validateColumn(a,b,op))return false;
 Object.assign(state,{ca:a,cb:b,cop:op,cstep:0});Object.assign(free,{ca:a,cb:b,cop:op,cstep:0});syncColumnForm();render();return true;
}
function renderNumberline(){
 const v=M.lineInfo(state.ln,state.ld),ticks=$("line-ticks");ticks.replaceChildren();
 for(let i=0;i<=2*v.d;i++){const tick=document.createElement("span");tick.className="line-tick"+(i%v.d===0?" major":"");tick.style.left=(i/(2*v.d)*100)+"%";
  if(i%v.d===0){const label=document.createElement("span");label.className="line-tick-label";label.textContent=String(i/v.d);tick.append(label)}
  ticks.append(tick);
 }
 $("line-pointer").style.left=(v.position*100)+"%";
 $("line-diagram").setAttribute("aria-label","0から2までの数直線。1を"+v.d+"等分し、0から"+v.n+"目盛りの位置に矢印があります。");
 $("line-unit").textContent="1を"+v.d+"等分した目盛り。";
 $("line-n").textContent=v.n;$("line-d").textContent=v.d;$("line-decimal").textContent=v.decimal;
 $("line-equation").hidden=mode==="quiz"&&!answered;$("line-insight").hidden=mode==="quiz"&&!answered;
 $("line-insight").textContent="0から"+v.n+"目盛り。1を"+v.d+"等分した1目盛りは"+(1/v.d)+"なので、"+v.n+"/"+v.d+"＝"+v.decimal+"。";
 for(const btn of document.querySelectorAll("[data-line-den]"))btn.setAttribute("aria-pressed",String(Number(btn.dataset.lineDen)===v.d));
}
function renderVolume(){
 const v=M.volumeInfo(state.vw,state.vd,state.vh,state.layers),diagram=M.cubeFaces(v.w,v.d,v.layers),svg=$("volume-svg");
 svg.setAttribute("viewBox",diagram.viewBox.join(" "));
 svg.setAttribute("aria-label","横"+v.w+"cm、奥行き"+v.d+"cmの立方体の段を"+v.layers+"段積んだ図。全体の高さは"+v.h+"cm。");
 svg.replaceChildren(...diagram.faces.map(f=>svgEl("polygon",{points:f.points.map(p=>p.join(",")).join(" "),fill:{top:"#e1efff",front:"#91b5df",right:"#638cbb"}[f.type],stroke:"#234b7a","stroke-width":0.75,"stroke-linejoin":"round"})));
 $("volume-dimensions").textContent="横 "+v.w+"cm　奥行き "+v.d+"cm　高さ "+v.h+"cm";
 $("vw-out").textContent=v.w;$("vd-out").textContent=v.d;$("vh-out").textContent=v.h;
 $("volume-layer-label").textContent=v.layers+" / "+v.h+" 段";
 const floor=$("volume-floor");floor.style.setProperty("--floor-w",v.w);floor.style.setProperty("--floor-d",v.d);floor.setAttribute("aria-label","横"+v.w+"、奥行き"+v.d+"の1段分のマス目");
 floor.replaceChildren(...Array.from({length:v.bottom},()=>document.createElement("span")));
 $("volume-floor-label").textContent="1段分を上から見た図";
 $("volume-insight").hidden=mode==="quiz"&&!answered;
 $("volume-insight").textContent="1段に "+v.w+"×"+v.d+"＝"+v.bottom+"こ。今は"+v.layers+"段で"+v.visible+"㎤。全部で "+v.bottom+"×"+v.h+"＝"+v.total+"㎤。";
}
const netColors=["#dbe9fa","#f5d69d","#bde1cf","#decff3","#f8cdd7","#c8e3ee"];
function renderNet(){
 const cells=state.netCells,board=$("net-board"),isQuiz=mode==="quiz";
 const result=M.checkNet(cells);
 const selected=new Map(cells.map((p,i)=>[p.join(","),i]));
 // Keep the 25 DOM buttons stable while exploring (keyboard focus is preserved).
 for(const b of board.querySelectorAll("button")){
  const i=selected.get(b.dataset.netCell),[x,y]=b.dataset.netCell.split(",").map(Number);
  b.setAttribute("aria-pressed",String(i!==undefined));b.setAttribute("aria-label",(y+1)+"行"+(x+1)+"列 "+(i!==undefined?"選択済み":"未選択"));
  b.textContent=i===undefined?"":String(i+1);b.style.backgroundColor=i===undefined?"":netColors[i];
  b.disabled=isQuiz||(i===undefined&&cells.length>=6);
 }
 $("net-count").textContent=cells.length+" / 6 枚";
 $("net-status").textContent=result.reason;
 const showFold=!isQuiz||answered;
 $("net-fold-card").hidden=!showFold;
 const root=$("net-svg");root.replaceChildren();
 if(showFold&&result.valid){
  const faces=M.foldFaces(cells,answered&&isQuiz?1:state.fold/4),p=faces.flatMap(f=>f.points);
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,scale=Math.min(230/Math.max(w,.01),172/Math.max(h,.01));
  const project=([x,y])=>[140+(x-x0-w/2)*scale,110+(y-y0-h/2)*scale];
  for(const face of faces){
   const points=face.points.map(project),center=points.reduce((s,q)=>[s[0]+q[0]/4,s[1]+q[1]/4],[0,0]);
   root.append(svgEl("polygon",{points:points.map(p=>p.join(",")).join(" "),fill:netColors[face.i],stroke:"#234b7a","stroke-width":1.5,"stroke-linejoin":"round"}));
   root.append(svgEl("text",{x:center[0],y:center[1]+4,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#172b42"},face.i+1));
  }
  root.setAttribute("aria-label","正方形6枚を折り上げた図。"+(answered&&isQuiz?"立方体が完成":state.fold*25+"%折った状態"));
  $("net-fold-caption").textContent="同じ番号が同じ面。開く・折るボタンで面の動きを見よう。";
 }else{
  root.append(svgEl("text",{x:140,y:110,"text-anchor":"middle","font-size":14,fill:"#455970"},"立方体になる展開図を選ぼう"));
  root.setAttribute("aria-label",result.reason);$("net-fold-caption").textContent=result.reason;
 }
 $("net-fold-output").textContent=(state.fold*25)+"% 折った状態";
 for(const btn of document.querySelectorAll("[data-fold]")){const n=state.fold+Number(btn.dataset.fold);btn.disabled=isQuiz||!result.valid||n<0||n>4}
 for(const btn of document.querySelectorAll("[data-net-answer]"))btn.disabled=answered;
 for(const btn of document.querySelectorAll("[data-net-preset]"))btn.setAttribute("aria-pressed",String(cells.length===6&&M.canonical(cells)===M.canonical(M.nets[Number(btn.dataset.netPreset)])));
}
function createNet(){
 const board=$("net-board");
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){const b=document.createElement("button");b.type="button";b.dataset.netCell=x+","+y;board.append(b)}
 for(const [i,cells] of M.nets.entries()){
  const b=document.createElement("button");b.type="button";b.dataset.netPreset=i;b.setAttribute("aria-label","展開図 "+(i+1));
  const mini=document.createElement("span");mini.className="net-mini-grid";mini.setAttribute("aria-hidden","true");
  for(let y=0;y<5;y++)for(let x=0;x<5;x++){const s=document.createElement("i");if(cells.some(p=>p[0]===x&&p[1]===y))s.className="filled";mini.append(s)}
  const label=document.createElement("span");label.textContent="形 "+(i+1);b.append(mini,label);$("net-presets").append(b);
 }
}
function textSvg(root,x,y,t,attrs={}){root.append(svgEl("text",{x,y,"text-anchor":"middle","font-size":11,fill:"#172b42",...attrs},t))}
function addTableRow(tbody,label,values){const row=document.createElement("tr"),th=document.createElement("th");th.scope="row";th.textContent=label;row.append(th);for(const val of values){const td=document.createElement("td");td.textContent=val;row.append(td)}tbody.append(row)}
function renderRelation(){
 const kind=state.rkind,k=state.rk,x=state.rx,y=M.functionValue(kind,k,x),inverse=kind==="inverse",quiz=mode==="quiz"&&!answered;
 const eq=inverse?"y = "+k+" ÷ x":"y = "+k+" × x";
 $("relation-equation").textContent=eq;$("relation-k").textContent=k;$("relation-x").textContent=x;
 $("relation-prompt").textContent=eq+" のとき、x＝"+x+" に対応する y はいくつ？";
 const svg=$("relation-svg");svg.replaceChildren();
 const xP=v=>42+v*43,ymax=inverse?Math.max(12,k):Math.max(6,k*6),yP=v=>200-v/ymax*165;
 const yStep=ymax/6;
 for(let i=0;i<=6;i++){const yy=yP(i*yStep);svg.append(svgEl("line",{x1:42,y1:yy,x2:300,y2:yy,stroke:"#c1d0df","stroke-width":1}));textSvg(svg,35,yy+4,Number((i*yStep).toFixed(2)),{"text-anchor":"end"})}
 for(let i=0;i<=6;i++){const xx=xP(i);svg.append(svgEl("line",{x1:xx,y1:35,x2:xx,y2:200,stroke:"#c1d0df","stroke-width":1}));textSvg(svg,xx,217,i)}
 svg.append(svgEl("line",{x1:42,y1:200,x2:307,y2:200,stroke:"#172b42","stroke-width":2}),svgEl("line",{x1:42,y1:200,x2:42,y2:28,stroke:"#172b42","stroke-width":2}));
 textSvg(svg,310,204,"x");textSvg(svg,42,22,"y");
 const points=[];for(let i=0;i<=100;i++){const px=(inverse?1:0)+(inverse?5:6)*i/100;points.push([xP(px),yP(M.functionValue(kind,k,px))])}
 svg.append(svgEl("polyline",{points:points.map(p=>p.join(",")).join(" "),fill:"none",stroke:"#234b7a","stroke-width":3,"stroke-linejoin":"round"}));
 svg.append(svgEl("line",{x1:xP(x),y1:200,x2:xP(x),y2:yP(y),stroke:"#a84620","stroke-width":2,"stroke-dasharray":"4 3"}),svgEl("circle",{cx:xP(x),cy:yP(y),r:5,fill:"#a84620",stroke:"white","stroke-width":1}));
 svg.setAttribute("aria-label",eq+" のグラフ。x="+x+(quiz?" の点を示します。":"、y="+y+" の点を示します。"));
 $("relation-domain").textContent=inverse?"この図は1≦x≦6の範囲だけ表示しています。xが0のときは反比例の式で割れません。":"この図は0≦x≦6の範囲を表示しています。";
 const table=$("relation-table-body");table.replaceChildren();
 addTableRow(table,"x",[1,2,3,4,5,6]);addTableRow(table,"y",[1,2,3,4,5,6].map(v=>quiz&&v===x?"？":Number(M.functionValue(kind,k,v).toFixed(2))));
 $("relation-insight").hidden=quiz;
 $("relation-insight").textContent=inverse?"x×y＝"+k+"。xが2倍になると、yは半分になるよ。今は x＝"+x+"、y＝"+Number(y.toFixed(2))+"。":"y÷x＝"+k+"（x≠0）。xが2倍になるとyも2倍。今は x＝"+x+"、y＝"+y+"。";
 for(const btn of document.querySelectorAll("[data-relation-kind]"))btn.setAttribute("aria-pressed",String(btn.dataset.relationKind===kind));
 const constants=inverse?M.inverseConstants:M.directConstants;
 for(const btn of document.querySelectorAll("[data-rel-delta]")){const [key,d]=btn.dataset.relDelta.split(","),n=Number(d);btn.disabled=mode!=="explore"||(key==="k"?(constants.indexOf(k)+n<0||constants.indexOf(k)+n>=constants.length):(x+n<1||x+n>6))}
}
function renderGraphs(){
 const values=state.gvalues,kind=state.gkind,quiz=mode==="quiz"&&!answered,svg=$("graphs-svg");
 $("graphs-kind-title").textContent=kind==="bar"?"棒グラフ｜本の数（冊）":"折れ線グラフ｜本の数（冊）";
 if(mode==="quiz")$("graphs-prompt").textContent=M.graphPrompt(M.graphQuestions[index]);
 svg.replaceChildren();const xp=i=>66+i*55,yp=v=>193-v*8;
 for(let v=0;v<=20;v++){svg.append(svgEl("line",{x1:38,y1:yp(v),x2:313,y2:yp(v),stroke:v%5===0?"#9bb0c4":"#e0e8f1","stroke-width":v%5===0?1:0.6}));if(v%5===0)textSvg(svg,31,yp(v)+4,v,{"text-anchor":"end"})}
 svg.append(svgEl("line",{x1:38,y1:193,x2:313,y2:193,stroke:"#172b42","stroke-width":2}),svgEl("line",{x1:38,y1:193,x2:38,y2:26,stroke:"#172b42","stroke-width":2}));
 textSvg(svg,28,19,"冊");
 for(let i=0;i<5;i++){textSvg(svg,xp(i),212,M.days[i]);if(kind==="bar")svg.append(svgEl("rect",{x:xp(i)-16,y:yp(values[i]),width:32,height:values[i]*8,fill:"#91b5df",stroke:"#234b7a","stroke-width":1.5}))}
 if(kind==="line"){svg.append(svgEl("polyline",{points:values.map((v,i)=>xp(i)+","+yp(v)).join(" "),fill:"none",stroke:"#234b7a","stroke-width":3}));for(let i=0;i<5;i++)svg.append(svgEl("circle",{cx:xp(i),cy:yp(values[i]),r:4.5,fill:"#a84620",stroke:"#fff","stroke-width":1}))}
 svg.setAttribute("aria-label",(kind==="bar"?"棒":"折れ線")+"グラフ、月〜金曜日："+values.map((v,i)=>M.days[i]+" "+v+"冊").join("、"));
 const table=$("graphs-table-body");table.replaceChildren();addTableRow(table,"曜日",M.days);addTableRow(table,"冊数",values);
 for(let i=0;i<5;i++)$("graphs-count-"+i).textContent=values[i];
 $("graphs-insight").hidden=quiz;
 const max=Math.max(...values),min=Math.min(...values);
 $("graphs-insight").textContent="最も多い日："+M.days.filter((_,i)=>values[i]===max).join("・")+"曜（"+max+"冊）。最も少ない日："+M.days.filter((_,i)=>values[i]===min).join("・")+"曜（"+min+"冊）。差は"+(max-min)+"冊。";
 for(const btn of document.querySelectorAll("[data-graph-kind]"))btn.setAttribute("aria-pressed",String(btn.dataset.graphKind===kind));
 for(const btn of document.querySelectorAll("[data-graph-delta]")){const [i,d]=btn.dataset.graphDelta.split(",").map(Number),n=values[i]+d;btn.disabled=mode!=="explore"||n<0||n>20}
}
function setDisabled(){
 for(const b of document.querySelectorAll("#relation-answer-form button,#relation-answer,#graphs-answer-form button,#graphs-answer"))b.disabled=mode==="quiz"&&answered;
 for(const btn of document.querySelectorAll("[data-line-step]"))btn.disabled=mode!=="explore"||M.lineChange(state.ln,state.ld,Number(btn.dataset.lineStep))===state.ln;
 for(const btn of document.querySelectorAll("[data-line-den],[data-column-example],[data-column-op]"))btn.disabled=mode!=="explore";
 for(const btn of document.querySelectorAll("[data-volume]")){const [k,d]=btn.dataset.volume.split(",");btn.disabled=mode!=="explore"||M.volumeChange(state[k],Number(d))===state[k]}
 for(const btn of document.querySelectorAll("[data-layer]")){const n=state.layers+Number(btn.dataset.layer);btn.disabled=mode!=="explore"||n<1||n>state.vh}
 $("volume-all").disabled=mode!=="explore"||state.layers===state.vh;
 for(const btn of document.querySelectorAll("#column-answer-form button,#column-answer,#numberline-answer-form button,#numberline-answer,#volume-answer-form button,#volume-answer"))btn.disabled=mode==="quiz"&&answered;
 for(const btn of document.querySelectorAll("[data-place-delta]"))btn.disabled=mode!=="explore"||M.placeChange(state.place,Number(btn.dataset.placeDelta))===state.place;
 for(const btn of document.querySelectorAll("[data-angle-delta]"))btn.disabled=mode!=="explore"||M.angleSet(state.angle,Number(btn.dataset.angleDelta))===state.angle;
 for(const btn of document.querySelectorAll("[data-ratio]")){const [k,d]=btn.dataset.ratio.split(","),z=M.ratioChange(state.base,state.pct,k,Number(d));btn.disabled=mode!=="explore"||(z.base===state.base&&z.pct===state.pct)}
 for(const btn of document.querySelectorAll("[data-angle-preset]"))btn.disabled=mode!=="explore";
 for(const btn of document.querySelectorAll("#place-answer-form button,#place-answer,#angle-answer-form button,#angle-answer,#ratio-answer-form button,#ratio-answer"))btn.disabled=mode==="quiz"&&answered;
 for(const btn of document.querySelectorAll("[data-frac]")){
  const [side,key,raw]=btn.dataset.frac.split(","),v=Number(raw),f=state[side];
  btn.disabled=mode==="quiz"||JSON.stringify(M.fractionSet(f,key,v))===JSON.stringify(f);
 }
 for(const btn of document.querySelectorAll("[data-area]")){
  const [key,raw]=btn.dataset.area.split(",");btn.disabled=mode==="quiz"||M.areaSet(state[key],Number(raw))===state[key];
 }
 for(const btn of document.querySelectorAll("[data-compare], [data-clock], #clock-reset, #check-clock, #area-answer-form button, #area-answer")){
  btn.disabled=mode==="quiz"&&answered;
 }
}
function render(){
 for(const a of document.querySelectorAll("[data-topic]")){if(a.dataset.topic===topic)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
 $("explore-mode").setAttribute("aria-pressed",String(mode==="explore"));$("quiz-mode").setAttribute("aria-pressed",String(mode==="quiz"));
 for(const p of panels)p.hidden=p.dataset.panel!==topic||finished;
 $("quiz-result").hidden=!finished;
 for(const el of document.querySelectorAll("[data-free-control]"))el.hidden=mode!=="explore";
 for(const el of document.querySelectorAll("[data-quiz-control], [data-question]"))el.hidden=mode!=="quiz";
 for(const el of document.querySelectorAll("[data-number]"))el.textContent=(index+1)+" / "+qCount+" 問";
 if(topic==="fractions"){
  renderFraction("a");renderFraction("b");
  const h=M.fractionHint(state.a,state.b),a=state.a,b=state.b;
  $("fraction-insight").hidden=mode==="quiz"&&!answered;
  $("fraction-insight").textContent="A "+a.n+"/"+a.d+" "+(h.sign===0?"＝":h.sign>0?"＞":"＜")+" B "+b.n+"/"+b.d+"。どちらも同じ"+h.denominator+"等分にすると、"+h.left+"こ と "+h.right+"こ。";
 }else if(topic==="clock")renderClock();else if(topic==="area")renderArea();else if(topic==="place")renderPlace();else if(topic==="angle")renderAngle();else if(topic==="ratio")renderRatio();else if(topic==="column")renderColumn();else if(topic==="numberline")renderNumberline();else if(topic==="volume")renderVolume();else if(topic==="net")renderNet();else if(topic==="relation")renderRelation();else renderGraphs();
 setDisabled();
}
function accept(isCorrect,hint){
 if(mode!=="quiz"||answered||finished)return;
 attempts++;
 if(!isCorrect){setFeedback("もう一度考えてみよう。"+hint);return}
 if(attempts===1)firstCorrect++;
 answered=true;render();setFeedback("正解！ "+hint,true);
 focus($("next-question"));
}
function nextQuestion(){
 if(!answered||finished)return;
 if(index+1===qCount){
  finished=true;clearFeedback();$("result-score").textContent="最初の答えで正解した問題："+firstCorrect+" / "+qCount+"問。最後まで取り組めたね。";render();focus($("quiz-result-heading"));return;
 }
 index++;loadQuestion();render();focus(activePanel().querySelector("h2"));
}
function createClock(){
 const root=$("clock-ticks");
 for(let i=0;i<60;i++){
  const tick=document.createElement("span"),deg=i*6;tick.className="clock-tick"+(i%5===0?" major":"");tick.style.transform="rotate("+deg+"deg)";root.append(tick);
 }
 for(let i=1;i<=12;i++){
  const label=document.createElement("span"),rad=i*Math.PI/6;label.className="clock-number";label.textContent=i;
  label.style.left=(50+38*Math.sin(rad))+"%";label.style.top=(50-38*Math.cos(rad))+"%";root.append(label);
 }
}
document.querySelectorAll("[data-frac]").forEach(btn=>btn.addEventListener("click",()=>{
 if(mode!=="explore")return;
 const [side,key,delta]=btn.dataset.frac.split(",");state[side]=M.fractionSet(state[side],key,Number(delta));free[side]={...state[side]};render();
}));
document.querySelectorAll("[data-compare]").forEach(btn=>btn.addEventListener("click",()=>{const h=M.fractionHint(state.a,state.b);accept(Number(btn.dataset.compare)===h.sign,"同じ大きさの1をくらべて、ぬった部分の長さを見よう。")}));
document.querySelectorAll("[data-clock]").forEach(btn=>btn.addEventListener("click",()=>{if(answered)return;state.clock=M.wrapMinutes(state.clock+Number(btn.dataset.clock));if(mode==="explore")free.clock=state.clock;render()}));
$("clock-reset").addEventListener("click",()=>{if(answered)return;state.clock=0;if(mode==="explore")free.clock=0;render()});
$("check-clock").addEventListener("click",()=>accept(state.clock===M.clockQuestions[index],"長い針の1目盛りは1分。短い針の位置もたしかめよう。"));
document.querySelectorAll("[data-area]").forEach(btn=>btn.addEventListener("click",()=>{if(mode!=="explore")return;const [key,delta]=btn.dataset.area.split(",");state[key]=M.areaSet(state[key],Number(delta));free[key]=state[key];render()}));
$("area-answer-form").addEventListener("submit",e=>{e.preventDefault();const val=M.parseAnswer($("area-answer").value);if(val===null||val<0||val>100){setFeedback("0から100までの整数を入力してね。");$("area-answer").focus();return}accept(val===M.area(state.w,state.h),"1段にいくつあるか、何段あるかをたしかめよう。")});
document.querySelectorAll("[data-place-delta]").forEach(btn=>btn.addEventListener("click",()=>{if(mode!=="explore")return;state.place=M.placeChange(state.place,Number(btn.dataset.placeDelta));free.place=state.place;render()}));
document.querySelectorAll("[data-angle-delta]").forEach(btn=>btn.addEventListener("click",()=>{if(mode!=="explore")return;state.angle=M.angleSet(state.angle,Number(btn.dataset.angleDelta));free.angle=state.angle;render()}));
document.querySelectorAll("[data-angle-preset]").forEach(btn=>btn.addEventListener("click",()=>{if(mode!=="explore")return;state.angle=Number(btn.dataset.anglePreset);free.angle=state.angle;render()}));
document.querySelectorAll("[data-ratio]").forEach(btn=>btn.addEventListener("click",()=>{if(mode!=="explore")return;const [k,d]=btn.dataset.ratio.split(","),z=M.ratioChange(state.base,state.pct,k,Number(d));state.base=free.base=z.base;state.pct=free.pct=z.pct;render()}));
for(const [id,max,answer,hint] of [
 ["place",999,()=>state.place,"百・十・一のまとまりを、それぞれ数えて足そう。"],
 ["angle",180,()=>state.angle,"右側の0度から、5度ずつ目盛りを読もう。"],
 ["ratio",100,()=>state.pct,"くらべる量÷もとにする量×100で求めよう。"]
]){
 $(id+"-answer-form").addEventListener("submit",e=>{e.preventDefault();if(mode!=="quiz"||topic!==id||answered)return;const input=$(id+"-answer"),v=M.parseAnswer(input.value);if(v===null||v>max){setFeedback("0から"+max+"までの整数を入力してね。");input.focus();return}accept(v===answer(),hint)});
}
for(const btn of document.querySelectorAll("[data-column-example]"))btn.addEventListener("click",()=>{if(mode==="explore")setColumn(...M.columnExamples[Number(btn.dataset.columnExample)])});
for(const btn of document.querySelectorAll("[data-column-op]"))btn.addEventListener("click",()=>{if(mode!=="explore")return;pendingOp=btn.dataset.columnOp;for(const b of document.querySelectorAll("[data-column-op]"))b.setAttribute("aria-pressed",String(b.dataset.columnOp===pendingOp))});
$("column-custom-form").addEventListener("submit",e=>{e.preventDefault();if(mode!=="explore")return;const a=M.parseAnswer($("column-a").value),b=M.parseAnswer($("column-b").value);if(a===null||b===null||!setColumn(a,b,pendingOp))$("column-custom-status").textContent="0〜999の整数を入れてね。たし算は答えが999以下、ひき算は上の数が下の数以上だよ。"});
$("column-prev").addEventListener("click",()=>{if(mode!=="explore")return;state.cstep=Math.max(0,state.cstep-1);free.cstep=state.cstep;render()});
$("column-next").addEventListener("click",()=>{if(mode!=="explore")return;state.cstep=Math.min(columnState().width,state.cstep+1);free.cstep=state.cstep;render()});
for(const btn of document.querySelectorAll("[data-line-step]"))btn.addEventListener("click",()=>{if(mode!=="explore")return;state.ln=free.ln=M.lineChange(state.ln,state.ld,Number(btn.dataset.lineStep));render()});
for(const btn of document.querySelectorAll("[data-line-den]"))btn.addEventListener("click",()=>{if(mode!=="explore")return;const d=Number(btn.dataset.lineDen);state.ln=free.ln=M.lineDenominator(state.ln,state.ld,d);state.ld=free.ld=d;render()});
for(const btn of document.querySelectorAll("[data-volume]"))btn.addEventListener("click",()=>{if(mode!=="explore")return;const [k,d]=btn.dataset.volume.split(",");state[k]=free[k]=M.volumeChange(state[k],Number(d));state.layers=free.layers=Math.min(state.vh,state.layers);render()});
for(const btn of document.querySelectorAll("[data-layer]"))btn.addEventListener("click",()=>{if(mode!=="explore")return;state.layers=free.layers=Math.min(state.vh,Math.max(1,state.layers+Number(btn.dataset.layer)));render()});
$("volume-all").addEventListener("click",()=>{if(mode!=="explore")return;state.layers=free.layers=state.vh;render()});
for(const [id,max,answer,hint] of [["column",999,()=>columnState().result,"一の位から順に、くり上がり・くり下がりを確かめよう。"],["volume",216,()=>M.volumeInfo(state.vw,state.vd,state.vh).total,"1段分の立方体の数に、段の数をかけよう。"]]){
 $(id+"-answer-form").addEventListener("submit",e=>{e.preventDefault();if(mode!=="quiz"||topic!==id||answered)return;const v=M.parseAnswer($(id+"-answer").value);if(v===null||v>max){setFeedback("0から"+max+"までの整数を入力してね。");return}accept(v===answer(),hint)});
}
$("numberline-answer-form").addEventListener("submit",e=>{e.preventDefault();if(mode!=="quiz"||topic!=="numberline"||answered)return;const v=M.parseHundredths($("numberline-answer").value);if(v===null){setFeedback("0から2までの小数（例：0.25）で答えてね。");return}accept(v===M.lineInfo(state.ln,state.ld).hundredths,"1目盛りの大きさと、0から何目盛り進んだかを考えよう。")});
function setNet(cells){state.netCells=free.netCells=cells.map(p=>[...p]);state.fold=free.fold=0;render()}
$("net-board").addEventListener("click",e=>{const b=e.target.closest("[data-net-cell]");if(!b||mode!=="explore")return;const p=b.dataset.netCell.split(",").map(Number),exists=state.netCells.some(c=>c[0]===p[0]&&c[1]===p[1]);if(exists)setNet(state.netCells.filter(c=>c[0]!==p[0]||c[1]!==p[1]));else if(state.netCells.length<6)setNet([...state.netCells,p].sort((a,b)=>a[1]-b[1]||a[0]-b[0]))});
$("net-presets").addEventListener("click",e=>{const b=e.target.closest("[data-net-preset]");if(b&&mode==="explore")setNet(M.nets[Number(b.dataset.netPreset)])});
$("net-clear").addEventListener("click",()=>{if(mode==="explore")setNet([])});
for(const b of document.querySelectorAll("[data-fold]"))b.addEventListener("click",()=>{if(mode!=="explore"||!M.checkNet(state.netCells).valid)return;state.fold=free.fold=Math.max(0,Math.min(4,state.fold+Number(b.dataset.fold)));render()});
for(const b of document.querySelectorAll("[data-net-answer]"))b.addEventListener("click",()=>{if(topic==="net")accept((b.dataset.netAnswer==="true")===M.netQuestions[index].valid,"6枚の面が重ならずに閉じるか考えよう。")});
for(const b of document.querySelectorAll("[data-relation-kind]"))b.addEventListener("click",()=>{if(mode!=="explore")return;state.rkind=free.rkind=b.dataset.relationKind;state.rk=free.rk=state.rkind==="direct"?2:12;render()});
for(const b of document.querySelectorAll("[data-rel-delta]"))b.addEventListener("click",()=>{if(mode!=="explore")return;const [key,d]=b.dataset.relDelta.split(","),n=Number(d),constants=state.rkind==="direct"?M.directConstants:M.inverseConstants;if(key==="k"){const i=constants.indexOf(state.rk)+n;if(i>=0&&i<constants.length)state.rk=free.rk=constants[i]}else state.rx=free.rx=Math.max(1,Math.min(6,state.rx+n));render()});
for(const b of document.querySelectorAll("[data-graph-kind]"))b.addEventListener("click",()=>{if(mode!=="explore")return;state.gkind=free.gkind=b.dataset.graphKind;render()});
for(const b of document.querySelectorAll("[data-graph-delta]"))b.addEventListener("click",()=>{if(mode!=="explore")return;const [i,d]=b.dataset.graphDelta.split(",").map(Number),v=[...state.gvalues];v[i]=Math.max(0,Math.min(20,v[i]+d));state.gvalues=free.gvalues=v;render()});
for(const [id,max,answer,hint] of [["relation",60,()=>M.functionValue(state.rkind,state.rk,state.rx),"比例ならy＝a×x、反比例ならy＝a÷xだよ。"],["graphs",20,()=>M.graphAnswer(M.graphQuestions[index]),"縦の目盛りと、曜日ごとの数を確かめよう。"]]){
 $(id+"-answer-form").addEventListener("submit",e=>{e.preventDefault();if(mode!=="quiz"||topic!==id||answered)return;const v=M.parseAnswer($(id+"-answer").value);if(v===null||v>max){setFeedback("0から"+max+"までの整数で答えてね。");return}accept(v===answer(),hint)});
}
$("presentation-toggle").addEventListener("click",()=>{const active=document.body.classList.toggle("presentation-mode");$("presentation-toggle").setAttribute("aria-pressed",String(active));$("presentation-toggle").textContent=active?"ふつうの表示にもどす":"大きく表示（授業用）";if(active)$("presentation-toggle").scrollIntoView({block:"start"})});
$("explore-mode").addEventListener("click",()=>setMode("explore"));
$("quiz-mode").addEventListener("click",()=>setMode("quiz"));
$("quiz-retry").addEventListener("click",()=>setMode("quiz"));
$("result-explore").addEventListener("click",()=>setMode("explore"));
$("next-question").addEventListener("click",nextQuestion);
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus();$("main").scrollIntoView({block:"start"})});
window.addEventListener("hashchange",()=>{if(["#fractions","#clock","#area","#place","#angle","#ratio","#column","#numberline","#volume","#net","#relation","#graphs",""].includes(location.hash))changeTopic(M.topicFromHash(location.hash),true)});
createClock();createAngle();createNet();$("lab-app").hidden=false;resetSession();
})();