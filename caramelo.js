/* ---------- Caramelo: o vira-lata do app ----------
   Desenho e movimento próprios, em Canvas 2D: um esqueleto só, com molas nas orelhas, no rabo e no topete, e a mesma velocidade em qualquer tela.
   fase 0 = filhote, .5 = jovem, 1 = adulto forte. seco 0 = saudável, 1 = fraco e desidratado. Chão em y = 0. */
self.CARAMELO=(()=>{
let C1,C2,C3,CR,CR2,MA,MA2,MA3;const T='#2b1a1f',VD='#1fb36b',VD2='#12834c';
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),S=Math.sin,PI=Math.PI;
const EZ={io:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,o:t=>1-(1-t)**3,i:t=>t*t,b:t=>{const c=1.6;return 1+(c+1)*(t-1)**3+c*(t-1)**2},l:t=>t};
let X;
const st=(p,w,c=T)=>{X.strokeStyle=c;X.lineWidth=w;X.lineJoin=X.lineCap='round';X.stroke(p)},fi=(p,c)=>{X.fillStyle=c;X.fill(p)},pt=d=>new Path2D(d);
const el=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
const em=(x,y,r,f,sx=1,sy=sx)=>{X.save();X.translate(x,y);X.rotate(r);X.scale(sx,sy);f();X.restore()};
const clip=(p,f)=>{X.save();X.clip(p);f();X.restore()};
const CORES=[['#f0a54a','#cdaf8c'],['#d9822f','#a98a69'],['#ffc67c','#d9c4a6'],['#fff3df','#ece6da'],['#f6ddbb','#d6cbba'],['#a9582a','#8c705d'],['#8a4220','#6f5848'],['#cf7c44','#a58a76']],mixa=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),f)).toString(16).padStart(2,'0')).join('');
const tons={},pele=q=>{q=Math.round(q*20)/20;const n=PELES[VS.pele]?VS.pele:'duo';[C1,C2,C3,CR,CR2,MA,MA2,MA3,SOB]=tons[n+q]??=PELES[n].map((c,i)=>mixa(c,CORES[i]?.[1]||'#8c705d',q))};let SOB='#8a4220';
/* cada cor: pelo, sombra, luz, creme, sombra do creme, orelha, sombra da orelha, luz da orelha, sobrancelha */
const PELES={duo:[...CORES.map(c=>c[0]),'#8a4220'],chocolate:['#8a5638','#6b3e27','#ab7350','#f7e3cd','#e6c9ab','#5b3322','#432417','#7c4b33','#43241a'],caramelo:['#f6c463','#e0a23c','#ffdf93','#fff6e2','#f7e2b9','#d98a35','#b96f22','#efaa58','#9c5a1e'],verde:['#8fce62','#69ab43','#b6e58d','#f6fbe4','#dfeec0','#4f8f3a','#3b702b','#73b35a','#33621f'],cesar:['#8d8f9b','#6c6e7b','#b1b3bd','#f4f3f1','#dad8d6','#565865','#41434f','#767885','#3a3c47'],neon:['#a98bf5','#8464da','#cbb6ff','#f8f0ff','#e0d2f7','#6847c4','#4f33a0','#8c6fe0','#4f33a0'],lendario:['#ffcf4a','#eaa81f','#ffe894','#fffbe8','#fae9b0','#e07f1c','#b95f0f','#f7a54a','#a8560f']};
/* o que ele veste agora */
let VS={roupa:'cachecol',cabeca:'topete',oculos:'nenhum',pele:'duo'};
const JAQ={mes01:['#2d9cdb','#1f77ab'],mes02:['#b65ce0','#8b3bb3'],mes03:['#27ae60','#1a8245'],mes04:['#ff8a5c','#db633a'],mes05:['#f2b632','#cf9015'],mes06:['#e8503f','#ba3327'],mes07:['#4b6ef5','#3450c4'],mes08:['#7a5236','#5b3a24'],mes09:['#ff86ab','#dd5c85'],mes10:['#ff7a1a','#d15a05'],mes11:['#3c4a5e','#293445'],mes12:['#d7263d','#a5162a']};
const O=9; /* contorno de fora */

/* membro macio: curva com grossura que muda, sem canto */
function membro(a,b,dob,r0,r1,rm){
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,c=[(a[0]+b[0])/2-dy/L*dob,(a[1]+b[1])/2+dx/L*dob],e=[],d=[];
  for(let i=0;i<=16;i++){const t=i/16,u=1-t,x=u*u*a[0]+2*u*t*c[0]+t*t*b[0],y=u*u*a[1]+2*u*t*c[1]+t*t*b[1],gx=2*u*(c[0]-a[0])+2*t*(b[0]-c[0]),gy=2*u*(c[1]-a[1])+2*t*(b[1]-c[1]),g=Math.hypot(gx,gy)||1,r=u*u*r0+2*u*t*rm+t*t*r1;e.push([x-gy/g*r,y+gx/g*r]);d.push([x+gy/g*r,y-gx/g*r])}
  const p=new Path2D(),f=Math.atan2(b[1]-c[1],b[0]-c[0]),i=Math.atan2(c[1]-a[1],c[0]-a[0]);
  p.moveTo(...e[0]);e.forEach(q=>p.lineTo(...q));p.arc(b[0],b[1],r1,f+PI/2,f-PI/2,true);d.reverse().forEach(q=>p.lineTo(...q));p.arc(a[0],a[1],r0,i-PI/2,i+PI/2,true);p.closePath();return{p,ang:f};
}
const PATA=pt('M-12 -9C-17 -3 -19 7 -14 14C-10 20 -4 19 -2 17C1 21 8 21 11 16C17 15 19 5 15 -2C13 -7 10 -10 8 -12Z');
const PATA_A=pt('M-11 -10C-16 -8 -26 -4 -26 3C-25 9 -18 8 -15 7C-20 15 -20 24 -13 25C-8 26 -7 20 -5 17C-5 25 -2 32 4 31C10 30 8 22 7 17C10 23 16 27 20 22C24 17 16 9 13 2C12 -4 11 -8 9 -11Z');
function mao(q,ang,k,ab,modo){em(q[0],q[1],ang-PI/2,()=>{const p=ab?PATA_A:PATA;if(modo===0){st(p,O*2-4);return}fi(p,CR);clip(p,()=>{fi(el(12,12,9,20),CR2)});if(!ab){st(pt('M-3 17C-4 14 -4 12 -3 10M6 17C6 14 6 12 5 10'),3.6)}},k*1.02,1.02)}

const CAB=pt('M0 -90C50 -92 90 -62 97 -20C99 -8 98 0 97 8C104 12 108 20 105 28C100 30 95 31 91 32C78 60 42 72 0 72C-42 72 -78 60 -91 32C-95 31 -100 30 -105 28C-108 20 -104 12 -97 8C-98 0 -99 -8 -97 -20C-90 -62 -50 -92 0 -90Z');
const TOPE=pt('M-20 -80C-26 -98 -20 -112 -6 -122C-7 -112 -4 -106 1 -102C4 -114 16 -122 30 -120C22 -112 20 -104 24 -97C30 -101 38 -102 43 -99C34 -94 28 -86 24 -76Z');
const ORE=pt('M-24 6C-22 -20 4 -34 28 -24C56 -12 72 26 66 60C62 82 42 90 28 74C14 58 14 42 -2 32C-14 26 -24 20 -24 6Z');
const CORPO_=pt('M-28 -128C-34 -108 -52 -90 -56 -60C-60 -26 -38 -8 0 -8C38 -8 60 -26 56 -60C52 -90 34 -108 28 -128Z');
const BARR_=pt('M0 -112C22 -112 40 -84 40 -56C40 -28 24 -14 0 -14C-24 -14 -40 -28 -40 -56C-40 -84 -22 -112 0 -112Z');

function olho(x,y,k,p,esc){
  const fz=cl(p.feliz),fe=Math.max(cl(p.fecha),k<0&&fz<.5?p.pisca*.88:0);
  em(x,y,k*.06,()=>{
    if(fz>.42){st(pt(`M-20 8C-13 -${16*fz} 13 -${16*fz} 20 8`),7.5);return}
    if(fe+p.sono*.5>.86){st(pt(p.pisca>.5&&k<0?'M-19 -5C-8 7 8 8 20 0':'M-20 2C-11 13 11 13 20 2'),7.5);if(p.fecha>.86&&p.nome==='dormir')st(pt('M-15 9L-19 14M15 9L19 14'),4.5);return}
    const ab=1+p.susto*.12,ol=pt('M0 -29C15 -29 24 -15 24 2C24 19 14 28 0 28C-14 28 -24 19 -24 2C-24 -15 -15 -29 0 -29Z');X.scale(ab*F.olho,ab*F.olho);
    fi(ol,'#fff');clip(ol,()=>{
      const g=1-p.susto*.28,ix=p.lx*7-k*3,iy=2+p.ly*6;
      em(ix,iy,0,()=>{const gr=X.createLinearGradient(0,-24,0,25);gr.addColorStop(0,'#1c1016');gr.addColorStop(.5,'#3a1d17');gr.addColorStop(1,'#a05a24');fi(el(0,0,18.5,23.5),gr);fi(el(0,-2,11,15),'#170c11');
        fi(el(-6.5,-10,7.6,8.8,-.3),'#fff');fi(el(8,9,3.6,4),'#fff');X.globalAlpha=.55;fi(el(2,16,8,3.4),'#ffb35c');X.globalAlpha=1;
        if(p.brilho>.3){const s=p.brilho;em(1,-1,0,()=>fi(pt('M0 -17C2 -5 5 -2 16 0C5 2 2 5 0 17C-2 5 -5 2 -16 0C-5 -2 -2 -5 0 -17Z'),'#fff'),s*(1+.12*S(p.t*9)))}},g);
      const h=-31+fe*58+p.sono*22+Math.max(0,p.brava)*15+Math.min(1,fz/.42)*20,c=k*p.brava*12;fi(pt(`M-32 -40H32V${h-c}C14 ${h+5} -14 ${h+5} -32 ${h+c}Z`),C2);if(fe+p.sono+Math.abs(p.brava)>.06)st(pt(`M-32 ${h+c}C-14 ${h+5} 14 ${h+5} 32 ${h-c}`),6);
      if(fz>.05){const b=30-fz/.42*30;fi(pt(`M-32 40H32V${b}C12 ${b-9} -12 ${b-9} -32 ${b}Z`),CR);st(pt(`M-32 ${b}C-12 ${b-9} 12 ${b-9} 32 ${b}`),5)}});
    st(ol,5);st(pt('M-22 -9C-17 -25 -8 -30 0 -30C10 -30 18 -24 22 -9'),7.5);
  },esc,1);
}
function boca(p){
  const a=cl(p.abre+(p.mast?Math.max(0,S(p.t*15))*.1:0)),s=p.sorr,w=lerp(15,27,cl(a*.6+Math.max(0,s)*.5))*p.larg;
  st(pt('M0 30V38'),5);
  if(a<.08){const m=p.mast?S(p.t*15)*3:0;st(pt(`M${-w} ${38-s*2+m}C${-w*.8} ${40+s*9} ${-w*.2} ${40+s*9} 0 38C${w*.2} ${40+s*9} ${w*.8} ${40+s*9} ${w} ${38-s*2-m}`),5.6);return}
  const d=a*34,y=37,b=pt(`M${-w} ${y-s*3}C${-w*.7} ${y+4} ${-w*.25} ${y+4} 0 ${y+1}C${w*.25} ${y+4} ${w*.7} ${y+4} ${w} ${y-s*3}C${w*1.02} ${y+d*.72} ${w*.55} ${y+d} 0 ${y+d}C${-w*.55} ${y+d} ${-w*1.02} ${y+d*.72} ${-w} ${y-s*3}Z`);
  fi(b,'#7a1f2d');clip(b,()=>{fi(el(0,y+d*.98,w*.72,d*.46),'#ff7f86');fi(el(-w*.18,y+d*.82,w*.2,d*.1),'#ffb0b0');if(p.dentes>.4){fi(pt(`M${-w} ${y-9}H${w}V${y+d*.62}H${-w}Z`),'#fff');st(pt(`M${-w} ${y+d*.62}H${w}M${-w*.36} ${y}V${y+d*.62}M${w*.36} ${y}V${y+d*.62}`),3)}});st(b,5.6);
}
const orelha=(k,p,modo)=>{const pe=Math.max(0,p.vira*k),lo=Math.max(0,-p.vira*k),d=k<0?p.oe2:p.od2;em(k*(80+pe*9-lo*7),-60+p.cima*-3,k*(-.1-pe*.06)+(k<0?-p.oe:p.od),()=>{X.transform(1,0,cl(d*-.9,-.35,.35),1,0,0);if(modo){st(ORE,O*2-3);return}fi(ORE,MA);clip(ORE,()=>{fi(el(62,50,22,54,-.2),MA2);X.globalAlpha=.5;st(pt('M-8 -8C10 -20 28 -14 40 2'),7,MA3)});st(ORE,O-1)},k*F.ore*(1-pe*.12),F.ore)};
function cabeca(p){
  const v=p.vira,c=p.cima;
  const tp=f=>{X.save();X.translate(0,-78);X.transform(1,0,cl(p.tp,-.45,.45),1-p.seco*.28,0,0);X.translate(0,78);f();X.restore()};const chp=/bone|chef|coroa/.test(VS.cabeca);if(VS.cabeca==='chef')chefe(0);if(VS.cabeca==='coroa')coroa(0);if(!chp)tp(()=>st(TOPE,O*2-2));st(CAB,O*2);if(!chp)tp(()=>fi(TOPE,C1));fi(CAB,C1);
  clip(CAB,()=>{fi(pt('M120 -70C96 -30 100 40 10 78H130Z'),C2);X.globalAlpha=.85;fi(el(-46,-62,30,13,-.5),C3);X.globalAlpha=1;
    em(v*14,c*-9,0,()=>{fi(pt('M0 -76C11 -76 14 -50 17 -34C30 -26 60 -8 66 22C70 54 38 80 0 80C-38 80 -70 54 -66 22C-60 -8 -30 -26 -17 -34C-14 -50 -11 -76 0 -76Z'),CR);X.globalAlpha=.8;fi(pt('M66 34C52 58 28 66 -6 66V84H70Z'),CR2);X.globalAlpha=1})});
  if(!chp)st(pt('M-8 -80C-10 -86 -10 -90 -8 -96M12 -80C12 -86 13 -90 17 -94'),4.5,C2);
  em(v*14,c*-9,0,()=>{
    X.globalAlpha=.75*(1-p.seco);fi(el(-64+v*4,26,15,9.5),'#ff9a86');fi(el(64+v*4,26,15,9.5),'#ff9a86');X.globalAlpha=1;
    olho(-36+v*2,-10,-1,p,1-Math.max(0,-v)*.14);olho(36+v*2,-10,1,p,1-Math.max(0,v)*.14);
    for(const k of[-1,1])em(k*37+v*2,-51-p.sob*8+p.brava*7,k*(-.14+p.brava*.5-p.pena*.5),()=>st(pt('M-11 2C-5 -4 6 -4 12 1'),F.sob,SOB));
    for(const k of[-1,1])for(const[x,y]of[[30,31],[38,38],[28,43]])fi(el(k*x,y,1.9,1.9),'#d9b48a');
    if(p.seco>.05){X.globalAlpha=p.seco;for(const k of[-1,1])st(pt(`M${k*36-17+v*2} 26C${k*36-9+v*2} 33 ${k*36+9+v*2} 33 ${k*36+17+v*2} 26`),5,'#a08a86');X.globalAlpha=1}
    boca(p);if(p.seco>.4&&p.abre<.1){X.globalAlpha=p.seco;st(pt('M-6 48L-3 53M7 48L5 53'),3,'#b89f94');X.globalAlpha=1}
    const n=pt('M-17 14C-14 5 14 5 17 14C18 23 7 31 0 31C-7 31 -18 23 -17 14Z');fi(n,T);st(n,3);X.globalAlpha=1-p.seco*.8;fi(el(-5,13,6,3.2,-.1),'#fff');X.globalAlpha=1;
  });
  if(VS.oculos!=='nenhum')em(v*16,c*-9,0,()=>oculos(v));
  if(VS.cabeca==='faixa')faixa(p);if(VS.cabeca==='bone')bone(v);if(VS.cabeca==='chef')chefe(1);if(VS.cabeca==='coroa')coroa(1);
  orelha(-1,p);orelha(1,p);if(VS.cabeca==='fone')fone();
}

