(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathAreaExperiment=m})(globalThis,function(){
"use strict";
const version="AE1",topics=[{id:"l",title:"L字形",icon:"▛"},{id:"para",title:"平行四辺形",icon:"▱"},{id:"tri",title:"三角形",icon:"△"},{id:"trap",title:"台形",icon:"⏢"}],lastStage=3;
const fields={
 l:[["w","全体の横",4,8],["h","全体の縦",4,8],["cutW","欠けた横",1,3],["cutH","欠けた縦",1,3]],
 para:[["b","底辺",3,8],["h","高さ",2,6],["s","ずれ",1,3]],
 tri:[["b","底辺",3,8],["h","高さ",2,6],["s","頂点の位置",0,3]],
 trap:[["a","上底",2,6],["b","下底",3,8],["h","高さ",2,6],["s","ずれ",0,2]]
};
const defaults={l:{w:6,h:5,cutW:2,cutH:2,split:"h"},para:{b:5,h:3,s:2},tri:{b:5,h:3,s:2},trap:{a:3,b:5,h:3,s:1}};
const names={l:"長方形に 分ける",para:"切って 移す",tri:"同じ 三角形を 2枚",trap:"同じ 台形を 2枚"};
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],shift=(p,dx,dy)=>p.map(([x,y])=>[x+dx,y+dy]),halfTurn=(p,x,y)=>p.map(([a,b])=>[2*x-a,2*y-b]);
const area2=p=>Math.abs(p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-a[1]*b[0]},0));
function config(topic,raw){if(!topics.some(t=>t.id===topic)||!raw||typeof raw!=="object")throw RangeError("area config");const out={};for(const [k,,lo,hi] of fields[topic]){const v=raw[k];if(!Number.isInteger(v)||v<lo||v>hi)throw RangeError(k);out[k]=v}if(topic==="l"){if(!["h","v"].includes(raw.split))throw RangeError("split");out.split=raw.split}return out}
function initial(topic){return config(topic,{...defaults[topic]})}
function change(topic,raw,k,delta){const q=config(topic,raw),f=fields[topic].find(a=>a[0]===k);if(!f||![1,-1].includes(delta))throw RangeError("change");q[k]=Math.max(f[2],Math.min(f[3],q[k]+delta));return config(topic,q)}
function piece(id,polygon){return {id,polygon}}
function scene(topic,raw,stage){if(!Number.isInteger(stage)||stage<0||stage>lastStage)throw RangeError("stage");const q=config(topic,raw);let outline,cut=null,parts=[],assembled=[],resultOutline=null,formula="",explain="",area=0,wholeArea=0,copied=false,dimensions=[];
 if(topic==="l"){const {w,h,cutW:cw,cutH:ch,split}=q,iw=w-cw,ih=h-ch;outline=[[0,0],[iw,0],[iw,ch],[w,ch],[w,h],[0,h]];area=w*h-cw*ch;dimensions=[{label:"横",value:w},{label:"縦",value:h},{label:"欠けた横",value:cw},{label:"欠けた縦",value:ch}];
 if(split==="h"){cut=[[0,ch],[iw,ch]];parts=[piece("a",rect(0,0,iw,ch)),piece("b",rect(0,ch,w,ih))];assembled=[piece("a",rect(0,0,iw,ch)),piece("b",rect(0,ch+1,w,ih))];formula=iw+"×"+ch+" ＋ "+w+"×"+ih+" ＝ "+area}
 else{cut=[[iw,ch],[iw,h]];parts=[piece("a",rect(0,0,iw,h)),piece("b",rect(iw,ch,cw,ih))];assembled=[piece("a",rect(0,0,iw,h)),piece("b",rect(iw+1,ch,cw,ih))];formula=iw+"×"+h+" ＋ "+cw+"×"+ih+" ＝ "+area}
 wholeArea=area;explain="分け方を変えても、2つの長方形の面積の和は同じ。全体から欠けた部分を引いても求められる。";}
 else if(topic==="para"){const {b,h,s}=q;outline=[[s,0],[s+b,0],[b,h],[0,h]];cut=[[s,0],[s,h]];parts=[piece("a",[[s,0],[s,h],[0,h]]),piece("b",[[s,0],[s+b,0],[b,h],[s,h]])];assembled=[piece("a",shift(parts[0].polygon,b,0)),piece("b",parts[1].polygon)];resultOutline=rect(s,0,b,h);area=wholeArea=b*h;formula=b+"×"+h+" ＝ "+area;dimensions=[{label:"底辺",value:b},{label:"高さ",value:h},{label:"ずれ",value:s}];explain="左の三角形を右に移すと、底辺と高さが同じ長方形になる。切って移すだけなので面積は変わらない。";}
 else if(topic==="tri"){const {b,h,s}=q;outline=[[s,0],[b,h],[0,h]];parts=[piece("a",outline)];const duplicate=halfTurn(outline,(s+b)/2,h/2);assembled=[piece("a",outline),piece("b",duplicate)];resultOutline=[[s,0],[s+b,0],[b,h],[0,h]];area=b*h/2;wholeArea=b*h;copied=true;formula=b+"×"+h+"÷2 ＝ "+area;dimensions=[{label:"底辺",value:b},{label:"高さ",value:h},{label:"頂点の位置",value:s}];explain="合同な三角形を180°回して合わせると平行四辺形になる。1枚分は2枚分の面積の半分。";}
 else{const {a,b,h,s}=q;outline=[[s,0],[s+a,0],[b,h],[0,h]];parts=[piece("a",outline)];const duplicate=halfTurn(outline,(s+a+b)/2,h/2);assembled=[piece("a",outline),piece("b",duplicate)];resultOutline=[[s,0],[s+a+b,0],[a+b,h],[0,h]];area=(a+b)*h/2;wholeArea=(a+b)*h;copied=true;formula="("+a+"＋"+b+")×"+h+"÷2 ＝ "+area;dimensions=[{label:"上底",value:a},{label:"下底",value:b},{label:"高さ",value:h},{label:"ずれ",value:s}];explain="合同な台形を180°回して合わせると、底辺が上底と下底の和になる平行四辺形ができる。1枚分はその半分。"+(a===b?" 上底と下底が等しいこの条件では、元の図形も平行四辺形になる。":"");}
 // The duplicate appears only from stage 1. At stage 2 pieces are arranged without overlap.
 const visible=stage===0?[]:stage===1?(copied?[...parts,piece("b",shift(assembled[1].polygon,1,1+hOf(q)))]:parts):assembled;
 const caption=stage===0?"どんな式で 求められる？":stage===1?(copied?"同じ形を もう1枚 用意する":"点線で 2つに 分ける"):stage===2?(topic==="l"?"2つの長方形の面積を 足す":copied?"2枚を 合わせる":"三角形を 右に 移す"):"式で 確かめよう";
 return {topic,q,stage,outline,cut,parts,assembled,visible,resultOutline,area,wholeArea,copied,formula,explain,dimensions,caption,name:names[topic]};
}
function hOf(q){return q.h||0}

 // Dimension lines measure the true horizontal base and perpendicular height.
 // They are annotations only; never participate in the dissection or its area.
 function measurements(s,source){
  if(!source&&s.stage<2)return [];
  const q=s.q, out=[];
  function horizontal(id,x1,x2,y,offset){
   const yy=y+offset, direction=Math.sign(offset);
   out.push({id,length:x2-x1,from:[x1,yy],to:[x2,yy],label:[(x1+x2)/2,yy+direction*.42],extensions:[[[x1,y],[x1,yy]],[[x2,y],[x2,yy]]],rightAngle:null});
  }
  function vertical(id,x,y1,y2,offset,topX,bottomX,perpendicular=false){
   const xx=x+offset, direction=Math.sign(offset);
   out.push({id,length:y2-y1,from:[xx,y1],to:[xx,y2],label:[xx+direction*.53,(y1+y2)/2],extensions:[[[topX,y1],[xx,y1]],[[bottomX,y2],[xx,y2]]],rightAngle:perpendicular?[[xx,y2-.24],[xx+.24,y2-.24],[xx+.24,y2]]:null});
  }
  if(s.topic==="l"){
   if(source){horizontal("width",0,q.w,q.h,.28);vertical("height",0,0,q.h,-.42,0,0);horizontal("cut-width",q.w-q.cutW,q.w,0,-.28);vertical("cut-height",q.w,0,q.cutH,.42,q.w-q.cutW,q.w)}
   return out;
  }
  const left=source?0:s.topic==="para"?q.s:0;
  const base=source?q.b:s.topic==="trap"?q.a+q.b:q.b;
  const topLeft=q.s;
  horizontal("base",left,left+base,q.h,.28);
  vertical("height",left,0,q.h,-.42,topLeft,left,true);
  if(source&&s.topic==="trap")horizontal("top",q.s,q.s+q.a,0,-.28);
  return out;
 }

function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"para"}
return {version,topics,fields,lastStage,initial,config,change,scene,area2,measurements,parseTopic};
});
