// ícones, abertura, widgets e cartões a partir do desenho atual do mascote. Rode da raiz: node .claude/skills/cyberchomp/scripts/arte.js
const {chromium}=require('playwright'),fs=require('fs');const R=process.cwd()+'/',N=R+'android/res/drawable-nodpi/',I=R+'android/res/drawable/';
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.setContent('<body></body>');
for(const f of ['zeca_motor','zeca_cenas','zeca_objetos','zeca_elenco','zeca_rigs','zeca_anims'])await p.addScriptTag({content:fs.readFileSync(R+f+'.js','utf8')});
await p.evaluate(()=>{self.petSnap=null;Object.defineProperty(self,'localStorage',{value:{getItem:()=>null,setItem(){}},configurable:true})});await p.addScriptTag({content:fs.readFileSync(R+'zeca_duo.js','utf8')});
const out=await p.evaluate(async()=>{const F=ZECA_DUO.foto,C={especie:'macaco',pele:'duo',cabeca:'topete',roupa:'cachecol',oculos:'nenhum',forma:{g:.6,muscle:.35,chubby:0}},o={},png=c=>c.toDataURL('image/png');
 const novo=n=>{const c=document.createElement('canvas');c.width=c.height=n;return[c,c.getContext('2d')]};
 const caixa=c=>{const W=c.width,d=c.getContext('2d').getImageData(0,0,W,W).data;let a=W,q=W,e=0,h=0;for(let i=3,n=0;i<d.length;i+=4,n++)if(d[i]>120){const x=n%W,y=n/W|0;a=Math.min(a,x);e=Math.max(e,x);q=Math.min(q,y);h=Math.max(h,y)}return[a,q,e+1,h+1]};
 const fundo=(x,n,[a,b])=>{const g=x.createLinearGradient(0,0,0,n);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,n,n);x.fillStyle='#ffffff14';x.beginPath();x.arc(n*.5,n*.46,n*.36,0,7);x.fill()};
 // busto: cabeça e ombros, recortado do corpo inteiro. alt = quanto do lado o busto ocupa
 const busto=(n,cena,em,larg,topo,cor,osso)=>{const S=1500,c=F(cena,em,S,C),b=caixa(c);const[k,x]=novo(n);if(cor)fundo(x,n,cor);const cab=(b[3]-b[1])*.42,e=n*larg/((b[3]-b[1])*.42);const cx=osso;x.drawImage(c,n/2-cx*S*e,n*topo-b[1]*e,S*e,S*e);return k};
 const CORES={frente:['#F2CB68','#DB9A34'],fome:['#A84836','#541D16'],dorme:['#26364F','#0E1524']};
 for(const[n,cena,em,ox]of[['frente','repouso',.5,.497],['fome','triste',2.6,.497],['dorme','dormir',5,.497]]){
  o['I:icon'+(n==='frente'?'':'_'+n)]=png(busto(512,cena,em,cena==='dormir'?.44:.7,cena==='dormir'?.24:.1,CORES[n],ox));
  o['N:logo_'+n]=png(busto(432,cena,em,cena==='dormir'?.32:.48,cena==='dormir'?.3:.2,CORES[n],ox));}
 {const k=busto(432,'repouso',.5,.48,.2,null,.497),x=k.getContext('2d');/* de uma cor só: silhueta com o rosto vazado */
  const d=x.getImageData(0,0,432,432),q=d.data;for(let i=0;i<q.length;i+=4){const l=.3*q[i]+.59*q[i+1]+.11*q[i+2];q[i+3]=q[i+3]*(l>140?0:1);q[i]=q[i+1]=q[i+2]=255}x.putImageData(d,0,0);o['N:logo_mono']=png(k)}
 const justo=(n,cena,em,alt)=>{const c=F(cena,em,900,C),b=caixa(c),[k,x]=novo(n),e=Math.min(n*alt/(b[3]-b[1]),n*.98/(b[2]-b[0]));x.imageSmoothingQuality='high';x.drawImage(c,b[0],b[1],b[2]-b[0],b[3]-b[1],n/2-(b[2]-b[0])*e/2,n-(b[3]-b[1])*e-n*(1-alt)/2,(b[2]-b[0])*e,(b[3]-b[1])*e);return k};
 {const c=justo(1008,'repouso2',.4,.56),[k,x]=novo(1008);x.save();x.beginPath();x.arc(504,504,322,0,7);x.clip();x.translate(182,164);x.scale(644/320,644/320);ZecaRigs.drawSceneBg(x,'macaco',0,false);x.restore();x.drawImage(c,0,14);o.abre=k.toDataURL('image/webp',.94)}
 for(const[n,c,e]of[['mk_feliz','comemorar',3.2],['mk_espera','pensar',1.4],['mk_dorme','dormir',5]])o['N:'+n]=png(justo(160,c,e,.95));
 const d=ZecaMotor.CENAS.macaco.correr.dur;for(let i=0;i<10;i++)o['N:zeca_'+i]=png(F('correr',d+d*i/10,96,C));
 for(let i=0;i<6;i++)o['N:zp_'+i]=png(F('repouso',.5+(1-Math.cos(i/6*2*Math.PI))*.3,200,C));
 o.topo=busto(96,'repouso',.5,.72,.09,CORES.frente,.497).toDataURL('image/webp',.92);
 o.post={};for(const sp of['macaco','panda','leao','coala']){const c=document.createElement('canvas');Object.defineProperty(c,'clientWidth',{value:192});Object.defineProperty(c,'clientHeight',{value:192});const st=ZECA_DUO.newState();Object.assign(st,{seed:1,lastNow:1e4,nextAuto:1e9,rep:'repouso'});for(let t=0;t<=.5;t+=1/60)ZECA_DUO.renderZeca(c,'oi',st,1e4+t*1000,{...C,especie:sp,sceneBg:true,noite:false,zoom:1.45});o.post[sp]=c.toDataURL('image/webp',.9)}
 return o});
const bin=u=>Buffer.from(u.split(',')[1],'base64');for(const k in out){if(k[1]!==':')continue;fs.writeFileSync((k[0]==='I'?I:N)+k.slice(2)+'.png',bin(out[k]))}
fs.writeFileSync(N+'abre_zeca.webp',bin(out.abre));fs.writeFileSync(R+'zeca_posters.js','/* Posters oficiais dos 4 mascotes */\nwindow.ZECA_POSTERS='+JSON.stringify(out.post)+';\n');
let h=fs.readFileSync(R+'index.html','utf8');h=h.replace(/(<link rel="icon" href=")data:[^"]+/,(_,a)=>a+out.topo).replace(/(id="logo"><img[^>]*src=")data:[^"]+/,(_,a)=>a+out.topo);fs.writeFileSync(R+'index.html',h);await b.close()})()
