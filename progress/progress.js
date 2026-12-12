(()=>{"use strict";const P=globalThis.MathProgress,M=globalThis.MathFoundation;if(!P||!M)return;const $=id=>document.getElementById(id),ids=M.units.map(u=>u.id);
let grade=Number(new URLSearchParams(location.search).get("grade"))||1;if(grade<1||grade>6||!Number.isInteger(grade))grade=1;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
function read(){try{return P.read(localStorage,ids)}catch{return null}}
function write(s){try{return P.write(localStorage,s)}catch{return false}}
function render(){const state=read(),enabled=state?.enabled===true,units=M.units.filter(u=>u.grade===grade),sum=P.summary(units,state);
 $("storage-status").textContent=state===null?"記録を読み込めません。既存の値は上書きしません。":enabled?"学習記録は有効です。":"学習記録は停止中です。";
 $("enable-recording").hidden=enabled;$("enable-recording").disabled=state===null;$("disable-recording").hidden=!enabled;$("clear-progress").disabled=state===null;
 const gs=$("progress-grades");gs.replaceChildren();for(let i=1;i<=6;i++){const b=el("button",i+"年生");b.type="button";b.dataset.progressGrade=i;b.setAttribute("aria-pressed",String(i===grade));b.addEventListener("click",()=>{grade=i;render();gs.querySelector('[data-progress-grade="'+i+'"]').focus()});gs.append(b)}
 $("progress-title").textContent=grade+"年生の補助教材";$("progress-count").textContent="取り組んだ "+sum.completed+" / "+sum.total+" 教材・復習 "+sum.review+" 教材";$("progress-meter").max=sum.total||1;$("progress-meter").value=sum.completed;
 const next=units.find(u=>u.id===sum.recommended);$("progress-next").href=next?"../foundation/#"+next.id:"../foundation/";$("progress-next").textContent=next?"おすすめ："+next.title:"教材をえらぶ";
 const root=$("progress-units");root.replaceChildren();
 for(const u of units){const r=enabled?state.records[u.id]:null,a=el("a",undefined,"progress-unit");a.href="../foundation/#"+u.id;a.dataset.progressUnit=u.id;a.append(el("span",u.preview,"foundation-preview"),el("strong",u.title),el("span",!r?"これから":r.pending.length?"復習したい問題："+r.pending.length+"問":"取り組んだ ✓","unit-status"));if(r)a.append(el("small","前回の全10問：最初の答え "+r.first+"/10問"));root.append(a)}
}
function change(next){if(write(next))render();else $("storage-status").textContent="記録の設定を保存できませんでした。"}
$("enable-recording").addEventListener("click",()=>{const s=read();if(s)change({...s,enabled:true})});
$("disable-recording").addEventListener("click",()=>{const s=read();if(s)change({...s,enabled:false})});
$("clear-progress").addEventListener("click",()=>{const s=read();if(s&&confirm("このブラウザーの補助教材の学習記録だけを消しますか？"))change({...P.empty(),enabled:s.enabled})});
window.addEventListener("storage",e=>{if(e.key===P.KEY||e.key===null)render()});window.addEventListener("pageshow",render);render();
})();