/* ---------- acessórios, desenhados no molde da cabeça ---------- */
function oculos(v){const n=VS.oculos,cor=n==='rosa'?['#ffd76a','#f0a92e','#c47d12']:n==='juliete'?['#7fd8ff','#8b6bf2','#3a3550']:['#3a3444','#1f1b29','#17131d'],l=k=>pt(`M${k*36-27+v*2} -30C${k*36-10+v*2} -35 ${k*36+10+v*2} -35 ${k*36+27+v*2} -30C${k*36+31+v*2} -12 ${k*36+24+v*2} 14 ${k*36+v*2} 14C${k*36-24+v*2} 14 ${k*36-31+v*2} -12 ${k*36-27+v*2} -30Z`);
  st(pt(`M${-60+v*2} -26L${-92-v*6} -30M${60+v*2} -26L${92-v*6} -30`),8,cor[2]);st(pt(`M${-11+v*2} -24C${-5+v*2} -29 ${5+v*2} -29 ${11+v*2} -24`),9,cor[2]);
  for(const k of[-1,1]){const p=l(k),g=X.createLinearGradient(0,-32,0,14);g.addColorStop(0,cor[0]);g.addColorStop(1,cor[1]);st(p,11);fi(p,g);clip(p,()=>{X.globalAlpha=n==='escuro'?.28:.55;fi(pt(`M${k*36-26} -36L${k*36-8} -36L${k*36-26} 6L${k*36-44} 6ZM${k*36+2} -36L${k*36+9} -36L${k*36-9} 6L${k*36-16} 6Z`),'#fff');X.globalAlpha=1});st(p,3.5,cor[2])}}
function faixa(p){const b=pt('M-110 -66C-50 -84 50 -84 110 -66V-42C50 -60 -50 -60 -110 -42Z');X.save();X.clip(CAB);st(b,9);fi(b,'#e8463a');X.globalAlpha=.5;st(pt('M-98 -60C-50 -76 20 -78 60 -72'),4,'#ff9a8c');X.globalAlpha=1;X.restore()}
function bone(v){const d=pt('M-88 -44C-92 -104 -44 -122 0 -122C44 -122 92 -104 88 -44C50 -60 -50 -60 -88 -44Z');st(d,O*2-1);fi(d,VD);clip(d,()=>{fi(pt('M120 -130C70 -100 66 -60 60 -40H130Z'),VD2);st(pt('M0 -122C-26 -106 -34 -80 -34 -52M0 -122C26 -106 34 -80 34 -52'),3.6,VD2)});const b=el(0,-122,9,5.5);st(b,8);fi(b,VD2);
  em(v*10,0,0,()=>{const a=pt('M-70 -54C-46 -72 46 -72 70 -54C78 -44 66 -38 54 -42C22 -52 -22 -52 -54 -42C-66 -38 -78 -44 -70 -54Z');st(a,O*2-3);fi(a,VD2);X.globalAlpha=.6;st(pt('M-52 -56C-20 -66 20 -66 52 -56'),4,VD);X.globalAlpha=1;fi(pt('M7 -106L-12 -84H-1L-7 -68L14 -91H2Z'),'#ffd43b')})}
function chefe(f){if(!f){const n=pt('M-54 -72C-96 -88 -86 -140 -48 -136C-38 -168 38 -168 48 -136C86 -140 96 -88 54 -72Z');st(n,O*2);fi(n,'#fff');clip(n,()=>{fi(pt('M100 -160C54 -140 60 -100 40 -66H110Z'),'#e4e0ea');st(pt('M-24 -100C-28 -114 -28 -122 -24 -132M26 -100C30 -114 30 -122 26 -132'),4,'#d5cfde')});return}const b=pt('M-62 -84C-30 -96 30 -96 62 -84L60 -58C30 -70 -30 -70 -60 -58Z');st(b,O*2-4);fi(b,'#fff');st(pt('M-52 -68C-26 -77 26 -77 52 -68'),4,'#d5cfde')}
function coroa(f){if(!f)return;const c=pt('M-52 -70L-60 -126L-31 -102L0 -140L31 -102L60 -126L52 -70C26 -82 -26 -82 -52 -70Z');st(c,O*2-2);fi(c,'#ffd43b');clip(c,()=>{fi(pt('M80 -140L30 -100L26 -60H90Z'),'#f0ab1f');X.globalAlpha=.7;st(pt('M-46 -112L-40 -84'),5,'#fff3b0');X.globalAlpha=1});for(const[x,y,q]of[[-60,-126,'#ff6b57'],[0,-140,'#4db4ff'],[60,-126,'#ff6b57']]){const b=el(x,y,7.5,7.5);st(b,7);fi(b,q)}fi(pt('M0 -104L9 -93L0 -82L-9 -93Z'),'#ff6b57')}
function fone(){const a=pt('M-98 -34C-104 -118 104 -118 98 -34');st(a,27);st(a,12,'#4a4358');for(const k of[-1,1]){const b=pt(`M${k*88} -46C${k*106} -54 ${k*122} -40 ${k*122} -16C${k*122} 8 ${k*106} 20 ${k*88} 12Z`);st(b,O*2-3);fi(b,VD);clip(b,()=>fi(el(k*118,0,12,30),VD2))}}

function rabo(p){const n=13,P=[];let x=-30,y=-32;for(let i=0;i<=n;i++){const a=PI*1.03+i*.185-p.pena*i*.105+p.rh(i)*(.12+i*.045);P.push([x,y,a]);x+=Math.cos(a)*9.6;y+=S(a)*9.6}
  const g=i=>13+S(i/n*PI*.8)*7,tira=(a,b)=>{const q=new Path2D(),L=[],R=[];for(let i=a;i<=b;i++){const[x,y,w]=P[i],r=g(i);L.push([x+S(w)*r,y-Math.cos(w)*r]);R.push([x-S(w)*r,y+Math.cos(w)*r])}
    const cur=v=>{for(let i=1;i<v.length-1;i++)q.quadraticCurveTo(...v[i],(v[i][0]+v[i+1][0])/2,(v[i][1]+v[i+1][1])/2);q.lineTo(...v[v.length-1])};q.moveTo(...L[0]);cur(L);const[ex,ey,ea]=P[b];q.arc(ex,ey,g(b),ea-PI/2,ea+PI/2);R.reverse();cur(R);q.closePath();return q};
  const q=tira(0,n);st(q,O*2-2);fi(q,C1);clip(q,()=>{const[a,b]=P[n-1];X.globalAlpha=1;fi(el(a+2,b-6,30,24,P[n][2]),CR);X.globalAlpha=.55;const m=new Path2D();m.moveTo(P[0][0],P[0][1]+16);for(let i=1;i<=n-2;i++)m.lineTo(P[i][0]-S(P[i][2])*g(i)*.9,P[i][1]+Math.cos(P[i][2])*g(i)*.9);st(m,9,C2);X.globalAlpha=1})}

const MACA='M2 -18C-10 -28 -31 -22 -31 4C-30 28 -12 36 2 29C16 36 33 28 34 4C34 -22 14 -28 2 -18Z',MORD='M2 -18C-4 -23 -12 -24 -18 -21C-10 -16 -12 -8 -19 -7C-11 -3 -11 5 -19 8C-11 12 -14 21 -21 21C-14 31 -5 32 2 29C16 36 33 28 34 4C34 -22 14 -28 2 -18Z';
const pc={
 maca(m){const p=pt(m?MORD:MACA);st(p,14);st(pt('M2 -18C1 -28 5 -34 9 -37'),6);fi(p,'#f2453d');clip(p,()=>{fi(el(30,14,15,30),'#c92a32');if(m)st(pt('M-18 -21C-10 -16 -12 -8 -19 -7C-11 -3 -11 5 -19 8C-11 12 -14 21 -21 21'),13,'#fff0cf');else fi(el(-15,-3,5.5,9,.3),'#ff9c8f')});const f=pt('M8 -26C13 -40 29 -42 38 -36C32 -24 18 -20 8 -26Z');fi(f,'#35b56a');st(f,5)},
 garrafa(n=0){const p=pt('M-10 -34C-10 -26 -19 -24 -19 -10V34C-19 43 -13 46 0 46C13 46 19 43 19 34V-10C19 -24 10 -26 10 -34Z'),t=pt('M-11 -46C-11 -50 11 -50 11 -46V-34H-11Z');st(p,14);st(t,14);fi(p,'#dff2ff');clip(p,()=>{fi(pt(`M-30 ${-6+n*48}C-14 ${-12+n*48} 10 ${2+n*48} 30 ${-6+n*48}V70H-30Z`),'#4db4ff');fi(el(15,20,7,34),'#2f8fe0');X.globalAlpha=.8;fi(el(-11,12,3.4,18),'#fff');X.globalAlpha=1});fi(t,VD)},
 halter(){for(const k of[-1,1]){}const b=pt('M-26 0H26');st(b,20);st(b,9,'#c9c4d6');for(const k of[-1,1]){const q=pt(`M${k*18} -20C${k*18} -26 ${k*38} -26 ${k*38} -18V18C${k*38} 26 ${k*18} 26 ${k*18} 20Z`);fi(q,'#4a4358');st(q,7);st(pt(`M${k*25} -14V4`),4.5,'#8b84a3')}},
 banana(){const p=pt('M-26 -24C-24 4 0 24 30 18C34 16 34 10 30 9C8 8 -8 -8 -14 -28C-17 -32 -26 -30 -26 -24Z');st(p,13);fi(p,'#ffd43b');st(pt('M-18 -20C-13 0 4 13 26 14'),4,'#e8a91c')},
 bloco(){const p=pt('M-30 -34C-30 -38 26 -40 28 -36L32 30C32 36 -24 38 -26 34Z');st(p,14);fi(p,'#fff');fi(pt('M-30 -36H28L29 -22L-29 -19Z'),VD);st(pt('M-18 -6L16 -8M-17 6L10 4M-16 18L14 16'),4.5,'#c9bfb8')},
 colher(){const c=pt('M0 -30V34');st(c,17);st(c,7,'#c98a4b')},
 tigela(){const p=pt('M-44 -14C-42 20 -24 34 0 34C24 34 42 20 44 -14Z');st(p,14);fi(p,'#4db4ff');clip(p,()=>{fi(el(38,10,20,40),'#2f8fe0');st(pt('M-34 0C-30 14 -22 22 -14 26'),5,'#bfe3ff')});const b=el(0,-14,44,9);st(b,8);fi(b,'#ffe2a8')},
 lapis(){em(0,0,.5,()=>{const p=pt('M-5 -34H5V12L0 24L-5 12Z');st(p,12);fi(p,'#ffcf3a');fi(pt('M-5 12H5L0 24Z'),CR);fi(pt('M-5 -34H5V-27H-5Z'),'#ff7f86')})}
};

