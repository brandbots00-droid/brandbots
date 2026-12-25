// Turma BrandBots: corpos peludos renderizados no Blender; olhar, pálpebra e movimento calculados aqui, quadro a quadro.
export const NAMES=['Rolando','Ponta','Quadra','Astro','Hexa','Fatia','Pipa'];
export const DUR=[2,1.9,2,2.8,2.6,2.4,2.2];
const TAU=Math.PI*2,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),ez=x=>x*x*(3-2*x),bell=(p,a=.18,b=.82)=>ez(cl(p/a,0,1))*ez(cl((1-p)/(1-b),0,1)),R=Math.random;
const BASE=.945,ALT=[.82,.785,.75,.89,.775,.65,.89];
const OLHO=/*OLHO*/[{0:[[0.395,0.455,0.099],[0.605,0.455,0.099]],1:[[0.395,0.455,0.099],[0.605,0.455,0.099]],2:[[0.395,0.455,0.099],[0.605,0.455,0.099]],3:[[0.395,0.455,0.099],[0.605,0.455,0.099]],x:[[0.395,0.455,0.099],[0.605,0.455,0.099]]},{0:[[0.41,0.603,0.085],[0.59,0.603,0.085]],1:[[0.41,0.603,0.085],[0.59,0.603,0.085]],2:[[0.41,0.603,0.085],[0.59,0.603,0.085]],3:[[0.41,0.603,0.085],[0.59,0.603,0.085]],x:[[0.41,0.603,0.085],[0.59,0.603,0.085]]},{0:[[0.405,0.496,0.089],[0.595,0.496,0.089]],1:[[0.405,0.496,0.089],[0.595,0.496,0.089]],2:[[0.405,0.496,0.089],[0.595,0.496,0.089]],3:[[0.405,0.496,0.089],[0.595,0.496,0.089]],x:[[0.405,0.496,0.089],[0.595,0.496,0.089]]},{0:[[0.416,0.477,0.079],[0.584,0.477,0.079]],1:[[0.416,0.477,0.079],[0.584,0.477,0.079]],2:[[0.416,0.477,0.079],[0.584,0.477,0.079]],3:[[0.416,0.477,0.079],[0.584,0.477,0.079]],x:[[0.416,0.477,0.079],[0.584,0.477,0.079]]},{0:[[0.406,0.465,0.089],[0.594,0.465,0.089]],1:[[0.406,0.465,0.089],[0.594,0.465,0.089]],2:[[0.406,0.465,0.089],[0.594,0.465,0.089]],3:[[0.406,0.465,0.089],[0.594,0.465,0.089]],x:[[0.406,0.465,0.089],[0.594,0.465,0.089]]},{0:[[0.407,0.6,0.088],[0.593,0.6,0.088]],1:[[0.407,0.6,0.088],[0.593,0.6,0.088]],2:[[0.407,0.6,0.088],[0.593,0.6,0.088]],3:[[0.407,0.6,0.088],[0.593,0.6,0.088]],x:[[0.407,0.6,0.088],[0.593,0.6,0.088]]},{0:[[0.41,0.447,0.085],[0.59,0.447,0.085]],1:[[0.41,0.447,0.085],[0.59,0.447,0.085]],2:[[0.41,0.447,0.085],[0.59,0.447,0.085]],3:[[0.41,0.447,0.085],[0.59,0.447,0.085]],x:[[0.41,0.447,0.085],[0.59,0.447,0.085]]}];
const COR=[['#f7c548','#8a4a06'],['#57cbd8','#0b5464'],['#b3d14e','#3f5a10'],['#f8d04f','#8c5406'],['#e2a43a','#64360a'],['#84b8f8','#143f96'],['#ffd23f','#b2570a']];
const pega=f=>{const m=new Image;m.src=f;return m},ok=m=>m.complete&&m.naturalWidth>0,CORPO=NAMES.map((_,i)=>pega(`c${i}.webp`)),MASC=NAMES.map((_,i)=>pega(`g${i}.webp`));
// íris: fibras, anel escuro e pupila, desenhada uma vez por personagem
const IRIS=COR.map(([cla,esc],k)=>{const c=document.createElement('canvas'),n=c.width=c.height=256,x=c.getContext('2d'),h=n/2;let g=x.createRadialGradient(h,h*1.18,h*.2,h,h,h);g.addColorStop(0,cla);g.addColorStop(.62,cla);g.addColorStop(1,esc);x.fillStyle=g;x.beginPath();x.arc(h,h,h-1,0,TAU);x.fill();let s=k*97+13;const r=()=>(s=s*16807%2147483647)/2147483647;x.lineWidth=1.6;for(let i=0;i<150;i++){const a=r()*TAU,a2=a+(r()-.5)*.12,r0=h*(.44+r()*.1),r1=h*(.72+r()*.22);x.strokeStyle=r()<.5?esc+'66':'#ffffff3c';x.beginPath();x.moveTo(h+Math.cos(a)*r0,h+Math.sin(a)*r0);x.lineTo(h+Math.cos(a2)*r1,h+Math.sin(a2)*r1);x.stroke()}
 g=x.createRadialGradient(h,h,h*.8,h,h,h);g.addColorStop(0,'#0000');g.addColorStop(1,'#000b');x.fillStyle=g;x.beginPath();x.arc(h,h,h-1,0,TAU);x.fill();g=x.createRadialGradient(h,h,h*.4,h,h,h*.52);g.addColorStop(0,'#08080c');g.addColorStop(.82,'#08080c');g.addColorStop(1,'#08080c00');x.fillStyle=g;x.beginPath();x.arc(h,h,h*.52,0,TAU);x.fill();return c});
