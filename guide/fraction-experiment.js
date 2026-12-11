(()=>{"use strict";const M=globalThis.MathFractionExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v,c)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(c)n.className=c;return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b};
let q=M.initial(),stage=0,history=[],projecting=false;
function focus(id,sel){$(id).querySelector(sel)?.focus({preventScroll:true})}
function update(next){next=M.config(next);if(JSON.stringify(q)!==JSON.stringify(next)){history.push(q);if(history.length>60)history.shift();q=next;stage=0}render()}
function options(id,values,current,fn){$(id).replaceChildren(...values.map(([v,t])=>{const b=B(t,()=>{fn(v);focus(id,'[data-value="'+v+'"]')});b.dataset.value=v;b.setAttribute("aria-pressed",String(v===current));return b}))}
function fraction(f){if(f.d===1)return E("strong",f.n);const n=E("span",undefined,"fe-frac");n.setAttribute("aria-label",f.d+"分の"+f.n);n.append(E("span",f.n),E("span",f.d));return n}
function item(label,f,tone,opts={}){
 const root=E("div",undefined,"fe-item");root.dataset.feItem=opts.id||tone;
 const h=E("div",undefined,"fe-item-head");h.append(E("span",label),fraction(f));root.append(h);
 for(const [u,cells] of M.units(f).entries()){
  const bar=E("div",undefined,"fe-bar");bar.dataset.tone=tone;bar.dataset.feBar=String(u);bar.style.setProperty("--count",f.d);
  bar.setAttribute("role",opts.side?"group":"img");bar.setAttribute("aria-label",label+"、"+(u+1)+"本目、"+f.d+"等分のうち"+cells.filter(Boolean).length+"個");
  for(let i=0;i<cells.length;i++){
   const n=opts.side?B("",()=>{const value=f.n===i+1?i:i+1;update(M.paint(q,opts.side,value));focus("fe-source",'[data-side="'+opts.side+'"][data-fe-cell="'+i+'"]')}):E("span");
   n.dataset.filled=cells[i]?"1":"0";n.dataset.feCell=String(i);
   if(opts.group&&(i+1)%opts.group===0)n.classList.add("fe-group-end");
   if(opts.side){n.dataset.side=opts.side;n.setAttribute("aria-label",label+"を"+f.d+"分の"+(i+1)+"にする（もう一度押すと1個減る）");n.setAttribute("aria-pressed",String(cells[i]))}
   bar.append(n)
  }
  const labels=E("div",undefined,"fe-units-label");labels.append(E("span",u),E("span",u+1));root.append(bar,labels)
 }
 return root
}
function editor(side,f){const root=item(side.toUpperCase()+" の分数",f,side,{side,id:side});
 for(const [field,label,min,max] of [["n","ぬる数（分子）",0,f.d],["d","分ける数（分母）",2,6]]){
  const row=E("div",undefined,"fe-step"),v=E("output",f[field]);v.dataset.feValue=side+field;
  const controls=[-1,1].map(d=>{const b=B(d===-1?"−":"＋",()=>{update(M.change(q,side,field,d));focus("fe-source",'[data-step="'+side+field+d+'"]')});b.dataset.step=side+field+d;b.disabled=d===-1?f[field]<=min:f[field]>=max;b.setAttribute("aria-label",side.toUpperCase()+"の"+label+(d===-1?"を減らす":"を増やす"));return b});
  row.append(E("span",label),controls[0],v,controls[1]);root.append(row)
 }return root
}
function render(){
 const s=M.scene(q),same=q.topic==="same";
 options("fe-topics",M.topics.map(t=>[t.id,t.title]),q.topic,v=>{if(v!==q.topic)update(M.initial(v))});
 $("fe-source").replaceChildren(editor("a",q.a),...(same?[]:[editor("b",q.b)]));
 $("fe-factor").hidden=!same;options("fe-factor",M.factors.map(v=>[String(v),"1つを "+v+"等分"]),String(q.factor),v=>update({...q,factor:Number(v)}));
 const target=$("fe-output");target.replaceChildren();
 if(stage===0)target.append(E("div","？","fe-question"));
 else if(same){target.append(item("細かく 分けた形",s.expanded,"a",{group:q.factor,id:"expanded"}));if(stage===2)target.append(item("まとめた形（約分）",s.simple,"a",{id:"simple"}))}
 else{target.append(item("A を通分",s.left,"a",{group:s.ka,id:"left"}),item("B を通分",s.right,"b",{group:s.kb,id:"right"}));if(stage===2&&q.topic==="add")target.append(item("合わせた 分数",s.sum,"sum",{id:"sum"}))}
 $("fe-heading").textContent=stage===0?"どうなるかな？":stage===1?(same?"細かく 分ける":"同じ 分母にする"):(same?"大きさは 同じ":q.topic==="add"?"同じ単位を たす":"大きさを くらべる");
 $("fe-caption").textContent=stage===0?"1 / 3｜分数を つくろう":stage===1?"2 / 3｜図を くらべよう":"3 / 3｜式で 確かめよう";
 $("fe-result").hidden=stage!==2;
 const f=M.display;
 $("fe-answer").textContent=stage!==2?"":same?f(q.a)+" ＝ "+f(s.expanded)+" ＝ "+f(s.simple):q.topic==="common"?f(s.left)+(s.comparison===0?" ＝ ":s.comparison>0?" ＞ ":" ＜ ")+f(s.right):f(s.left)+" ＋ "+f(s.right)+" ＝ "+f(s.sum)+(s.sum.d!==s.simple.d?" ＝ "+f(s.simple):"");
 $("fe-explain").textContent=stage!==2?"":same?"分子と分母を "+q.factor+"倍しても大きさは同じ。両方を "+s.divisor+"で割ると、それ以上約分できない形になるよ。":q.topic==="common"?"Aは"+s.ka+"倍、Bは"+s.kb+"倍。分母を"+s.common+"にそろえると、ぬった数だけでくらべられるよ。":"分母を"+s.common+"にそろえたので、分子の "+s.left.n+"＋"+s.right.n+" を計算するよ。1を超えると、2本目の帯に続くよ。";
 $("fe-undo").disabled=!history.length;$("fe-reset").disabled=stage===0;$("fe-prev").disabled=stage===0;$("fe-next").disabled=stage===2;$("fe-next").textContent=stage===0?"分け方を 変える ▶":stage===1?"式を 確かめる ▶":"確かめた！";
}
function advance(d){stage=Math.max(0,Math.min(2,stage+d));render()}
$("fe-example").addEventListener("click",()=>update(M.initial(q.topic)));$("fe-undo").addEventListener("click",()=>{if(history.length){q=history.pop();stage=0;render()}});$("fe-next").addEventListener("click",()=>advance(1));$("fe-prev").addEventListener("click",()=>advance(-1));$("fe-reset").addEventListener("click",()=>{stage=0;render()});
function project(on){projecting=on;document.body.classList.toggle("fe-projecting",on);$("fe-project").setAttribute("aria-pressed",String(on));$("fe-project").textContent=on?"大型表示を終了":"大型表示";$("fe-project").focus({preventScroll:true})}
$("fe-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}else if(projecting&&e.target===$("fe-project")&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