/* ---------- fases: filhote, jovem, adulto forte ---------- */
const L3=(f,a,b,c)=>f<.5?lerp(a,b,f*2):lerp(b,c,f*2-1);
const num3=(f,a,b,c)=>{const g=s=>s.match(/-?[\d.]+/g).map(Number),A=g(a),B=g(b),C=g(c);let i=0;return pt(b.replace(/-?[\d.]+/g,()=>' '+L3(f,A[i],B[i],C[i++]).toFixed(1)))};
const fases={};let F;
function fase(f,sc=0){f=Math.round(cl(f)*40)/40;sc=Math.round(cl(sc)*10)/10;const z=1-sc*.16;return fases[f+'|'+sc]??={f,cx:1-sc*.17,e:L3(f,.8,.95,1),hs:L3(f,1.02,1,.9),olho:L3(f,1.1,1,.88),ore:L3(f,.92,.88,.84),sob:L3(f,6.5,7.5,10),pesc:L3(f,-98,-124,-148),ox:L3(f,26,31,47)*(1-sc*.15),oy:L3(f,-84,-108,-129),qx:L3(f,23,27,31),qy:L3(f,-34,-40,-50),px:L3(f,27,31,39),W:L3(f,.86,1,1.34),r0:L3(f,12.5,14.5,20)*z,rm:L3(f,10.5,12.5,22)*(1-sc*.36),r1:L3(f,10,11,14)*z,L:L3(f,80,96,122),mao:L3(f,.9,1,1.2),pr:L3(f,16,18,22)*z,pe:L3(f,.92,1,1.16),bn:L3(f,.96,1,1.24),mus:cl(f*2-1)*(1-sc),
 corpo:num3(f,'M-24 -104C-32 -90 -51 -74 -51 -46C-51 -20 -34 -8 0 -8C34 -8 51 -20 51 -46C51 -74 32 -90 24 -104Z','M-28 -128C-34 -108 -52 -90 -56 -60C-60 -26 -38 -8 0 -8C38 -8 60 -26 56 -60C52 -90 34 -108 28 -128Z','M-34 -154C-68 -148 -80 -112 -62 -74C-50 -46 -52 -10 0 -10C52 -10 50 -46 62 -74C80 -112 68 -148 34 -154Z'),
 barr:num3(f,'M0 -90C20 -90 37 -70 37 -46C37 -22 22 -14 0 -14C-22 -14 -37 -22 -37 -46C-37 -70 -20 -90 0 -90Z','M0 -112C22 -112 40 -84 40 -56C40 -28 24 -14 0 -14C-24 -14 -40 -28 -40 -56C-40 -84 -22 -112 0 -112Z','M0 -140C32 -140 50 -112 42 -82C35 -48 30 -16 0 -16C-30 -16 -35 -48 -42 -82C-50 -112 -32 -140 0 -140Z')}}