let ac;const ding=()=>{try{ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(880,t);o.frequency.exponentialRampToValueAtTime(1320,t+.08);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g).connect(ac.destination);o.start();o.stop(t+.5)}catch(e){}};
// mola: valor persegue o alvo com peso, sem degrau
class Mola{constructor(k,a,v=0){this.k=k;this.a=a;this.v=v;this.s=0}vai(t,dt){this.s+=((t-this.v)*this.k-this.s*this.a)*dt;this.v+=this.s*dt;return this.v}}
const buf=document.createElement('canvas'),bx=buf.getContext('2d');
// A sombra nasce da silhueta: perto do chão ela é curta e escura, longe do chão ela abre e some.
const SOM=[];function sombra(i){if(SOM[i])return SOM[i];const C=CORPO[i];if(!ok(C))return null;const N=160,n=C.naturalHeight,a=Object.assign(document.createElement('canvas'),{width:N,height:N}),q=a.getContext('2d',{willReadFrequently:true});q.drawImage(C,0,0,n,n,0,0,N,N);const d=q.getImageData(0,0,N,N).data,B=[];let ch=0;for(let x=0;x<N;x++){let y=N-1;while(y>=0&&d[(y*N+x)*4+3]<120)y--;B.push(y<0?-1:y);ch=Math.max(ch,y)}
 const W=480,H=134,k=W/1.5/N,s=Object.assign(document.createElement('canvas'),{width:W,height:H}),im=new ImageData(W,H),D=im.data,G=B.map(y=>y<0?9:(ch-y)/N),X0=W/2-N/2*k;
 for(let px=0;px<W;px++)for(let py=0;py<H;py++){const u=(px-X0)/k,v=(py-H*.5)/k/N;let perto=0,longe=0;for(let j=0;j<N;j+=3){const h=G[j];if(h>.62)continue;const dx=(u-j)/N,p=v-.012,r1=.030+h*.55,r2=.085+h*.6;perto+=Math.exp(-(dx*dx/(r1*r1*1.4)+p*p/(r1*r1*.30)))*Math.exp(-h*17)/(r1*26);longe+=Math.exp(-(dx*dx/(r2*r2*2.2)+p*p/(r2*r2*.34)))*Math.exp(-h*4.2)/(r2*30)}
  const bd=Math.max(0,1-Math.abs(py/H-.5)*2.05)*Math.min(1,Math.min(px,W-px)/40),al=(1-Math.exp(-(perto*.17+longe*.045)))*Math.min(1,bd*1.6);const z=(py*W+px)*4;D[z]=22;D[z+1]=22;D[z+2]=28;D[z+3]=Math.round(255*Math.min(.46,al))}
 s.getContext('2d').putImageData(im,0,0);return SOM[i]=s}
