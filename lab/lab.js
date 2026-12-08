(() => {
"use strict";
const M=globalThis.MathLabModel;if(!M)return;
const $=id=>document.getElementById(id);
const panels=[...document.querySelectorAll("[data-panel]")];
let topic=M.topicFromHash(location.hash),mode="explore",index=0,firstCorrect=0,attempts=0,answered=false,finished=false;
const free={a:{n:1,d:2},b:{n:2,d:4},clock:210,w:4,h:3,place:123,angle:60,base:100,pct:25};
let state={...free,a:{...free.a},b:{...free.b}};
const qCount=10;
const activePanel=()=>panels.find(p=>p.dataset.panel===topic);
function focus(el){el.focus({preventScroll:true});el.scrollIntoView({block:"nearest"})}
function setFeedback(text,next=false){$("quiz-feedback").hidden=false;$("feedback-text").textContent=text;$("next-question").hidden=!next}
function clearFeedback(){$("quiz-feedback").hidden=true;$("feedback-text").textContent="";$("next-question").hidden=true}
function resetSession(){
 index=0;firstCorrect=0;attempts=0;answered=false;finished=false;clearFeedback();$("quiz-result").hidden=true;
 if(mode==="quiz")loadQuestion();else state={...free,a:{...free.a},b:{...free.b}};
 render();
}
function loadQuestion(){
 attempts=0;answered=false;clearFeedback();
 if(topic==="fractions"){const q=M.fractionQuestions[index];state.a={...q.a};state.b={...q.b}}
 else if(topic==="clock"){state.clock=0;$("clock-target").textContent=M.clockParts(M.clockQuestions[index]).label+" をつくろう"}
 else if(topic==="area"){const [w,h]=M.areaQuestions[index];state.w=w;state.h=h;$("area-answer").value=""}
 else if(topic==="place"){state.place=M.placeQuestions[index];$("place-answer").value=""}
 else if(topic==="angle"){state.angle=M.angleQuestions[index];$("angle-answer").value=""}
 else{[state.base,state.pct]=M.ratioQuestions[index];$("ratio-answer").value=""}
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
function setDisabled(){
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
 }else if(topic==="clock")renderClock();else if(topic==="area")renderArea();else if(topic==="place")renderPlace();else if(topic==="angle")renderAngle();else renderRatio();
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
$("explore-mode").addEventListener("click",()=>setMode("explore"));
$("quiz-mode").addEventListener("click",()=>setMode("quiz"));
$("quiz-retry").addEventListener("click",()=>setMode("quiz"));
$("result-explore").addEventListener("click",()=>setMode("explore"));
$("next-question").addEventListener("click",nextQuestion);
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus();$("main").scrollIntoView({block:"start"})});
window.addEventListener("hashchange",()=>{if(["#fractions","#clock","#area","#place","#angle","#ratio",""].includes(location.hash))changeTopic(M.topicFromHash(location.hash),true)});
createClock();createAngle();$("lab-app").hidden=false;resetSession();
})();