/* ---------- poses e movimentos ---------- */
const D={y:0,qx:0,am:0,tomba:0,hr:0,vira:0,cima:0,lx:0,ly:0,fecha:0,feliz:0,brava:0,sob:0,pena:0,susto:0,brilho:0,sono:0,toc:0,pisca:0,abre:0,sorr:1,larg:1,dentes:0,barr:0,ex:-58,ey:-62,dx:58,dy:-62,pe:0,pd:0,fe:0,fd:0,it:0,nivel:0};
const M={r:[58,-62],a:[134,-214],a2:[146,-178],v:[136,-180],v2:[150,-142],c:[46,-54],p:[31,-84],b:[36,-134],bb:[27,-148],f:[68,-104],q:[86,-80],l:[74,-114],x:[80,-302],m:[27,-58],bo:[14,-82],t:[74,-40],n:[86,-226],ch:[98,-30],hl:[104,-62],hc:[116,-120],hm:[154,-206],hx:[148,-284],up:[142,-284]};
const H=(e,d)=>{const o={};if(e){o.ex=-M[e][0];o.ey=M[e][1]}if(d){o.dx=M[d][0];o.dy=M[d][1]}return o};
const RI={abre:.9,sorr:1},FE={feliz:1,abre:.8,sorr:1};
const A={
 parado:{dur:9,k:[[0,{}],[1,{qx:-3}],[1.3,{lx:-1,qx:-4}],[1.7,{lx:-1,vira:-.85,hr:-.07,qx:-7,sob:.3}],[2.6,{lx:-1,vira:-.9,hr:-.09,qx:-7,sob:.5}],[2.9,{lx:.9,vira:-.3,qx:-2}],[3.4,{lx:1,vira:.85,hr:.07,qx:6}],[4.3,{lx:1,vira:.9,hr:.1,cima:.3,qx:7}],[4.8,{}],[5.5,{qx:-2,am:.02}],[5.8,{am:.07,cima:-.2,...H('c','c')}],[6.1,{am:-.05,feliz:1,abre:.55,hr:.1,cima:.3,qx:5,...H('q','q')}],[6.6,{am:.03,feliz:1,abre:.5,hr:-.07,qx:-5,...H('r','c')}],[7.1,{feliz:1,abre:.5,hr:.07,qx:4,...H('c','r')}],[7.7,{sorr:1}],[9,{}]]},
 oi:{dur:3.7,k:[[0,{}],[.2,{am:.15,cima:-.4,ly:.4,...H('c','c')}],[.44,{y:-36,am:-.1,hr:-.07,...RI,sob:1,...H('q','v')}],[.66,{y:0,am:.06,hr:-.08,...RI,sob:1,...H('c','v2')}],[.86,{hr:-.13,...RI,qx:-4,vira:.2,...H('c','v')}],[1.08,{hr:-.07,...RI,qx:2,vira:.2,...H('c','v2')}],[1.3,{hr:-.14,...RI,qx:-4,vira:.2,...H('c','v')}],[1.52,{hr:-.08,...RI,qx:2,vira:.2,...H('c','v2')}],[1.76,{hr:-.16,...RI,qx:-6,vira:.3,pisca:1,...H('c','v')}],[2.7,{hr:-.18,...RI,qx:-7,vira:.3,pisca:1,...H('c','v')}],[3.1,{am:.04,abre:.2}],[3.7,{}]]},
 comer:{dur:6.2,k:[[0,{it:0,...H('r','q'),lx:1,ly:-.7}],[.35,{it:.9,...H('r','q'),lx:1,ly:-.6,vira:.5,cima:.4,sob:1,abre:.4,larg:.7,qx:4}],[.5,{it:1,...H('r','f'),am:.09,lx:.9,ly:.3,vira:.4}],[.8,{it:1,...H('p','f'),lx:.9,ly:.3,vira:.5,abre:.5,sorr:.3,larg:.6,brilho:1,sob:1,qx:3}],[1.35,{it:1,...H('p','f'),lx:.9,ly:.3,vira:.5,abre:.6,sorr:.3,larg:.6,brilho:1,sob:1,qx:3,am:-.04}],[1.6,{it:1,...H('c','f'),cima:.5,hr:-.1,abre:1,vira:.3,am:-.05,qx:-3}],[1.8,{it:2,...H('c','b'),toc:1,cima:-.4,hr:.1,abre:.7,feliz:.8,vira:.25,am:.09}],[2.05,{it:2,...H('c','q'),feliz:1,vira:.1,hr:-.05,qx:-4}],[2.4,{it:2,...H('c','q'),feliz:1,hr:.07,qx:4}],[2.75,{it:2,...H('c','q'),feliz:1,hr:-.06,qx:-4}],[3.05,{it:2,...H('c','f'),cima:.5,hr:-.1,abre:1,vira:.3,lx:.8}],[3.25,{it:3,...H('c','bb'),toc:1,cima:-.3,abre:.3,feliz:1,am:.1,hr:.06}],[3.5,{it:3,...H('m','m'),feliz:1,hr:-.05,qx:-3}],[3.85,{it:3,...H('m','m'),feliz:1,hr:.06,qx:3}],[4.15,{it:3,...H('m','m'),fecha:.9,cima:-.6,am:.1,barr:.5}],[4.5,{it:3,...H('m','m'),feliz:1,abre:.8,cima:.5,am:-.05,barr:.5,hr:.05}],[5.4,{it:3,...H('m','m'),feliz:1,abre:.7,cima:.4,barr:.4,hr:-.07,qx:-4}],[6.2,{it:3}]]},
 beber:{dur:5,k:[[0,{it:0,...H('r','t'),lx:.8,ly:.6}],[.35,{it:1,...H('r','q'),vira:.35,lx:.9}],[.65,{it:1,...H('c','f'),am:.06,vira:.35,lx:.8,ly:.3}],[1,{it:1,...H('c','bb'),toc:1,abre:.3,sorr:.1,larg:.45,cima:.3,am:.02}],[1.35,{it:1,...H('c','bb'),toc:1,abre:.3,sorr:.1,larg:.45,cima:1,hr:-.17,fecha:1,am:-.05,qx:-4,nivel:.1}],[2.7,{it:1,...H('c','bb'),toc:1,abre:.3,sorr:.1,larg:.45,cima:1.1,hr:-.21,fecha:1,am:-.07,barr:.5,qx:-5,nivel:.75}],[3,{it:1,...H('c','f'),abre:.6,sorr:.1,larg:.55,am:.1,barr:.4,cima:-.3,sob:1,nivel:.75}],[3.3,{it:1,...H('c','q'),...FE,am:-.06,barr:.3,hr:.08,qx:4,nivel:.75}],[4.2,{it:1,...H('c','q'),...FE,hr:-.06,qx:-3,barr:.2,nivel:.75}],[4.6,{it:0,...H('r','t'),nivel:.75}],[5,{it:0,nivel:.75}]]},
 treinar:{dur:8.6,k:[[0,{}],[.35,{ly:1,cima:-.4,...H('q','q'),sob:.4}],[.8,{am:.24,cima:-.35,ly:.6,brava:.6,...H('ch','ch')}],[1.05,{am:.26,cima:-.3,brava:1,abre:.5,dentes:1,sorr:0,...H('ch','ch')}],[1.45,{am:-.03,brava:.7,abre:.3,sorr:.7,...H('hl','hl')}],[1.75,{am:.03,brava:.7,abre:.3,sorr:.7,...H('hl','hl')}],[2.15,{brava:.9,abre:.5,dentes:1,sorr:.1,hr:-.07,qx:-5,am:-.02,lx:1,...H('hl','hc')}],[2.6,{brava:.8,abre:.5,dentes:1,sorr:.1,hr:.07,qx:5,am:-.02,lx:-1,...H('hc','hl')}],[3.05,{brava:.9,abre:.5,dentes:1,sorr:.1,hr:-.07,qx:-5,am:-.02,lx:1,...H('hl','hc')}],[3.5,{brava:.9,abre:.5,dentes:1,sorr:.1,hr:.07,qx:5,am:-.02,lx:-1,...H('hc','hl')}],[3.95,{am:.06,brava:.8,abre:.3,sorr:.6,...H('hc','hc')}],[4.25,{am:.16,cima:-.3,brava:1,abre:.6,dentes:1,sorr:0,...H('hc','hc')}],[4.55,{am:-.04,cima:.1,brava:1,abre:.6,dentes:1,sorr:0,...H('hm','hm')}],[4.85,{am:-.1,cima:.4,brava:.5,...RI,...H('hx','hx')}],[5.15,{am:-.07,...FE,cima:.4,...H('hx','hx')}],[5.9,{am:-.05,...FE,cima:.35,hr:-.05,qx:-3,...H('hx','hx')}],[6.2,{am:.03,abre:.5,feliz:.2,...H('hm','hm')}],[6.5,{am:.08,abre:.5,...H('hc','hc')}],[6.85,{am:.1,ly:.7,abre:.3,...H('hl','hl')}],[7.25,{...RI,sob:.6,qx:4,hr:.08,...H('c','n')}],[8,{...RI,sob:.6,qx:4,hr:.1,pisca:1,...H('c','n')}],[8.6,{}]]},
 fraco:{dur:7,k:[[0,{pena:.8,sono:.75,sorr:-.4,abre:.35,larg:.7,cima:-.4,am:.08,hr:.05,ly:.3}],[1.6,{pena:.9,sono:.8,sorr:-.4,abre:.5,larg:.7,cima:-.5,am:.11,hr:.12,qx:6,ly:.5}],[2.4,{pena:.9,sono:.7,sorr:-.5,abre:.4,larg:.7,cima:-.2,am:.06,hr:-.02,qx:-2}],[3.3,{pena:.9,sono:.8,sorr:-.4,abre:.5,larg:.7,cima:-.5,am:.11,hr:-.12,qx:-7,ly:.5,...H('m','r')}],[4.2,{pena:1,fecha:.75,sorr:-.6,abre:0,larg:.8,cima:-.7,am:.02,hr:-.08,qx:-4,...H('m','m')}],[4.9,{pena:1,fecha:.4,sorr:-.6,abre:.55,larg:.5,cima:-.8,am:.15,hr:-.04,...H('m','m')}],[5.7,{pena:1,sono:.6,sorr:-.5,abre:.2,larg:.7,cima:.1,ly:-.5,am:.08,hr:.04}],[7,{pena:.8,sono:.75,sorr:-.4,abre:.35,larg:.7,cima:-.4,am:.08,hr:.05,ly:.3}]]},
 dormir:{dur:5.2,k:[[0,{...H('m','m'),fecha:1,hr:.15,cima:-.7,am:.09,sorr:.7,larg:.7,qx:3,pena:.2}],[2.6,{...H('m','m'),fecha:1,hr:.2,cima:-.55,am:0,abre:.16,sorr:.3,larg:.4,barr:.5,qx:5,pena:.2}],[5.2,{...H('m','m'),fecha:1,hr:.15,cima:-.7,am:.09,sorr:.7,larg:.7,qx:3,pena:.2}]]},
 festa:{dur:5.2,k:[[0,{}],[.2,{susto:1,abre:.5,sorr:0,larg:.5,sob:1,am:-.06,...H('q','q')}],[.52,{am:.23,brilho:1,cima:-.4,abre:.3,...H('c','c')}],[.86,{y:-78,am:-.12,...RI,brilho:1,sob:1,cima:.4,pe:20,pd:8,...H('a','a')}],[1.18,{y:0,am:.05,...FE,...H('a2','a2')}],[1.4,{am:.16,...FE,...H('c','c')}],[1.7,{y:-52,am:-.09,...FE,cima:.3,pe:6,pd:18,hr:.08,...H('a','a')}],[1.98,{y:0,am:.05,...FE,...H('a2','a2')}],[2.3,{...FE,hr:-.12,qx:-9,pd:12,...H('c','a')}],[2.65,{...FE,hr:.12,qx:9,pe:12,...H('a','c')}],[3,{...FE,hr:-.12,qx:-9,pd:12,...H('c','a')}],[3.35,{...FE,hr:.12,qx:9,pe:12,...H('a','c')}],[3.75,{...FE,cima:.5,am:-.05,...H('a','a')}],[4.4,{...FE,cima:.4,am:-.02,hr:.05,...H('a','a')}],[5.2,{}]]},
 danca:{dur:3.2,k:[[0,{...FE,qx:-10,hr:.1,pd:10,...H('f','q')}],[.4,{...FE,qx:10,hr:-.1,pe:10,am:.05,...H('q','f')}],[.8,{...FE,qx:-10,hr:.1,pd:10,...H('f','q')}],[1.2,{...FE,qx:10,hr:-.1,pe:10,am:.05,...H('q','f')}],[1.6,{...FE,qx:-8,hr:-.12,pd:12,vira:.5,...H('c','a')}],[2,{...FE,qx:8,hr:.12,pe:12,am:.05,vira:-.5,...H('a','c')}],[2.4,{...FE,qx:-8,hr:-.12,pd:12,vira:.5,...H('c','a')}],[2.8,{...FE,qx:8,hr:.12,pe:12,am:.05,vira:-.5,...H('a','c')}],[3.2,{...FE,qx:-10,hr:.1,pd:10,...H('f','q')}]]},
 correr:{dur:4,k:[[0,{vira:.35,abre:.5,sorr:1,tomba:.03}],[2,{vira:.45,abre:.75,sorr:1,tomba:.04,brava:.2}],[3,{vira:.3,feliz:1,abre:.7,tomba:.03}],[4,{vira:.35,abre:.5,sorr:1,tomba:.03}]]},
 carinho:{dur:3.6,k:[[0,{}],[.3,{am:.13,cima:-.3,feliz:1,abre:.2,...H('p','p')}],[.8,{am:.1,hr:.16,feliz:1,abre:.4,qx:5,cima:.2,...H('p','p')}],[1.4,{am:.1,hr:-.16,feliz:1,abre:.4,qx:-5,cima:.2,...H('p','p')}],[2,{am:.1,hr:.16,feliz:1,abre:.4,qx:5,cima:.2,...H('p','p')}],[2.6,{am:-.04,hr:0,...FE,cima:.4,...H('q','q')}],[3.6,{}]]},
 alongar:{dur:4.2,k:[[0,{}],[.4,{am:.1,cima:-.4,sono:.4,...H('c','c')}],[1.1,{am:-.13,cima:.6,fecha:.8,abre:.9,sorr:.1,larg:.6,...H('up','up')}],[1.6,{am:-.16,cima:.7,fecha:1,abre:1,sorr:.1,larg:.6,qx:-6,hr:-.1,...H('up','up')}],[2.2,{am:-.15,cima:.6,fecha:1,abre:.7,sorr:.3,larg:.7,qx:7,hr:.12,...H('up','up')}],[2.7,{am:.1,cima:-.2,sob:.6,...H('q','q')}],[3.1,{am:-.03,feliz:1,abre:.4,hr:.06}],[4.2,{}]]},
 triste:{dur:6,k:[[0,{pena:1,sorr:-.8,cima:-.6,ly:.8,am:.07,larg:.8}],[1.8,{pena:1,sorr:-.8,cima:-.7,ly:.9,am:.05,hr:.09,vira:-.4,larg:.8,qx:-4}],[2.4,{pena:1,sorr:-1,cima:-.4,ly:.9,am:-.04,hr:.08,vira:-.4,fecha:.5,larg:.8,qx:-4}],[3,{pena:1,sorr:-1,cima:-.9,ly:.9,am:.12,hr:.1,vira:-.4,fecha:.3,abre:.12,larg:.5,qx:-3}],[3.9,{pena:1,sorr:-.6,cima:.1,ly:-.6,am:.04,hr:-.07,larg:.8,...H('p','p')}],[5.1,{pena:1,sorr:-.6,cima:.15,ly:-.6,am:.04,hr:-.09,larg:.8,...H('p','p')}],[6,{pena:1,sorr:-.8,cima:-.6,ly:.8,am:.07,larg:.8}]]},
 anotar:{dur:4.6,k:[[0,{...H('bo','p'),cima:-.4,ly:.9,vira:-.2}],[2,{...H('bo','p'),cima:-.5,ly:1,vira:-.3,larg:.7,hr:.04}],[2.4,{...H('bo','p'),cima:.4,sob:1,vira:.3,hr:.13,abre:.6,qx:4}],[3.8,{...H('bo','p'),cima:.4,sob:.8,vira:.3,hr:.15,abre:.4,qx:4}],[4.6,{...H('bo','p'),cima:-.4,ly:.9,vira:-.2}]]},
 latir:{dur:3,k:[[0,{}],[.24,{am:.12,cima:-.35,brava:.25,...H('q','q')}],[.42,{y:-16,am:-.08,cima:.4,abre:1,sorr:.6,sob:.6,hr:-.06,qx:-3,...H('q','q')}],[.62,{am:.08,cima:-.2,abre:.15,...H('q','q')}],[.8,{y:-16,am:-.08,cima:.4,abre:1,sorr:.6,sob:.6,hr:.07,qx:4,...H('q','q')}],[1,{am:.1,cima:-.25,abre:.15,...H('q','q')}],[1.22,{y:-26,am:-.1,cima:.5,abre:1,sorr:.6,sob:.8,hr:-.04,...H('q','q')}],[1.5,{am:.06,...FE,hr:.07,...H('r','c')}],[2.3,{...FE,hr:-.06,qx:-4}],[3,{}]]},
 uivar:{dur:4.6,k:[[0,{}],[.45,{am:.14,cima:-.5,fecha:.4,sorr:.2,...H('c','c')}],[1,{am:-.1,cima:1.15,fecha:1,abre:.42,sorr:-.1,larg:.52,hr:-.16,qx:-4,...H('m','m')}],[1.7,{am:-.12,cima:1.2,fecha:1,abre:.5,sorr:-.1,larg:.52,hr:-.12,qx:-2,...H('m','m')}],[2.6,{am:-.1,cima:1.15,fecha:1,abre:.44,sorr:-.1,larg:.52,hr:-.19,qx:-5,...H('m','m')}],[3,{am:.08,cima:-.1,sob:.6,...H('q','q')}],[3.4,{...FE,hr:.08,qx:4,...H('r','c')}],[4.6,{}]]},
 sacudir:{dur:3,k:[[0,{}],[.35,{am:.12,cima:-.4,fecha:.9,...H('c','c')}],[.6,{am:.03,fecha:1,sorr:.4,...H('f','f')}],[1.9,{am:.03,fecha:1,sorr:.4,...H('f','f')}],[2.15,{am:-.05,sob:.8,susto:.3,...H('q','q')}],[2.5,{...FE,hr:.06}],[3,{}]]},
 toque:{dur:2.8,k:[[0,{}],[.13,{y:-18,am:-.08,susto:.8,abre:.6,sorr:.4,sob:1,...H('q','q')}],[.4,{am:.12,...FE,hr:.12,qx:6,...H('p','p')}],[.62,{am:.05,...FE,hr:-.1,qx:-6,cima:.3,...H('p','p')}],[.84,{am:.12,...FE,hr:.12,qx:6,...H('p','p')}],[1.06,{am:.05,...FE,hr:-.1,qx:-6,cima:.3,...H('p','p')}],[1.28,{am:.12,...FE,hr:.1,qx:5,...H('p','p')}],[1.7,{am:-.03,...FE,cima:.4,...H('q','q')}],[2.8,{}]]},
 pensar:{dur:4.4,k:[[0,{}],[.45,{...H('m','b'),toc:1,ly:-.9,lx:.7,vira:.3,hr:.12,sorr:-.1,larg:.6,sob:.4}],[1.4,{...H('m','b'),toc:1,ly:-.9,lx:.8,vira:.35,hr:.15,sorr:-.2,larg:.6,sob:.3,am:.03}],[2.1,{...H('m','b'),toc:1,ly:-.8,lx:-.8,vira:-.35,hr:-.1,sorr:-.1,larg:.6,sob:.6}],[2.55,{y:-12,am:-.08,...RI,sob:1,brilho:1,cima:.4,...H('c','v2')}],[3.4,{...RI,sob:.8,brilho:1,hr:-.08,...H('c','v2')}],[4.4,{}]]},
 mexer:{dur:4,k:[[0,{...H('p','p'),cima:-.3,ly:.8,sorr:.8}],[1.6,{...H('p','p'),cima:-.4,ly:.9,hr:.05,sorr:.8}],[2.2,{...H('p','p'),cima:.2,feliz:1,abre:.3,hr:-.07,qx:-3}],[3.1,{...H('p','p'),cima:.2,feliz:1,abre:.4,hr:.07,qx:3}],[4,{...H('p','p'),cima:-.3,ly:.8,sorr:.8}]]},
 salto:{dur:1.3,k:[[0,{y:22,am:-.18,...RI,brilho:1,sob:1,cima:.5,pe:10,pd:3,...H('a','a')}],[.4,{y:-128,am:-.05,...RI,brilho:1,sob:1,cima:.5,pe:20,pd:6,...H('a','a')}],[.86,{y:0,am:.02,...RI,sob:.6,...H('a2','a2')}],[1.05,{am:.12,...FE,...H('q','q')}],[1.3,{...FE}]]}
};
const CAN=Object.keys(D);
/* curva única por canal: passa pelas poses sem parar nelas */
for(const n in A){const k=A[n].k,c=A[n].c={},N=k.length;for(const h of CAN){const y=k.map(q=>q[1][h]??D[h]);if(y.every(v=>v===y[0])){c[h]=y[0];continue}const d=[],m=[0];for(let i=0;i<N-1;i++)d[i]=(y[i+1]-y[i])/(k[i+1][0]-k[i][0]);
  for(let i=1;i<N-1;i++)m[i]=d[i-1]*d[i]<=0?0:3*d[i-1]*d[i]*2/((d[i-1]+d[i])*3)/1;m[N-1]=0;if(n==='danca'||n==='correr'){m[0]=m[N-1]=0}c[h]={y,m}}}
