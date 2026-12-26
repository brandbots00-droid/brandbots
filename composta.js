// Arte inteira: a imagem criada ocupa a peça toda, e o logo e o texto exatos entram por cima, em camadas editáveis.
import{TIPO as L,contraste as K,mix}from"./arte.js?v=44";
import{palco,mede,linhas,realca,cv}from"./cena.js?v=44";
const so=o=>({k:o.k.filter(k=>k.n=="Fundo criado")});
const lim=(n,a,b)=>Math.max(a,Math.min(b,n)),hex=/^#[0-9a-f]{6}$/i;
const cobre=(o,nome,im,W,H,k={})=>{const s=Math.max(W/im.width,H/im.height),w=im.width*s,h=im.height*s,f=im.foco||{x:.5,y:.5};o.img(nome,im,lim(W/2-f.x*w,W-w,0),lim(H/2-f.y*h,H-h,0),w,h,k)};
// cor média e agitação de um pedaço da arte já montada
const le=(o,x,y,w,h)=>{const c=cv(60,60),g=c.getContext("2d",{willReadFrequently:!0});g.setTransform(60/w,0,0,60/h,-x*60/w,-y*60/h);for(const k of o.k)k.img&&g.drawImage(k.img,k.x,k.y,k.w,k.h);const d=g.getImageData(0,0,60,60).data;let r=0,G=0,b=0;const l=[];for(let i=0;i<d.length;i+=4){r+=d[i];G+=d[i+1];b+=d[i+2];l.push((.3*d[i]+.59*d[i+1]+.11*d[i+2])/255)}const n=l.length,m=l.reduce((a,v)=>a+v,0)/n;return{cor:"#"+[r,G,b].map(v=>Math.round(v/n).toString(16).padStart(2,"0")).join(""),ag:Math.sqrt(l.reduce((a,v)=>a+(v-m)**2,0)/n)}};
const letra=m=>{const f=L[m.fonte]?m.fonte:"Montserrat";return[f,L[f+" 600"]?f+" 600":"Inter 600"]};
const tinta=(ar,cor)=>hex.test(ar.tx)&&K(ar.tx,cor)>=4?ar.tx:K(cor,"#ffffff")>=K(cor,"#101014")?"#ffffff":"#101014";
export const ZONAS=["topo","base","esquerda","direita"];
export const zonaDe=(W,H,a)=>{const z=ZONAS.includes(a)?a:"base";return W>H*1.35&&(z=="topo"||z=="base")?"esquerda":H>W*1.6&&(z=="esquerda"||z=="direita")?"base":z};
export function compoe({W,H,marca,m,x,A,ar}){
 const o=palco(W,H,{}),[f,g]=letra(m),S=Math.min(W,H),M=S*.08,larga=W>H*1.35;
 const z=zonaDe(W,H,ar.zona);
 const lado=z=="esquerda"||z=="direita",al=lado?"left":ar.al=="left"?"left":"center",cw=lado?W*(larga?.44:.5):W-2*M,x0=z=="direita"?W-M-cw:M,X=al=="center"?W/2:x0;
 cobre(o,"Fundo criado",A.foto,W,H,{z:.2,heroi:1});
 if(A.rec){const r=A.rec,h=Math.min(H*lim(+ar.ra||.74,.3,.95),(lado?W-cw:W*1.02)*r.height/r.width),cx=W*lim(+ar.rc||(z=="esquerda"?.72:z=="direita"?.28:.5),.15,.85);o.recorte("Recorte original",r,cx,H-h/2+2,h,{sombra:{r:46,y:18,op:.4,cor:"#000000"}})}
 A.frente&&cobre(o,"Frente da arte",A.frente,W,H,{z:.6});
 // medidas
 const up=L[f].up||ar.cx!="alta"?t=>t:t=>t.toUpperCase(),lh=L[f].up?1.02:1.05,gi=ar.esc=="gigante",lg=m._logo&&ar.logo!="nenhum",ltop=ar.logo!="base",LH=lg?Math.min(H*.085,W*(larga?.2:.36)/m._logo):S*.035;
 const T=linhas(up(x.capa),f,S*(gi?.175:.118),S*.046,cw,H*(lado?.5:gi?.34:.26),lh),a=x.apoio?linhas(x.apoio,g,S*.042,S*.029,al=="center"?cw*.88:cw,H*.13,1.32):null,c=x.cta&&!x.pg?.length?linhas(up(x.cta),f,S*.034,S*.026,cw,S*.09,1.15):null;
 const s1=S*.034,s2=S*.036,alto=T.s*L[f].a+(T.r.length-1)*T.s*lh+(a?T.s*.16+s1+a.r.length*a.s*1.32:0)+(c?s2+c.r.length*c.s*1.15:0)+T.s*.1;
 const topoL=ltop?M+LH+S*.05:M,baseL=ltop?H-M:H-M-LH-S*.05;
 let y=z=="base"?baseL-alto:z=="topo"?topoL:Math.max(topoL,Math.min((H-alto)/2+(ltop?LH/2:-LH/2),baseL-alto));y=Math.max(y,z=="topo"||lado?topoL:M);
 // leitura: um véu da própria cor da arte, só quando ela está agitada atrás do texto
 const bx=lado?x0:0,bw=lado?cw:W,p=le(o,bx,y,bw,Math.min(alto,H-y)),fc=A.rec?le(so(o),bx,y,bw,Math.min(alto,H-y)).cor:p.cor,t=tinta(ar,fc),claro=K(t,"#000000")>K(t,"#ffffff"),op=lim((p.ag-.05)*5+(K(t,p.cor)<4.5?.45:0)+(A.rec&&z=="base"?.35:0),0,.86);
 if(op>.08){const v=K(t,fc)>=6?fc:mix(fc,claro?"#000000":"#ffffff",.45),q=alto*.55+S*.05;
  z=="base"?o.grad("Véu de leitura",[[0,v,op],[.5,v,op*.82],[1,v,0]],{y0:H,y1:Math.max(0,y-q),z:.24}):z=="topo"?o.grad("Véu de leitura",[[0,v,op],[.55,v,op*.8],[1,v,0]],{y0:0,y1:Math.min(H,y+alto+q),z:.24}):o.grad("Véu de leitura",[[0,v,op],[.55,v,op*.8],[1,v,0]],{x0:z=="esquerda"?0:W,x1:z=="esquerda"?x0+cw+S*.12:x0-S*.12,y0:0,y1:0,z:.24})}
 const fim=le(o,bx,y,bw,Math.min(alto,H-y)).cor,ac=[ar.ac,m.ac,m.cor,...(m.cores||[])].find(v=>hex.test(v)&&K(v,fim)>=3)||t;
 // logo
 const lx=al=="center"&&!lado?W/2:lado?x0:M,ly=ltop?M+LH/2:H-M-LH/2,ls=Math.max(S*.03,W*.0135),pl=le(o,al=="center"&&!lado?W*.3:lx,ly-LH/2,W*.36,LH);
 o.t("Marca",marca,g,ls,lx,ly+ls*.36,tinta({},pl.cor),{al:al=="center"&&!lado?"center":"left",z:.4,lw:larga?.2:.36});
 // texto
 y+=T.s*L[f].a;realca(o,T.r,f,T.s,X,y,lh,al,t,ac,x.realce,cw);y+=(T.r.length-1)*T.s*lh;
 if(a){y+=T.s*.16+s1;o.t("Apoio",a.r,g,a.s,X,y+a.s*.8,t,{ld:1.32,al,z:.3});y+=a.r.length*a.s*1.32}
 if(c){y+=s2;o.t("Chamada",c.r,f,c.s,X,y+c.s*.75,ac,{ld:1.15,al,z:.36})}
 o.dir="cheia";return o}
