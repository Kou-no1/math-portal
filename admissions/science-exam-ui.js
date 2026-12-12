(()=>{"use strict";const E=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=String(t);if(cls)n.className=cls;return n};
function table(data,title){const wrap=E("div",undefined,"table-wrap science-exam-material"),t=E("table",undefined,"data-table"),head=E("thead"),body=E("tbody"),hr=E("tr");t.append(E("caption",title));for(const v of data.headers){const th=E("th",v);th.scope="col";hr.append(th)}head.append(hr);for(const row of data.rows){const tr=E("tr");for(const val of row)tr.append(E("td",val));body.append(tr)}t.append(head,body);wrap.append(t);return wrap}
function svg(tag,attrs,t){const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(t!==undefined)n.textContent=String(t);return n}
function chart(c){
 const spec=c.chart;if(!spec)return null;const wrap=E("figure",undefined,"science-exam-chart"),root=svg("svg",{viewBox:"0 0 400 250",role:"img"}),colors=["#234b7a","#a84620","#21664c"],labels=c.rows.map(r=>r[0]),x0=48,y0=200,w=320,h=148,py=v=>y0-v/spec.max*h;
 const line=(x1,y1,x2,y2,stroke="#7892ad",width=1)=>root.append(svg("line",{x1,y1,x2,y2,stroke,"stroke-width":width}));
 const text=(x,y,t,size=11,anchor="middle")=>root.append(svg("text",{x,y,fill:"#172b42","font-size":size,"text-anchor":anchor},t));
 for(let i=0;i<=5;i++){const n=spec.max*i/5;line(x0,py(n),x0+w,py(n),"#c1d0df");text(x0-6,py(n)+4,Number(n.toFixed(2)),10,"end")}line(x0,y0,x0+w,y0,"#172b42",2);line(x0,y0,x0,py(spec.max),"#172b42",2);text(x0,22,spec.yLabel,12,"start");text(x0+w/2,243,spec.xLabel,12);
 const xp=i=>spec.kind==="line"?x0+(Number(labels[i])-Number(labels[0]))/(Number(labels.at(-1))-Number(labels[0]))*w:x0+(i+.5)*w/labels.length;
 labels.forEach((v,i)=>text(xp(i),y0+17,v));
 const legend=E("figcaption",undefined,"chart-legend");
 for(const [j,s] of spec.series.entries()){const color=colors[j];if(spec.kind==="line"){root.append(svg("polyline",{points:c.rows.map((r,i)=>xp(i)+","+py(r[s.column])).join(" "),fill:"none",stroke:color,"stroke-width":2.5}));c.rows.forEach((r,i)=>root.append(svg("circle",{cx:xp(i),cy:py(r[s.column]),r:3.5,fill:color})))}else{const bw=Math.min(28,w/labels.length/(spec.series.length+1));c.rows.forEach((r,i)=>{const val=r[s.column],x=xp(i)+(j-(spec.series.length-1)/2)*bw-bw/2;root.append(svg("rect",{x,y:py(val),width:bw-2,height:y0-py(val),fill:color,stroke:"#172b42","stroke-width":.6}))})}const item=E("span",s.label);item.style.borderLeft="8px solid "+color;legend.append(item)}
 root.setAttribute("aria-label",spec.yLabel+"。"+spec.series.map(s=>s.label+"："+c.rows.map(r=>r[0]+" "+r[s.column]).join("、")).join("。"));wrap.append(root,legend);return wrap
}
function materials(root,c){root.replaceChildren(E("p",c.intro),table(c,c.materialTitle||"資料（学習用仮想データ）"));for(const d of c.materials||[])root.append(table(d,d.title));const g=chart(c);if(g)root.append(g)}
function solution(root,c,q,T){if(!q.written){root.append(E("p","答え："+q.answer,"solution-answer"),E("h4","解説"),E("p",q.explanation));return}const guide=T.guide(c);root.append(E("h4","解答例"),E("p",q.sample),E("h4","根拠と考え方"),E("p",guide.reason),E("h4","採点の観点（自己確認用）"));const list=E("ol");q.rubric.forEach(v=>list.append(E("li",v)));root.append(list,E("h4","許容解・別の表現の目安"),E("p",guide.accept))}
globalThis.MathScienceExamUI={E,table,materials,solution};
})();