function ler(no,u,o){const a=A[no],k=a.k;let i=0;while(i<k.length-2&&k[i+1][0]<=u)i++;const h=k[i+1][0]-k[i][0],t=cl((u-k[i][0])/h),t2=t*t,t3=t2*t,p=2*t3-3*t2+1,q=t3-2*t2+t,r=3*t2-2*t3,s=t3-t2;for(const n of CAN){const c=a.c[n];o[n]=typeof c==='number'?c:p*c.y[i]+q*h*c.m[i]+r*c.y[i+1]+s*h*c.m[i+1]}return o}
/* mola de cada parte: [vezes por segundo, freio] */
const MOLA={qx:[3.2,.7],am:[4.6,.42],tomba:[3,.6],hr:[3.4,.5],vira:[4.4,.72],cima:[4,.6],lx:[13,1],ly:[13,1],fecha:[11,1],feliz:[12,.95],brava:[7,.8],sob:[6,.55],pena:[4,.8],susto:[11,.7],brilho:[7,.6],sono:[5,1],pisca:[14,1],abre:[8,.62],sorr:[7,.8],larg:[8,.7],dentes:[14,1],barr:[3,.4],ex:[4.6,.58],ey:[4.6,.58],dx:[4.6,.58],dy:[4.6,.58]};
const DIR=['y','pe','pd','fe','fd','it','nivel','toc'];
const SONS={parado:"6.15 cao_hum*.7",oi:".02 vup*.6, .42 cao_late, .67 passo, 1.08 rabo, 1.52 rabo, 1.8 cao_hum*.6",
 comer:".1 vup*.6, .4 cao_fareja, .85 cao_hum*.7, 1.78 croc1, 2.05 mastiga1, 2.45 mastiga2, 2.8 mastiga1*.8, 3.22 croc2, 3.5 mastiga2, 3.85 mastiga1, 4.12 gole1*.8, 4.42 cao_late2*.9, 4.5 brilho*.5, 5 rabo",
 beber:".3 tampa*.8, 1.4 gole1, 1.7 gole2, 2 gole3, 2.3 gole4, 2.6 gole2@.92, 3.02 cao_ofega*.8, 3.35 brilho*.5, 4.2 cao_hum*.7",
 treinar:".95 ferro*.8, 1.05 cao_hum2, 2.12 peso*.35, 2.3 cao_ofega*.6, 2.6 peso*.35, 3.05 peso*.35, 3.5 peso*.35, 4.25 cao_rosna, 4.85 ferro2*.6, 5.15 cao_late, 7.02 pesado, 7.06 ferro, 7.25 ferro2*.4, 7.4 cao_late2, 7.5 brilho*.6",
 fraco:"1.5 cao_ofega*.5, 4.85 cao_gane*.7@.9",dormir:".2 cao_ronco*.6, 2.8 cao_ronco2*.5",
 festa:".2 cao_au*.8, .56 salta, .6 cao_auau, 1.18 pesado*.5, 1.42 salta@1.12, 1.98 pesado*.5, 2.05 torcida*.55, 2.3 brilho, 2.65 rabo, 3 rabo, 3.8 cao_late3",
 danca:".05 peito1*.7, .4 peito2*.7, .8 peito1*.7, 1.2 peito2*.7, 1.6 peito1*.7, 1.62 cao_hum*.7, 2 peito2*.7, 2.4 peito1*.7, 2.8 peito2*.7",
 correr:[...Array(14)].map((_,i)=>`${(.1+i*.2778).toFixed(2)} passo*.7@${i%2?.94:1.05}`).join(', ')+", 2.02 cao_ofega*.5",
 carinho:".2 cao_hum, .5 rabo, .8 carinho*.8, .95 rabo, 1.4 rabo, 1.6 cao_hum2*.7@1.15, 1.85 carinho*.8, 2.3 rabo, 2.7 cao_late*.8",alongar:".55 cao_boceja, 2.72 rabo, 3.1 cao_hum*.6",triste:".3 cao_gane, 2.95 cao_gane2*.8, 5 cao_ofega*.35",
 anotar:".1 pano*.6, 1 pano*.4, 2.4 brilho*.6, 2.5 cao_hum",salto:".02 vup2, .1 cao_au, .86 pesado*.7",latir:".4 cao_late, .78 cao_late2, 1.2 cao_late3, 1.7 rabo, 2.1 rabo",uivar:".3 cao_fareja*.6, 1 cao_uivo, 3.42 cao_hum",
 sacudir:".3 cao_hum2*.7, .55 pano2, .75 vup*.7, .95 pano2, 1.15 vup*.7@1.1, 1.35 pano2, 1.55 vup*.7, 1.75 pano, 2.3 cao_late*.8",toque:".05 cao_au@1.12, .4 cao_hum@1.2, .62 rabo, .84 cao_hum2@1.25, 1.06 rabo, 1.28 cao_hum@1.25, 1.75 cao_late2, 2.1 rabo",
 pensar:".45 cao_hum2*.8, 1.5 cao_fareja*.6, 2.52 brilho, 2.6 cao_late",mexer:".3 madeira*.35@1.3, 1.2 madeira*.35@1.2, 1.9 cao_fareja*.7, 2.6 madeira*.35@1.3, 3.4 madeira*.35@1.2"};
for(const n in SONS)A[n].s=SONS[n].split(',').map(q=>{const m=q.trim().match(/^([\d.]+) (\w+)(?:\*([\d.]+))?(?:@([\d.]+))?$/);if(!m||+m[1]>=A[n].dur)throw new Error('som errado: '+n+' '+q);return{t:+m[1],p:m[2],v:+(m[3]||1),r:+(m[4]||1)}});
const CICLO={dormir:1,danca:1,correr:1,triste:1,fraco:1,mexer:1,parado:1};
class Ator{
  constructor(f=0,no='parado'){this.fase=f;this.no=no;this.t=0;this.u=0;this.s={...D};this.v={};for(const n of CAN)this.v[n]=0;this.o={};this.oe=this.od=this.rab=this.oe2=this.od2=this.tp=this.vtp=0;this.hist=Array(64).fill(0);this.hi=0;this.ht=0;this.seco=0;this.voe=this.vod=this.vrab=0;this.pis=1.2;this.pf=0;this.alt=[-1,1].map(()=>({y:-24,v:0}));this.presa=0;this.depois=null}
  faz(no,depois='parado'){if(!A[no])return;this.y0=this.s.y;this.no=no;this.u=0;this.depois=depois;this.alt=[-1,1].map(()=>({y:-24,v:0}));this.presa=0}
  anda(dt){dt=Math.min(.1,dt);if(!(dt>0))return;/* dois quadros no mesmo instante: nada a andar */const n=Math.max(1,Math.ceil(dt*150)),h=dt/n;for(let i=0;i<n;i++)this.passo(h)}
  passo(h){
    this.t+=h;{const k=1-Math.exp(-h*14);this.ox=(this.ox||0)+((this.tx||0)-(this.ox||0))*k;this.oy=(this.oy||0)+((this.ty||0)-(this.oy||0))*k}const u0=this.u;this.u+=h;const a=A[this.no];if(this.som&&a.s)for(const e of a.s)if(e.t>u0&&e.t<=this.u)this.som(e);if(this.u>=a.dur){if(this.depois){const d=this.depois;this.no=d;this.depois=null;this.u=0}else this.u-=A[this.no].dur}
    this.seco+=((this.alvoSeco||0)-this.seco)*Math.min(1,h*2.2);const o=ler(this.no,this.u,this.o),s=this.s,v=this.v,no=this.no;
    if(no==='correr'){const f=this.t*PI*3.6;o.y=-Math.abs(S(f))*15;o.am+=Math.cos(f*2)*.045;o.pe=Math.max(0,S(f))*34;o.pd=Math.max(0,-S(f))*34;o.fe=Math.cos(f)*10;o.fd=-Math.cos(f)*10;o.ex=-54+S(f)*24;o.dx=54+S(f)*24;o.ey=-84+S(f)*26;o.dy=-84-S(f)*26;o.hr+=S(f)*.05;o.qx=S(f)*4}
    if(no==='sacudir'&&this.u>.45&&this.u<2.05){const e=S(cl((this.u-.45)/1.6)*PI),f=this.t*PI*9;o.hr+=S(f)*.62*e;o.qx+=S(f-.8)*12*e;o.vira+=S(f+.5)*1.1*e}
    if(no==='mexer'){o.dx+=Math.cos(this.t*7)*13;o.dy+=S(this.t*7)*5}
    for(const n of DIR)if(n!=='y')s[n]=o[n];
    const ya=s.y;s.y=o.y;const vy=(s.y-ya)/h;if(this.y0){/* troca no meio do pulo cai sem saltar */this.y0*=Math.exp(-h*11);if(Math.abs(this.y0)<.3)this.y0=0;s.y+=this.y0}
    if(ya<-.6&&s.y>=-.6&&no!=='correr')v.am+=cl(Math.abs(vy)/260,0,1.6)*2.2;
    for(const n in MOLA){const[f,z]=MOLA[n],w=2*PI*f;v[n]+=((o[n]-s[n])*w*w-2*z*w*v[n])*h;s[n]+=v[n]*h}
    /* orelhas e rabo: balançam com o movimento, cada um no seu tempo */
    const alvo=-cl(vy,-700,700)*.0011-s.susto*.35+s.pena*.12,hv=v.hr*.16,we=2*PI*2.7,wd=2*PI*2.45,ac=v.am*-.22;
    this.voe+=((alvo-hv*-1+ac-this.oe)*we*we-2*.26*we*this.voe)*h;this.oe+=this.voe*h;this.vod+=((alvo-hv+ac-this.od)*wd*wd-2*.26*wd*this.vod)*h;this.od+=this.vod*h;
    this.oe=cl(this.oe,-.6,.5);this.od=cl(this.od,-.6,.5);
    this.al=(this.al||0)+((s.feliz>.4||s.abre>.6?1:0)-(this.al||0))*h*5;this.fr=(this.fr||0)+h*lerp(3.2,15,this.al);
    const ra=S(this.fr)*lerp(.09,.24,this.al)-s.pena*.7-v.qx*.0016+cl(vy,-500,500)*.0006,wr=2*PI*2.6;this.vrab+=((ra-this.rab)*wr*wr-2*.4*wr*this.vrab)*h;this.rab+=this.vrab*h;
    this.ht+=h;while(this.ht>=1/120){this.ht-=1/120;this.hi=(this.hi+1)&63;this.hist[this.hi]=this.rab}
    this.oe2+=(this.voe*.05-this.oe2)*h*14;this.od2+=(this.vod*.05-this.od2)*h*14;{const w=2*PI*3.1,a=v.hr*-.13+cl(vy,-500,500)*.0002+v.qx*-.003;this.vtp+=((a-this.tp)*w*w-2*.24*w*this.vtp)*h;this.tp+=this.vtp*h}
    /* piscadas em intervalos irregulares */
    if(this.t>this.pis){this.pf+=h;if(this.pf>.24){this.pf=0;this.pis=this.t+1.6+((S(this.t*91.7)*.5+.5)*3.6)}}
    /* halteres: no chão, na mão, e caem com peso */
    if(no==='treinar'){const u=this.u;this.presa=u>.95&&u<6.95;this.alt.forEach((b,i)=>{if(this.presa){b.v=0;b.y=null}else{if(b.y==null){b.y=i?s.dy:s.ey;b.x=i?s.dx:s.ex}b.v+=1900*h;b.y+=b.v*h;if(b.y>-24){b.y=-24;if(b.v>120){b.v*=-.34;v.am+=.3}else b.v=0}}})}
  }
  pose(){const p={...this.s},t=this.t,r=S(t*2.1);p.t=t;p.u=this.u;p.no=this.no;p.am+=r*.012;p.hy=r*1.8+S(t*2.1-.7)*.8;p.barr+=r*.14;p.oe=this.oe+S(t*2.1-1)*.022;p.od=this.od+S(t*2.1-1.3)*.022;p.rab=this.rab;p.alt=this.alt;p.presa=this.presa;p.seco=this.seco;p.oe2=this.oe2;p.od2=this.od2;p.tp=this.tp+S(t*1.7)*.02;p.rh=i=>this.hist[(this.hi-Math.round(i*2.6))&63];p.hr+=S(t*.9)*.012;p.qx+=S(t*.75)*1.1;p.vira+=S(t*.6)*.03;
    p.ex+=r*.8;p.dx-=r*.8;p.ey+=S(t*2.1-.5)*1.2;p.dy+=S(t*2.1-.5)*1.2;
    if(this.pf&&p.fecha<.3&&p.feliz<.4&&p.pisca<.3){const f=this.pf;p.fecha=Math.max(p.fecha,f<.07?f/.07:f<.11?1:1-EZ.io((f-.11)/.13))}
    p.lx=cl(p.lx+(this.ox||0),-1,1);p.ly=cl(p.ly+(this.oy||0),-1,1);p.vira=cl(p.vira+(this.ox||0)*.45*(1-p.toc),-1,1);p.am=cl(p.am,-.22,.3);p.abre=cl(p.abre,0,1.05);p.fecha=cl(p.fecha);const u=p.u,m=this.no==='comer'&&((u>2&&u<3)||(u>3.4&&u<4.05));this.ms=(this.ms||0)+((m?1:0)-(this.ms||0))*.2;p.mast=this.ms>.4;return p}
}

let semS=false;const PADRAO={roupa:'cachecol',cabeca:'topete',oculos:'nenhum',pele:'duo',quem:''};
/* os personagens novos (personas.js) usam as mesmas poses, objetos e acessórios */
const ACESS={pc:null,semS:false,oculos:v=>oculos(v),chapeu(p){const c=VS.cabeca;if(c==='faixa')faixa(p);if(c==='bone')bone(0);if(c==='chef'){chefe(0);chefe(1)}if(c==='coroa'){coroa(0);coroa(1)}if(c==='fone')fone()},
 pescoco(C,p,q,s){const r=VS.roupa,J=JAQ[r];if(r!=='medalha'&&r!=='plumas'&&r!=='regata'&&!J)return;X.save();X.translate(q[0],q[1]);X.scale(s,s);F={...F,pesc:-124,bn:1};X.translate(0,124);if(r==='medalha')medalha(p);else if(r==='plumas')boa(p);else{const w=S(p.t*2.1-.9)*1.5,n=pt(`M-40 -131C-22 -117 22 -117 40 -131C45 -122 42 -114 36 -110C32 -100 18 -84 ${5+w} -78C-8 -86 -26 -100 -34 -110C-42 -114 -45 -122 -40 -131Z`),c=J||['#ffffff',VD];fi(n,c[0]);clip(n,()=>{fi(pt('M50 -120C30 -100 16 -90 5 -76L60 -80Z'),c[1]);st(pt('M-34 -119C-16 -106 16 -106 35 -119'),4.5,c[1])});fi(pt('M7 -104L-3 -92H4L1 -82L12 -95H5Z'),J?'#ffd43b':VD)}X.restore()}};
