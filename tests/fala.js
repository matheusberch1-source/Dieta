/* versão 43: conversa no assunto, lembrete na hora, dia leve, treino que muda de dia, corrida falada · node tests/fala.js */
const {chromium}=require('playwright'),path=require('path'),ex=require('../.claude/skills/cyberchomp/scripts/exemplo.js');let ruim=0;
const ok=(c,t,x)=>{console.log((c?'ok   ':'FALHA ')+t+(c||x===undefined?'':' '+JSON.stringify(x)));if(!c)ruim++};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},timezoneId:'America/Sao_Paulo'}),err=[];p.on('pageerror',e=>err.push(e.stack.slice(0,400)));await p.route(/^https?:/,r=>r.abort());
await p.addInitScript(()=>{const h={slots(j){self.SL=JSON.parse(j)},slotsDone(d,j){self.DN=JSON.parse(j)},notifyAsk(){},remindersOn(){return true},reminders(){}};self.Android=new Proxy(h,{has:(o,k)=>k in o})});
await p.clock.install({time:new Date('2026-12-14T14:10:00-03:00')});await p.goto('file://'+path.resolve(__dirname,'../app.html'));await p.clock.runFor(900);await p.evaluate(ex);
const e=(f,a)=>p.evaluate(f,a);let r;const diz=t=>e(async t=>{const a=await zecaResponde(t);if($('dlg').open)$('dlg').close();return a.say},t);
await e(()=>{serve=()=>{};$('party')?.remove();const x=tr();x.logs=x.logs.filter(l=>l.d<mondayOf(todayK()));x.runs=x.runs.filter(l=>l.d<todayK());saveTr(x);show('hoje');self.renderIdeias()});
/* hora falada */
const H=[['às 16h',960,0],['às 4',960,0],['às 5 e meia',1050,0],['às 9 da manhã',540,1],['daqui a 20 minutos',870,0],['daqui a meia hora',880,0],['em duas horas',970,0],['ao meio-dia',720,1],['amanhã às oito da noite',1200,1],['às 13:40',820,1],['sexta às 10',600,4],['às 21h15',1275,0]];
r=await e(H=>H.map(([t])=>{const h=leHora(t);return[h.min,h.d]}),H);H.forEach((x,i)=>ok(r[i][0]===x[1]&&r[i][1]===x[2],'hora: '+x[0],r[i]));
/* lembrete vira aviso do celular */
let s=await diz('me lembra de comer às 16h');r=await e(()=>({q:xt().lembr.at(-1),s:SL.find(q=>/^l/.test(q.id)&&q.txt==='Comer')}));ok(/hoje às 16:00: comer/.test(s)&&r.q.t===960&&r.s?.t===960&&r.s.sempre&&r.s.w[0]==='1','me lembra de comer às 16h toca às 16h',[s,r]);
s=await diz('me lembra todo dia às 22h de tomar o remédio');r=await e(()=>SL.find(q=>q.txt==='Tomar o remédio'));ok(r?.w.length===7&&r.t===1320,'todo dia',[s,r]);
s=await diz('lembra que eu não gosto de peixe');ok(/Guardei/.test(s)&&await e(()=>xt().lembr.length===2),'gosto continua guardado, sem virar aviso',s);
r=await e(async()=>{const a=await zecaResponde('me lembra de ligar para o banco');const f=$('dlg').querySelector('input[type=time]');f.value='17:30';$('dlg').querySelector('form').requestSubmit();return{a:a.say,q:xt().lembr.at(-1)}});ok(/A que horas/.test(r.a)&&r.q.t===1050&&/banco/.test(r.q.txt),'sem hora, ele pergunta',r);
s=await diz('apaga o lembrete do banco');r=await e(()=>[xt().lembr.length,SL.some(q=>/banco/.test(q.txt))]);ok(r[0]===2&&!r[1],'apagar falando',[s,r]);
await p.clock.fastForward(2*36e5);r=await e(()=>{syncSlots();return SL.some(q=>q.txt==='Comer')});ok(!r,'o de uma vez só some depois da hora');
r=await e(()=>{show('meta');lembrLista();return $('lembrL').textContent});ok(/remédio/.test(r)&&/Lembrar de algo/.test(r),'lista nos avisos',r);
/* corrida */
s=await diz('corri 5 km em 30 minutos');r=await e(()=>tr().runs.at(-1));ok(/5 km/.test(s)&&r.m===5000&&r.ms===18e5&&r.tipo==='Rua','corrida falada',[s,r]);
s=await diz('ontem corri três quilômetros e meio em meia hora na esteira');r=await e(()=>[tr().runs.at(-1),dayAt(-1)]);ok(r[0].m===3500&&r[0].tipo==='Esteira'&&r[0].d===r[1],'corrida de ontem na esteira',[s,r]);
s=await diz('quantos km corri este mês?');ok(/km em \d+ corrida/.test(s),'pergunta de corrida continua respondida',s);
s=await diz('corri 50 km em 10 minutos');ok(!/Anotei/.test(s)&&await e(()=>tr().runs.at(-1).m===3500),'número impossível não é gravado',s);
s=await diz('dormi sete horas e meia');ok(await e(()=>xt().sleep[todayK()]===7.5),'sono falado',s);
/* hoje não vai dar */
r=await e(()=>plansNow().find(q=>q[0]===new Date().getDay())?.[1]);ok(!!r,'o dia do teste tem treino',r);s=await diz('não vou treinar hoje');r=await e(()=>({h:plansNow().some(q=>q[0]===new Date().getDay()),t:xt().semT,n:plansNow().length,dn:DN,m:new Set(plansNow().map(q=>q[0])).size}));ok(/Passei .* para /.test(s)&&!r.h&&r.m===r.n&&r.dn.includes('treino'),'treino de hoje muda para o melhor dia livre',[s,r]);
await e(()=>saveXt(x=>{x.semT=null;x.naoHoje=null}));
/* doente e cansado */
r=await e(()=>stepGoal());s=await diz('estou doente');let q=await e(()=>({m:leveHoje(),f:$('leveBox')?.textContent,g:stepGoal(),dn:DN,mi:missions().map(z=>z.id),h:plansNow().some(z=>z[0]===new Date().getDay())}));ok(/médico/.test(s)&&q.m==='doente'&&/descanso/.test(q.f)&&q.g<r&&['treino','andar','pausa'].every(z=>q.dn.includes(z))&&!q.mi.includes('treino')&&!q.h,'doente: descansa sem cobrança',[s,q]);
s=await diz('melhorei');q=await e(()=>[leveHoje(),!!$('leveBox'),stepGoal()]);ok(!q[0]&&!q[1]&&q[2]===r,'melhorou: volta ao normal',q);
s=await diz('estou muito cansado');q=await e(()=>{const P=plansNow()[0];startSession(P[1],P[2]);const n=session().ex.map(z=>z.sets.length);mem.set('sessao',null);saveXt(x=>{x.leve=null});return n});ok(/leve/.test(s)&&q.every(n=>n===2),'cansado: treino menor',[s,q]);
/* não entendeu: pergunta; nunca fala de outra coisa */
for(const t of['o jogo do flamengo','banana azul voadora','corrige isso aí','aquele negócio lá','xablau']){s=await diz(t);ok(/^Não entendi/.test(s),'não inventa: '+t,s)}
s=await diz('treno oje');ok(/treino de hoje/.test(s),'pergunta o que quis dizer',s);s=await diz('sim');ok(/descanso|Hoje é/.test(s),'"sim" segue o palpite',s);
s=await diz('por que estou cansado?');ok(!await e(()=>leveHoje()),'pergunta não liga o dia leve',s);
ok(!err.length,'sem erros',err);await b.close();console.log(ruim?ruim+' ruim':'TUDO CERTO');process.exit(ruim?1:0)})();