class Bot{
 constructor(n){this.name=n;this.i=NAMES.indexOf(n);this.p=-1;this.x=this.y=0;this.S=200;this.pis=1+R()*4;this.pz=-1;this.in=1;this.out=0;this.fade=1;this.X=0;this.ol=[0,0,0];
  this.gx=new Mola(130,17);this.gy=new Mola(130,17);this.L=new Mola(260,30);this.ap=new Mola(190,11);this.inc=new Mola(60,10);this.hs=new Mola(150,15);this.dx=new Mola(170,13);this.dy=new Mola(170,13);this.vx=new Mola(90,11);this.d=[0,0]}
 empurra(f=1){this.ap.s-=2.4*f}
 passo(t,dt,ptr,W){const{i,S}=this,ph=i*1.13;let x=0,y=0,r=0,sx=1,sy=1,agindo=0;
  const b=Math.sin(t*1.9+ph);sy+=.013*b;sx-=.009*b;r+=.012*Math.sin(t*.9+ph);
  if(this.p>=0){const a=this.p;this.p+=dt/DUR[i];const p=this.p;if(p>=1){this.p=-1;this.empurra(.5)}else{const B=bell(p);agindo=p>.05&&p<.88?1:0;
   if(i==0){const h=Math.abs(Math.sin(p*TAU));y=-.13*S*h*B;sy+=.08*(h-.5)*B;sx-=.06*(h-.5)*B;r+=.05*Math.sin(p*TAU*2)*B}
   if(i==1){const q=p<.2?-ez(p/.2)*.12:0;x=q*S;if(p<.2){r-=.10*ez(p/.2);sx-=.08*ez(p/.2)}else if(p<.5){const u=(p-.2)/.3;x=(-.12+u*u*1.1)*S;r-=.10*(1-ez(cl(u*3,0,1)));sx+=.30*ez(u)-.08*(1-ez(cl(u*3,0,1)));sy-=.10*u;this.fade=1-ez(cl((u-.55)/.45,0,1))}else if(p<.85){const u=1-Math.pow(1-(p-.5)/.35,3);x=(u-1)*S*1.05;this.fade=ez(cl((p-.5)/.12,0,1));sx+=.2*(1-u);sy-=.09*(1-u)}else if(a<.85)this.ap.s+=1.6}
   if(i==2){const h=Math.abs(Math.sin(p*TAU*2));sy+=(-.13+.17*h)*B;sx+=(.10-.12*h)*B;y=-.05*S*h*B;x=.010*S*Math.sin(p*60)*B}
   if(i==3){y=-.20*S*B+.03*S*Math.sin(p*TAU*2)*B;r+=.13*Math.sin(p*TAU*1.5)*B;sy+=.04*B}
   if(i==4){const w=Math.sin((p-.22)*TAU*3.3)*bell(cl((p-.18)/.66,0,1));x=.05*S*w;r+=.10*w;sy-=.05*B;sx+=.03*B}
   if(i==5){const n=Math.min(2,Math.floor(p*3)),h=Math.sin((p*3%1)*Math.PI);y=-(.08+.07*n)*S*h;sy+=.10*(h-.45)*B;sx-=.06*(h-.45)*B}
   if(i==6){const g=ez(cl((p-.12)/.62,0,1));r+=Math.sin(g*TAU)*.5*(1-g*.4);y=-.12*S*Math.sin(Math.PI*cl((p-.1)/.7,0,1));sx*=1-.10*Math.sin(g*Math.PI)}}}
  if(this.p<0||i!=1)this.fade=1;this.X+=(agindo-this.X)*Math.min(1,dt*11);
  // para onde olha: mouse, colega que está trabalhando ou um canto qualquer
  const ex=this.x+x,ey=this.y+y-S*(BASE-.48);let ax=0,ay=0;const o=W.olha;
  if(o&&o.g!=this&&W.t<o.ate&&(o.f==1||ptr[2]<.5)){ax=o.g.x-ex;ay=o.g.y+(o.g.yy||0)-o.g.S*.5-ey}else if(ptr[2]>.5){ax=ptr[0]-ex;ay=ptr[1]-ey}else{this.ol[2]-=dt;if(this.ol[2]<0)this.ol=R()<.45?[0,0,1+R()*2.4]:[(R()-.5)*S*2,(R()-.5)*S*.8,.6+R()*1.8];ax=this.ol[0];ay=this.ol[1]}
  const D=Math.hypot(ax,ay)||1,f=D/(D+S*.32);const px=this.gx.vai(ax/D*f,dt),py=this.gy.vai(ay/D*f,dt);
  const mu=ptr[2]>.5?cl((ptr[0]-this.x)/(S*1.6),-1,1):0;r+=this.inc.vai(mu*.035+(this.hover?mu*.05:0),dt);
  // pálpebra contínua, com piscada curta e às vezes dupla
  this.pis-=dt;if(this.pis<0&&this.pz<0){this.pz=0;this.pis=R()<.18?.32:2+R()*4}let al=this.hover||agindo?0:0;if(this.pz>=0){this.pz+=dt/.21;if(this.pz>=1)this.pz=-1;else al=3*Math.sin(Math.PI*cl(this.pz,0,1))}
  this.lid=this.pz>=0?Math.max(al,this.L.v):this.L.vai(al,dt);if(this.pz>=0){this.L.v=al;this.L.s=0}
  // corpo de gelatina
  const gx=this.dx.vai(this.held?this.d[0]:0,dt),gy=this.dy.vai(this.held?this.d[1]:0,dt),st=cl(-gy/S,-.45,.6);sy+=st;sx-=st*.45;this.sh=gx/S+this.vx.vai(0,dt);x+=gx*.18;
  const h=this.hs.vai(this.hover?1:0,dt),q=this.ap.vai(0,dt);sx*=(1+.045*h)*(1-q*.55);sy*=(1+.045*h)*(1+q);
  const vy=(y-(this.yy||0))/Math.max(dt,.004)/S;this.yy=y;const e=cl(vy*vy*.02,0,.05);sy+=e;sx-=e*.6;
  this.q={x,y,r,sx:Math.max(.5,sx),sy:Math.max(.5,sy),px,py}}
 olho(c,pose,a){const{i,S}=this,M=MASC[i];if(!ok(M)||a<.01)return;const n=M.naturalHeight,k=pose=='x'?4:pose;for(const[ox,oy,or]of OLHO[i][pose]){const N=Math.min(256,Math.ceil(or*S*2.3*this.k)),z=or*1.15;if(N<4)return;if(buf.width<N||buf.height<N)buf.width=buf.height=N;bx.globalCompositeOperation='source-over';bx.globalAlpha=1;bx.clearRect(0,0,N,N);
   const u=N/(2*z),px=this.q.px,py=this.q.py,g=Math.min(1,Math.hypot(px,py)),cx=N/2+px*or*.40*u,cy=N/2+py*or*.38*u,ri=or*.60*u,an=Math.atan2(py,px);
   bx.save();bx.translate(cx,cy);bx.rotate(an);bx.scale(1-.13*g*g,1);bx.rotate(-an);bx.drawImage(IRIS[i],-ri,-ri,ri*2,ri*2);bx.restore();
   bx.globalCompositeOperation='source-atop';const s=bx.createLinearGradient(0,N/2-or*u,0,N/2+or*.2*u);s.addColorStop(0,'rgba(10,8,20,.55)');s.addColorStop(1,'rgba(10,8,20,0)');bx.fillStyle=s;bx.fillRect(0,0,N,N);
   bx.globalCompositeOperation='source-over';const bl=(X,Y,r,o)=>{bx.fillStyle=`rgba(255,255,255,${o})`;bx.beginPath();bx.arc(N/2+X*or*u+px*or*.12*u,N/2+Y*or*u+py*or*.1*u,r*or*u,0,TAU);bx.fill()};bl(-.20,-.20,.135,.96);bl(.22,.26,.07,.5);
   bx.globalCompositeOperation='destination-in';bx.drawImage(M,(k+ox-z)*n,(oy-z)*n,2*z*n,2*z*n,0,0,N,N);c.globalAlpha=a;c.drawImage(buf,0,0,N,N,(ox-z-.5)*S,(oy-z-BASE)*S,2*z*S,2*z*S)}}
 pinta(c,k){const{x,y,r,sx,sy}=this.q,{i,S}=this,e=this.in,o=this.fade*cl(e*1.6,0,1)*(1-this.out);this.k=k;if(o<=0||!ok(CORPO[i]))return;
  const alto=-y/S,q=1-e,sal=S*.35*q*q;
  const SB=sombra(i);if(SB){const ar=cl(alto*3.4,0,1),W=S*1.5,Hh=S*.42;c.save();c.globalAlpha=o*(1-ar*.78);c.translate(this.x+x,this.y);c.scale(sx*(1+ar*.14),1);c.drawImage(SB,-W/2,-Hh*.5-S*.022,W,Hh);c.restore()}
  c.save();c.translate(this.x+x,this.y+y+sal);c.rotate(r);c.transform(sx,0,-this.sh*.9,sy,0,0);const C=CORPO[i],n=C.naturalHeight,d=(p,a)=>{if(a<.01)return;c.globalAlpha=o*a;c.drawImage(C,(p=='x'?4:p)*n,0,n,n,-S/2,-S*BASE,S,S);this.olho(c,p,o*a)};
  const L=cl(this.lid||0,0,3),a=Math.min(2,Math.floor(L)),m=ez(cl((L-a-.06)/.88,0,1));if(this.X<.99){d(a,1);d(a+1,m)}d('x',this.X*(1-cl(L-.4,0,1)));c.restore()}
}
export class World{
 constructor(cv,names,{onPick,still=false}={}){
  this.cv=cv;this.c=cv.getContext('2d');this.onPick=onPick;this.pool={};this.g=names.map(n=>this.get(n));this.ptr=[0,0,0];this.t=0;this.last=0;this.idle=3;this.vis=true;this.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!this.calm&&names.length>1)this.g.forEach((g,i)=>g.in=-.12*i-.1);
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(cv);this.fit();
  [...CORPO,...MASC].forEach(m=>m.addEventListener('load',()=>this.calm&&this.draw(0)));
  if(!still){this.io=new IntersectionObserver(x=>{this.vis=x.at(-1).isIntersecting;if(this.vis){this.last=0;this.loop()}});this.io.observe(cv);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&this.vis){this.last=0;this.loop()}});this.bind()}}
 get(n){return this.pool[n]??=new Bot(n)}
 fit(){const w=this.w=this.cv.clientWidth||600,h=this.h=this.cv.clientHeight||400,k=this.k=Math.min(devicePixelRatio||1,2);this.cv.width=Math.round(w*k);this.cv.height=Math.round(h*k);this.c.setTransform(k,0,0,k,0,0);const G=this.g;
  if(G.length<2){const g=G[0],l=this.cv.dataset.l;g.S=Math.min(w*(l||.95),h*.88);g.x=w*(this.cv.dataset.x||.5);g.y=h*(w<500?.82:.9)}
  else if(w/h>1.35){const S=Math.min(w/7*1.26,h*.86);const p=Math.min(w/7.1,S*.92);G.forEach((g,i)=>{g.S=S;g.x=w/2+(i-3)*p;g.y=h*(i%2?.93:.88)})}
  else{const S=Math.min(w/4*1.24,h*.50);G.forEach((g,i)=>{const b=i>3;g.S=S;g.x=w/2+(b?i-5:i-1.5)*Math.min(w/4.1,S*.95);g.y=h*(b?.95:.50)})}
  this.draw(0)}
 at(e){const b=this.cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;return this.g.find(g=>Math.abs(x-g.x)<g.S*.38&&y<g.y+6&&y>g.y-g.S*ALT[g.i])}
 bind(){const c=this.cv;let d=null,ux=0,ut=0;
  const mira=e=>{const b=c.getBoundingClientRect();this.ptr=[e.clientX-b.left,e.clientY-b.top,1];this.solta=e.pointerType=='touch'?1.6:6};
  addEventListener('pointermove',e=>{if(!this.vis)return;mira(e);if(d){d.g.d=[cl(e.clientX-d.x,-d.g.S*.5,d.g.S*.5),cl(e.clientY-d.y,-d.g.S*.5,d.g.S*.35)];d.m=Math.max(d.m,Math.hypot(e.clientX-d.x,e.clientY-d.y));return}
   const h=e.target==c&&e.pointerType!='touch'?this.at(e):null;if(e.target==c)c.style.cursor=h?'grab':'';const n=performance.now(),v=cl((e.clientX-ux)/Math.max(8,n-ut),-4,4);ux=e.clientX;ut=n;
   this.g.forEach(g=>{const q=g==h||g.name==this.want;if(q&&!g.hover&&!this.calm)g.empurra(.45);g.hover=q;if(g==h&&!this.calm)g.vx.s+=v*.10})},{passive:true});
  c.addEventListener('pointerleave',()=>{if(!d)this.g.forEach(g=>g.hover=g.name==this.want)});
  c.addEventListener('pointerdown',e=>{mira(e);const g=this.at(e);if(g){d={g,x:e.clientX,y:e.clientY,m:0};g.d=[0,0];g.held=true;if(!this.calm)g.empurra(.9);c.style.cursor='grabbing'}});
  const up=e=>{if(!d)return;const k=d;d=null;k.g.held=false;c.style.cursor='';if(e.type=='pointerup'&&k.m<7)this.act(k.g.name)};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
 act(n){const g=this.g.find(g=>g.name==n);this.idle=6;if(!g)return;if(!this.calm){if(g.p<0)g.p=0;else g.empurra(1.1);this.repara(g,1)}if(g.i==0)ding();this.onPick?.(n)}
 // quem está perto sente e olha
 repara(g,f){this.olha={g,f,ate:this.t+DUR[g.i]*.8};const k=this.g.indexOf(g);this.g.forEach((o,j)=>{const l=Math.abs(j-k);if(l&&l<3)setTimeout(()=>{o.empurra(.55*f/l);o.vx.s+=Math.sign(j-k)*.7*f/l},90*l)})}
 swap(n){const o=this.g[0],g=this.get(n);if(o==g)return;o.p=-1;o.out=0;(this.old=(this.old||[]).filter(x=>x!=g)).push(o);g.out=0;g.p=-1;g.in=this.calm?1:0;this.g=[g];this.fit();if(!this.calm)g.empurra(.8)}
 head(n){const g=this.g.find(g=>g.name==n);return g?[g.x,g.y-g.S*(ALT[g.i]+[.10,.10,.08,.06,.08,.10,.06][g.i])]:null}
 anda(g,dt){if(this.calm){g.q={x:0,y:0,r:0,sx:1,sy:1,px:0,py:0};g.sh=0;return}const n=Math.max(1,Math.ceil(dt/.009));for(let i=0;i<n;i++)g.passo(this.t-dt+dt*(i+1)/n,dt/n,this.ptr,this)}
 draw(dt=0){const c=this.c;c.clearRect(0,0,this.w,this.h);if(this.ptr[2]&&(this.solta-=dt)<0)this.ptr[2]=0;
  if(this.old)this.old=this.old.filter(o=>{o.out+=dt*4;if(o.out>=1||this.calm){o.out=0;return false}this.anda(o,dt);o.pinta(c,this.k);return true});
  for(const g of[...this.g].sort((a,b)=>a.y-b.y)){if(g.in<1)g.in=Math.min(1,g.in+dt*1.7);if(dt||!g.q)this.anda(g,dt||.001);const e=g.in;if(e>0){g.in=ez(e);g.pinta(c,this.k);g.in=e}}
  if(!this.calm&&(this.idle-=dt)<0){this.idle=3+R()*2.6;const L=this.g.filter(g=>g.p<0&&!g.held);if(L.length){const g=L[Math.floor(R()*L.length)];g.p=0;if(this.g.length>1&&!(this.ptr[2]&&this.g.some(g=>g.hover)))this.repara(g,.4)}}}
 loop(){if(this.run)return;this.run=true;const f=n=>{if(!this.vis||document.hidden){this.run=false;return}const dt=this.last?Math.min(.05,(n-this.last)/1000):.016;this.last=n;this.t+=dt;this.draw(dt);if(this.calm){this.run=false;return}requestAnimationFrame(f)};requestAnimationFrame(f)}
}