function caramelo(p,fs){
  F=fase(fs,p.seco);if(VS.quem&&self.PERSONA){ACESS.pc=pc;ACESS.semS=semS;if(PERSONA.desenha(X,p,fs,VS,ACESS))return}pele(p.seco);const ax=1+p.am*.8,ay=1-p.am,t=p.t,no=p.no,oy=F.oy,U=p.u;
  X.save();X.scale(F.e,F.e);if(!semS){const a=cl(1+p.y/190,.4);X.globalAlpha=.15*a;fi(el(p.qx*.4,3,(78+F.mus*22)*a,12*a),'#3a1c10');X.globalAlpha=1}
  X.translate(0,p.y);
  /* quadril desloca, pés ficam; o tronco inclina junto */
  const T2=f=>{X.save();X.translate(p.qx,0);X.transform(1,0,-p.qx*.004-p.tomba,1,0,0);X.scale(ax,ay);f();X.restore()};
  const cy=F.pesc-66*F.hs;
  const mp=(x,y)=>{const n=F.pesc,k=Math.sign(x)||1,X0=Math.abs(x);let Y,xx;if(y>-118){Y=y*n/-124;xx=X0*lerp(F.W,.55+.45*F.W,cl((X0-56)/40));if(y>-50)Y=y*(1+(n/-124-1)*.4)}else{Y=n+(y+124)*F.hs;xx=X0<45?X0*F.hs:X0*(.55+.45*F.W)}
    if(no==='treinar'&&y>-50)Y=lerp(Y,y,cl((y+50)/20));
    let hx=k*xx*(ax*.5+.5)+p.qx*(1+Y*-.004),hy=no==='treinar'&&y>-50?Y:Y*ay;
    /* a mão contorna a cabeça em vez de passar por dentro */
    const f=1-p.toc;if(f>0){const C=p.qx*(1-cy*.004),A=118*F.hs*(1+p.am*.3),Bb=88*F.hs,u=(hx-C)/A,v=(hy-cy)/Bb,q=Math.hypot(u,v);if(q<1){const nx=Math.abs(u)<.35?k*.35:u,m=Math.hypot(nx,v);hx=lerp(hx,C+nx/m*A,f);hy=lerp(hy,cy+v/m*Bb,f)}}
    return[hx,hy]};
  const omb=k=>[k*F.ox*ax+p.qx*(1-oy*.004),oy*ay],mq=k=>k<0?mp(p.ex,p.ey):mp(p.dx,p.dy);
  const br=k=>{const o=omb(k),q=mq(k),L=Math.hypot(q[0]-o[0],q[1]-o[1]),s=EZ.io(cl((o[1]+10-q[1])/80)),fo=Math.max(0,F.L-L)*.42;return{q,o,s,sobe:s>.75,...membro(o,q,k*lerp(-fo-5,fo*.6+5,s),F.r0,F.r1,F.rm)}};
  const B={'-1':br(-1),1:br(1)},pern=[-1,1].map(k=>{const l=k<0?p.pe:p.pd,q=[k*F.px+(k<0?p.fe:p.fd),-13-l];return{k,q,...membro([k*F.qx*ax*F.cx+p.qx,F.qy*ay],q,k*-3-l*k*.35,F.pr+1,F.pr-3,F.pr-1)}});
  const pe=k=>pt(`M${-k*15} 6C${-k*19} -8 ${-k*8} -17 ${k*3} -16C${k*22} -15 ${k*32} -5 ${k*30} 6C${k*28} 13 ${-k*12} 13 ${-k*15} 6Z`);
  const J=JAQ[VS.roupa],punho=k=>{const b=B[k];clip(b.p,()=>em(b.q[0],b.q[1],b.ang,()=>{fi(pt('M-22 -40H-6V40H-22Z'),J[1])}))};
  const segura=k=>no==='treinar'&&(p.presa||U>.6&&U<1)||no==='anotar'||no==='mexer'||(k>0&&(no==='beber'&&p.it>.4||no==='comer'&&p.it>.7&&U<3.3))||no==='correr'||(no==='treinar'&&U>7);
  const maoDe=(k,m)=>{const b=B[k];em(b.q[0],b.q[1],0,()=>mao([0,0],b.ang,k,!segura(k)&&(b.sobe||p.susto>.5||no==='oi'&&k>0&&U>.3&&U<3),m),F.mao)};
  const some=(q,c1,c2)=>{fi(q,c2);clip(q,()=>{X.translate(-5,-4);fi(q,c1);st(q,2,c1)})};
  const item=k=>k>0&&(no==='comer'||no==='beber');
  const halt=k=>{const b=B[k],a=p.alt[k<0?0:1],na=p.presa,x=na?b.q[0]:(a.x!=null?mp(a.x,-62)[0]:k*98*F.W),y=na?b.q[1]+5*F.mao:a.y;em(x,y,na?cl((b.q[0]-b.o[0])*k-60,-30,60)*.0012*k:0,()=>{X.scale(1,1);pc.halter()},L3(F.f,.92,1.02,1.2));if(na){maoDe(k,0);maoDe(k,1)}};
  const foraCab=()=>{const e=new Path2D();e.rect(-900,-1200,1800,1500);e.addPath(CAB,new DOMMatrix().translate(p.qx,0).multiply(new DOMMatrix([1,0,-p.qx*.004-p.tomba,1,0,0])).scale(ax,ay).translate(p.qx*.15,F.pesc+p.hy).scale(F.hs*(1-p.am*.4),F.hs*(1+p.am*.6)).rotate(p.hr*180/PI).translate(0,-66).scale(1.085,1.1).translate(0,0));X.clip(e,'evenodd')};
  /* trecho do braço que passa na frente das orelhas ou do rosto */
  const frente=k=>{const b=B[k],o=b.o,q=b.q;X.save();if(p.toc>.02&&k>0){const mx=lerp(o[0],q[0],.42),my=lerp(o[1],q[1],.42),a=Math.atan2(q[1]-o[1],q[0]-o[0]);X.beginPath();X.save();X.translate(mx,my);X.rotate(a);X.rect(0,-300,600,600);X.restore();X.clip()}
    else foraCab();
    solto(k);if(!(p.toc>.02&&k>0))costura(k);X.restore()};
  const solto=k=>{st(B[k].p,14.5);maoDe(k,0);some(B[k].p,J?J[0]:C1,J?J[1]:C2);if(J)punho(k);maoDe(k,1)};
  if(VS.roupa==='capa')T2(()=>capa(p));
  T2(()=>em(0,-(F.pesc+124)*.2,0,()=>rabo(p),L3(F.f,.9,1,1.08)));
  for(const g of pern){st(g.p,O*2);em(g.q[0],g.q[1]+4,0,()=>st(pe(g.k),O*2-2),F.pe)}
  const TC=f=>T2(()=>{X.scale(F.cx,1);f()});TC(()=>st(F.corpo,O*2));for(const g of pern)some(g.p,C1,g.k>0?C2:C1);
  TC(()=>{fi(F.corpo,C1);clip(F.corpo,()=>{fi(pt('M90 -150C36 -90 70 -36 10 -6H100Z'),C2);X.save();X.translate(0,-50);X.scale(1+p.barr*.06,1+p.barr*.035);X.translate(0,50);fi(F.barr,CR);clip(F.barr,()=>fi(pt('M60 -120C28 -70 44 -34 6 -12H70Z'),CR2));
    if(F.mus>.05){X.globalAlpha=F.mus*.9;st(pt('M0 -122V-96M-37 -92C-30 -82 -8 -82 0 -92C8 -82 30 -82 37 -92'),4.5,'#e3bf92');st(pt('M0 -76V-36M-15 -66C-9 -62 -5 -62 0 -66C5 -62 9 -62 15 -66M-13 -48C-8 -44 -4 -44 0 -48C4 -44 8 -44 13 -48'),3.6,'#e8c9a0');X.globalAlpha=1}X.restore();if(J)jaqueta(J);else if(VS.roupa==='regata')regata()});});
  for(const g of pern)em(g.q[0],g.q[1]+4,0,()=>{const q=pe(g.k);fi(q,CR);clip(q,()=>fi(el(g.k*8+8,12,28,8),CR2));st(pt(`M${g.k*12} 7C${g.k*13} 3 ${g.k*13} 1 ${g.k*12} -2M${g.k*21} 6C${g.k*22} 3 ${g.k*22} 1 ${g.k*21} -1`),3.6)},F.pe);
  const cab=()=>T2(()=>{X.translate(p.qx*.15,F.pesc+p.hy);X.scale(F.hs*(1-p.am*.4),F.hs*(1+p.am*.6));X.rotate(p.hr);X.translate(0,-66);cabeca(p)});
  const band=()=>VS.roupa==='medalha'?T2(()=>medalha(p)):VS.roupa==='plumas'?T2(()=>boa(p)):VS.roupa!=='cachecol'&&VS.roupa!=='capa'?0:T2(()=>{X.translate(0,F.pesc);X.rotate(p.hr*.25);X.scale(F.bn,F.bn);X.translate(0,124);const w=S(t*2.1-.9)*1.5-cl((p.od-.02)*14,-7,7),n=pt(`M-40 -131C-22 -117 22 -117 40 -131C45 -122 42 -114 36 -110C32 -100 18 -84 ${5+w} -78C-8 -86 -26 -100 -34 -110C-42 -114 -45 -122 -40 -131Z`);st(n,O*2-3);const c1=VS.roupa==='capa'?'#ef4b3c':VD,c2=VS.roupa==='capa'?'#bf2f27':VD2;fi(n,c1);clip(n,()=>{fi(pt('M50 -120C30 -100 16 -90 5 -76L60 -80Z'),c2);st(pt('M-34 -119C-16 -106 16 -106 35 -119'),4.5,c2)});fi(pt('M7 -104L-3 -92H4L1 -82L12 -95H5Z'),'#ffd43b')});
  const costura=k=>{const o=omb(k);X.globalAlpha=1-cl(B[k].s*1.6);fi(el(o[0]-k*F.r0*.5,o[1]+1,F.r0*.88,F.r0*.96),J?J[0]:C1);X.globalAlpha=1};
  for(const k of[-1,1]){solto(k);costura(k)}
  band();cab();
  {const f=[-1,1].filter(k=>B[k].s>.08||(k>0&&p.toc>.02));if(f.length){f.forEach(frente);X.save();foraCab();if(!(p.toc>.02))band();X.restore()}}
  if(no==='treinar'&&U<8.2)for(const k of[-1,1])halt(k);
  if(no==='anotar'){em(B[-1].q[0]+22,B[-1].q[1]+4,-.1,pc.bloco,.95);maoDe(-1,0);maoDe(-1,1);const w=U<2.2?S(t*16)*5:0;em(B[1].q[0]+8+w,B[1].q[1]-10,.15,pc.lapis);maoDe(1,0);maoDe(1,1)}
  if(no==='mexer'){em((B[-1].q[0]+36*F.W),B[-1].q[1]+4,0,()=>{em((B[1].q[0]-B[-1].q[0]-36*F.W)/F.mao,(B[1].q[1]-B[-1].q[1]-12)/F.mao,.22,pc.colher);pc.tigela()},F.mao);maoDe(-1,0);maoDe(-1,1);maoDe(1,0);maoDe(1,1)}
  if(item(1)){const q=B[1].q,perto=p.toc>.5;
    if(no==='comer'){if(p.it<1&&U<.6){const f=cl(U/.5);em(lerp(250,q[0]+2,f),lerp(-120,q[1]-24,f)-S(f*PI)*170,(1-f)*7,()=>pc.maca(0))}
      else if(U<3.42){const z=U>3.12?1-EZ.i(cl((U-3.12)/.26)):1;em(q[0]+2,q[1]-24*F.mao,lerp(.12,-.15,p.toc),()=>pc.maca(U>1.76),Math.max(.01,z*lerp(.95,1.1,F.f)))}}
    else if(p.it>.02){const v=EZ.io(cl((F.pesc+6-q[1])/(24*F.hs)));em(q[0]-lerp(0,6,v),q[1]-lerp(20,12,v)*F.mao,lerp(.08,-2.15,v)+cl(p.hr)*.3,()=>pc.garrafa(p.nivel),.92*EZ.b(cl(p.it))*lerp(.95,1.1,F.f))}
    maoDe(1,0);maoDe(1,1)}
  X.restore();
}
/* ---------- roupas, no molde do corpo da fase ---------- */
const yc=v=>F.pesc+(v+124)*(F.pesc/-124);
function jaqueta(J){const n=F.pesc,b=F.ox*.62;fi(pt(`M-140 ${n-30}H140V20H-140Z`),J[0]);fi(pt(`M140 ${n-30}C40 ${n*.7} 74 ${n*.3} 24 0H140Z`),J[1]);const a=pt(`M${-b} ${n-12}C${-b*.4} ${n*.75} ${-b*.34} ${n*.5} ${-b*.5} 4H${b*.5}C${b*.34} ${n*.5} ${b*.4} ${n*.75} ${b} ${n-12}Z`);fi(a,CR);st(a,7,J[1]);st(pt(`M-120 ${n*.13}H120`),9,J[1]);st(pt(`M${-F.ox*.98} ${n*.42}L${-F.ox*.62} ${n*.36}M${F.ox*.98} ${n*.42}L${F.ox*.62} ${n*.36}`),4.5,J[1]);em(-F.ox*.86,n*.66,0,()=>fi(pt('M5 -13L-8 3H0L-4 14L10 -3H1Z'),'#ffd43b'),F.f>.6?1:.75)}
function regata(){const n=F.pesc,b=F.ox;const a=pt(`M${-b*.95} ${n-30}C${-b*.8} ${n*.86} ${-b*1.3} ${n*.74} -150 ${n*.66}V${n*.2}H150V${n*.66}C${b*1.3} ${n*.74} ${b*.8} ${n*.86} ${b*.95} ${n-30}H${b*.45}C${b*.42} ${n*.72} ${-b*.42} ${n*.72} ${-b*.45} ${n-30}Z`);fi(a,'#fff');clip(a,()=>fi(pt(`M150 ${n}C30 ${n*.7} 74 ${n*.3} 20 0H150Z`),'#e2e6f0'));st(a,5,VD);em(0,n*.46,0,()=>fi(pt('M7 -18L-12 4H-1L-7 20L14 -4H2Z'),VD),F.f>.6?1.15:.8)}
function medalha(p){X.translate(0,F.pesc);X.scale(F.bn,F.bn);X.translate(0,124);const w=S(p.t*2.1-.9)*1.5-cl((p.od-.02)*20,-9,9),f=pt(`M-38 -128L${w} -72L38 -128`);st(f,20);st(f,9,'#e8463a');em(w,-60,w*.02,()=>{const c=el(0,0,17,17);st(c,12);fi(c,'#ffd43b');fi(el(4,4,11,11),'#f0ab1f');fi(pt('M4 -11L-8 2H-1L-4 12L9 -3H1Z'),'#fff6d0')})}
function capa(p){const n=F.pesc,b=F.ox+14,v=S(p.t*1.7)*5+p.rab*30-p.qx*.6,c=pt(`M${-b} ${n+8}C${-b-34} ${n*.6} ${-b-46+v} ${n*.3} ${-b-40+v} ${-8}C${-b*.4+v} 6 ${b*.4+v} 6 ${b+40+v} ${-8}C${b+46+v} ${n*.3} ${b+34} ${n*.6} ${b} ${n+8}Z`);st(c,O*2-2);fi(c,'#ef4b3c');clip(c,()=>fi(pt(`M${b+60} ${n}C${b*.4} ${n*.6} ${b*.8} ${n*.3} ${b*.2} 20H${b+90}Z`),'#bf2f27'))}
function boa(p){X.translate(0,F.pesc);X.scale(F.bn,F.bn);X.translate(0,120);const q=[];for(let i=0;i<9;i++){const a=PI*(.02+i*.12);q.push([Math.cos(a)*42,-122+S(a)*26,13+(i%2)*3])}for(let i=1;i<4;i++)q.push([-34+S(p.t*2+i)*2.5*i*.5,-106+i*19,12-i]);for(const[x,y,r]of q)st(el(x,y,r,r),O*2-5);q.forEach(([x,y,r],i)=>{fi(el(x,y,r,r),i%2?'#ff8fc0':'#ff74b0');fi(el(x-r*.3,y-r*.35,r*.4,r*.3),'#ffc2dc')})}
function brilho(x,y,s){if(s>0)em(x,y,0,()=>fi(pt('M0 -17C2 -5 5 -2 17 0C5 2 2 5 0 17C-2 5 -5 2 -17 0C-5 -2 -2 -5 0 -17Z'),'#fff'),s)}
const CF=['#ff6b57','#ffd43b',VD,'#4db4ff','#b59bff'],GOTA=pt('M0 -13C5 -4 9 1 9 6C9 12 5 15 0 15C-5 15 -9 12 -9 6C-9 1 -5 -4 0 -13Z'),COR=pt('M0 13C-20 0 -18 -15 -8 -15C-3 -15 0 -11 0 -8C0 -11 3 -15 8 -15C18 -15 20 0 0 13Z');
function efeito(p,fs,antes){const t=p.t,u=p.u,no=p.no;F=fase(fs,p.seco);X.save();X.scale(F.e,F.e);const hy=VS.quem&&self.PERSONA?PERSONA.cabeca(VS.quem,fs)/F.e:F.pesc-66*F.hs;
  if(antes){
    if(no==='festa')for(const t0 of[.8,1.66])if(u>t0)for(let i=0;i<30;i++){const q=u-t0,a=i*2.399+t0,v=150+(i*53%150),x=S(a*1.7)*v*q*1.6/(1+q*.6),y=hy-90-Math.abs(S(a))*200*q/(1+q*.4)+130*q*q;X.globalAlpha=cl(3-q);em(x+S(q*3+i)*8,y,a+q*5,()=>fi(i%3?pt('M-8 -4C-8 -7 8 -7 8 -4V4C8 7 -8 7 -8 4Z'):el(0,0,5,5),CF[i%5]),1,Math.cos(q*7+i))}
    if(no==='treinar'&&u>7.02&&u<7.55)for(const k of[-1,1])for(let i=0;i<4;i++){const q=(u-7.02)/.53;X.globalAlpha=(1-q)*.6;fi(el(k*(112*F.W*.6+50)+S(i*9)*30*q*2,-6-q*22*(i%2+.5),9*(1-q)+4,8*(1-q)+3),'#e6dcff')}
  }else{
    if(no==='dormir')for(let i=0;i<3;i++){const q=(t/2.8+i/3)%1;X.globalAlpha=S(q*PI);em(98+q*44+S(q*6)*8,hy-60-q*96,-.12,()=>st(pt('M-10 -10H10L-10 10H10'),7,'#fff'),.7+q*.9)}
    if(p.seco>.6&&no!=='triste'){const q=(t*.35)%1;X.globalAlpha=S(q*PI)*p.seco;em(84*F.hs,hy-30+q*34,.1,()=>{st(GOTA,6);fi(GOTA,'#8fd3ff')},.7);X.globalAlpha=1}
    if(no==='triste'){const q=(t*.5)%1;X.globalAlpha=q<.8?1:(1-q)*5;em(-50*F.hs,hy+12+q*q*64,0,()=>{st(GOTA,6);fi(GOTA,'#8fd3ff')},cl(q*4)*.9)}
    if(no==='treinar'&&p.brava>.45&&u>1)for(const k of[-1,1])for(let i=0;i<2;i++){const q=(t*1.3+i*.5+(k>0?.2:0))%1;X.globalAlpha=1-q;em(k*(116+q*44),hy-30-q*26+q*q*46,k*.7,()=>{st(GOTA,6);fi(GOTA,'#8fd3ff')},.85)}
    if(no==='sacudir'&&u>.5&&u<2.4)for(let i=0;i<16;i++){const q=(u*1.7+i/16)%1,a=i*2.4;X.globalAlpha=(1-q)*cl((u-.5)*5)*cl((2.4-u)*3);const gx=Math.cos(a)*(90+q*120),gy=hy+S(a)*60-q*50+q*q*140;em(gx,gy,a,()=>{st(GOTA,5);fi(GOTA,'#8fd3ff')},.55+.3*(i%3)/2)}
    if(no==='uivar'&&u>.95&&u<2.9)for(let i=0;i<3;i++){const q=((u-.95)*.8+i/3)%1;X.globalAlpha=S(q*PI)*.9;st(pt(`M${-34-q*70} ${hy-96-q*70}a${26+q*30} ${26+q*30} 0 0 1 ${40+q*44} ${-22-q*22}`),6,'#fff')}
    if(no==='pensar'&&u>2.5&&u<3.6)brilho(120,hy-92,S(cl((u-2.5)/1.1)*PI)*1.6);
    if(no==='mexer')for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;X.globalAlpha=S(q*PI)*.55;st(pt(`M${-8+i*14} ${F.pesc*.45-q*46}c8 -8 -8 -14 0 -24`),6,'#fff')}
    if(no==='correr')for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;X.globalAlpha=(1-q)*.7;fi(el(-56-q*70,-4-q*16,6+q*9,5+q*7),'#fff')}
    if(no==='carinho'&&u>.3)for(let i=0;i<5;i++){const q=((u-.3)*.62+i/5)%1;X.globalAlpha=S(q*PI);em((i-2)*52+S(q*5+i)*10,hy-70-q*70,S(q*6+i)*.2,()=>{st(COR,7);fi(COR,'#ff5d6c')},.6+q*.5)}
    if(no==='comer')for(const t0 of[1.78,3.22])if(u>t0&&u<t0+.6)for(let i=0;i<8;i++){const q=u-t0,a=-2.8+i*.36;X.globalAlpha=cl(1.6-q*2.7);const c=el(24+Math.cos(a)*120*q,F.pesc-16+S(a)*110*q+230*q*q,5.5,4.5);st(c,4);fi(c,i%2?'#f2453d':'#fff0cf')}
    const b=no==='comer'?[4.4,1.1]:no==='beber'?[3.2,1]:no==='treinar'?[7.4,.8]:0;if(b&&u>b[0]&&u<b[0]+b[1]){X.globalAlpha=1;const q=(u-b[0])/b[1];brilho(-124,hy-46,S(cl(q)*PI)*1.1);brilho(122,hy-80,S(cl(q*1.2-.15)*PI)*1.4);brilho(140,hy,S(cl(q*1.3-.3)*PI)*.8)}
  }X.globalAlpha=1;X.restore()}
