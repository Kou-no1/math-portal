(()=>{"use strict";const M=globalThis.MathShapePaths,script=document.currentScript;if(!M||!script)return;
const nav=new URL("./shape-paths.html",script.src),params=new URLSearchParams(location.search),c=M.parseContext(params);
const E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const canonical=p=>p.replace(/\/index\.html$/,"/");
if(c){const g=M.goal(c.goal),step=g.steps[c.index],expected=new URL(step.href,nav);if(canonical(expected.pathname)===canonical(location.pathname)&&expected.origin===location.origin){
 function strip(result=false){const wrap=E("nav",undefined,"shape-route-return");wrap.setAttribute("aria-label","かたちの学びナビ");wrap.append(E("strong",g.title+"｜"+(c.index+1)+" / "+c.count+" 教材"),E("p","ほかの教材へ移動すると、この画面の入力は引き継ぎません。"));const a=E("a","えらんだ 学びナビへ もどる","secondary");a.href=new URL(M.returnHref(c),nav).href;a.dataset.shpReturn="true";wrap.append(a);if(result&&c.index+1<c.count){const next=g.steps[c.index+1],b=E("a","つぎの 教材："+next.title,"primary");b.href=new URL(M.stepHref(c.goal,c.count,next.id),nav).href;b.dataset.shpNext=next.id;wrap.append(b)}return wrap}
 const main=document.getElementById("main");main?.prepend(strip());const finish=["sf-result","swk-result","sp-result","ts-finished","gc-result"].map(id=>document.getElementById(id)).find(Boolean);if(finish)finish.append(strip(true));else main?.append(strip());
 }}
for(const button of document.querySelectorAll("[data-shape-scroll]")){const board=document.getElementById(button.dataset.shapeScroll);if(!board)continue;let scroll=false;function render(){board.classList.toggle("shape-scroll-mode",scroll);button.setAttribute("aria-pressed",String(scroll));button.textContent=scroll?"スクロールモード：ON（押して操作へ）":"スクロールモード：OFF（押して切替）"}button.addEventListener("click",()=>{scroll=!scroll;render()});render()}
})();
