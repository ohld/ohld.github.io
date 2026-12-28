(()=>{
const photo=document.querySelector('.photo'),cv=photo.querySelector('canvas'),ctx=cv.getContext('2d');
const STRIP=photo.classList.contains('strip'),AGENT=photo.classList.contains('agent'); // agent: /mcp/, a robot sits in the circled seat, no logo wall
let N=1500;const QS=window.QS||[];
const PAL=[[2,6,15],[10,35,80],[29,87,184],[88,168,245],[217,241,255]];
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const LOGO=["1111 1001 1000 1110","1001 1001 1000 1001","1001 1111 1000 1001","1001 1001 1000 1001","1111 1001 1111 1110"];
const you=photo.querySelector('.you'),mark=you.querySelector('svg'),ring=mark.querySelector('.ring'),arrow=mark.querySelector('.arrow');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stamp=photo.querySelector('.br');if(stamp&&!stamp.textContent){const d=new Date(),p2=n=>String(n).padStart(2,'0');stamp.textContent=p2(d.getDate())+' '+p2(d.getMonth()+1)+" '"+p2(d.getFullYear()%100)}
let seed=7;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;
const GY=STRIP?.5:AGENT?.62:.7;let W,H,PX,g,img,people,gap,wallH,cell;
// rows grow from the back wall to the front; k = front-row head size
function rows(n,k){const r=[];let y=wallH;for(let i=0;i<n;i++){const t=n>1?i/(n-1):1,s=k*(.11+.89*Math.pow(t,2.1));y+=s*.8;r.push({s,y,c:Math.floor(W/(s*1.34))+1})}return r}
const total=r=>r.reduce((a,x)=>a+x.c,0);
function layout(){
 let best=null;
 for(let n=STRIP?3:8;n<=80;n++){let lo=2,hi=W/2;for(let i=0;i<30;i++){const k=(lo+hi)/2;total(rows(n,k))>N?lo=k:hi=k}
  const r=rows(n,hi),last=r[n-1],err=Math.abs(last.y-(H-last.s*.5));if(!best||err<best.err)best={r,err}}
 const r=best.r;r[0].c+=N-total(r);
 seed=7;people=[];
 r.forEach((row,i)=>{const sp=W/(row.c-(i?1:0));for(let j=0;j<row.c;j++)people.push({
  x:(j+(i?0:.5)+(i&&i%2?.25:0))*sp+(rnd()-.5)*sp*.25,y:row.y+(rnd()-.5)*row.s*.18,s:row.s*(.9+rnd()*.2),
  t:i/(r.length-1),skin:.74+rnd()*.26,hair:rnd()<.13?.6+rnd()*.3:.03+rnd()*.3,cloth:.1+rnd()*.42,long:rnd()<.3,bob:0})});
 let gr=r[0];for(const q of r)if(Math.abs(q.y-H*GY)<Math.abs(gr.y-H*GY))gr=q;const gx=W*(STRIP?.78:AGENT?.72:.6);gap=null;
 for(const p of people)if(Math.abs(p.y-gr.y)<gr.s*.3&&(!gap||Math.abs(p.x-gx)<Math.abs(gap.x-gx)))gap=p;
}
function ell(cx,cy,rx,ry,v){const y0=Math.max(0,Math.ceil(cy-ry)),y1=Math.min(H-1,Math.floor(cy+ry));
 for(let y=y0;y<=y1;y++){const q=(y-cy)/ry,hw=rx*Math.sqrt(1-q*q),x0=Math.max(0,Math.round(cx-hw)),x1=Math.min(W-1,Math.round(cx+hw));
  for(let x=x0,o=y*W+x0;x<=x1;x++,o++)g[o]=v}}
function box(x0,y0,x1,y1,v){for(let y=Math.max(0,Math.round(y0));y<Math.min(H,y1);y++)for(let x=Math.max(0,Math.round(x0));x<Math.min(W,x1);x++)g[y*W+x]=v}
function robot(){const s=gap.s*1.2,x=gap.x,y=gap.y,b=(n,v)=>box(x-n[0]*s,y+n[1]*s,x+n[0]*s,y+n[2]*s,v);
 b([.86,.62,2.4],0);b([.76,.72,2.4],.6);b([.76,-.62,.66],0);b([.07,-1,-.5],.8);b([.15,-1.14,-.88],1);b([.66,-.52,.56],1);b([.5,-.3,.34],0);
 if(still||Date.now()%3600>180)for(const e of[-1,1])box(x+e*.24*s-.1*s,y-.14*s,x+e*.24*s+.1*s,y+.18*s,1)}
function draw(){
 for(let y=0,o=0;y<H;y++)for(let x=0;x<W;x++,o++)g[o]=AGENT?0:.1+.16*(1-Math.abs(x/W-.5)*1.6)*(y<wallH?1:.4);
 if(!STRIP&&!AGENT){const lw=19*cell,lx=Math.round((W-lw)/2),ly=Math.round((wallH-5*cell)*.52);
 for(let pass=0;pass<2;pass++)LOGO.forEach((row,ry)=>[...row].forEach((ch,rx)=>{if(ch!=='1')return;
  const o=pass?0:Math.max(1,cell>>2);for(let y=0;y<cell;y++)for(let x=0;x<cell;x++){
   const X=lx+rx*cell+x+o,Y=ly+ry*cell+y+o;if(X<W&&Y<H)g[Y*W+X]=pass?(y===cell-1||x===cell-1?.62:.97):0}}))}
 for(const p of people){const s=p.s,y=p.y-p.bob,L=.3+.7*p.t,x=p.x;if(p===gap)continue;
  ell(x,y+s*1.25,s*1.12,s*.86,0);ell(x,y+s*1.3,s*1.02,s*.76,p.cloth*L);ell(x,y,s*.6,s*.68,0);
  if(p.long)ell(x,y+s*.2,s*.6,s*.7,p.hair*L);
  ell(x,y,s*.5,s*.58,p.skin*L);ell(x,y-s*.24,s*.54,s*.38,p.hair*L);ell(x,y+s*.14,s*.4,s*.4,p.skin*L)}
 if(AGENT)robot();else{const s=gap.s*1.12,x=gap.x,y=gap.y;ell(x,y+s*1.3,s*1.08,s*.8,-.2);ell(x,y,s*.56,s*.64,-.2)}
 const px=img.data;
 for(let y=0,o=0;y<H;y++)for(let x=0;x<W;x++,o++){
  const v=Math.min(.999,Math.max(0,g[o]+(Math.random()-.5)*.05))*4,i=Math.min(4,(v|0)+((v%1)>(BAYER[(y&3)*4+(x&3)]+.5)/16?1:0)),c=PAL[i];
  px[o*4]=c[0];px[o*4+1]=c[1];px[o*4+2]=c[2];px[o*4+3]=255}
 ctx.putImageData(img,0,0);
}
function placeMark(){
 const r=STRIP?Math.min(gap.s*PX*2,photo.clientHeight*.24):gap.s*PX*1.9,cx=gap.x*PX,cy=(gap.y+gap.s*.45)*PX;
 you.style.cssText='left:'+(cx-r*1.3)+'px;top:'+(cy-r*1.3)+'px;width:'+r*2.6+'px;height:'+r*2.6+'px';
 mark.style.left=-(cx-r*1.3)+'px';mark.style.top=-(cy-r*1.3)+'px';
 let dd='';for(let i=0;i<=44;i++){const a=-2.2+i/40*6.283,w=1+.07*Math.sin(a*2+1)+i*.0035;dd+=(i?'L':'M')+(cx+Math.cos(a)*r*w).toFixed(1)+' '+(cy+Math.sin(a)*r*.92*w).toFixed(1)}
 ring.setAttribute('d',dd);ring.setAttribute('stroke-width',Math.max(STRIP?3:4,r*.17));
 const u=r*.42,tx=cx-r*.95,ty=cy-r*.95,pts=[[0,0],[-.3,-2.5],[-1.0,-1.75],[-2.9,-3.7],[-3.9,-2.75],[-1.85,-.95],[-2.6,-.25]];
 arrow&&arrow.setAttribute('d','M'+pts.map(q=>(tx+q[0]*u).toFixed(1)+' '+(ty+q[1]*u).toFixed(1)).join('L')+'Z');
}
function size(){
 const w=photo.clientWidth,h=photo.clientHeight;if(!w||!h)return;
 PX=w<760?2:3;W=Math.ceil(w/PX);H=Math.ceil(h/PX);cv.width=W;cv.height=H;
 g=new Float32Array(W*H);img=ctx.createImageData(W,H);
 cell=Math.max(3,Math.floor(Math.min(W*.6/19,H*.2/5)));wallH=STRIP?Math.round(H*.12):AGENT?Math.round(H*.1):Math.round(cell*5+Math.max(26,H*.1));
 if(AGENT)N=Math.round(W*H/52);if(STRIP)N=Math.max(200,Math.round(W*H/38));layout();draw();placeMark();
}
// a bubble must not cover the robot: the speaker sits well to the side or well above
const clear=q=>{const tip=(q.y-q.s*.8)*PX-4;return Math.abs(q.x-gap.x)*PX>330||(tip>64&&tip<you.offsetTop)};
let bubbles=[],held=0,qi=0,side=0;
function drop(b){b.remove();b.p.bob=0;bubbles=bubbles.filter(x=>x!==b)}
function say(p,hold){
 if(!QS.length)return;if(hold)bubbles.slice().forEach(drop);else if(bubbles.length>1)drop(bubbles[0]);p.bob=Math.max(1,p.s*.18);
 const q=QS[p.q??(p.q=qi++%QS.length)];
 const b=document.createElement(q[1]?'a':'div');b.p=p;bubbles.push(b);b.className='say';b.innerHTML='<span></span>';
 if(q[1]){b.href=q[1];b.dataset.goal='question_open';b.dataset.slug=q[1].split('/').filter(Boolean).pop();b.insertAdjacentHTML('beforeend','<i aria-hidden="true">↗</i>')}b.firstChild.textContent=q[0];
 photo.appendChild(b);
 const bw=b.offsetWidth,bh=b.offsetHeight,hx=p.x*PX,hy=(p.y-p.s*.8)*PX-10;
 b.style.left=Math.min(photo.clientWidth-bw-8,Math.max(8,hx-bw/2))+'px';
 const below=!AGENT&&hy-bh<44;b.classList.toggle('dn',below);b.style.top=(below?(p.y+p.s*1.1)*PX+10:AGENT?Math.max(8,hy-bh):hy-bh)+'px';
 b.style.setProperty('--tx',Math.min(bw-14,Math.max(14,hx-parseFloat(b.style.left)))+'px');
 if(hold)held=Date.now();
 setTimeout(()=>{if(bubbles.includes(b)){drop(b);if(still)draw()}},hold?7000:4200);if(still)draw();
}
photo.addEventListener('pointerdown',e=>{
 if(e.target.closest('a,button,.say'))return;const r=photo.getBoundingClientRect(),x=(e.clientX-r.left)/PX,y=(e.clientY-r.top)/PX;
 let hit=null;for(const p of people)if(p!==gap&&Math.abs(x-p.x)<p.s*.9&&y>p.y-p.s*.8&&y<p.y+p.s*1.6)hit=p;
 if(hit)say(hit,1)});
// touch browsers resize the viewport (URL bar, in-app WebViews) while scrolling; pin the 100svh hero in px, re-pin only on width change
if(!STRIP&&!AGENT&&matchMedia('(pointer:coarse)').matches){const hero=photo.parentElement;let lw=0;
 const pin=()=>{if(innerWidth===lw)return;lw=innerWidth;hero.style.height='';hero.style.height=hero.offsetHeight+'px'};pin();addEventListener('resize',pin)}
new ResizeObserver(size).observe(photo);size();
if(!still){
 if(!STRIP&&!AGENT){const f=document.createElement('i');f.className='flash';photo.appendChild(f)}
 setInterval(()=>{if(!document.hidden)draw()},130);
 if(!STRIP)setInterval(()=>{if(document.hidden||Date.now()-held<4000||(AGENT&&bubbles.length))return;side^=1; // alternate halves so two bubbles don't overlap
 const c=people.filter(q=>q!==gap&&q.t>(AGENT?.1:.35)&&(q.x<W/2)===!!side&&(!AGENT||clear(q)));if(!c.length)return;say(c[Math.random()*c.length|0])},2000);
}
})();