/* bolsa macia */
function bolsa(f,ab,sx,sy,g){em(0,0,g,()=>{X.scale(sx,sy);
  if(!f){X.globalAlpha=.15;fi(el(0,3,136,14),'#3a1c10');X.globalAlpha=1;const a=pt('M-58 -112C-60 -182 60 -182 58 -112');st(a,27);st(a,11,VD2);const b=pt('M-104 -106C-70 -132 70 -132 104 -106C80 -92 -80 -92 -104 -106Z');st(b,16);fi(b,'#0b4a2c');return}
  const p=pt('M-104 -108C-60 -98 60 -98 104 -108C130 -98 142 -66 138 -38C134 -10 116 0 88 2C40 5 -40 5 -88 2C-116 0 -134 -10 -138 -38C-142 -66 -130 -98 -104 -108Z');st(p,O*2);fi(p,VD);clip(p,()=>{fi(pt('M150 -100C110 -60 130 -20 40 10H150Z'),VD2);X.globalAlpha=.5;fi(el(-92,-80,24,8,-.35),'#7fe0ae');X.globalAlpha=1;for(const k of[-1,1]){const q=pt(`M${k*60} -108C${k*66} -70 ${k*66} -34 ${k*60} 8`);st(q,25);st(q,11,'#ffd43b')}st(pt('M-112 -84C-106 -76 -104 -70 -104 -62M112 -84C106 -76 104 -70 104 -62'),4.5,VD2)});
  const r=pt('M10 -82L-22 -44H-3L-12 -14L24 -54H4Z');st(r,14);fi(r,'#ffd43b');
  if(!ab){const z=pt('M-104 -109C-60 -130 60 -130 104 -109');st(z,21);st(z,7,'#e6e1ee');const c=pt('M96 -110C102 -118 112 -114 114 -106C116 -98 106 -94 100 -100Z');st(c,10);fi(c,'#ffd43b')}else st(pt('M-104 -108C-60 -98 60 -98 104 -108'),O*1.4)})}
/* cenários */
const nuv=(x,y,s,c)=>em(x,y,0,()=>fi(pt('M-60 18C-84 18 -84 -12 -58 -12C-54 -36 -20 -42 -6 -24C8 -38 38 -30 38 -8C64 -12 70 18 46 18Z'),c),s);
const arv=(x,y,s,c,d)=>em(x,y,0,()=>{fi(pt('M-9 0C-6 -30 -8 -50 -8 -70H8C8 -50 6 -30 9 0Z'),'#a9683c');const p=pt('M-46 -70C-68 -84 -62 -118 -40 -122C-40 -154 0 -166 18 -146C44 -154 66 -126 54 -106C72 -88 56 -58 30 -62C10 -48 -30 -50 -46 -70Z');fi(p,c);clip(p,()=>fi(el(40,-70,46,34),d))},s);
const FUNDO={comer:['#ffe9c4','#ffd694','#f9bd6c'],beber:['#d7f0ff','#a9dcfb','#7cc3f0'],treinar:['#8f74f5','#7a5ce8','#6243cf'],dormir:['#27408f','#1f3377','#182963'],festa:['#fff0b3','#ffd95c','#ffc52e'],triste:['#d5dbe6','#b9c3d3','#9dabbf'],anotar:['#ffe3dc','#ffc7ba','#f9a998'],parado:['#cdeeff','#9fdd8d','#79c96c'],oi:['#cdeeff','#9fdd8d','#79c96c']};

