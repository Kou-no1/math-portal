export function renderSupplements(c,grade){
 const e=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const units=(c.supplementalUnits||[]).filter(u=>u.grade===grade);if(!units.length)return "";
 return `<section class="supplement-guide" aria-label="新しい補助教材"><h4>${grade===1?"さいしょの さんすう":"基礎を見なおす・力をつける"}</h4><p>${grade===1?"かぞえる・あわせる・くらべるから 始めよう。":"図を見て、学習の土台やつまずきやすい内容を練習しよう。"}（新規 ${units.length}種類）</p><div class="guide-choice-grid">${units.map(u=>`<a class="guide-choice supplement-choice" data-supplement="${e(u.id)}" href="${e(u.url)}"><span class="lesson-preview" aria-hidden="true">${e(u.preview)}</span><strong>${e(u.title)}</strong><span class="micro">見てわかる・10問 ›</span></a>`).join("")}</div></section>`;
}

export function renderSupplementResults(c){
 const e=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const category={numbers:"calc",addition:"calc",multiplication:"calc",decimals:"calc",fractions:"calc",thinking:"ratio",shapes:"shape",measure:"measure",clock:"measure",ratio:"ratio",area:"area",data:"data"};
 return `<section id="supplement-results" class="supplement-guide" hidden aria-labelledby="supplement-results-title"><h3 id="supplement-results-title">新しい補助教材</h3><p class="micro">図解と10問の練習。既存の教材とは別に作成したオリジナル教材です。</p><div class="guide-choice-grid">${(c.supplementalUnits||[]).map(u=>`<a class="guide-choice supplement-choice" data-supplement-result="${e(u.id)}" data-supplement-grade="${u.grade}" data-supplement-topic="${e(category[u.path])}" data-supplement-search="${e([u.title,u.goal,u.preview,u.grade+"年生",u.grade+"ねんせい",c.topics.find(k=>k.id===category[u.path])?.label||""].join(" "))}" href="${e(u.url)}"><span class="lesson-preview" aria-hidden="true">${e(u.preview)}</span><strong>${e(u.title)}</strong><span class="micro">${u.grade}年生・見てわかる・10問 ›</span></a>`).join("")}</div></section>`;
}

export function renderFoundationStart(c,grade){
 const e=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const u=(c.supplementalUnits||[]).find(u=>u.grade===grade);if(!u)return "";
 return `<section class="foundation-start-box" aria-label="単元がわからないときの入口"><h4>${grade===1?"どこから はじめる？":"どの単元か分からないときは"}</h4><a class="foundation-start" data-foundation-start="${grade}" href="${e(u.url)}"><span class="lesson-preview" aria-hidden="true">${e(u.preview)}</span><span><strong>基礎からはじめる</strong><small>${e(u.title)}</small></span><span aria-hidden="true">›</span></a><p class="micro">おすすめの入口の一例。学校で学んでいる単元から始めても大丈夫。</p></section>`;
}