// telas de dentro do carrossel: a mesma arte, de perto e desfocada, com a cor da marca por cima
export function pagina({W,H,marca,m,o:p,i,n,A,ult,cta}){
 const o=palco(W,H,{}),[f,g]=letra(m),M=W*.085,im=A.foto,B=cv(W/6,H/6),q=B.getContext("2d");
 q.filter="blur(16px)";const e=2.1+i%3*.25,s=Math.max(B.width/im.width,B.height/im.height)*e;q.drawImage(im,-(im.width*s-B.width)*((i*.37+.2)%1),-(im.height*s-B.height)*((i*.53+.1)%1),im.width*s,im.height*s);
 o.nome=`${i+2} ${ult?"Chamada":p.t.slice(0,22)}`;o.img("Fundo da arte",B,0,0,W,H,{z:.1});
 const b=le(o,0,0,W,H),esc=K(b.cor,"#ffffff")>=2.4,v=mix(b.cor,esc?"#000000":"#ffffff",esc?.42:.6);o.grad("Véu",[[0,v,.8],[1,v,.62]],{y0:0,y1:H,z:.1});
 const fim=le(o,0,0,W,H).cor,t=tinta({},fim),ac=[m.ac,m.cor,...(m.cores||[])].find(c=>hex.test(c)&&K(c,fim)>=3)||t,up=m._cx=="alta"&&!L[f].up?a=>a.toUpperCase():a=>a,lh=1.05;
 o.t("Marca",marca,g,28,M,112,t,{z:.4,lw:.28});o.t("Página",`${i+2}/${n}`,g,30,W-M,112,t,{al:"right",z:.05});
 const T=linhas(up(ult?cta||"Fale com a gente":p.t),f,ult?170:128,58,W-2*M,H*.42,lh),x=!ult&&p.x?.trim()?linhas(p.x,g,46,33,W-2*M-20,H*.3,1.38):null,alto=T.r.length*T.s*lh+(x?48+x.r.length*x.s*1.38:0);
 let y=Math.max(210,(H-alto)/2+40)+T.s*L[f].a;realca(o,T.r,f,T.s,M,y,lh,"left",t,ac,p.r||"",W-2*M);y+=(T.r.length-1)*T.s*lh;
 x&&o.t("Texto",x.r,g,x.s,M,y+48+x.s,t,{ld:1.38,z:.3});o.dir="cheia";return o}
