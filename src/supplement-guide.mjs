export function renderSupplements(c,grade){
 const e=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const units=(c.supplementalUnits||[]).filter(u=>u.grade===grade);
 if(!units.length)return "";
 return `<section class="supplement-guide" aria-label="新しい補助教材"><h4>${grade===1?"さいしょの さんすう":"まだ学べる算数をふやそう"}</h4><p>${grade===1?"かぞえる・あわせる・くらべるから 始めよう。":"既存の単元にない内容を、図を見て練習しよう。"}（新規 ${units.length}種類）</p><div class="guide-choice-grid">${units.map(u=>`<a class="guide-choice supplement-choice" data-supplement="${e(u.id)}" href="${e(u.url)}"><span class="lesson-preview" aria-hidden="true">${e(u.preview)}</span><strong>${e(u.title)}</strong><span class="micro">見てわかる・10問 ›</span></a>`).join("")}</div></section>`;
}
