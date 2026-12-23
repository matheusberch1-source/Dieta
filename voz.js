/* ---------- voz do Zeca: gravações reais de macaco, tocadas grito por grito ---------- */
const VOZ=(()=>{
  let ctx,buf,out,pronto,fim=0;
  const por={};GRAOS.forEach((g,i)=>(por[g[0]]??=[]).push(i));
  const ant=new Map(),sorte=l=>{let i=Math.floor(Math.random()*l.length);if(l.length>2&&ant.get(l)===i)i=(i+1+Math.floor(Math.random()*(l.length-1)))%l.length;ant.set(l,i);return l[i]},ac=(a,b)=>a+Math.random()*(b-a),lista=t=>t.length===1&&por[t]?sorte(por[t]):+t;
  /* jeito de cada vogal: dois realces, como a boca faz */
  const BOCA={a:[950,1500],e:[560,2100],i:[340,2700],o:[540,980],u:[340,760]};
  /* cada som é uma sequência: [grito, quando começa, altura, altura no fim, volume, vogal] */
  const q=(t,n,r0,r1,passo,v=.8)=>[...Array(n)].map((_,i)=>{const f=n>1?i/(n-1):0;return[t[i%t.length],i*passo*(1+Math.random()*.12),r0+(r1-r0)*f,null,v*(.8+.2*f)]});
  const junta=(a,b,t)=>[...a,...b.map(g=>[g[0],g[1]+t,...g.slice(2)])];
  const MACACO=[()=>junta(q("u",2,.95,1.05,.15),q("a",2,1.05,1.2,.16),.32),()=>q("uau",3,.95,1.2,.15),()=>q("ua",4,1,1.25,.13),()=>q("u",3,1.1,.92,.17),()=>junta(q("a",1,1.25,1.1,.1),q("u",3,.95,1.1,.12),.22),()=>q("au",5,1.2,1,.11),()=>junta(q("u",4,.85,1.2,.1,.6),[["a",0,1.3,1.6,.95]],.44),()=>[["h",0,1.25,1.15,.8]],()=>[["c",0,1.2,1.35,.7],["h",.2,1.4,1.25,.75]]];
  const RISO=[()=>q("a",6,1.35,1.12,.092,.7),()=>q("a",4,1.2,1.4,.11,.7),()=>q("au",7,1.45,1.15,.085,.65),()=>junta(q("a",3,1.4,1.3,.09,.7),q("a",4,1.3,1.05,.1,.6),.42)];
  const ORDEM=[()=>[["g",0,1.35,1.15,.8],["g",.24,1.5,1.2,.9]],()=>[["b",0,1.6,1.35,.75]],()=>[["g",0,1.2,1.1,.7],["g",.2,1.3,1.2,.8],["b",.42,1.7,1.4,.8]],()=>q("a",2,.9,.86,.2,.9),()=>[["g",0,1.6,1.3,.9]]];
  const HMM=[()=>[["u",0,.7,.8,.6,"u"],["u",.17,.8,1,.55,"u"]],()=>[["u",0,.86,.7,.55,"u"],["u",.22,.7,.66,.45,"u"]],()=>[["u",0,.66,.72,.5,"o"],["u",.24,.72,.7,.45,"u"],["u",.48,.85,1.05,.55,"u"]]];
  const MANHA=[()=>[["u",0,1.3,1.55,1.17,"u"],["u",.16,1.55,1.3,1.17,"o"]],()=>[["u",0,1.45,1.2,1.09,"u"],["u",.18,1.25,1.5,1.17,"u"],["u",.36,1.5,1.35,1.04,"o"]],()=>[["a",0,1.6,1.35,1.04,"e"]]];
  const CURIOSO=[()=>[["u",0,1,1.35,1.2]],()=>[["u",0,1,1.1,1.1],["u",.2,1.2,1.7,1.3]],()=>[["a",0,1.1,1.5,1.1,"o"]]];
  const SOM={
    macaco:()=>sorte(MACACO)(),
    riso:()=>sorte(RISO)(),
    /* um para cada jeito dele */
    ordem:()=>sorte(ORDEM)(),hmm:()=>sorte(HMM)(),manha:()=>sorte(MANHA)(),curioso:()=>sorte(CURIOSO)(),
    /* chamado longo e resmungo: gravações de babuíno */
    wahoo:()=>sorte([()=>[["h",0,1.1,1,.85]],()=>[["h",0,1.3,1.2,.8],["u",.5,1,1.2,.5]],()=>[["h",0,.95,.9,.85],["h",.72,1.05,1,.6]]])(),
    resmunga:()=>sorte([()=>[["c",0,.95,.85,.7]],()=>[["c",0,1.1,1,.6],["c",.3,.95,.8,.7]],()=>[["c",0,1.25,1.05,.6],["g",.26,1,.85,.6]]])(),
    ofega:()=>[...Array(4+Math.floor(Math.random()*3))].map((_,i)=>[i%2?"u":"a",i*.15,i%2?.8:1.02,i%2?.7:.95,.34]),
    aha:()=>[["u",0,.9,1.05,.55],["a",ac(.18,.26),1.25,ac(1.45,1.75),.85]],
    oba:()=>Math.random()<.5?[...q("ua",4,1.05,1.5,.12,.75),["a",.52,1.6,1.25,.85]]:[...q("u",3,.95,1.3,.11,.7),["a",.36,1.35,1.6,.95],["a",.52,1.55,1.75,.9],["a",.67,1.7,1.35,.85]],
    ai:()=>[["a",0,1.75,1.15,1],["a",.16,1.35,.9,.7]],
    triste:()=>[["0",0,.95,.66,.6],["u",.3,.82,.6,.55],["u",.52,.74,.55,.45]],
    bravo:()=>sorte([()=>[["b",0,1.18,1.02,.85]],()=>[["g",0,1.1,1,.7],["b",.24,1.25,1.05,.8]]])(),
    bocejo:()=>[["0",0,.52,.95,.45,"o"],["0",.27,.95,.42,.6,"a"]],
    ronco:()=>[["g",0,.5,.44,.34,"u"],["u",.75,.42,.36,.2,"u"]],
    ronrom:()=>[["u",0,.62,.7,.4,"u"],["u",.17,.66,.6,.35,"u"]],
    arroto:()=>[["g",0,.62,.5,.8,"o"]],
    atchim:()=>[["u",0,.8,1.1,.5],["u",.15,.95,1.3,.6],["b",.34,1.7,1.4,.8,"i"]],
    beijo:()=>[["4",0,1.5,2.3,1]],
    toque:()=>[[Math.random()<.6?"u":"a",0,ac(.9,1.15),ac(1.1,1.4),.7]],
    fome:()=>[["u",0,.9,1.05,.55],["a",.2,1.05,.85,.6]],
    espanto:()=>[["u",0,.95,1.7,.8,"o"],["a",.17,1.5,1.7,.8]],
    esforco:()=>[["g",0,.95,1.15,.7]],
    chama:()=>[["u",0,.9,1,.7],["u",.16,.95,1.05,.75],["a",.33,1.1,1.45,.95],["a",.52,1.2,1.55,.95],["a",.72,1.3,1.1,.9]]
  };
  /* passos, pulos e quedas: não são voz, tocam por baixo dela */
  const PISO={passo:["p",.95,1.15,.2],mao:["p",1.25,1.5,.13],pouso:["m",.9,1.1,.5],queda:["q",.95,1.1,.65],batida:["w",.9,1.15,.35]};
  const nivel=()=>self.volAgora?.()??1;
  const abre=()=>{ctx=SFX.context();if(!ctx||buf||pronto)return pronto;
    const b=atob(GRAV.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
    return pronto=ctx.decodeAudioData(u.buffer).then(x=>{buf=x}).catch(()=>{})};
  const saida=c=>{const g=c.createGain(),k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;g.connect(k).connect(c.destination);return g};
  function poe(c,dest,seq,t0,alt,vol){
    let end=t0;for(const[t,at,r0,r1,v=.8,vog]of seq){
      const[,ini,dur]=GRAOS[lista(t)],s=c.createBufferSource(),g=c.createGain(),r=Math.max(.3,r0*alt),f=Math.max(.3,(r1||r0*.97)*alt),d=dur/((r+f)/2),a=t0+at;
      s.buffer=buf;const forte=vog?.62:1.9;s.playbackRate.setValueAtTime(r,a);s.playbackRate.linearRampToValueAtTime(f,a+d);g.gain.setValueAtTime(vol*v*forte,a);let n=s;
      if(BOCA[vog])for(const h of BOCA[vog]){const b=c.createBiquadFilter();b.type="peaking";b.frequency.value=h;b.Q.value=2.2;b.gain.value=11;n.connect(b);n=b}
      n.connect(g).connect(dest);s.start(a,ini,dur);end=Math.max(end,a+d)}
    return end;
  }
  /* jeito de falar da aba: altura, ritmo, tipo de grito e melodia */
  let estilo={alt:1,ritmo:1,grao:"ua",curva:0};
  const calma=()=>self.horaVoz?.().ritmo||1;
  const altura=()=>(.86+((voiceRate())-.65)*.24)*estilo.alt*(self.evoVoz?.()||1)*(self.horaVoz?.().alt||1)*(.96+Math.random()*.08);
  const mudo=()=>pref("som")==="0"||document.hidden;
  /* sílabas do texto: a vogal manda na boca, a pontuação manda na melodia */
  function silabas(texto){
    const out=[];for(const fr of norm(texto).replace(/\d+/g,n=>"u a ".repeat(Math.min(3,n.length))).match(/[^.!?…]+[.!?…]*/g)||[]){
      const p=(fr.match(/[.!?…]+$/)||["."])[0],l=[];for(const w of fr.split(/[^a-z]+/))if(w){(w.match(/[aeiou]+/g)||[]).forEach((v,i,a)=>l.push([v[0],i===a.length-1]))}
      l.forEach(([v,ult],i)=>{const f=l.length>1?i/(l.length-1):1;out.push({v,ult,fim:i===l.length-1,h:/\?/.test(p)?.96+.34*f*f:/!/.test(p)?1.12+.14*Math.sin(f*3.1):1.06-.16*f})});if(out.length>=16)break}
    return out.slice(0,16);
  }
  function falaSeq(texto){let t=0,i=0;const E=estilo,seq=[],boca=[],onda=Math.random()*6,amp=.03+Math.random()*.07;for(const s of silabas(texto)){const j=(.95+Math.random()*.1)*(1+amp*Math.sin(onda+i++*1.3)+E.curva*(s.fim?1:0)),d=(.112+(s.ult?.022:0))*E.ritmo*calma()*(.92+Math.random()*.16),aberta=/[aeo]/.test(s.v),g=s.fim&&E.grao[0]==="g"?"g":aberta?E.grao==="uu"&&Math.random()<.45?"u":"a":Math.random()<.12?"a":"u";seq.push([g,t,s.h*j*(g==="g"?1.35:1.04),s.h*j*(s.fim?1.05:.96)*(g==="g"?1.25:1),s.fim?.85:.62,g==="g"?null:s.v]);boca.push([t,/[ao]/.test(s.v)?1:/e/.test(s.v)?.8:.62,s.v,d]);t+=d+(s.fim?.16:0)}return{seq,boca,dur:t}}
  return{
    set estilo(e){estilo={...estilo,...e}},get estilo(){return estilo},tem:n=>!!SOM[n],nomes:Object.keys(SOM),silabas,falaSeq,
    /* n = nome do som */
    som(n,{volume=.8,rate=1}={}){if(mudo()||!SOM[n])return false;const go=()=>{if(!buf||mudo())return;out??=saida(ctx);const t=ctx.currentTime+.01;if(t<fim-.12)return;fim=poe(ctx,out,SOM[n](),t,altura()*rate,volume*nivel())};abre();if(ctx?.state!=="running")ctx?.resume?.();buf?go():pronto?.then(go);return true},
    /* fala o texto em macaquês e mexe a boca do boneco junto */
    fala(texto,p,{volume=.75,rate=1}={}){
      if(mudo()||!texto)return 0;const f=falaSeq(texto);if(!f.seq.length)return 0;
      const go=()=>{if(!buf||mudo())return;out??=saida(ctx);const now=ctx.currentTime,t=Math.max(now+.02,Math.min(fim+.03,now+.5));fim=poe(ctx,out,f.seq,t,altura()*rate,volume*nivel());
        if(p?.root?.isConnected){const t0=performance.now()+(t-now)*1000,m=x=>{const s=(x-t0)/1000;if(s>f.dur){if(p.talk===m)p.talk=null;return 0}let v=0;for(const[at,a,vo,du]of f.boca)if(s>=at&&s<at+du){v=a*Math.sin(Math.min(1,(s-at)/du)*3.14)**.7;p.vogal=vo}return Math.max(.06,v)};p.talk=m;setTimeout(()=>{if(p.talk===m)p.talk=null},f.dur*1000+700)}};
      abre();if(ctx?.state!=="running")ctx?.resume?.();buf?go():pronto?.then(go);return f.dur*1000},
    efeito(n){const e=PISO[n];if(!e||mudo())return;abre();if(!buf||ctx.state!=="running")return;out??=saida(ctx);const r=ac(e[1],e[2])*(self.passoTom?.()||1);poe(ctx,out,[[e[0],0,r,r,e[3]]],ctx.currentTime+.005,1,nivel())},efeitos:Object.keys(PISO),
    abre,async grava(o,rate=44100){await abre();const seq=typeof o==="string"&&SOM[o]?SOM[o]():falaSeq(o).seq,c=new OfflineAudioContext(1,rate*4,rate);poe(c,saida(c),seq,0,altura(),.8);return(await c.startRendering()).getChannelData(0)}
  };
})();
