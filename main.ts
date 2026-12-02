const{readdirSync:R,readFileSync:F,mkdirSync:K,writeFileSync:W}=require("fs");
const V=["#VALUE!"],B=["#DIV/0!"],N=["#NUM!"],A=["#N/A"],G=["#REF!"],H=["#NAME?"];
const D=-22091616e5;
let C,S,VS,U,Q,m;
const I=v=>Array.isArray(v),J=e=>{throw e},ty=v=>typeof v;
const tn=v=>ty(v)=="number"?v:ty(v)=="boolean"?+v:v===null?0:(m=v.match(/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)(%)?\s*$/i)||0,m?+m[1]/(m[4]?100:1):V);
const tt=v=>ty(v)=="string"?v:v===null?"":ty(v)=="boolean"?v?"TRUE":"FALSE":+v.toPrecision(15)+"";
const tb=v=>ty(v)=="boolean"?v:ty(v)=="number"?v!==0:v===null?false:({true:true,false:false}[v.toLowerCase()])??J(V);
const te=v=>{v=tn(v);if(I(v))J(v);return v};
const ti=v=>Math.trunc(te(v));
const zb=(v,t)=>v===null?({number:0,string:""}[ty(t)]??false):v;
const cp=(a,b)=>{a=zb(a,b);b=zb(b,a);let x="nsb".indexOf(ty(a)[0]),y="nsb".indexOf(ty(b)[0]);return x!=y?x-y:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))};
function tk(s){return[...s.matchAll(/"((""|[^"])*)"|\$?([a-z])\$?(\d+)|([a-z]+)|(\d+\.?\d*)|(<=|>=|<>|\S)/gi)].map(m=>m[0][0]=='"'?[1,m[1]]:m[3]?[2,m[3].charCodeAt()-64,+m[4]]:m[5]?[3,m[5].toUpperCase()]:m[6]?[0,+m[6]]:[4,m[7]])}
function po(o){let t=U[Q];return t&&t[0]==4&&t[1]==o}
function ex2(p){let n=pu(),t;while((t=U[Q])&&t[0]==4){let q=+"111233445"["=<>&+-*/^".indexOf(t[1][0])];if(!q||q<p)break;Q++;let l=n,r=ex2(q+1),o=t[1];n=()=>bo(o,l(),r())}return n}
function pu(){if(po("-")|po("+")){let o=U[Q++][1],x=pu();return o=="+"?x:()=>-te(x())}let n=pr();while(po("%")){Q++;let x=n;n=()=>te(x())/100}return n}
function pr(){let t=U[Q++];
if(t[0]<2)return()=>t[1]
if(t[0]==2){if(po(":")){Q++;let u=U[Q++],g=()=>J(V),a=t[1],b=u[1],c=t[2],d=u[2];if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];g.c=[a,c,b,d];return g}
let k=t[1]<<6|t[2],g=()=>cv(k);g.c=[t[1],t[2],t[1],t[2]];return g}
if(t[0]==3){let w=t[1];if(w=="TRUE"|w=="FALSE")return()=>w=="TRUE";
if(po("(")){Q++;let a=[];if(!po(")"))do{a.push(ex2(0))}while(po(",")&&++Q);Q++;return()=>fn(w,a)}return()=>J(H)}
let n=ex2(0);Q++;return n}
function gb(x){if(!x.c)J(V);let[a,b,c,d]=x.c;return[d-b+1,c-a+1,a,b]}
function cv(k){let c=C[k];if(!c||!c.f)return c?c.v:null;if(k in S)return S[k];if(VS[k])J(["#CIRC!"]);VS[k]=1;try{return S[k]=c.f()}finally{VS[k]=0}}
function gv(k){try{return cv(k)}catch{return null}}
function it(a,f){a.forEach(x=>{let c=x.c;if(c)for(let r=c[1];r<=c[3];r++)for(let q=c[0];q<=c[2];q++)f(q<<6|r,1);else f(x,0)})}
function bo(o,l,r){if(o=="&")return tt(l)+tt(r);
if("=<>".includes(o[0])){let c=cp(l,r);return o[1]?o=="<>"?!!c:o=="<="?c<=0:c>=0:o=="="?!c:o=="<"?c<0:c>0}
let a=te(l),b=te(r),x=o=="+"?a+b:o=="-"?a-b:o=="*"?a*b:o=="/"?a/b:a**b;
if(o=="/"?b==0:o=="^"&a==0&b<0)J(B);if(o=="^"&a==0&b==0)J(N);if(!isFinite(x))J(N);return x}
function ag(a,m){let s=0,q=0,lo=1/0,hi=-1/0;it(a,(k,r)=>{let v=r?cv(k):k();if(!r|ty(v)=="number"){v=te(v);s+=v;q++;if(v<lo)lo=v;if(v>hi)hi=v}});if(m==1&!q)J(B);if(m<2&!isFinite(s))J(N);return[s,s/q,q?lo:0,q?hi:0][m]}
function ct(a){let q=0;it(a,(k,r)=>{if(r){if(ty(gv(k))=="number")q++}else{let v;try{v=k()}catch{v=0/0}if(!I(tn(v))&v!=null&v==v)q++}});return q}
function lk(v,a,b,c,d,n,t){if(v===null)J(A);let p=-1;for(let i=0;i<n;i++){let x=gv(a+i*c<<6|b+i*d);if(ty(x)!=ty(v))continue;let y=cp(x,v);if(t){if(y*t>0)break;p=i}else if(!y)return i+1}return p+1}
function fn(w,j){let ac=(l,h)=>{if(j.length<l|j.length>h)J(V)};
let z="SUM,AVERAGE,MIN,MAX,COUNT".split(",").indexOf(w);if(z>=0){ac(1,99);return z==4?ct(j):ag(j,z)}
if(w=="IF"){ac(2,3);return tb(j[0]())?j[1]():j[2]?j[2]():false}
if(w=="VLOOKUP"){ac(3,4);let v=j[0]();let[r,w,x0,y0]=gb(j[1]);let col=ti(j[2]());if(col<1)J(V);if(col>w)J(G);let p=lk(v,x0,y0,0,1,r,+(j[3]?tb(j[3]()):1));if(!p)J(A);return cv(x0+col-1<<6|y0+p-1)}
if(w=="INDEX"){ac(2,3);let[r,w,x0,y0]=gb(j[0]);let row=ti(j[1]()),col=1;if(j[2])col=ti(j[2]());else if(r==1&w>1){col=row;row=1}if(row<1|col<1)J(V);if(row>r|col>w)J(G);return cv(x0+col-1<<6|y0+row-1)}
if(w=="MATCH"){ac(2,3);let v=j[0]();let[r,w,x0,y0]=gb(j[1]);let t=j[2]?Math.sign(ti(j[2]())):1;if(r>1&w>1)J(A);let p=lk(v,x0,y0,+(w>1),+(r>1),Math.max(r,w),t);if(!p)J(A);return p}
if(w=="CONCAT"){ac(1,99);let o="";it(j,(k,r)=>o+=tt(r?cv(k):k()));return o}
if(w=="LEFT"|w=="RIGHT"){ac(1,2);let t=tt(j[0]()),q=j[1]?ti(j[1]()):1;if(q<0)J(V);return w=="LEFT"?t.slice(0,q):t.slice(-q||9e9)}
if(w=="LEN"){ac(1,1);return tt(j[0]()).length}
if(w=="DATE"){ac(3,3);let[y,m2,d]=j.map(x=>ti(x()));if(y<1900|y>9999)J(N);let s=(Date.UTC(y,m2-1,d)-D)/864e5;if(s<61|s>2958465)J(N);return s}
if(w=="YEAR"|w=="MONTH"|w=="DAY"){ac(1,1);let s=te(j[0]());if(s<61|s>=2958466)J(N);s|=0;let d=new Date(D+s*864e5);return w=="YEAR"?d.getUTCFullYear():w=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
J(H)}
for(let i of R("/input")){let x=F("/input/"+i+"/workbook.txt","utf8");
C={};S={};VS={};let o=[];
for(let m of x.matchAll(/([A-Z]\d+)\t(.*)/g)){let f=m[1],w=m[2];
let c=f.charCodeAt()-64,k=c<<6|f.slice(1);
if(w[0]=="="){U=tk(w.slice(1));Q=0;C[k]={f:ex2(0)};o.push([k,f])}
else C[k]={v:w[0]=="'"?w.slice(1):({TRUE:true,FALSE:false}[w]??(/^-?\d+\.?\d*$/.test(w)?+w:w))}}
let u="";
for(let[k,f]of o){let v;try{v=cv(k)}catch(e){v=e}
u+=f+"\t"+(v==null?"0":I(v)?v[0]:ty(v)=="number"?v:ty(v)=="boolean"?v?"TRUE":"FALSE":"\""+v+"\"")+"\n"}
let d="/output/"+i;K(d,{recursive:true});W(d+"/values.txt",u)}
