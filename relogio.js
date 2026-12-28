/* ---------- meu relógio: liga qualquer relógio que mande os dados para o Conexão Saúde do Android ----------
 * Lê passos, sono, peso, treinos, batimentos e gasto. Só leitura, e tudo fica no celular. */
self.RELOGIO = (() => {
  const A = () => self.Android, novo = () => !!A()?.healthOpen, estado = () => !A() ? "web" : A().healthState?.() || "velho";
  const M = {
    samsung: ["Samsung", "Galaxy Watch e Galaxy Fit", ["Abra o <b>Samsung Health</b> e toque nos três pontinhos.", "Entre em <b>Configurações</b> e depois em <b>Conexão Saúde</b>.", "Ligue tudo o que aparecer para o Samsung Health."]],
    xiaomi: ["Xiaomi e Redmi", "Mi Band, Redmi Watch, Xiaomi Watch", ["Abra o <b>Mi Fitness</b> e vá em <b>Perfil</b>.", "Entre em <b>Configurações</b> e procure <b>Conexão Saúde</b> (Health Connect).", "Ligue e aceite os dados. Depois, sincronize a pulseira."]],
    amazfit: ["Amazfit", "app Zepp", ["Abra o <b>Zepp</b> e vá em <b>Perfil</b>.", "Entre em <b>Vincular contas de terceiros</b> e toque em <b>Conexão Saúde</b> (Health Connect).", "Ligue a sincronização e aceite os dados."]],
    google: ["Fitbit e Pixel Watch", "app do Google ou Fitbit", ["Abra o app do relógio e toque na sua foto.", "Entre nas configurações e procure <b>Conexão Saúde</b> (Health Connect).", "Ligue e aceite os dados, incluindo o sono."]],
    garmin: ["Garmin", "app Garmin Connect", ["Abra o <b>Garmin Connect</b> e vá em <b>Mais</b> e depois em <b>Configurações</b>.", "Procure <b>Conexão Saúde</b> (Health Connect) nos apps conectados.", "Ligue e aceite os dados."]],
    huawei: ["Huawei", "app Huawei Saúde", ["O app da Huawei não manda os dados direto.", "Instale o <b>Health Sync</b> pela Play Store. Ele é de outra empresa e pode cobrar.", "Nele, escolha <b>Huawei</b> como origem e <b>Conexão Saúde</b> (Health Connect) como destino."]],
    outro: ["Outro relógio", "Polar, Oura, Withings e mais", ["Abra o app do seu relógio e vá nas configurações.", "Procure <b>Conexão Saúde</b> ou <b>Health Connect</b>.", "Se não existir essa opção, o relógio ainda não funciona com o Zeca."]],
    apple: ["Apple Watch", "só no iPhone", ["O Apple Watch não conversa com o Android nem com o navegador.", "Ele só vai funcionar quando existir o Zeca da App Store.", "Até lá, anote os passos e o sono no próprio app."]]
  };
  const APPS = { "com.sec.android.app.shealth": "Samsung Health", "com.xiaomi.wearable": "Mi Fitness", "com.mi.health": "Mi Fitness", "com.huami.watch.hmwatchmanager": "Zepp", "com.xiaomi.hm.health": "Zepp Life", "com.fitbit.FitbitMobile": "Fitbit", "com.google.android.apps.fitness": "Google Fit", "com.garmin.android.apps.connectmobile": "Garmin Connect", "nl.appyhapps.healthsync": "Health Sync", "com.ouraring.oura": "Oura", "com.withings.wiscale2": "Withings", "fi.polar.polarflow": "Polar Flow" };
  const hc = () => xt().hc || {}, hora = t => new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), quando = t => iso(new Date(t)) === todayK() ? "hoje às " + hora(t) : "dia " + br(iso(new Date(t)));
  let pediu = false, abertoEm = 0;

  /* chegou dado novo */
  const guarda = self.onHealth; self.onHealth = r => {
    if (!ready || !r) return; if (r.error != null) { if (r.error) falhou(); return; }
    const ok = k => /^\d{4}-\d\d-\d\d$/.test(k), limpa = (o, a, b) => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => ok(k) && num(v) >= a && num(v) <= b).map(([k, v]) => [k, Math.round(num(v))]).sort().slice(-14));
    const vistos = new Set(hc().vistos || []), logs = tr().logs, runs = tr().runs; let n = 0;
    for (const t of r.treinos || []) {
      if (!ok(t.d) || !(num(t.m) >= 5) || num(t.m) > 600 || !num(t.t) || vistos.has(t.t)) continue; vistos.add(t.t);
      /* o que já foi feito pelo Zeca não entra duas vezes */
      if (/Muscula|Exerc/.test(t.n) && logs.some(l => l.d === t.d) || /Corrida|Esteira|Caminhada/.test(t.n) && runs.some(l => l.d === t.d)) continue;
      const d = day(t.d); d.workouts.push({ n: "⌚ " + String(t.n).slice(0, 30), m: Math.round(num(t.m)) }); save(t.d, d); n++;
    }
    const antes = JSON.stringify(hc().rep), rep = limpa(r.repouso, 25, 150), gasto = limpa(r.gasto, 1, 9000), bpm = r.bpm && num(r.bpm.v) > 25 && num(r.bpm.v) < 240 ? { t: num(r.bpm.t), v: Math.round(num(r.bpm.v)) } : hc().bpm;
    const passos = Object.values(r.steps || {}).some(v => num(v) > 0), algo = passos || Object.keys(r.sleep || {}).length || (r.weight || []).length || (r.treinos || []).length || Object.keys(rep).length || !!r.bpm;
    saveXt(x => { x.hc = { ...x.hc, rep: Object.keys(rep).length ? rep : x.hc?.rep, gasto: Object.keys(gasto).length ? gasto : x.hc?.gasto, bpm, vistos: [...vistos].slice(-80), de: (r.de || []).filter(p => typeof p === "string").slice(0, 6), em: Date.now(), vazio: !algo }; });
    guarda({ ...r, asked: r.asked && !$("relogioO") }); if ($("relogioO")) desenha(algo ? "ok" : "vazio"); healthCard($("healthBox")); if (r.asked && algo) self.ZecaSom?.toca("coracao");
  };
  self.onHealthAsk = ok => { if (ok) { A().healthSync(true); if ($("relogioO")) desenha("lendo"); } else if ($("relogioO")) desenha("negado"); else toast("Sem permissão. Dá para liberar em Meu relógio."); };
  const falhou = () => { if ($("relogioO")) desenha("erro"); else toast("Não consegui ler o relógio agora. Tente de novo."); };

  /* os números que vieram do relógio */
  function numeros() {
    const k = todayK(), h = hc(), d = day(k), s = xt().sleep[k], ult = o => o && Object.entries(o).sort().at(-1), rep = ult(h.rep), g = h.gasto?.[k];
    const l = [["👟", pt(d.steps), "passos hoje", d.steps > 0], ["😴", s ? hText(s) : "", "de sono", s], ["❤️", h.bpm?.v, h.bpm ? "batimentos, " + quando(h.bpm.t) : "", h.bpm && Date.now() - h.bpm.t < 864e5], ["🫀", rep?.[1], "batimentos em repouso", rep], ["🔥", g ? pt(g) : "", "kcal gastas em movimento", g], ["💪", d.workouts.filter(w => w.n.startsWith("⌚")).length, "treinos do relógio hoje", d.workouts.some(w => w.n.startsWith("⌚"))]].filter(q => q[3]);
    return l.length ? `<div class="rlN">${l.map(q => `<div><i>${q[0]}</i><b>${q[1]}</b><small>${q[2]}</small></div>`).join("")}</div>` : "";
  }
  const deOnde = () => { const l = [...new Set((hc().de || []).map(p => APPS[p]).filter(Boolean))]; return l.length ? "Vindo de " + l.join(" e ") + ". " : ""; };

  let marca = null;
  function abre() { marca = xt().relogio || null; desenha(estado() === "ligado" ? "ok" : ""); if (estado() === "ligado" && Date.now() - (hc().em || 0) > 6e4) A().healthSync(true); }
  function desenha(fase = "") {
    let o = $("relogioO"); if (!o) { o = folha("relogioO", "Meu relógio"); o.classList.add("rlO"); }
    let c = o.querySelector(".rlC"); if (!c) { c = el("div", "rlC"); o.append(c); } c.replaceChildren(); const e = estado(), diz = (t, s) => c.append(el("div", "rlD", `<h2>${t}</h2>${s ? `<p>${s}</p>` : ""}`));
    if (fase === "ok" && e === "ligado") {
      const n = numeros(); diz(n ? "Relógio ligado" : "Tudo liberado", n ? `${deOnde()}Atualizado ${hc().em ? quando(hc().em) : "agora"}.` : "Os dados aparecem aqui depois que o relógio sincronizar."); c.insertAdjacentHTML("beforeend", n);
      c.append(button("Buscar agora", () => { desenha("lendo"); A().healthSync(true); }, "primary wide")); if (novo() && !A().healthAll()) c.append(button("Liberar batimentos e treinos", () => A().healthAsk(), "wide"));
      if (novo()) c.append(button("Escolher o que o Zeca pode ver", () => A().healthOpen(), "wide")); c.append(button("Trocar de relógio", () => { marca = null; desenha(); }, "wide")); return;
    }
    if (fase === "lendo") { diz("Buscando os dados…", "Leva alguns segundos."); c.append(el("div", "rlG")); const t = abertoEm = Date.now(); setTimeout(() => { if (abertoEm === t && $("relogioO")?.querySelector(".rlG")) desenha("erro"); }, 40000); return; }
    if (fase === "erro") { diz("Não consegui ler agora", "Abra o app do relógio, espere sincronizar e tente de novo."); c.append(button("Tentar de novo", () => { desenha("lendo"); A().healthSync(true); }, "primary wide")); return; }
    if (fase === "vazio") { diz("Liberado, mas ainda sem dados", "O Zeca já pode ler, só que o app do relógio ainda não mandou nada. Confira os passos:"); if (M[marca]) passos(c); c.append(button("Já fiz, buscar de novo", () => { desenha("lendo"); A().healthSync(true); }, "primary wide"), button("Escolher outro relógio", () => { marca = null; desenha(); }, "wide")); return; }
    if (fase === "negado") { diz("Falta a sua permissão", "O Android não deixou. Na próxima tela, ative os dados que o Zeca pode ler. Ele só lê, nunca muda nada."); c.append(button(novo() ? "Abrir as permissões" : "Tentar de novo", () => { if (novo()) { pediu = true; A().healthOpen(); } else A().healthSync(true); }, "primary wide"), button("Agora não", () => closeLayer($("relogioO")), "wide")); return; }
    if (!marca) { diz("Qual é o seu relógio?", "Eu mostro onde tocar."); const g = el("div", "rlM"); for (const [k, m] of Object.entries(M)) g.append(button(`<b>${m[0]}</b><small>${m[1]}</small>`, () => { marca = k; saveXt(x => { x.relogio = k; }); desenha(); })); c.append(g); return; }
    diz(M[marca][0], e === "web" ? "Pelo navegador nenhum app consegue ler o relógio. No Android, instale o aplicativo do Zeca. No iPhone, só com a versão da App Store, que ainda não existe." : e === "velho" ? "Para ler o relógio, o celular precisa do Android 14 ou mais novo. Veja em Configurações, Atualização do sistema." : "");
    if (marca === "apple" || e === "desligado" || e === "ligado") passos(c);
    if (e === "desligado" || e === "ligado") { if (marca !== "apple") c.append(button(e === "ligado" ? "Buscar os dados" : "Já fiz, conectar", () => { if (e === "ligado") desenha("lendo"); A().healthSync(true); }, "primary wide")); }
    else if (marca !== "apple") c.append(button("Anotar passos eu mesmo", () => { closeLayer($("relogioO")); show("hist"); $("addSteps")?.click(); }, "primary wide"));
    c.append(button("Escolher outro relógio", () => { marca = null; desenha(); }, "wide"));
    if (e === "desligado") c.append(el("p", "note", "O Zeca só lê passos, sono, peso, treinos, batimentos e gasto. Tudo fica no seu celular."));
  }
  const passos = c => c.append(el("ol", "rlP", M[marca][2].map(p => `<li>${p}</li>`).join("")));
  /* voltou da tela de permissões */
  document.addEventListener("visibilitychange", () => { if (document.hidden || !pediu) return; pediu = false; setTimeout(() => self.onHealthAsk(estado() === "ligado"), 400); });

  healthCard = box => { if (!box) return; const e = estado(), n = e === "ligado" ? numeros() : ""; box.innerHTML = n || `<p class="note" style="margin-top:0">${e === "ligado" ? "Ligado. Esperando o relógio mandar os dados." : "Passos, sono, batimentos e treinos do relógio entram sozinhos."}</p>`; box.append(button(e === "ligado" ? "Meu relógio" : "Ligar meu relógio", abre, "wide" + (e === "ligado" ? "" : " primary"))); };
  document.head.append(Object.assign(el("style"), { textContent: `.rlC{display:grid;gap:12px;padding-bottom:24px}.rlD h2{margin:0;font-size:27px;font-weight:900;letter-spacing:-.6px;line-height:1.1}.rlD p{margin:8px 0 0;font-size:16.5px;line-height:1.4;color:var(--muted);font-weight:600}
.rlM{display:grid;gap:10px}.rlM button{display:block;text-align:left;min-height:72px;padding:12px 20px;border:0;border-radius:24px;background:var(--card);color:var(--fg);box-shadow:none}.rlM b{display:block;font-size:18px;font-weight:900}.rlM small{display:block;font-size:15px;font-weight:700;color:var(--muted)}
.rlP{list-style:none;counter-reset:p;margin:4px 0;padding:0;display:grid;gap:10px}.rlP li{counter-increment:p;position:relative;padding:16px 16px 16px 62px;border-radius:24px;background:var(--card);font-size:16.5px;line-height:1.35;min-height:62px}.rlP li::before{content:counter(p);position:absolute;left:15px;top:14px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--tinta);color:var(--papel);font-weight:900}
.rlN{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}.rlN div{padding:14px 16px;border-radius:24px;background:var(--card)}#healthBox .rlN div{background:var(--soft)}.rlN i{font-style:normal;font-size:20px}.rlN b{display:block;font-size:28px;font-weight:900;line-height:1.1;letter-spacing:-.8px}.rlN small{display:block;font-size:14px;font-weight:700;color:var(--muted);line-height:1.25}
.rlG{width:46px;height:46px;margin:20px auto;border-radius:50%;border:6px solid var(--soft);border-top-color:var(--tinta);animation:rlG 1s linear infinite}@keyframes rlG{to{rotate:360deg}}@media(prefers-reduced-motion:reduce){.rlG{animation-duration:4s}}` }));
  const p0 = self.afterReady; self.afterReady = () => { p0?.(); const v = $("v-meta"); if (v && !$("ajRelogio")) { const c = el("div", "card"); c.id = "ajRelogio"; c.append(el("h2", "", "⌚ Meu relógio"), el("p", "note", "Passos, sono, batimentos e treinos entram sozinhos."), button("Abrir", abre, "wide")); ($("upd") || v.firstChild).after(c); } healthCard($("healthBox")); };
  return { abre, estado, M, numeros };
})();
