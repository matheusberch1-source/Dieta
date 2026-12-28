/* ---------- Musculação: cada pessoa com o seu treino ----------
 * Na primeira vez, perguntas curtas (músculo, experiência, lugar, dias, horário) e quem escolhe os exercícios.
 * O resultado fica em data.treino.meu e entra no lugar do treino padrão em todo o app (PLANS é uma lista só). */
self.MONTADOR = (() => {
  const PADRAO = PLANS.slice(), DIA = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"], ORDEM = [1, 2, 3, 4, 5, 6, 0];
  const M = { P: "Peito", C: "Costas", O: "Ombros", B: "Bíceps", T: "Tríceps", Q: "Coxa", H: "Posterior", G: "Glúteos", N: "Panturrilha", A: "Abdômen" };
  const FOCO = [["", "Corpo todo", "tudo por igual"], ["P", "Peito"], ["C", "Costas"], ["O", "Ombros"], ["BT", "Braços"], ["QH", "Pernas"], ["G", "Glúteos"], ["A", "Abdômen"]];
  const NIVEL = [["0", "Nunca treinei", "vou começar agora"], ["1", "Estou voltando", "treinei pouco ou parei faz tempo"], ["2", "Treino há alguns meses", "já conheço os aparelhos"], ["3", "Treino há mais de um ano", "quero evoluir mais"]];
  const LUGAR = [["acad", "Academia", "com aparelhos e pesos"], ["halt", "Em casa com halteres", "só pesos de mão"], ["nada", "Em casa sem nada", "só o peso do corpo"]];
  const TEMPO = [30, 45, 60, 75, 90], HORAS = [["07:00", "Manhã"], ["12:00", "Almoço"], ["16:00", "Tarde"], ["19:00", "Noite"]];
  /* o que fazer em cada lugar, do mais importante para o menos. novo = aparelhos guiados, para quem está aprendendo */
  const LISTA = {
    novo: { P: "Machine_Bench_Press Incline_Dumbbell_Press Butterfly Dumbbell_Bench_Press Dumbbell_Flyes Cable_Crossover", C: "Wide-Grip_Lat_Pulldown Seated_Cable_Rows One-Arm_Dumbbell_Row V-Bar_Pulldown Straight-Arm_Pulldown", O: "Machine_Shoulder_Military_Press Side_Lateral_Raise Reverse_Machine_Flyes Front_Dumbbell_Raise Dumbbell_Shoulder_Press Face_Pull", B: "Dumbbell_Bicep_Curl Hammer_Curls Machine_Bicep_Curl Concentration_Curls", T: "Triceps_Pushdown Triceps_Pushdown_-_Rope_Attachment Machine_Triceps_Extension Cable_Rope_Overhead_Triceps_Extension", Q: "Leg_Press Leg_Extensions Goblet_Squat Smith_Machine_Squat Dumbbell_Lunges", H: "Lying_Leg_Curls Seated_Leg_Curl Stiff-Legged_Dumbbell_Deadlift Standing_Leg_Curl", G: "Butt_Lift_Bridge Thigh_Abductor One-Legged_Cable_Kickback Glute_Kickback Step-up_with_Knee_Raise", N: "Standing_Calf_Raises Seated_Calf_Raise Calf_Press_On_The_Leg_Press_Machine", A: "Crunches Reverse_Crunch Ab_Crunch_Machine Air_Bike Plank" },
    forte: { P: "Barbell_Bench_Press_-_Medium_Grip Incline_Dumbbell_Press Cable_Crossover Butterfly Dumbbell_Flyes Dumbbell_Bench_Press", C: "Wide-Grip_Lat_Pulldown Bent_Over_Barbell_Row Seated_Cable_Rows Straight-Arm_Pulldown Pullups One-Arm_Dumbbell_Row", O: "Dumbbell_Shoulder_Press Side_Lateral_Raise Face_Pull Front_Dumbbell_Raise Reverse_Machine_Flyes Arnold_Dumbbell_Press", B: "Barbell_Curl Hammer_Curls Incline_Dumbbell_Curl Preacher_Curl", T: "Triceps_Pushdown Lying_Triceps_Press Triceps_Pushdown_-_Rope_Attachment Cable_Rope_Overhead_Triceps_Extension", Q: "Barbell_Squat Leg_Press Leg_Extensions Dumbbell_Lunges Hack_Squat", H: "Romanian_Deadlift Lying_Leg_Curls Seated_Leg_Curl Standing_Leg_Curl", G: "Barbell_Hip_Thrust One-Legged_Cable_Kickback Thigh_Abductor Pull_Through Butt_Lift_Bridge", N: "Standing_Calf_Raises Seated_Calf_Raise Calf_Press_On_The_Leg_Press_Machine", A: "Cable_Crunch Hanging_Leg_Raise Crunches Russian_Twist Plank" },
    halt: { P: "Dumbbell_Floor_Press Pushups Push-Up_Wide Incline_Push-Up Push-Ups_With_Feet_Elevated", C: "One-Arm_Dumbbell_Row Bent_Over_Two-Dumbbell_Row Bent_Over_Two-Dumbbell_Row_With_Palms_In Superman Hyperextensions_With_No_Hyperextension_Bench", O: "Dumbbell_Shoulder_Press Side_Lateral_Raise Seated_Bent-Over_Rear_Delt_Raise Front_Dumbbell_Raise Arnold_Dumbbell_Press", B: "Dumbbell_Bicep_Curl Hammer_Curls Concentration_Curls Cross_Body_Hammer_Curl", T: "Standing_Dumbbell_Triceps_Extension Tricep_Dumbbell_Kickback Push-Ups_-_Close_Triceps_Position Bench_Dips", Q: "Dumbbell_Squat Dumbbell_Lunges Split_Squat_with_Dumbbells Dumbbell_Rear_Lunge Dumbbell_Step_Ups", H: "Stiff-Legged_Dumbbell_Deadlift Single_Leg_Glute_Bridge", G: "Plie_Dumbbell_Squat Butt_Lift_Bridge Glute_Kickback Step-up_with_Knee_Raise", N: "Standing_Dumbbell_Calf_Raise Dumbbell_Seated_One-Leg_Calf_Raise", A: "Crunches Reverse_Crunch Russian_Twist Air_Bike Plank" },
    nada: { P: "Incline_Push-Up Pushups Push-Up_Wide Push-Ups_With_Feet_Elevated", C: "Superman Hyperextensions_With_No_Hyperextension_Bench", O: "", B: "", T: "Bench_Dips Push-Ups_-_Close_Triceps_Position Incline_Push-Up_Close-Grip", Q: "Bodyweight_Squat Bodyweight_Walking_Lunge Freehand_Jump_Squat", H: "Single_Leg_Glute_Bridge", G: "Butt_Lift_Bridge Glute_Kickback Step-up_with_Knee_Raise", N: "", A: "Crunches Reverse_Crunch Air_Bike Mountain_Climbers Plank Russian_Twist" }
  };
  const lista = (r, m) => { const l = LISTA[r.lugar === "acad" ? r.nivel < 2 ? "novo" : "forte" : r.lugar][m].split(" ").filter(id => id && exById(id)); return r.lugar === "nada" && r.nivel > 1 && m === "P" ? [...l.slice(1), l[0]] : l; };
  /* cada dia tem o seu músculo, com 5 exercícios (pedido da pessoa, versão 82). Uma letra é um exercício; com poucos dias, dois músculos dividem o dia.
     com foco e 4 dias ou mais, o músculo escolhido ganha um segundo dia só dele */
  const DIV = { 1: ["QPCHA"], 2: ["PPCCO", "QQHGN"], 3: ["PPPTT", "CCCBB", "QQHOO"], 4: ["PPPTT", "CCCBB", "QQHGN", "OOOAA"], 5: ["PPPPP", "CCCCC", "QQHGN", "OOOAA", "BBBTT"], 6: ["PPPPP", "CCCCC", "QQQQN", "OOOAA", "BBBTT", "HHHGG"] };
  const COMFOCO = { 3: ["PPPTT", "CCCBB", "QQHOO"], 4: ["PPPTT", "CCCBB", "QQHGN", "OOOAA"], 5: ["PPPPP", "CCCCC", "QQHGN", "OOOAA", "BBBTT"] };
  /* sem peso nenhum não dá para isolar ombro nem bíceps */
  const SEMPESO = { 1: ["QPCHA"], 2: ["PPTCA", "QQHGG"], 3: ["PPPTT", "QQHGG", "CCAAA"], 4: ["PPPTT", "QQQHG", "CCAAA", "GGGHQ"], 5: ["PPPPT", "QQQHG", "CCAAA", "TTTPP", "GGGHQ"], 6: ["PPPPT", "QQQHG", "CCAAA", "TTTPP", "GGGHQ", "AAAAA"] };
  const RESERVA = { P: "T", T: "P", C: "A", O: "A", B: "C", Q: "GH", H: "GQ", G: "HQ", N: "QG", A: "C" };
  const nomeLetras = t => { const c = [...new Set(t)], so = q => c.every(m => q.includes(m)); return c.length > 4 ? "Corpo todo" : c.length === 1 ? M[c[0]] : so("BT") ? "Braços" : so("GH") ? "Posterior e glúteos" : so("QN") ? "Coxa e panturrilha" : so("QHGN") ? "Pernas" : t === "PPCCO" || t === "PPTCA" ? "Parte de cima" : junta2([...c.filter(m => !"QHGN".includes(m) && m !== c[0] || m === c[0] && !"QHGN".includes(m)).map(m => M[m]), ...(c.some(m => "QHGN".includes(m)) ? ["Pernas"] : [])].sort((a, b) => (b === "Pernas") - (a === "Pernas")).map((n, i) => i ? n.toLowerCase() : n)); };
  function divide(n, foco, lugar) {
    const base = lugar === "nada" ? SEMPESO : DIV; if (!foco.length) return [...base[n]];
    /* 4 dias ou mais: um dia inteiro para o foco, o mais longe possível do dia normal dele */
    if (n > 3) { const d = [...(lugar === "nada" ? SEMPESO : COMFOCO)[n - 1]], so = foco.length < 2 ? foco[0].repeat(5) : foco[0].repeat(3) + foco[1].repeat(2), i = d.findIndex(x => x.includes(foco[0])); return i < 0 || i < d.length / 2 ? [...d, so] : [so, ...d]; }
    /* até 3 dias: o foco enche o próprio dia, sem entrar no dia de outro músculo */
    const d = [...base[n]]; for (const f of foco) { let i = d.findIndex(x => x.includes(f)); if (i < 0) i = "HGN".includes(f) ? Math.max(0, d.findIndex(x => x.includes("Q"))) : f === "A" ? n - 1 : 0; const tem = d[i].split("").filter(m => m === f).length, k = foco.length < 2 ? Math.max(3, Math.min(4, tem + 1)) : Math.max(2, tem), resto = d[i].split("").filter(m => m !== f), um = [...new Set(resto)], outros = foco.filter(q => q !== f && resto.includes(q)).flatMap(q => resto.filter(m => m === q)); d[i] = (f.repeat(k) + [...outros, ...um.filter(m => !foco.includes(m)), ...resto].join("")).slice(0, 5); } return d;
  }
  const jovem = () => +data.perfil?.idade > 0 && +data.perfil.idade < 18;
  const reps = (id, m, r) => m === "A" || m === "N" ? 15 : r.nivel < 1 || jovem() || r.lugar === "nada" ? 12 : isolado(id) ? 12 : +data.perfil?.obj > 0 ? 8 : 10;
  const doDia = d => ORDEM.indexOf(d), semana = dias => [...dias].sort((a, b) => doDia(a) - doDia(b));
  const mDe = id => { for (const l of Object.values(LISTA)) for (const m in l) if (l[m].split(" ").includes(id)) return m; return { Peito: "P", Dorsais: "C", Costas: "C", Lombar: "C", Trapézio: "C", Ombros: "O", Bíceps: "B", Antebraço: "B", Tríceps: "T", Quadríceps: "Q", Adutores: "Q", "Posterior de coxa": "H", Glúteos: "G", Abdutores: "G", Panturrilha: "N", Abdômen: "A" }[exById(id)?.[2]] || "A"; };
  const junta2 = l => l.length < 2 ? l[0] || "" : l.slice(0, -1).join(", ") + " e " + l.at(-1);

  /* monta a semana: um músculo por dia, 5 exercícios, e tira o último se passar do tempo da pessoa */
  function semanaPronta(r) {
    const dias = semana(r.dias), foco = [...new Set(r.foco.join(""))], slots = divide(dias.length, foco, r.lugar), usos = {}, nomes = slots.map(nomeLetras);
    return dias.map((d, i) => {
      const ids = [];
      for (const m of slots[i]) {
        const acha = q => { const todos = lista(r, q), l = todos.filter(id => !ids.some(x => x[0] === id)); if (!l.length) return null; const n = usos[q] || 0; usos[q] = n + 1; return [l.find(x => todos.indexOf(x) >= n % todos.length) || l[0], q]; };
        const a = acha(m) || [...slots[i], ...(RESERVA[m] || ""), ..."AQGP"].reduce((v, q) => v || acha(q), null); if (!a) continue;
        ids.push([a[0], reps(a[0], a[1], r)]);
      }
      while (ids.length > 3 && minutos(arruma(ids)) > r.min) { /* sai o que menos falta faz: um exercício do músculo que mais aparece no dia */
        const q = ids.map(x => mDe(x[0])), v = q.map(y => q.filter(w => w === y).length - (foco.includes(y) ? 1 : 0)), k = v.lastIndexOf(Math.max(...v)); ids.splice(k, 1); }
      return { d, n: nomes[i], ids: arruma(ids) };
    });
  }
  const arruma = ids => ids.map((x, i) => [x, mDe(x[0]) === "A" ? 2 : isolado(x[0]) ? 1 : 0, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]);
  const nomeDe = ids => { const c = [...new Set(ids.map(x => mDe(x[0])))]; return c.length > 4 ? "Corpo todo" : c.every(m => "QHGN".includes(m)) ? "Pernas" : junta2(c.slice(0, 3).map((m, i) => i ? M[m].toLowerCase() : M[m])) || "Treino"; };
  /* nomes iguais na semana ganham letra: o histórico compara treinos pelo nome */
  const comNome = l => { const t = l.map(x => x.n || nomeDe(x.ids)), v = {}; return l.map((x, i) => { const n = t[i], rep = t.filter(q => q === n).length > 1; if (rep) v[n] = (v[n] || 0) + 1; return [x.d, `${DIA[x.d]} · ${n}${rep ? " " + "ABCDEFG"[v[n] - 1] : ""}`, x.ids]; }); };

  /* ---- o treino da pessoa no lugar do padrão ---- */
  let posto = PADRAO; const meu = () => tr().meu;
  function aplica() { const p = meu()?.plans, q = Array.isArray(p) && p.length ? p : PADRAO; if (posto !== q) { posto = q; PLANS.splice(0, PLANS.length, ...q); } }
  const planosM = self.plansNow; self.plansNow = () => { aplica(); return planosM(); };
  const sabe = learned; learned = function () { const o = sabe(), m = meu(); if (m) { const [h, n] = m.hora.split(":").map(Number); o.treino = { m: o.treino?.m ?? Math.max(0, h * 60 + n - 30), w: m.plans.map(p => p[0]).sort() }; } return o; };
  const falta = () => !meu() && !tr().logs.length && pref("montou") !== "0";

  /* ---- perguntas ---- */
  let R = null, passo = 0, aberto = false, dia = 0, musc = null;
  const comeca = () => { const m = meu(); R = m ? JSON.parse(JSON.stringify({ foco: m.foco, nivel: m.nivel, lugar: m.lugar, dias: m.dias, hora: m.hora, min: m.min })) : { foco: null, nivel: null, lugar: null, dias: [1, 3, 5], hora: "19:00", min: 60 }; const z = xt().quiz; if (!m && z && LISTA[z.lugar === "acad" ? "novo" : z.lugar] && z.nivel >= 0) { R.nivel = z.nivel; R.lugar = z.lugar; } R.sem = null; passo = 0; dia = 0; musc = null; };
  /* o que já foi respondido na entrada não se pergunta de novo */
  const jaSei = () => !meu() && !!xt().quiz && R.nivel != null && !!R.lugar;
  const abre = () => { comeca(); aberto = true; if (tabNow() !== 1) show("treino"); sub = "musc"; renderTreino(); topo(); };
  const edita = () => { comeca(); const m = meu(); R.sem = m.plans.map(p => ({ d: p[0], n: chaveO(p[1]).replace(/ [A-G]$/, ""), ids: p[2].map(x => [...par(x)]) })); R.auto = m.auto; passo = 6; aberto = true; renderTreino(); topo(); };
  const op = (t, s, on, f) => { const b = button(`<b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ""}`, f, "mOp" + (on ? " on" : "")); b.setAttribute("aria-pressed", !!on); return b; };
  const pinta = () => { const v = document.querySelector("#treinoBody .monta"); if (v) v.replaceWith(tela()); };
  const topo = () => requestAnimationFrame(() => document.querySelector("#treinoBody .monta")?.scrollIntoView({ block: "start" }));
  const vai = n => { passo = n; pinta(); topo(); };

  function tela() {
    const c = node('<div class="card monta"></div>'), T = [
      ["Qual músculo você quer focar?", "Escolha até 2. Cada dia tem o seu músculo, e o resto do corpo também entra."], ["Você já treinou musculação?", "O treino começa no seu nível."], ["Onde você vai treinar?", ""],
      ["Quais dias você pode treinar?", "Toque nos dias livres."], ["Que horas e por quanto tempo?", "Eu te lembro meia hora antes."], ["Quem escolhe os exercícios?", "Dá para mudar tudo depois."], ["", ""]][passo], g = el("div", "mGr"), ir = button("Continuar", () => vai(passo === 0 && jaSei() ? 3 : passo + 1), "primary wide"); let pode = true;
    if (passo < 6) { c.append(node(`<div class="mBar" role="img" aria-label="Pergunta ${passo + 1} de 6"><i style="width:${(passo + 1) / 6 * 100}%"></i></div>`), el("h2", "", esc(T[0]))); if (T[1]) c.append(el("p", "mTx", esc(T[1]))); }
    if (passo === 0) {
      for (const [k, t, s] of FOCO) g.append(op(t, s, k ? R.foco?.includes(k) : R.foco && !R.foco.length, () => { if (!k) R.foco = []; else { let f = R.foco || []; f = f.includes(k) ? f.filter(q => q !== k) : [...f, k].slice(-2); R.foco = f.length ? f : null; } pinta(); })); g.classList.add("dois"); pode = !!R.foco;
    } else if (passo === 1) { for (const [k, t, s] of NIVEL) g.append(op(t, s, String(R.nivel) === k, () => { R.nivel = +k; vai(2); })); pode = R.nivel != null; }
    else if (passo === 2) { for (const [k, t, s] of LUGAR) g.append(op(t, s, R.lugar === k, () => { R.lugar = k; vai(3); })); pode = !!R.lugar; }
    else if (passo === 3) {
      g.classList.add("sete"); for (const d of ORDEM) g.append(op(DIA[d].slice(0, 3), "", R.dias.includes(d), () => { if (R.dias.includes(d)) R.dias = R.dias.filter(q => q !== d); else if (R.dias.length >= 6) return toast("Deixe pelo menos um dia para o corpo descansar."); else R.dias = [...R.dias, d]; pinta(); }));
      const n = R.dias.length; pode = n > 0; g.append(el("p", "note mN", !n ? "Escolha pelo menos um dia." : n === 1 ? "1 dia já conta. Com 2 ou 3, o resultado vem mais rápido." : R.nivel < 1 && n > 3 ? `${n} dias por semana. Para quem está começando, 3 já bastam: o corpo cresce no descanso.` : `${n} dias por semana. Ótimo ritmo!`));
    } else if (passo === 4) {
      const h = node(`<label class="mHora">Horário<input type="time" value="${R.hora}"></label>`), i = h.lastChild; i.onchange = () => { if (i.value) { R.hora = i.value; i.blur(); pinta(); } }; const a = el("div", "mGr quatro"), t = el("div", "mGr cinco");
      for (const [k, n] of HORAS) a.append(op(n, k.replace(":00", "h"), R.hora === k, () => { R.hora = k; pinta(); })); for (const k of TEMPO) t.append(op(String(k), "min", R.min === k, () => { R.min = k; pinta(); })); g.append(a, h, el("b", "mT", "Tempo de treino"), t);
    } else if (passo === 5) {
      g.append(op("Monta para mim", "um músculo por dia, com 5 exercícios para ele", 0, () => { R.auto = true; R.sem = semanaPronta(R); dia = 0; musc = null; vai(6); }), op("Eu quero escolher", "você toca nos músculos e nos exercícios de cada dia", 0, () => { R.auto = false; R.sem = semana(R.dias).map(d => ({ d, n: "", ids: [] })); dia = 0; musc = null; vai(6); }));
    } else return editor(c);
    c.append(g); const p = el("div", "mPe"); if (passo) p.append(button("Voltar", () => vai(passo === 3 && jaSei() ? 0 : passo - 1))); if (passo < 5) { ir.disabled = !pode; p.append(ir); } c.append(p);
    if (!passo) c.append(button(meu() ? "Cancelar" : "Agora não, usar um treino padrão", () => { aberto = false; if (!meu()) pref("montou", "0"); renderTreino(); }, "fraco wide")); return c;
  }

  /* ---- a semana montada, dia por dia, tudo ao toque ---- */
  function editor(c) {
    const S = R.sem[dia], ids = S.ids, min = ids.length ? minutos(ids) : 0, abas = el("div", "mGr mDias"), L = el("div", "mL");
    c.append(el("h2", "", R.auto ? "Seu treino está pronto" : "Monte cada dia"));
    R.sem.forEach((x, i) => abas.append(op(DIA[x.d].slice(0, 3), x.ids.length ? `${x.ids.length} ex.` : "vazio", i === dia, () => { dia = i; musc = null; pinta(); }))); c.append(abas);
    c.append(el("h3", "", esc(ids.length ? S.n || nomeDe(ids) : DIA[S.d])), el("p", "note", ids.length ? `Cerca de ${min} min${min > R.min + 5 ? `. Passou dos seus ${R.min} min: tire um exercício` : ""}` : "Toque em um músculo aqui embaixo para escolher os exercícios."));
    ids.forEach((x, i) => {
      const [id, n] = x, l = node(`<div class="mEx"><button type="button" class="mNo"><b>${esc(exName(id))}</b><small>${esc(M[mDe(id)])} · como fazer</small></button></div>`); l.firstChild.onclick = () => exInfo(id);
      const r = button(`3 × ${n}`, () => { const v = [6, 8, 10, 12, 15, 20]; x[1] = v[(v.indexOf(n) + 1) % v.length]; pinta(); }, "mRe"); r.setAttribute("aria-label", `3 séries de ${n}. Toque para mudar as repetições`);
      const t = button("🔁", () => { const m = mDe(id), p = [...new Set([...lista(R, m), ...(R.lugar === "acad" ? LISTA.novo[m] + " " + LISTA.forte[m] : "").split(" ").filter(q => q && exById(q))])], o = p.slice(p.indexOf(id) + 1).concat(p).find(q => q !== id && !ids.some(y => y[0] === q)); if (!o) return library(q => { if (!ids.some(y => y[0] === q)) { x[0] = q; pinta(); } }); x[0] = o; pinta(); }); t.setAttribute("aria-label", "Trocar " + exName(id));
      const z = button("✕", () => { ids.splice(i, 1); if (!R.auto) S.n = ""; pinta(); toast("Tirei " + exName(id) + ".", () => { ids.splice(i, 0, x); pinta(); }); }); z.setAttribute("aria-label", "Tirar " + exName(id)); l.append(r, t, z); L.append(l);
    }); c.append(L);
    c.append(el("b", "mT", ids.length ? "Adicionar mais" : "Qual músculo?")); const g = el("div", "mGr mMu"); for (const m in M) if (lista(R, m).length) g.append(op(M[m], "", musc === m, () => { musc = musc === m ? null : m; pinta(); })); c.append(g);
    if (musc) { const s = el("div", "mSu"); for (const id of lista(R, musc).filter(q => !ids.some(x => x[0] === q))) s.append(button(`<b>${esc(exName(id))}</b><span aria-hidden="true">+</span>`, () => { ids.push([id, reps(id, musc, R)]); if (!R.auto) S.n = ""; pinta(); })); if (!s.children.length) s.append(el("p", "note", "Todos os sugeridos já estão no dia.")); c.append(s); }
    c.append(button("Ver todos os exercícios", () => library(q => { if (ids.some(x => x[0] === q)) return toast("Esse já está no dia."); ids.push([q, reps(q, mDe(q), R)]); if (!R.auto) S.n = ""; pinta(); }), "wide"));
    if (R.nivel < 1) c.append(el("p", "note mAv", "Primeiras duas semanas: use carga leve e aprenda o movimento. Se tiver alguma dor ou problema de saúde, fale antes com um profissional."));
    const vazio = R.sem.findIndex(x => !x.ids.length), p = el("div", "mPe"), usa = button(vazio < 0 ? "Usar este treino" : vazio === dia ? "Falta escolher este dia" : `Montar ${DIA[R.sem[vazio].d].toLowerCase()}`, () => { if (vazio >= 0) { dia = vazio; musc = null; pinta(); return topo(); } guarda(); }, "primary wide"); usa.disabled = vazio === dia; p.append(button("Voltar", () => vai(5)), usa); c.append(p); return c;
  }
  function guarda() {
    const x = tr(), antes = x.meu, extra = JSON.parse(JSON.stringify(data.extra || {})); x.meu = { foco: R.foco || [], nivel: R.nivel, lugar: R.lugar, dias: semana(R.dias), hora: R.hora, min: R.min, auto: !!R.auto, em: todayK(), plans: comNome(R.sem) };
    saveTr(x); saveXt(y => { y.troca = {}; y.ordem = {}; delete y.semT; delete y.semNao; y.horaMax = Math.max(R.min, ...R.sem.map(q => minutos(q.ids))); y.renov = todayK(); }); pref("montou", "1"); aberto = false; aplica(); renderTreino(); scrollTo(0, 0); self.manda?.(); sfx("levelUp");
    toast("Treino guardado. Bora!", antes ? () => { const y = tr(); y.meu = antes; saveTr(y); save("extra", extra); aplica(); renderTreino(); } : undefined);
  }

  const muscM = musculacao; musculacao = function (box) {
    aplica(); if (!session() && (aberto || falta())) { if (!R) comeca(); box.append(tela()); return; }
    muscM(box); if (session()) return; const o = box.querySelector(".outros .miolo"), m = meu();
    if (!m && pref("montou") !== "0") { const c = node('<div class="card montaCv"><h2>Um treino só seu</h2><p class="mTx">Escolha o músculo, os dias e o horário. Eu monto, ou você escolhe cada exercício.</p></div>'), g = el("div", "mPe"); g.append(button("Agora não", () => { pref("montou", "0"); renderTreino(); }), button("Montar meu treino", abre, "primary wide")); c.append(g); box.prepend(c); }
    if (m) { const b = box.querySelector(".comeca"); b?.after(button("Mudar meu treino", () => { const d = dialog("Mudar meu treino", ""); d.append(button("Trocar exercícios<small>dia por dia</small>", () => { $("dlg").close(); edita(); }, "plan"), button("Responder de novo<small>músculo, dias, horário e lugar</small>", () => { $("dlg").close(); abre(); }, "plan")); d.closeBtn(); }, "wide mMuda")); }
    else o?.prepend(button("Montar meu treino<small>do seu jeito, pelos seus dias</small>", abre, "plan"));
  };
  const usaT = USA.treino; USA.treino = c => c.matches(".monta,.montaCv") || usaT(c);
  /* em Hoje, quem ainda não montou é levado para montar, e não para um treino qualquer */
  const hojeM = treinoHoje; treinoHoje = function () { hojeM(); const c = $("treinoHoje"); if (c && falta()) { c.dataset.k = ""; c.replaceChildren(button("Montar meu treino<small>músculo, dias e horário</small>", abre, "plan wide comeca")); } };

  const css = document.createElement("style"); css.textContent = `.monta{display:flex;flex-direction:column;gap:11px;min-height:calc(100dvh - 196px);scroll-margin-top:72px;margin-bottom:46px!important}.monta>*{min-width:0;margin:0}.monta>:is(h2,h3,p,.mPe){margin:0}.monta h2{font-size:23px;line-height:1.2}.monta h3{font-size:19px;margin-top:4px}.monta .note{text-align:left}.mTx{color:var(--muted);font-size:15px}.mBar{height:8px;border-radius:9px;background:var(--soft);overflow:hidden}.mBar i{display:block;height:100%;border-radius:9px;background:var(--leaf)}
.mGr{display:grid;gap:9px}.mGr.dois{grid-template-columns:repeat(auto-fit,minmax(min(128px,100%),1fr))}.mGr.quatro,.mGr.sete{grid-template-columns:repeat(auto-fit,minmax(3.7em,1fr))}.mGr.cinco{grid-template-columns:repeat(auto-fit,minmax(3em,1fr))}.mGr.sete .mN{grid-column:1/-1}.mMu{grid-template-columns:repeat(auto-fill,minmax(5.6em,1fr))}.mDias{grid-template-columns:repeat(auto-fit,minmax(3.4em,1fr));gap:6px}
#treinoBody .mOp{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;min-height:54px;padding:7px 14px;text-align:left;border:2px solid var(--line);background:var(--soft);color:var(--fg);border-radius:16px;font-size:16px}.mOp small{display:block;font-size:13.5px;font-weight:600;color:var(--muted);line-height:1.25}#treinoBody .mOp.on{border-color:var(--leaf);background:color-mix(in srgb,var(--leaf) 20%,var(--soft))}#treinoBody :is(.quatro,.cinco,.sete,.mDias,.mMu) .mOp{align-items:center;text-align:center;padding:7px 3px;min-height:52px;font-size:15px}
.mHora{display:flex;align-items:center;justify-content:space-between;font-weight:700}.mHora input{width:158px;font-size:19px;text-align:center}.mT{font-size:15px}.mPe{display:flex;gap:9px}.monta .mPe{margin-top:auto!important;padding-top:4px}#treinoBody:has(.monta)>:not(.monta),#treinoBody:has(.monta)~*:not(nav){display:none!important}.mPe>button:not(.wide){flex:none}.mPe>.wide{flex:1}.mPe button:disabled{opacity:.5}
.mL{display:grid;gap:8px}.mL:empty{display:none}.mEx{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.mEx>button{flex:none;min-width:46px;min-height:48px;padding:0 6px}.mEx>.mRe{font-size:14px;font-weight:800;white-space:nowrap}#treinoBody .mNo{flex:1 1 6.2em;min-width:0;display:block;text-align:left;background:none;border:0;padding:4px 0;color:var(--fg)}.mNo b{display:block;font-size:15.5px;line-height:1.2}.mNo small{color:var(--muted);font-size:13px;font-weight:600}
.mSu{display:grid;gap:7px}.mSu button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:50px;text-align:left}.mSu span{font-size:24px;line-height:1;color:var(--leaf)}.montaCv{border:2px solid var(--leaf)}.montaCv .mTx{margin:0 0 10px}.mMuda{margin-bottom:10px}`; document.head.append(css);
  const prontoM = self.afterReady; self.afterReady = () => { prontoM(); aplica(); };
  return { abre, edita, semanaPronta, comNome, LISTA, falta, aplica, PADRAO };
})();
