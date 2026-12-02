const{readdirSync:R,readFileSync:F,mkdirSync:K,writeFileSync:W}=require("fs");
const V=["#VALUE!"],B=["#DIV/0!"],N=["#NUM!"],A=["#N/A"],G=["#REF!"],H=["#NAME?"];
const D=-22091616e5;
let C,S,VS,T,P,m;
const I=v=>Array.isArray(v),E=e=>{throw e},ty=v=>typeof v;
const tn=v=>ty(v)=="number"?v:ty(v)=="boolean"?+v:v===null?0:(m=v.trim().match(/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/)||0,m?+m[1]/(m[4]?100:1):V);
const tt=v=>ty(v)=="string"?v:v===null?"":ty(v)=="boolean"?v?"TRUE":"FALSE":+v.toPrecision(15)+"";
const tb=v=>ty(v)=="boolean"?v:ty(v)=="number"?v!==0:v===null?false:({true:true,false:false}[v.toLowerCase()])??V;
const te=v=>{v=tn(v);if(I(v))E(v);return v};
const ti=v=>Math.trunc(te(v));
const zb=(v,t)=>v===null?({number:0,string:""}[ty(t)]??false):v;
const cp=(a,b)=>{a=zb(a,b);b=zb(b,a);let x="nsb".indexOf(ty(a)[0]),y="nsb".indexOf(ty(b)[0]);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
function tk(s){let t=[];for(let m of s.matchAll(/("(""|[^"])*")|\$?([A-Za-z])\$?(\d+)|([A-Za-z]+)|(\d+(?:\.\d+)?)|(<=|>=|<>|\S)/g)){if(m[1])t.push([1,m[1].slice(1,-1).replace(/""/g,'"')]);else if(m[3])t.push([2,m[3].charCodeAt(0)-64,+m[4]]);else if(m[5])t.push([3,m[5].toUpperCase()]);else if(m[6])t.push([0,+m[6]]);else t.push([4,m[7]])}return t}
function po(o){let t=T[P];return t&&t[0]==4&&t[1]==o}
function ex2(p){let n=pu(),t;while((t=T[P])&&t[0]==4){let q=t[1].length>1?1:+"111233445"["=<>&+-*/^".indexOf(t[1])];if(!q||q<p)break;P++;let l=n,r=ex2(q+1),o=t[1];n=()=>bo(o,l(),r())}return n}
function pu(){if(po("-")||po("+")){let o=T[P++][1],x=pu();return o=="+"?x:()=>-te(x())}let n=pr();while(po("%")){P++;let x=n;n=()=>te(x())/100}return n}
function pr(){let t=T[P++];
if(t[0]<2)return()=>t[1]
if(t[0]==2){if(po(":")){P++;let u=T[P++];let a=t[1],b=u[1],c=t[2],d=u[2];if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];let g=()=>E(V);g.c=[a,c,b,d];return g}
let k=t[1]+","+t[2];let g=()=>cv(k);g.c=[t[1],t[2],t[1],t[2]];return g}
if(t[0]==3){let w=t[1];if(w=="TRUE"||w=="FALSE")return()=>w=="TRUE";
if(po("(")){P++;let a=[];if(!po(")"))do{a.push(ex2(0))}while(po(",")&&++P);P++;return()=>fn(w,a)}return()=>E(H)}
let n=ex2(0);P++;return n}
function gb(x){let c=x.c;if(!c)E(V);return[c[3]-c[1]+1,c[2]-c[0]+1,c[0],c[1]]}
function cv(k){let c=C[k];if(!c)return null;if(!c.f)return c.v;if(k in S)return S[k];if(VS[k])E(["#CIRC!"]);VS[k]=1;try{return S[k]=c.f()}finally{delete VS[k]}}
function gv(k){try{return cv(k)}catch(e){return null}}
function it(a,f){for(let x of a){let c=x.c;if(c)for(let r=c[1];r<=c[3];r++)for(let q=c[0];q<=c[2];q++)f(q+","+r,1);else f(x,0)}}
function bo(o,l,r){if(o=="&")return tt(l)+tt(r);
if("=<>".includes(o[0])){let c=cp(l,r);return o[1]?o=="<>"?!!c:o=="<="?c<=0:c>=0:o=="="? !c:o=="<"?c<0:c>0}
let a=te(l),b=te(r);
if(o=="/"||o=="^"){if(o=="/"?b==0:a==0&&b<0)E(B);if(a==0&&b==0)E(N);let x=o=="/"?a/b:a**b;if(!isFinite(x))E(N);return x}
let x=o=="+"?a+b:o=="-"?a-b:a*b;if(!isFinite(x))E(N);return x}
function ag(a,m){let s=0,q=0,lo=1/0,hi=-1/0;let ad=v=>{s+=v;q++;if(v<lo)lo=v;if(v>hi)hi=v};it(a,(k,r)=>{let v=r?cv(k):k();if(!r||ty(v)=="number")ad(te(v))});if(m==1&&!q)E(B);if(m<2&&!isFinite(s))E(N);return[s,s/q,q?lo:0,q?hi:0][m]}
function ct(a){let q=0;it(a,(k,r)=>{if(r){if(ty(gv(k))=="number")q++}else{let v;try{v=k()}catch{v=0/0}if(!I(tn(v))&&v!==null&&v===v)q++}});return q}
function lk(v,a,b,c,d,n,t){let p=-1;for(let i=0;i<n;i++){let x=gv((a+i*c)+","+(b+i*d));if(ty(x)!=ty(v))continue;let y=cp(x,v);if(t==0){if(y==0)return i+1}else{if(y*t>0)break;p=i}}return p+1}
function fn(w,a){let ac=(l,h)=>{if(a.length<l||a.length>h)E(V)};
let z="SUM,AVERAGE,MIN,MAX,COUNT".split(",").indexOf(w);if(z>=0){if(!a.length)E(V);return z==4?ct(a):ag(a,z)}
if(w=="IF"){ac(2,3);let c=tb(a[0]());if(I(c))E(c);return c?a[1]():a[2]?a[2]():false}
if(w=="VLOOKUP"){ac(3,4);let v=a[0]();if(v===null)E(A);let[r,w,x0,y0]=gb(a[1]);let col=ti(a[2]());let ap=a[3]?tb(a[3]()):true;if(I(ap))E(ap);if(col<1)E(V);if(col>w)E(G);let p=lk(v,x0,y0,0,1,r,ap?1:0);if(!p)E(A);return cv((x0+col-1)+","+(y0+p-1))}
if(w=="INDEX"){ac(2,3);let[r,w,x0,y0]=gb(a[0]);let q=ti(a[1]()),row=q,col=1;if(a[2])col=ti(a[2]());else if(r==1&&w>1){row=1;col=q}if(row<1||col<1)E(V);if(row>r||col>w)E(G);return cv((x0+col-1)+","+(y0+row-1))}
if(w=="MATCH"){ac(2,3);let v=a[0]();if(v===null)E(A);let[r,w,x0,y0]=gb(a[1]);let t=a[2]?Math.sign(ti(a[2]())):1;if(r>1&&w>1)E(A);let p=lk(v,x0,y0,+(w>1),+(r>1),Math.max(r,w),t);if(!p)E(A);return p}
if(w=="CONCAT"){if(!a.length)E(V);let o="";it(a,(k,r)=>o+=tt(r?cv(k):k()));return o}
if(w=="LEFT"||w=="RIGHT"){ac(1,2);let t=tt(a[0]());let q=1;if(a[1])q=ti(a[1]());if(q<0)E(V);return w=="LEFT"?t.slice(0,q):t.slice(-q||t.length)}
if(w=="LEN"){ac(1,1);return tt(a[0]()).length}
if(w=="DATE"){ac(3,3);let[y,m2,d]=a.map(x=>ti(x()));if(y<1900||y>9999)E(N);let s=(Date.UTC(y,m2-1,d)-D)/864e5;if(!(s>=61&&s<=2958465))E(N);return s}
if(w=="YEAR"||w=="MONTH"||w=="DAY"){ac(1,1);let s=Math.floor(te(a[0]()));if(!(s>=61&&s<=2958465))E(N);let d=new Date(D+s*864e5);return w=="YEAR"?d.getUTCFullYear():w=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
E(H)}
for(let id of R("/input")){let x=F("/input/"+id+"/workbook.txt","utf8");
C={};S={};VS={};let o=[];
for(let ln of x.split("\n")){if(!ln)continue;let[f,w]=ln.split("\t");
let c=f.charCodeAt(0)-64,r=+f.slice(1),k=c+","+r;
if(w[0]=="="){T=tk(w.slice(1));P=0;let g=ex2(0);C[k]={f:g};o.push([k,f])}
else C[k]={v:w[0]=="'"?w.slice(1):({TRUE:true,FALSE:false}[w]??(/^-?\d+(\.\d+)?$/.test(w)?+w:w))}}
let u=[];
for(let[k,f]of o){let v;try{v=cv(k)}catch(e){v=e}
u.push(f+"\t"+(v===null?"0":I(v)?v[0]:ty(v)=="number"?v:ty(v)=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v))+"\n")}
K("/output/"+id,{recursive:true});W("/output/"+id+"/values.txt",u.join(""))}
