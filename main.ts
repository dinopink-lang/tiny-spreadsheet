const{readdirSync:R,readFileSync:F,mkdirSync:K,writeFileSync:W}=require("fs");
const V=["#VALUE!"],B=["#DIV/0!"],N=["#NUM!"],A=["#N/A"],G=["#REF!"],H=["#NAME?"];
const D=Date.UTC(1899,11,30),Q={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
let C,S,J,T,P,m,RF;
const I=v=>Array.isArray(v),E=e=>{throw e},ty=v=>typeof v;
const tn=v=>ty(v)=="number"?v:ty(v)=="boolean"?+v:v===null?0:(m=v.trim().match(/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%)?$/)||0,m?+m[1]/(m[4]?100:1):V);
const tt=v=>ty(v)=="string"?v:v===null?"":ty(v)=="boolean"?v?"TRUE":"FALSE":+v.toPrecision(15)+"";
const tb=v=>ty(v)=="boolean"?v:ty(v)=="number"?v!==0:v===null?false:({true:true,false:false}[v.toLowerCase()])??V;
const te=v=>{v=tn(v);if(I(v))E(v);return v};
const ti=v=>Math.trunc(te(v));
const zb=(v,t)=>v===null?(ty(t)=="number"?0:ty(t)=="string"?"":false):v;
const cp=(a,b)=>{a=zb(a,b);b=zb(b,a);let x="nsb".indexOf(ty(a)[0]),y="nsb".indexOf(ty(b)[0]);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
function tk(s){let t=[];
for(let m of s.matchAll(/("(""|[^"])*")|\$?([A-Za-z])(\$?)(\d+)|([A-Za-z]+)|(\d+(?:\.\d*)?|\.\d+)|(<=|>=|<>|\S)/g)){if(m[1])t.push(["s",m[1].slice(1,-1).replace(/""/g,'"')]);else if(m[3])t.push(["r",m[3].charCodeAt(0)-64,+m[5]]);else if(m[6])t.push(["i",m[6].toUpperCase()]);else if(m[7])t.push(["n",+m[7]]);else t.push(["o",m[8]])}return t}
function po(o){let t=T[P];return t&&t[0]=="o"&&t[1]==o}
function ex2(p){let n=pu();for(;;){let t=T[P];if(!t||t[0]!="o")break;let q=Q[t[1]];if(!q||q<p)break;P++;let l=n,r=ex2(q+1);n=()=>bo(t[1],l(),r())}return n}
function pu(){if(po("-")||po("+")){let o=T[P++][1],x=pu();return o=="+"?x:()=>-te(x())}let n=pr();while(po("%")){P++;let x=n;n=()=>te(x())/100}return n}
function pr(){let t=T[P++];
if(t[0]=="n"||t[0]=="s")return()=>t[1]
if(t[0]=="r"){if(po(":")){P++;let u=T[P++];let cs=[],a=Math.min(t[1],u[1]),b=Math.max(t[1],u[1]),c=Math.min(t[2],u[2]),d=Math.max(t[2],u[2]);for(let r=c;r<=d;r++)for(let q=a;q<=b;q++){cs.push([q,r]);RF.push(q+","+r)}let g=()=>E(V);g.c=cs;return g}
let k=t[1]+","+t[2];RF.push(k);let g=()=>cv(k);g.c=[[t[1],t[2]]];return g}
if(t[0]=="i"){let w=t[1];if(w=="TRUE"||w=="FALSE")return()=>w=="TRUE";
if(po("(")){P++;let a=[];if(!po(")"))for(;;){a.push(ex2(0));if(!po(","))break;P++}P++;return()=>fn(w,a)}return()=>E(H)}
let n=ex2(0);P++;return n}
function gb(x){let cs=x.c;if(!cs)return[0];let a=cs[0],b=cs[cs.length-1];return[b[1]-a[1]+1,b[0]-a[0]+1,a[0],a[1]]}
function cv(k){let c=C[k];if(!c)return null;if(!c.f)return c.v;if(J[k])E(["#CIRC!"]);if(k in S)return S[k];let v=c.f();S[k]=v;return v}
function gv(k){try{return cv(k)}catch(e){return null}}
function bo(o,l,r){if(o=="&")return tt(l)+tt(r);
if(o=="="||"><=".includes(o[0])){let c=cp(l,r);return o[1]?o=="<>"?c!=0:o=="<="?c<=0:c>=0:o=="="?c==0:o=="<"?c<0:c>0}
let a=te(l),b=te(r);
if(o=="/"||o=="^"){if(o=="/"&&b==0||a==0&&b<0)E(B);if(a==0&&b==0)E(N);let x=o=="/"?a/b:Math.pow(a,b);if(!isFinite(x))E(N);return x}
let x=o=="+"?a+b:o=="-"?a-b:a*b;if(!isFinite(x))E(N);return x}
function ag(a,m){let s=0,q=0,lo=1/0,hi=-1/0;let ad=v=>{s+=v;q++;if(v<lo)lo=v;if(v>hi)hi=v};
for(let x of a){let cs=x.c;if(cs)for(let[c,r]of cs){let v=cv(c+","+r);if(ty(v)=="number")ad(v)}else ad(te(x()))}
if(m==1&&!q)E(B);if(m<2&&!isFinite(s))E(N);return m==0?s:m==1?s/q:m==2?(q?lo:0):(q?hi:0)}
function ct(a){let q=0;for(let x of a){let cs=x.c;
if(cs)for(let[c,r]of cs){if(ty(gv(c+","+r))=="number")q++}
else{let v;try{v=x()}catch(e){continue}if(v===+v||ty(v)=="boolean")q++;else if(ty(v)=="string"&&!I(tn(v)))q++}}return q}
function lk(v,a,b,c,d,n,t){let p=-1;for(let i=0;i<n;i++){let x=gv((a+i*c)+","+(b+i*d));
if(x===null||ty(x)!=ty(v))continue;let y=cp(x,v);
if(t==0){if(y==0)return i+1}else if(t==1){if(y>0)break;p=i}else{if(y<0)break;p=i}}return p+1}
function fn(w,a){let ac=(l,h)=>{if(a.length<l||a.length>h)E(V)};
let z={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4}[w];if(z!==undefined){if(!a.length)E(V);return z==4?ct(a):ag(a,z)}
if(w=="IF"){ac(2,3);let c=tb(a[0]());if(I(c))E(c);return c?a[1]():a.length>2?a[2]():false}
if(w=="VLOOKUP"){ac(3,4);let v=a[0]();if(v===null)E(A);
let[r,w,x0,y0]=gb(a[1]);if(!r)E(V);let col=ti(a[2]());let ap=a.length>3?tb(a[3]()):true;if(I(ap))E(ap);
if(col<1)E(V);if(col>w)E(G);let p=lk(v,x0,y0,0,1,r,ap?1:0);if(!p)E(A);return cv((x0+col-1)+","+(y0+p-1))}
if(w=="INDEX"){ac(2,3);let[r,w,x0,y0]=gb(a[0]);if(!r)E(V);let row,col,q=ti(a[1]());
if(a.length==2){row=r==1&&w>1?1:q;col=r==1&&w>1?q:1}else{row=q;col=ti(a[2]())}
if(row<1||col<1)E(V);if(row>r||col>w)E(G);return cv((x0+col-1)+","+(y0+row-1))}
if(w=="MATCH"){ac(2,3);let v=a[0]();if(v===null)E(A);
let[r,w,x0,y0]=gb(a[1]);if(!r)E(V);let t=1;
if(a.length>2)t=Math.sign(ti(a[2]()));
if(r>1&&w>1)E(A);let p=lk(v,x0,y0,w>1?1:0,r>1?1:0,Math.max(r,w),t);if(!p)E(A);return p}
if(w=="CONCAT"){if(!a.length)E(V);let o="";for(let x of a){let cs=x.c;
if(cs)for(let[c,r]of cs)o+=tt(cv(c+","+r));else o+=tt(x())}return o}
if(w=="LEFT"||w=="RIGHT"){ac(1,2);let t=tt(a[0]());let q=1;
if(a.length>1)q=ti(a[1]());if(q<0)E(V);
return w=="LEFT"?t.slice(0,q):t.slice(Math.max(0,t.length-q))}
if(w=="LEN"){ac(1,1);return tt(a[0]()).length}
if(w=="DATE"){ac(3,3);let y=ti(a[0]()),m2=ti(a[1]()),d=ti(a[2]());
if(y<1900||y>9999)E(N);let s=(Date.UTC(y,m2-1,d)-D)/864e5;if(!(s>=61&&s<=2958465))E(N);return s}
if(w=="YEAR"||w=="MONTH"||w=="DAY"){ac(1,1);let s=Math.floor(te(a[0]()));
if(!(s>=61&&s<=2958465))E(N);let d=new Date(D+s*864e5);
return w=="YEAR"?d.getUTCFullYear():w=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
E(H)}
for(let id of R("/input")){let x=F("/input/"+id+"/workbook.txt","utf8");
C={};S={};J={};let o=[];
for(let ln of x.split("\n")){if(!ln)continue;let[f,w]=ln.split("\t");
let c=f.charCodeAt(0)-64,r=+f.slice(1),k=c+","+r;
if(w[0]=="="){RF=[];T=tk(w.slice(1));P=0;let g=ex2(0);C[k]={f:g,rf:RF};o.push([k,f])}
else C[k]={v:w[0]=="'"?w.slice(1):w=="TRUE"?true:w=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(w)?+w:w}}
for(let[k]of o){let e={};let d=y=>{if(y==k)return 1;if(e[y])return 0;e[y]=1;
for(let z of(C[y]&&C[y].rf||[]))if(d(z))return 1;return 0};
for(let y of(C[k]&&C[k].rf||[]))if(d(y))J[k]=1;}
let u=[];
for(let[k,f]of o){let v;try{v=cv(k)}catch(e){v=e}
u.push(f+"\t"+(v===null?"0":I(v)?v[0]:ty(v)=="number"?""+v:ty(v)=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v))+"\n")}
K("/output/"+id,{recursive:true});W("/output/"+id+"/values.txt",u.join(""))}
