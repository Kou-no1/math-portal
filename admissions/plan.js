(()=>{"use strict";const M=globalThis.MathAdmissions,P=globalThis.MathAdmissionProgress,R=globalThis.MathAdmissionRecordUI;if(!M||!P||!R)return;
const $=id=>document.getElementById(id),E=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n};
let course="both",days=4,minutes=25,tab="math",error="";
const labels={basic:"入門",standard:"標準",advanced:"発展"},opts=(root,items,selected,fn)=>{root.replaceChildren(...items.map(([id,label])=>{const b=E("button",label);b.type="button";b.dataset.choice=id;b.setAttribute("aria-pressed",String(id===selected));b.addEventListener("click",()=>{fn(id);render();root.querySelector('[data-choice="'+id+'"]').focus()});return b}))};
function link(text,href){const a=E("a",text,"secondary");a.href=href;return a}
function render(){const s=P.read(R.storage()),enabled=s?.enabled===true;
 $("admission-storage-status").textContent=error||(!s?"記録を読み込めません。既存値は上書きしません。":enabled?"受験理数の記録は有効です。":"受験理数の記録は停止中です。");$("admission-enable").hidden=enabled;$("admission-enable").disabled=!s;$("admission-disable").hidden=!enabled;$("admission-clear").disabled=!s;
 opts($("plan-courses"),[["both","算数＋理数"],["math","中学受験算数"],["science","公立中高一貫・理数"]],course,id=>course=id);
 opts($("plan-days"),[3,4,5,6].map(n=>[n,n+"回"]),days,n=>days=n);
 opts($("plan-minutes"),[15,25,40].map(n=>[n,n+"分"]),minutes,n=>minutes=n);
 $("plan-summary").textContent="週 "+days+"回 × "+minutes+"分＝"+days*minutes+"分の目安";
 $("plan-tasks").replaceChildren(...P.plan(s,course,days,minutes).map(t=>{const a=E("article",undefined,"plan-task");a.append(E("small","第"+t.day+"回・"+t.minutes+"分の目安"),E("strong",t.title+(t.level?"（"+labels[t.level]+"）":"")),E("p",t.reason+"。"+t.action),link("この教材へ",t.href));return a}));
 opts($("plan-tabs"),[["math","中学受験算数"],["technique","算数の技法"],["science","理数"],["compound","複合問題"]],tab,id=>tab=id);
 const root=$("admission-map");root.replaceChildren();
 if(tab==="science"){
  const tasks=P.scienceTasks(s),done=tasks.filter(t=>t.record).length;$("map-summary").textContent="記録した大問 "+done+" / "+tasks.length+"題";
  for(const t of tasks){const a=E("article",undefined,"map-tile");a.dataset.mapScience=t.id;a.append(E("strong",t.title),E("p",t.record?"計算 初回正解 "+t.record.first+"/"+t.numeric+"問":"これから"),E("p",t.record?(t.record.checked===null?"記述：解答例のみ確認":"記述：自己チェック "+t.record.checked+"/"+t.rubric+"観点"):"記述：未記録","micro"),E("p",t.pending?"復習候補":t.record?"記録あり":"未記録","micro"),link("練習する",t.href),link("解答集","./answers.html?mode=science&case="+t.id));root.append(a)}return;
 }
 if(tab==="compound"){const sum=P.summary(s,"compound");$("map-summary").textContent="記録した複合問題 "+sum.seen+" / "+P.compoundCount+"題、ヒントなし正解 "+sum.independent+"題、復習候補 "+sum.pending+"題";root.append(link("複合問題へ","./challenge.html?mode=compound"),link("問題冊子","./compound-book.html?part=questions"),link("解答冊子","./compound-book.html?part=solutions"));return}
 const list=tab==="technique"?M.techniques:M.examTopics,sum=P.summary(s,tab);$("map-summary").textContent="記録した問題 "+sum.seen+" / "+list.length*30+"条件、ヒントなし正解 "+sum.independent+"件、復習候補 "+sum.pending+"件";
 const groups=tab==="technique"?[{label:"図を使って考える",ids:list.map(t=>t.id)}]:P.groups;
 for(const g of groups){const section=E("section",undefined,"map-group");section.append(E("h3",g.label));const grid=E("div",undefined,"map-grid");for(const id of g.ids){const t=list.find(x=>x.id===id);if(!t)continue;const z=P.summary(s,tab,id),task=P.mathTask(s,id,tab),a=E("article",undefined,"map-tile");a.dataset.mapTopic=id;a.append(E("strong",t.title),E("p","記録 "+z.seen+"/30条件・復習 "+z.pending+"件","micro"));for(const level of M.levels){const d=P.summary(s,tab,id,level);a.append(E("p",labels[level]+"：ヒントなし正解 "+d.independent+"/10条件","micro"))}a.append(link(task.reason,task.href),link("解答・解説集","./answers.html?topic="+id+"&level="+task.level));grid.append(a)}section.append(grid);root.append(section)}
}
function mutate(fn){const s=P.read(R.storage());if(!s){error="記録を読み込めません。変更しません。";render();return}if(!P.write(R.storage(),fn(s)))error="変更を保存できませんでした。";else error="";render()}
$("admission-enable").addEventListener("click",()=>mutate(s=>({...s,enabled:true})));$("admission-disable").addEventListener("click",()=>mutate(s=>({...s,enabled:false})));$("admission-clear").addEventListener("click",()=>{if(confirm("受験理数の記録だけを消しますか？ 従来の学習記録は残ります。"))mutate(s=>({...P.empty(),enabled:s.enabled}))});
window.addEventListener("storage",e=>{if(e.key===P.KEY||e.key===null){error="";render()}});window.addEventListener("pageshow",render);document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();