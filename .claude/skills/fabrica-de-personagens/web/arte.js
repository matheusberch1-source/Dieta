const {chromium}=require('playwright'),fs=require('fs'),R=process.cwd()+'/android/res/',O='/tmp/arte/arte/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.route(/^https:/,r=>r.abort());await p.goto('file://'+process.cwd()+'/app.html');await p.waitForTimeout(1200);
const l=await p.evaluate(async()=>{serve=()=>{};await FOGO.abre();
 const G=[.02,0,0,.55];
 const bruto=async(W,pose,humor,sent,o={})=>{const c=document.createElement('canvas');c.width=c.height=W;const f=new Figura(c);await f.veste(G);f.poe(pose,humor,sent);const seg=o.seg??1;for(let i=0;i<30*seg+2;i++)f.anda(1/30);if(o.antes)o.antes(f);f.desenha(W/2,W*.86,W*.86/1024*(o.z||1),{});const m=f.medida();const r={c,f,m};return r};
 const caixa=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,W=c.width;let a=W,b=W,e=0,h=0;for(let i=3,n=0;i<d.length;i+=4,n++)if(d[i]>140){const x=n%W,y=n/W|0;if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>h)h=y}return[a,b,e+1,h+1]};
 const novo=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 // abertura: sentado, com as mãos na frente
 const out={};{const {c,f}=await bruto(1600,29,6,true);const q=caixa(c),[k,x]=novo(1008),S=560/(q[3]-q[1]),w=(q[2]-q[0])*S;x.drawImage(c,q[0]-20,q[1]-20,q[2]-q[0]+40,q[3]-q[1]+40,504-w/2-20*S,504-280-20*S,w+40*S,560+40*S);out.abre=k.toDataURL('image/webp',.94);f.acaba()}
 // cabeça para o ícone e o topo: só a cabeça, com contorno branco
 const cabeca=async(humor)=>{const W=1600,{c,f}=await bruto(W,0,humor,false,{seg:2,antes:f=>{const B=f.B;B.g.traverse(o=>{if(o.isSkinnedMesh&&o.name){}})}});return{c,f}};
 out.corpo={};for(const[n,h]of[['frente',7],['fome',4],['dorme',8]]){const W=1600,c=document.createElement('canvas');c.width=c.height=W;const f=new Figura(c);await f.veste(G);f.poe(0,h);for(let i=0;i<70;i++)f.anda(1/30);
  /* encolhe o corpo dentro da cabeça: fica só o rosto */
  const B=f.B,g=B.b;const F=f.desenha;const P=FOGO.P,ex=B.anda;for(const o of['spine','armUL','armUR','legUL','legUR','tail1','tailA'])if(g[o]&&!['neck','head'].includes(o))0;
  f.desenha(W/2,W*.95,W*1.02/1024,{});out.corpo[n]=c.toDataURL();out.oss=Object.keys(g);f.acaba()}
 return out});
fs.writeFileSync(O+'abre_zeca.webp',Buffer.from(l.abre.split(',')[1],'base64'));for(const k in l.corpo)fs.writeFileSync(O+k+'.png',Buffer.from(l.corpo[k].split(',')[1],'base64'));console.log(l.oss.join(' '));await b.close()})()
