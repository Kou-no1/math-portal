(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.MathPaperQR=factory()})(globalThis,function(){
"use strict";
// Local byte-mode QR Model 2, version 5-L: 108 data + 26 ECC codewords.
// 37 modules, four-module quiet zone; ASCII HTTP(S) URLs <=106 bytes.
const size=37,maxBytes=106;
function multiply(a,b){let z=0;while(b){if(b&1)z^=a;b>>>=1;a<<=1;if(a&256)a^=285}return z}
function parity(data){let g=[1],r=1;for(let i=0;i<26;i++){const p=new Array(g.length+1).fill(0);g.forEach((a,j)=>{p[j]^=a;p[j+1]^=multiply(a,r)});g=p;r=multiply(r,2)}const a=[...data,...new Array(26).fill(0)];for(let i=0;i<data.length;i++){const v=a[i];for(let j=0;j<g.length;j++)a[i+j]^=multiply(g[j],v)}return a.slice(data.length)}
function codewords(s){if(typeof s!=="string"||!/^https?:\/\/[\x21-\x7e]+$/.test(s)||s.length>maxBytes)throw RangeError("unsupported QR URL");const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>>i&1)};put(4,4);put(s.length,8);for(const c of s)put(c.charCodeAt(0),8);put(0,Math.min(4,864-bits.length));while(bits.length%8)bits.push(0);const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,v)=>2*a+v,0));for(let i=0;data.length<108;i++)data.push(i%2?17:236);return [...data,...parity(data)]}
const masks=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(y/2)+Math.floor(x/3))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
function matrix(words,mask){if(!Number.isInteger(mask)||mask<0||mask>7)throw RangeError("mask");const a=Array.from({length:size},()=>Array(size).fill(null)),set=(x,y,v)=>{if(x>=0&&y>=0&&x<size&&y<size)a[y][x]=!!v};
for(const [cx,cy] of [[3,3],[size-4,3],[3,size-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}
for(let i=8;i<size-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
const format=8|mask;let rem=format;for(let i=0;i<10;i++)rem=rem<<1^((rem>>>9)*0x537);const f=((format<<10)|rem)^0x5412,b=i=>(f>>>i)&1;
for(let i=0;i<=5;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));for(let i=9;i<15;i++)set(14-i,8,b(i));
for(let i=0;i<8;i++)set(size-1-i,8,b(i));for(let i=8;i<15;i++)set(8,size-15+i,b(i));set(8,size-8,true);
let bit=0,up=true;for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<size;v++){const y=up?size-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(a[y][x]!==null)continue;const raw=bit<words.length*8?(words[bit>>>3]>>>(7-(bit&7)))&1:0;a[y][x]=!!(raw^Number(masks[mask](x,y)));bit++}}up=!up}if(bit!==1079||a.some(row=>row.includes(null)))throw Error("QR geometry");return a}
function penalty(a){let p=0,dark=0;const lines=[...a,...a[0].map((_,x)=>a.map(row=>row[x]))];for(const row of lines){let n=1;for(let i=1;i<row.length;i++){if(row[i]===row[i-1])n++;else{if(n>=5)p+=n-2;n=1}}if(n>=5)p+=n-2;const s=row.map(Number).join("");for(let i=0;i<=s.length-11;i++){const k=s.slice(i,i+11);if(k==="10111010000"||k==="00001011101")p+=40}}for(let y=0;y<size;y++)for(let x=0;x<size;x++){if(a[y][x])dark++;if(x+1<size&&y+1<size&&a[y][x]===a[y+1][x]&&a[y][x]===a[y][x+1]&&a[y][x]===a[y+1][x+1])p+=3}return p+10*Math.floor(Math.abs(dark*100/(size*size)-50)/5)}
function encode(s,mask){const w=codewords(s);if(mask!==undefined)return matrix(w,mask);let best=null,score=Infinity;for(let i=0;i<8;i++){const a=matrix(w,i),p=penalty(a);if(p<score){best=a;score=p}}return best}
function path(a){if(!Array.isArray(a)||a.length!==size||a.some(r=>!Array.isArray(r)||r.length!==size))throw RangeError("matrix");let d="";for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(a[y][x])d+="M"+(x+4)+" "+(y+4)+"h1v1h-1z";return d}
function makeUrl(href,id){try{if(!/^P1-[DAS]\d{2}(?:-[1-4])?$/.test(id))return null;const u=new URL("./paper.html",href);if(!["http:","https:"].includes(u.protocol)||u.username||u.password)return null;u.searchParams.set("id",id);const s=u.href;return s.length<=maxBytes&&/^[\x21-\x7e]+$/.test(s)?s:null}catch{return null}}
return {size,maxBytes,encode,path,makeUrl};
});