const RUA={dia:['#cdeeff','#9fdd8d','#79c96c'],tarde:['#ffd9b0','#a9cf77','#82b661'],noite:['#2c3f86','#3f6b57','#2f5747'],praia:['#bfeaff','#ffe9b8','#fbd68a'],academia:['#ffe3c2','#d9875a','#b9683f'],cidade:['#ffc9b5','#8d7bb8','#6d5c9c'],espaco:['#1f1a4d','#6a5bb5','#8d7ddb']};
/* o cenário do lado de fora: o que a pessoa escolheu, ou o parque na hora que é */
let LUG='dia';const lugar=(q,h=new Date().getHours())=>{const n=RUA[q]&&q!=='parque'?q:h>=18||h<6?'noite':h>=16?'tarde':'dia';if(n!==LUG){LUG=n;RUA[n].forEach((c,i)=>FUNDO.parado[i]=c)}return n};
FUNDO.oi=FUNDO.parado;Object.assign(FUNDO,{latir:FUNDO.parado,uivar:FUNDO.dormir,sacudir:FUNDO.beber,toque:FUNDO.parado,pensar:FUNDO.anotar,mexer:FUNDO.comer,danca:['#ffe0f0','#ffb8db','#f98fc4'],correr:FUNDO.parado,fraco:['#e9dfd2','#d6c5b0','#c2ac92'],carinho:['#ffe3e6','#ffc4cb','#ff9fab'],alongar:FUNDO.parado,salto:FUNDO.parado});
function fundo(no,t,w,h,chao,u,rola){
  const[a,b,c]=FUNDO[no],fora=FUNDO[no]===FUNDO.parado;X.fillStyle=a;X.fillRect(0,0,w,h);X.save();X.translate(w/2,chao);X.scale(u,u);const L=w/2/u;
  if(no==='treinar'||no==='festa'||no==='danca'){X.globalAlpha=.42;const g=new Path2D();for(let i=0;i<12;i++){const z=i*PI/6+t*.08,d=.13;g.moveTo(0,-150);g.lineTo(Math.cos(z-d)*1000,S(z-d)*1000-150);g.lineTo(Math.cos(z+d)*1000,S(z+d)*1000-150)}fi(g,b);X.globalAlpha=1}
  const vo=(x,m)=>((x+m)%(2*m)+2*m)%(2*m)-m;
  if(fora&&LUG==='noite'||fora&&LUG==='espaco'){for(let i=0;i<14;i++){X.globalAlpha=.35+.4*S(t*1.8+i);fi(el((i*97%100)/50*L-L,-chao/u+20+(i*61%100)*1.9,2.6,2.6),'#fff')}X.globalAlpha=1;if(LUG==='noite')em(L-66,-chao/u+88,.2,()=>fi(pt('M0 -34C-34 -30 -44 14 -16 32C6 46 34 32 38 12C14 22 -14 0 0 -34Z'),'#ffe9a0'));else{em(L-70,-chao/u+100,-.3,()=>{fi(el(0,0,34,34),'#ff9f7a');fi(el(10,8,24,24),'#ef7f62');st(el(0,0,56,14),7,'#ffe0a8')});fi(el(-L+54,-chao/u+70,15,15),'#8fe0d0')}}
  if(fora&&LUG==='academia'){const y=-150;fi(pt(`M${-L} ${-chao/u}H${L}V-40H${-L}Z`),'#ffe3c2');for(const k of[-1,1]){const x=k*(L-34);fi(pt(`M${x-52} ${y-120}h104v96h-104Z`),'#ffd0a0');st(pt(`M${x-40} ${y-30}l30 -78M${x-10} ${y-30}l22 -58`),7,'#ffe9d2')}for(let i=0;i<5;i++){const x=-L+30+i*(2*L-60)/4;st(pt(`M${x-20} -74h40`),8,'#8c5a44');fi(pt(`M${x-26} -90h9v32h-9ZM${x+17} -90h9v32h-9Z`),'#6d4433')}}
  if(fora&&LUG==='cidade')for(let i=0;i<9;i++){const x=-L-10+i*(2*L+20)/8,hh=110+(i*53%90);fi(pt(`M${x-30} -40V${-hh-40}h${54}V-40Z`),i%2?'#c79ac2':'#b388b6');for(let j=0;j<6;j++)if((i*7+j*3)%4)fi(pt(`M${x-20+(j%2)*20} ${-hh-24+(j>>1)*26}h11v13h-11Z`),'#ffe7a8')}
  if(fora&&LUG==='praia'){fi(pt(`M${-L} -110H${L}V0H${-L}Z`),'#5cc3ee');for(let i=0;i<5;i++){const x=vo(i*L*.45+S(t+i)*8,L+40);st(pt(`M${x-22} ${-90+i%3*14}q11 -8 22 0t22 0`),5,'#9fe0fa')}}
  if(fora&&LUG!=='noite'&&LUG!=='espaco'&&LUG!=='academia'){fi(el(L-62,-chao/u+74,34,34),LUG==='tarde'||LUG==='cidade'?'#ff9d5c':'#ffd95c');nuv(vo(-L*.5+t*5-rola*.08,L+90),-chao/u+110,.8,'#fff');nuv(vo(L*.4+t*3-rola*.05,L+90),-chao/u+60,.55,'#fff')}
  if(no==='dormir'){em(-L*.62,-chao/u+88,.2,()=>fi(pt('M0 -34C-34 -30 -44 14 -16 32C6 46 34 32 38 12C14 22 -14 0 0 -34Z'),'#ffe9a0'));for(let i=0;i<12;i++){X.globalAlpha=.35+.4*S(t*1.8+i);fi(el((i*97%100)/50*L-L,-chao/u+20+(i*61%100)*1.9,2.8,2.8),'#fff')}X.globalAlpha=1}
  const mor=(y,al,pas,c)=>{const g=new Path2D(),n=18;g.moveTo(-L-9,200);for(let i=0;i<=n;i++){const x=-L-9+(2*L+18)*i/n;g.lineTo(x,y+S((x+pas)*.012)*al+S((x+pas)*.027+1)*al*.4)}g.lineTo(L+9,200);X.fillStyle=c;X.fill(g)};
  mor(LUG==='praia'&&fora?-44:-62,LUG==='praia'&&fora?8:20,rola*.25,b);if(fora&&LUG==='praia')em(-L+34,-34,.08,()=>{st(pt('M0 0C-6 -50 -2 -90 12 -130'),13,'#b77a45');for(let i=0;i<5;i++)em(12,-132,-2.9+i*.68,()=>fi(pt('M0 0C22 -16 52 -14 70 8C48 2 22 6 0 0Z'),i%2?'#4fb867':'#3fa257'))});else if(fora&&/dia|tarde|noite/.test(LUG)){const n=LUG==='noite';arv(vo(-L+42-rola*.5,L+70),-44,.95,n?'#3c7a55':'#5fbd62',n?'#2f6546':'#48a551');arv(vo(L-34-rola*.5,L+70),-40,.75,n?'#44855d':'#6cc86a',n?'#36704e':'#51af57')}mor(-24,9,rola+60,c);
  if(rola)for(let i=0;i<7;i++){const x=vo(i*L/3-rola,L+30);X.globalAlpha=.35;st(pt(`M${x} ${20+i%3*22}h${20+i%2*12}`),6,'#fff')}X.globalAlpha=1;X.restore()}
/* palco: boneco + cenário, com troca de cenário em círculo */
class Palco{
  constructor(f=0,no='parado'){this.a=new Ator(f,no);this.no=no;this.ant=null;this.w=1;this.rola=0;this.ent=null}
  faz(no,dep){if(FUNDO[no]!==FUNDO[this.no]){this.ant=this.no;this.w=0}this.no=no;this.a.faz(no,dep)}
  soa(p,v=1,r=1){this.a.som?.({p,v,r})}
  entra(){this.ent=0;const som=this.a.som;this.a=new Ator(this.a.fase);this.a.som=som;this.espera=1;this.pulou=0}
  anda(dt){dt=Math.min(.1,dt);
    if(this.ent!=null){const e0=this.ent;if(!(this.espera&&this.ent>1.7))this.ent+=dt;else this.ent=0;for(const[q,p,v,r]of[[.4,'pano2',.9],[.8,'pano',.8],[1.05,'cao_gane',.45,1.1],[1.2,'pano2',.8],[1.82,'ziper',1],[2.25,'bolha',.7],[2.4,'cao_fareja',.8],[2.98,'pano2',1],[3.1,'cao_hum2',.7],[3.5,'salta',1],[3.9,'folhas',.4]])if(q>e0&&q<=this.ent)this.soa(p,v,r);if(this.ent>=3.5){if(!this.pulou){this.pulou=1;const som=this.a.som,a=this.a=new Ator(this.a.fase,'salto');a.som=som;a.faz('salto','oi');ler('salto',0,a.s)}this.a.anda(dt)}}
    else{this.a.anda(dt);if(this.a.no!==this.no){if(FUNDO[this.a.no]!==FUNDO[this.no]){this.ant=this.no;this.w=0}this.no=this.a.no}}
    this.w=Math.min(1,this.w+dt*2.4);this.z=(this.z??1)+((this.no==='treinar'?.92-.1*this.a.fase:1)-(this.z??1))*Math.min(1,dt*6);this.vr=(this.vr||0)+((this.no==='correr'?260:0)-(this.vr||0))*Math.min(1,dt*4);this.rola+=this.vr*dt}
  abre(){if(this.ent!=null&&this.espera){this.espera=0;this.ent=1.8}}
  /* o: {zoom, ch (onde fica o chão), fundo: 'sim' | 'branco' | 'nao', sombra, veste} */
  pinta(ctx,w,h,o={}){X=ctx;const zoom=o.zoom||1,branco=o.fundo==='branco',s=Math.min(w/385,h/440)*zoom*(this.z??1),f=this.a.fase,t=this.a.t;const eF=fase(f),ch0=h*(o.ch??.84),ch=o.foco?lerp(ch0,h*.56-(o.veste?.quem&&self.PERSONA?PERSONA.cabeca(o.veste.quem,f):(eF.pesc-66*eF.hs)*eF.e)*s,o.foco):ch0;Object.assign(VS,PADRAO,o.veste);semS=o.sombra===false;
    if(this.ent!=null&&o.fundo!=='nao'||branco){X.fillStyle=o.papel||'#fff';X.fillRect(0,0,w,h)}
    else if(o.fundo!=='nao'){const sf=Math.max(w/385,h/620)*(o.zf||1),pinta=()=>{if(this.w<1&&this.ant)fundo(this.ant,t,w,h,ch,sf,this.rola);X.save();if(this.w<1){X.beginPath();X.arc(w/2,ch-150*s,EZ.io(this.w)*Math.hypot(w,h),0,7);X.clip()}fundo(this.no,t,w,h,ch,sf,this.rola);X.restore()};
      /* o cenário muda devagar: fica guardado e só se refaz algumas vezes por segundo */
      if(this.w<1||this.vr>4||typeof document==='undefined')pinta();else{const k=[this.no,w,h,ch|0,sf.toFixed(3),LUG].join(),c=this.cx??=document.createElement('canvas');if(this.ck!==k||t-this.ct>.09||t<this.ct){if(c.width!==w||c.height!==h){c.width=w;c.height=h}this.ck=k;this.ct=t;X=c.getContext('2d');pinta();X=ctx}X.drawImage(c,0,0)}}
    X.save();X.translate(w/2,ch);X.scale(s,s);if(this.ent!=null)this.entrada(f);else{const p=this.a.pose();efeito(p,f,1);caramelo(p,f);efeito(p,f,0)}X.restore()}
  entrada(f){const u=this.ent;let sx=1,sy=1,g=0;const ab=u>1.8,mx=u>.35&&u<1.6,ev=S(cl((u-.35)/1.25)*PI);
    if(mx){const s=Math.abs(S((u-.35)*7.5))*ev;sx=1+s*.05;sy=1-s*.07;g=S((u-.35)*15)*.035*ev}else if(u>=1.8&&u<2.25){const v=(u-1.8)/.45;sy=1+S(v*PI*2)*.05*(1-v)}
    else if(u>=2.95&&u<3.5){const v=(u-2.95)/.55;sy=1-.25*EZ.io(v);sx=1+.13*EZ.io(v);g=S(u*50)*.018*v}else if(u>=3.5&&u<4.1){const v=(u-3.5)/.6,q=Math.exp(-v*4)*Math.cos(v*13);sy=1-.25*q;sx=1+.13*q}
    const cai=EZ.i(cl((u-3.9)/.5))*480,fo=u>=3.5,e=fase(f),topo=e.pesc-66*e.hs;
    if(fo&&u<5.3){const v=u-3.5;[['halter',-200,-460,3],['garrafa',200,-500,-4],['maca',-120,-620,5],['banana',250,-340,-5],['banana',-260,-310,4]].forEach(([n,a,b,r])=>em(Math.sign(a)*70*cl(v*9)+a*v*1.2,-95+b*v+600*v*v,r*v,()=>pc[n](),.9*cl(v*7+.2)))}
    em(0,cai,0,()=>bolsa(0,ab,sx,sy,g));
    if(!fo){X.save();X.beginPath();X.rect(-220,-700,440,700-102*sy);X.clip();const a=this.b??=new Ator(f),p=a.pose();a.t=u;const base=-104/e.e-(topo-92*e.hs),alto=-104/e.e-(topo+16*e.hs);let s=0;p.fecha=0;
      if(ab){const v=u-1.8;s=v<.45?EZ.b(v/.45):v<.95?1:v<1.2?1-EZ.io((v-.95)/.25):0;p.lx=lerp(-1,1,EZ.io(cl((v-.44)/.12)));p.vira=lerp(-.75,.75,EZ.io(cl((v-.5)/.3)));p.hr=lerp(-.08,.08,EZ.io(cl((v-.5)/.35)));p.sob=.6;if(v>.5&&v<.7)p.fecha=S((v-.5)/.2*PI);p.oe=p.od=-.3*(1-cl(v*3))+S(v*11)*.08*(1-cl(v))}
      p.y=lerp(base+14,alto,s)-(mx?Math.abs(S((u-.35)*7.5))*9*ev:0);p.qx=0;p.am=0;p.t=u;p.ex=-40;p.dx=40;p.ey=p.dy=-50;caramelo(p,f);X.restore()}
    else{X.save();if(u<3.7){X.beginPath();X.rect(-400,-1000,800,980);X.clip()}caramelo(this.a.pose(),f);X.restore()}
    em(0,cai,0,()=>bolsa(1,ab,sx,sy,g));}
}
return{Palco,Ator,A,CICLO,PELES,RUA,lugar,pc,get lugarJa(){return LUG},corTopo:no=>(FUNDO[no]||FUNDO.parado)[0],
 /* só um objeto (maçã, garrafa…) ou só o cenário, para ícones e prévias */
 solto(ctx,f){X=ctx;f(pc)},cenario(ctx,q,w,h){X=ctx;const a=LUG;lugar(q,12);const no='parado';fundo(no,2,w,h,h*.8,Math.max(w/385,h/520),0);LUG=a;(RUA[a]).forEach((c,i)=>FUNDO.parado[i]=c)}};
})();
