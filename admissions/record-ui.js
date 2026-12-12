(()=>{"use strict";const P=globalThis.MathAdmissionProgress;if(!P)return;
function storage(){try{return localStorage}catch{return null}}
function bind(button,feedback){
 let entries=[],saved=false;
 function refresh(){const s=P.read(storage());button.disabled=!entries.length||!s?.enabled||saved;feedback.textContent=saved?"この結果を記録しました。":!s?"記録を読み込めません。上書きしません。":s.enabled?"結果の区分だけを記録できます。":"学習計画で任意の記録を有効にできます。"}
 button.addEventListener("click",()=>{if(saved||!entries.length)return;if(P.save(storage(),entries)){saved=true;refresh()}else feedback.textContent="記録できませんでした。保存設定を確認してください。"});
 window.addEventListener("storage",e=>{if(e.key===P.KEY||e.key===null)refresh()});window.addEventListener("pageshow",refresh);
 return {prepare(next){entries=Array.isArray(next)?next:[];saved=false;refresh()},refresh};
}
globalThis.MathAdmissionRecordUI={storage,bind};
})();