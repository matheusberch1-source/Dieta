/* ---------- Zeca v63 · Biblioteca de 148 Animações 60fps (112+ por Mascote) ----------
 * 100 animações compartilhadas em 6 categorias + 12 animações exclusivas por espécie:
 * Macaco (Zeca), Panda (Pipo), Coala (Kiko), Lagartixa (Léo).
 * Cada animação define cinemática procedural 60fps, expressão facial, props e partículas. */
(() => {
  const S = Math.sin, C = Math.cos, PI = Math.PI, A = Math.abs;

  const CATS = [
    { id: "exclusivas", label: "⭐ Exclusivas" },
    { id: "festa",      label: "🎉 Festa" },
    { id: "treino",     label: "💪 Treino" },
    { id: "comida",     label: "🥗 Comida" },
    { id: "emocoes",    label: "😊 Emoções" },
    { id: "acrobacias", label: "🤸 Acrobacias" },
    { id: "cotidiano",  label: "🎵 Cotidiano" }
  ];

  // Helper para criar cinemática limpa e expressiva
  const mk = (id, name, cat, icon, dur, fn, extra = {}) => ({
    id, name, cat, icon, dur: dur || 2.4, species: extra.species || null,
    pose: fn
  });

  // =========================================================================
  // 1. FESTA & ALEGRIA (16)
  // =========================================================================
  const FESTA = [
    mk("festa", "Festa Total", "festa", "🎉", 2.4, (u, t) => ({
      bobY: -A(S(t * 9)) * 18, tilt: S(t * 7) * .18, lArm: -2.2 + S(t * 10) * .4, rArm: -2.2 - S(t * 10) * .4,
      lHand: "open", rHand: "open", mouth: "grin", eye: "happy", prop: "confetti", pType: "confetti", pRate: .14
    })),
    mk("pulando", "Pulo Feliz", "festa", "🦘", 2.2, (u, t) => {
      const j = A(S(t * 8));
      return { bobY: -j * 26, scaleX: 1 - j * .1, scaleY: 1 + j * .14, lArm: -2.1 - j * .5, rArm: -2.1 - j * .5, lHand: "open", rHand: "open", mouth: "grin", eye: "happy", pType: "spark", pRate: .22 };
    }),
    mk("danca", "Dança Groove", "festa", "💃", 2.8, (u, t) => ({
      bobY: -A(S(t * 10)) * 9, shiftX: S(t * 5) * 10, tilt: S(t * 5) * .22, headTilt: -S(t * 5) * .2,
      lArm: -1.4 + S(t * 10) * 1.1, rArm: -1.4 - S(t * 10) * 1.1, lHand: "open", rHand: "open", mouth: "grin", eye: "happy", pType: "note", pRate: .26
    })),
    mk("samba", "Samba no Pé", "festa", "🥁", 2.8, (u, t) => ({
      bobY: -A(S(t * 14)) * 7, shiftX: S(t * 7) * 8, tilt: S(t * 7) * .16, legKick: S(t * 14) * .45,
      lArm: -1.1 + S(t * 14) * .6, rArm: -1.6 - S(t * 14) * .6, lHand: "open", rHand: "open", mouth: "grin", eye: "happy", pType: "note", pRate: .22
    })),
    mk("moonwalk", "Moonwalk", "festa", "🕺", 2.8, (u, t) => ({
      shiftX: S(u * PI * 2) * 18, bobY: -A(S(t * 8)) * 4, tilt: .18, legKick: S(t * 8) * .5,
      lArm: -.6, rArm: -2.1, lHand: "fist", rHand: "open", mouth: "smirk", eye: "cool", pType: "spark", pRate: .3
    })),
    mk("breakdance", "Breakdance", "festa", "🧢", 2.4, (u, t) => ({
      spin: u * PI * 4, bobY: -12 + S(t * 12) * 6, lArm: -2.4, rArm: -2.4, lHand: "fist", rHand: "fist",
      mouth: "grin", eye: "happy", pType: "dust", pRate: .14
    })),
    mk("aplauso", "Aplausos", "festa", "👏", 2.2, (u, t) => ({
      bobY: -A(S(t * 12)) * 5, lArm: -.7 + A(S(t * 12)) * .4, rArm: -.7 + A(S(t * 12)) * .4,
      lHand: "open", rHand: "open", mouth: "grin", eye: "happy", pType: "spark", pRate: .24
    })),
    mk("vitoria", "Vitória #1", "festa", "🏆", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 12, lArm: -2.5, rArm: -2.5, lHand: "fist", rHand: "fist",
      mouth: "grin", eye: "star", prop: "trophy", aura: "#FACC15", pType: "confetti", pRate: .18
    })),
    mk("trofeu", "Erguer Troféu", "festa", "🥇", 2.6, (u, t) => ({
      bobY: -6 - A(S(t * 5)) * 8, lArm: -2.3, rArm: -2.3, lHand: "fist", rHand: "fist",
      mouth: "grin", eye: "happy", prop: "trophy", pType: "spark", pRate: .2
    })),
    mk("confete", "Chuva de Confete", "festa", "🎊", 2.4, (u, t) => ({
      bobY: -A(S(t * 8)) * 14, tilt: S(t * 6) * .15, lArm: -2.1, rArm: -2.1,
      mouth: "grin", eye: "happy", pType: "confetti", pRate: .09
    })),
    mk("estrela", "Brilho Estelar", "festa", "🌟", 2.4, (u, t) => ({
      hover: 10 + S(t * 5) * 6, tilt: S(t * 4) * .12, lArm: -1.9, rArm: -1.9,
      mouth: "grin", eye: "star", aura: "#FDE047", pType: "spark", pRate: .16
    })),
    mk("arcoiris", "Aura Arco-Íris", "festa", "🌈", 2.6, (u, t) => ({
      bobY: -A(S(t * 7)) * 10, tilt: S(t * 4) * .14, lArm: -2.0 + S(t * 6) * .4, rArm: -2.0 - S(t * 6) * .4,
      mouth: "grin", eye: "happy", aura: "rainbow", pType: "spark", pRate: .16
    })),
    mk("show", "Show de Palco", "festa", "🎤", 2.8, (u, t) => ({
      bobY: -A(S(t * 9)) * 7, tilt: S(t * 4.5) * .16, lArm: -.8, rArm: -2.1 + S(t * 9) * .3,
      mouth: "o", eye: "happy", prop: "mic", pType: "note", pRate: .2
    })),
    mk("fogos", "Fogos de Artifício", "festa", "🎆", 2.4, (u, t) => ({
      bobY: -A(S(t * 7)) * 16, lArm: -2.4, rArm: -2.4, mouth: "grin", eye: "star", pType: "confetti", pRate: .1
    })),
    mk("piscina_bolas", "Pulo na Festa", "festa", "🎈", 2.4, (u, t) => ({
      hover: 14 + S(t * 4) * 8, tilt: S(t * 3) * .14, lArm: -1.7, rArm: -2.3,
      mouth: "grin", eye: "happy", prop: "balloon", pType: "spark", pRate: .28
    })),
    mk("parabens", "Parabéns!", "festa", "🎂", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 6, lArm: -1.1, rArm: -1.1, mouth: "grin", eye: "happy", prop: "cake", pType: "confetti", pRate: .16
    }))
  ];

  // =========================================================================
  // 2. TREINO & ESPORTE (18)
  // =========================================================================
  const TREINO = [
    mk("treino", "Supino Pesado", "treino", "🏋️", 2.8, (u, t) => {
      const p = (S(t * 6) + 1) * .5;
      return { bobY: -p * 6, scaleY: 1 + p * .05, lArm: -1.9 - p * .6, rArm: -1.9 - p * .6, lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", prop: "barbell", pType: "sweat", pRate: .28 };
    }),
    mk("agachamento", "Agachamento", "treino", "🦵", 2.6, (u, t) => {
      const sq = (S(t * 6) + 1) * .5;
      return { bobY: sq * 16, scaleX: 1 + sq * .12, scaleY: 1 - sq * .14, lArm: -1.2, rArm: -1.2, lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", pType: "sweat", pRate: .32 };
    }),
    mk("polichinelo", "Polichinelo", "treino", "⚡", 2.4, (u, t) => {
      const j = (S(t * 11) + 1) * .5;
      return { bobY: -j * 16, scaleX: 1 - j * .06, scaleY: 1 + j * .08, lArm: -.3 - j * 2.1, rArm: -.3 - j * 2.1, legKick: j * .35, mouth: "grin", eye: "happy", pType: "sweat", pRate: .28 };
    }),
    mk("flexao", "Flexão de Braço", "treino", "💥", 2.6, (u, t) => {
      const p = (S(t * 7) + 1) * .5;
      return { bobY: 12 - p * 12, tilt: .12, scaleX: 1.08, scaleY: .92, lArm: .6 - p * .4, rArm: .6 - p * .4, lHand: "open", rHand: "open", mouth: "effort", brow: "determined", pType: "sweat", pRate: .26 };
    }),
    mk("abdominal", "Abdominal", "treino", "🔥", 2.6, (u, t) => {
      const c = (S(t * 7) + 1) * .5;
      return { bobY: 10 - c * 8, tilt: -c * .25, lArm: -1.6, rArm: -1.6, mouth: "effort", brow: "determined", pType: "sweat", pRate: .26 };
    }),
    mk("corrida", "Corrida Leve", "treino", "🏃", 2.6, (u, t) => ({
      bobY: -A(S(t * 13)) * 11, tilt: .16, legKick: S(t * 13) * .55,
      lArm: -.6 + S(t * 13) * 1.1, rArm: -.6 - S(t * 13) * 1.1, lHand: "fist", rHand: "fist", mouth: "grin", pType: "dust", pRate: .18
    })),
    mk("sprint", "Sprint Turbo", "treino", "💨", 2.4, (u, t) => ({
      bobY: -A(S(t * 20)) * 13, tilt: .26, legKick: S(t * 20) * .7,
      lArm: -.7 + S(t * 20) * 1.4, rArm: -.7 - S(t * 20) * 1.4, lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", aura: "#38BDF8", pType: "dust", pRate: .1
    })),
    mk("boxe", "Boxe Jab-Direto", "treino", "🥊", 2.6, (u, t) => ({
      bobY: -A(S(t * 10)) * 6, tilt: S(t * 10) * .16,
      lArm: -.9 + Math.max(0, S(t * 12)) * 1.2, rArm: -.9 + Math.max(0, -S(t * 12)) * 1.2,
      lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", prop: "gloves", pType: "spark", pRate: .24
    })),
    mk("karate", "Golpe Karatê", "treino", "🥋", 2.4, (u, t) => ({
      bobY: -A(S(t * 8)) * 10, tilt: S(t * 8) * .22, legKick: Math.max(0, S(t * 8)) * .75,
      lArm: -1.8, rArm: -.4 + S(t * 8) * 1.1, lHand: "open", rHand: "open", mouth: "o", brow: "determined", pType: "spark", pRate: .22
    })),
    mk("yoga", "Pose de Yoga", "treino", "🧘", 3.0, (u, t) => ({
      hover: 10 + S(t * 3) * 6, tilt: S(t * 2) * .05, lArm: -.8, rArm: -.8, lHand: "open", rHand: "open",
      mouth: "smile", eye: "closed", aura: "#A78BFA", pType: "spark", pRate: .35
    })),
    mk("alongando", "Alongamento", "treino", "🙆", 2.6, (u, t) => {
      const s = S(u * PI);
      return { bobY: -s * 8, scaleX: 1 - s * .08, scaleY: 1 + s * .14, lArm: -2.35, rArm: -2.35, lHand: "open", rHand: "open", mouth: "smile", eye: "closed" };
    }),
    mk("pular_corda", "Pular Corda", "treino", "🪢", 2.6, (u, t) => {
      const j = A(S(t * 13));
      return { bobY: -j * 18, lArm: -.4 + S(t * 13) * .3, rArm: -.4 + S(t * 13) * .3, lHand: "fist", rHand: "fist", mouth: "grin", prop: "rope", pType: "dust", pRate: .22 };
    }),
    mk("halteres", "Rosca Halteres", "treino", "💪", 2.6, (u, t) => {
      const c = (S(t * 7) + 1) * .5;
      return { bobY: -c * 4, lArm: -.6 - c * 1.1, rArm: -.6 - (1 - c) * 1.1, lHand: "fist", rHand: "fist", mouth: "effort", prop: "dumbbells", pType: "sweat", pRate: .3 };
    }),
    mk("prancha", "Prancha Isométrica", "treino", "🧱", 2.6, (u, t) => ({
      bobY: 10 + S(t * 24) * 1.5, scaleX: 1.06, scaleY: .94, lArm: .3, rArm: .3, lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", pType: "sweat", pRate: .24
    })),
    mk("biceps", "Mostrar Bíceps", "treino", "🦾", 2.4, (u, t) => ({
      bobY: -A(S(t * 5)) * 5, scaleX: 1.06, lArm: -1.75, rArm: -1.75, lHand: "fist", rHand: "fist", mouth: "grin", eye: "happy", aura: "#58CC02", pType: "spark", pRate: .2
    })),
    mk("medalha_ouro", "Campeão!", "treino", "🏅", 2.4, (u, t) => ({
      bobY: -A(S(t * 6)) * 10, lArm: -2.2, rArm: -.9, lHand: "fist", rHand: "open", mouth: "grin", eye: "star", aura: "#FACC15", pType: "spark", pRate: .18
    })),
    mk("alongar_pescoco", "Relaxar Pescoço", "treino", "😌", 2.6, (u, t) => ({
      headTilt: S(t * 4) * .35, bobY: S(t * 4) * 2, lArm: -.3, rArm: -.3, mouth: "smile", eye: "closed"
    })),
    mk("futebol", "Embaixadinha", "treino", "⚽", 2.6, (u, t) => ({
      bobY: -A(S(t * 10)) * 8, legKick: S(t * 10) * .55, lArm: -1.2, rArm: -1.2, mouth: "grin", prop: "ball", pType: "spark", pRate: .28
    }))
  ];

  // =========================================================================
  // 3. COMIDA & DIETA (15)
  // =========================================================================
  const COMIDA = [
    mk("chef", "Chef Master", "comida", "👨‍🍳", 2.8, (u, t) => ({
      bobY: -A(S(t * 7)) * 5, lArm: -1.1, rArm: -1.3 + S(t * 10) * .45, lHand: "open", rHand: "fist",
      mouth: "grin", eye: "happy", prop: "pan", pType: "steam", pRate: .2
    })),
    mk("banana", "Lanche Banana", "comida", "🍌", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 5, headBob: S(t * 12) * 2, lArm: -.4, rArm: -1.3 + S(t * 12) * .2,
      mouth: "chew", eye: "happy", prop: "banana", pType: "spark", pRate: .3
    })),
    mk("maca", "Maçã Crocante", "comida", "🍎", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 4, headBob: S(t * 11) * 2, rArm: -1.35 + S(t * 11) * .18,
      mouth: "chew", eye: "happy", prop: "apple", pType: "spark", pRate: .32
    })),
    mk("salada", "Salada Fit", "comida", "🥗", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 4, lArm: -1.0, rArm: -1.2 + S(t * 9) * .25,
      mouth: "chew", eye: "happy", prop: "bowl", pType: "spark", pRate: .3
    })),
    mk("shake", "Shake Proteico", "comida", "🥤", 2.6, (u, t) => ({
      bobY: -A(S(t * 12)) * 5, rArm: -1.5 + S(t * 16) * .4, lArm: -.5,
      mouth: "grin", eye: "happy", prop: "bottle", pType: "water", pRate: .26
    })),
    mk("bambu_lanche", "Bambu Fresco", "comida", "🎋", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 4, headBob: S(t * 10) * 2, lArm: -1.1, rArm: -1.25 + S(t * 10) * .18,
      mouth: "chew", eye: "happy", prop: "bamboo", pType: "spark", pRate: .3
    })),
    mk("eucalipto", "Folha Eucalipto", "comida", "🌿", 2.6, (u, t) => ({
      bobY: -A(S(t * 4)) * 3, headTilt: S(t * 4) * .12, rArm: -1.25 + S(t * 9) * .15,
      mouth: "chew", eye: "happy", prop: "leaf", pType: "spark", pRate: .32
    })),
    mk("insetinho", "Petisco Crocante", "comida", "🫐", 2.4, (u, t) => ({
      bobY: -A(S(t * 8)) * 7, tongueOut: A(S(t * 8)), rArm: -1.1, mouth: "grin", eye: "happy", pType: "spark", pRate: .26
    })),
    mk("cozinhando", "Mexendo Panela", "comida", "🍳", 2.8, (u, t) => ({
      bobY: -A(S(t * 8)) * 4, tilt: S(t * 4) * .08, lArm: -1.0, rArm: -1.2 + S(t * 11) * .5,
      mouth: "smile", prop: "pan", pType: "steam", pRate: .18
    })),
    mk("provando", "Provando Sabor", "comida", "😋", 2.4, (u, t) => ({
      headTilt: S(t * 4) * .18, rArm: -1.3, mouth: "chew", eye: "happy", cheekGlow: 1, pType: "heart", pRate: .32
    })),
    mk("delicia", "Que Delícia!", "comida", "🤤", 2.4, (u, t) => ({
      bobY: -A(S(t * 7)) * 8, headTilt: S(t * 5) * .15, lArm: -1.5, rArm: -1.5,
      mouth: "grin", eye: "heart", cheekGlow: 1, pType: "heart", pRate: .22
    })),
    mk("agua", "Bebendo Água", "comida", "💧", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 5, headTilt: -.12, rArm: -1.55, lArm: -.4,
      mouth: "o", eye: "happy", prop: "bottle", pType: "water", pRate: .18
    })),
    mk("hidratando", "Hidratação Max", "comida", "💦", 2.4, (u, t) => ({
      bobY: -A(S(t * 8)) * 10, lArm: -2.0, rArm: -2.0,
      mouth: "grin", eye: "happy", aura: "#38BDF8", pType: "water", pRate: .14
    })),
    mk("cha_quente", "Chá Relaxante", "comida", "🍵", 2.8, (u, t) => ({
      bobY: S(t * 3) * 2, lArm: -1.0, rArm: -1.0, mouth: "smile", eye: "closed", prop: "cup", pType: "steam", pRate: .22
    })),
    mk("vitamina", "Vitamina Power", "comida", "⚡", 2.4, (u, t) => ({
      bobY: -A(S(t * 9)) * 12, scaleX: 1.05, scaleY: 1.05, lArm: -2.2, rArm: -2.2,
      mouth: "grin", eye: "star", aura: "#84CC16", pType: "spark", pRate: .16
    }))
  ];

  // =========================================================================
  // 4. EMOÇÕES & REAÇÕES (18)
  // =========================================================================
  const EMOCOES = [
    mk("feliz", "Super Feliz", "emocoes", "😄", 2.4, (u, t) => ({
      bobY: -A(S(t * 8)) * 10, tilt: S(t * 5) * .1, lArm: -1.8, rArm: -1.8, mouth: "grin", eye: "happy", pType: "spark", pRate: .26
    })),
    mk("apaixonado", "Apaixonado", "emocoes", "😍", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 7, headTilt: S(t * 3.5) * .16, lArm: -1.2, rArm: -1.2, mouth: "smile", eye: "heart", cheekGlow: 1.2, pType: "heart", pRate: .18
    })),
    mk("gargalhada", "Gargalhada", "emocoes", "🤣", 2.4, (u, t) => ({
      bobY: -A(S(t * 16)) * 7, tilt: S(t * 16) * .12, lArm: -.9, rArm: -.9, mouth: "grin", eye: "happy", pType: "spark", pRate: .24
    })),
    mk("piscadinha", "Piscadinha", "emocoes", "😉", 2.2, (u, t) => ({
      headTilt: .18, rArm: -1.9, lArm: -.4, rHand: "open", mouth: "smirk", eye: "wink", pType: "spark", pRate: .3
    })),
    mk("surpreso", "Surpreso!", "emocoes", "😮", 2.0, (u, t) => ({
      bobY: -S(u * PI) * 18, scaleX: .94, scaleY: 1.08, lArm: -2.1, rArm: -2.1, mouth: "o", eye: "wide", pType: "spark", pRate: .26
    })),
    mk("pensativo", "Pensativo", "emocoes", "🤔", 2.6, (u, t) => ({
      headTilt: .2, rArm: -1.25, lArm: -.3, mouth: "smirk", brow: "curious", eye: "look"
    })),
    mk("curioso", "Curioso", "emocoes", "👀", 2.6, (u, t) => ({
      headTilt: S(t * 3) * .24, shiftX: S(t * 2.5) * 6, lArm: -.5, rArm: -.5, mouth: "o", eye: "look"
    })),
    mk("orgulhoso", "Orgulhoso", "emocoes", "😎", 2.4, (u, t) => ({
      bobY: -4, scaleX: 1.05, lArm: -.7, rArm: -.7, lHand: "fist", rHand: "fist", mouth: "smirk", eye: "cool", aura: "#58CC02", pType: "spark", pRate: .28
    })),
    mk("timido", "Tímido Fofo", "emocoes", "🥺", 2.6, (u, t) => ({
      bobY: 3, headTilt: -.18, shiftX: S(t * 4) * 4, lArm: -.9, rArm: -.9, mouth: "smile", eye: "cute", cheekGlow: 1.4, pType: "heart", pRate: .34
    })),
    mk("bravo_fofo", "Bravinho Fofo", "emocoes", "😤", 2.2, (u, t) => ({
      bobY: -A(S(t * 14)) * 5, scaleX: 1.07, scaleY: .95, lArm: -.8, rArm: -.8, lHand: "fist", rHand: "fist", mouth: "effort", brow: "determined", pType: "steam", pRate: .2
    })),
    mk("determinado", "Foco Total", "emocoes", "🔥", 2.4, (u, t) => ({
      bobY: -3, lArm: -1.6, rArm: -.7, lHand: "fist", rHand: "fist", mouth: "smirk", brow: "determined", aura: "#FB923C", pType: "spark", pRate: .2
    })),
    mk("zen", "Paz Interior", "emocoes", "🕊️", 3.0, (u, t) => ({
      hover: 8 + S(t * 2.5) * 5, lArm: -.7, rArm: -.7, mouth: "smile", eye: "closed", aura: "#34D399"
    })),
    mk("inspirado", "Ideia Genial!", "emocoes", "💡", 2.4, (u, t) => ({
      bobY: -S(u * PI) * 14, rArm: -2.35, lArm: -.4, mouth: "grin", eye: "star", prop: "bulb", pType: "spark", pRate: .18
    })),
    mk("sonolento", "Com Sono", "emocoes", "😪", 3.0, (u, t) => ({
      bobY: 4 + S(t * 2) * 3, headTilt: .2 + S(t * 2) * .08, lArm: -.2, rArm: -.2, mouth: "o", eye: "closed", pType: "zzz", pRate: .38
    })),
    mk("bocejo", "Bocejando", "emocoes", "🥱", 2.6, (u, t) => ({
      bobY: -S(u * PI) * 5, scaleY: 1 + S(u * PI) * .08, lArm: -2.0, rArm: -1.4, mouth: "o", eye: "closed", pType: "zzz", pRate: .45
    })),
    mk("soneca", "Tirando Soneca", "emocoes", "😴", 3.2, (u, t) => ({
      bobY: 8 + S(t * 1.8) * 3, tilt: .12, headTilt: .22, lArm: -.2, rArm: -.2, mouth: "smile", eye: "closed", pType: "zzz", pRate: .32
    })),
    mk("acordando", "Acordando Bem", "emocoes", "☀️", 2.4, (u, t) => ({
      bobY: -S(u * PI) * 10, scaleY: 1 + S(u * PI) * .1, lArm: -2.3, rArm: -2.3, mouth: "grin", eye: "happy", pType: "spark", pRate: .24
    })),
    mk("espreguicar", "Espreguiçar", "emocoes", "🌅", 2.6, (u, t) => ({
      bobY: -S(u * PI) * 7, scaleX: 1 - S(u * PI) * .08, scaleY: 1 + S(u * PI) * .14, lArm: -2.4, rArm: -2.4, mouth: "o", eye: "closed"
    }))
  ];

  // =========================================================================
  // 5. BRINCADEIRAS & ACROBACIAS (17)
  // =========================================================================
  const ACROBACIAS = [
    mk("backflip", "Mortal 360°", "acrobacias", "🤸", 1.8, (u, t) => ({
      bobY: -S(u * PI) * 38, spin: u * PI * 2, lArm: -2.2, rArm: -2.2, mouth: "grin", eye: "happy", pType: "spark", pRate: .14
    })),
    mk("mortal_duplo", "Mortal Duplo 720°", "acrobacias", "🌪️", 2.0, (u, t) => ({
      bobY: -S(u * PI) * 44, spin: u * PI * 4, lArm: -2.3, rArm: -2.3, mouth: "grin", eye: "star", aura: "#FACC15", pType: "confetti", pRate: .12
    })),
    mk("malabarismo", "Malabarismo", "acrobacias", "🤹", 2.8, (u, t) => ({
      bobY: -A(S(t * 8)) * 4, lArm: -1.4 + S(t * 10) * .5, rArm: -1.4 - S(t * 10) * .5,
      mouth: "grin", eye: "happy", prop: "juggle"
    })),
    mk("pirueta", "Pirueta", "acrobacias", "🩰", 2.2, (u, t) => ({
      bobY: -S(u * PI) * 16, scaleX: C(u * PI * 4), lArm: -2.1, rArm: -2.1, mouth: "grin", eye: "happy", pType: "spark", pRate: .18
    })),
    mk("equilibrista", "Equilibrista", "acrobacias", "🎪", 2.6, (u, t) => ({
      tilt: S(t * 5) * .28, bobY: -6, lArm: -1.5 + S(t * 5) * .4, rArm: -1.5 - S(t * 5) * .4, mouth: "o", eye: "look"
    })),
    mk("voando", "Voando Alto", "acrobacias", "✈️", 2.8, (u, t) => ({
      hover: 18 + S(t * 5) * 8, tilt: S(t * 3) * .2, lArm: -1.55, rArm: -1.55, mouth: "grin", eye: "happy", pType: "spark", pRate: .2
    })),
    mk("super_heroi", "Super-Herói", "acrobacias", "🦸", 2.6, (u, t) => ({
      hover: 16 + S(t * 4) * 6, tilt: -.12, lArm: -.6, rArm: -2.5, lHand: "fist", rHand: "fist", mouth: "grin", eye: "star", aura: "#38BDF8", pType: "spark", pRate: .16
    })),
    mk("ninja", "Modo Ninja", "acrobacias", "🥷", 2.4, (u, t) => ({
      shiftX: S(t * 14) * 14, bobY: -A(S(t * 14)) * 10, tilt: .24, lArm: .6, rArm: -1.8, mouth: "smirk", brow: "determined", pType: "dust", pRate: .14
    })),
    mk("skate", "Manobra Skate", "acrobacias", "🛹", 2.6, (u, t) => ({
      bobY: -S(u * PI) * 24, tilt: S(t * 7) * .22, lArm: -1.6, rArm: -1.3, mouth: "grin", eye: "cool", prop: "skate", pType: "dust", pRate: .18
    })),
    mk("surf", "Surfando Onda", "acrobacias", "🏄", 2.8, (u, t) => ({
      bobY: -8 + S(t * 6) * 8, tilt: S(t * 6) * .2, lArm: -1.5, rArm: -1.7, mouth: "grin", eye: "cool", prop: "surf", pType: "water", pRate: .18
    })),
    mk("patins", "Patinação", "acrobacias", "🛼", 2.6, (u, t) => ({
      shiftX: S(t * 4.5) * 16, bobY: -A(S(t * 9)) * 6, tilt: S(t * 4.5) * .2, lArm: -1.2, rArm: -1.8, mouth: "grin", eye: "happy", pType: "spark", pRate: .22
    })),
    mk("bambole", "Bambolê", "acrobacias", "⭕", 2.8, (u, t) => ({
      shiftX: S(t * 12) * 7, tilt: S(t * 12) * .12, lArm: -1.9, rArm: -1.9, mouth: "grin", eye: "happy", prop: "hoop"
    })),
    mk("esconde", "Cadê? Achou!", "acrobacias", "🙈", 2.4, (u, t) => {
      const hide = u < .5;
      return { bobY: hide ? 6 : -14, lArm: hide ? -1.4 : -2.2, rArm: hide ? -1.4 : -2.2, mouth: hide ? "smile" : "grin", eye: hide ? "closed" : "wide", pType: hide ? null : "spark", pRate: .2 };
    }),
    mk("balanco", "Balançando", "acrobacias", "🌴", 2.8, (u, t) => ({
      shiftX: S(t * 4) * 18, bobY: -10 + A(S(t * 4)) * 8, tilt: S(t * 4) * .28, lArm: -2.4, rArm: -2.4, mouth: "grin", eye: "happy"
    })),
    mk("cambalhota", "Cambalhota", "acrobacias", "🌀", 2.0, (u, t) => ({
      shiftX: S(u * PI) * 16, spin: u * PI * 2, bobY: 6 - S(u * PI) * 12, mouth: "grin", eye: "happy", pType: "dust", pRate: .16
    })),
    mk("flutuar", "Gravidade Zero", "acrobacias", "🪐", 3.0, (u, t) => ({
      hover: 16 + S(t * 3) * 10, tilt: S(t * 2) * .22, lArm: -1.6 + S(t * 3) * .3, rArm: -1.6 - S(t * 3) * .3, mouth: "o", eye: "star", aura: "#818CF8", pType: "spark", pRate: .24
    })),
    mk("teleporte", "Teleporte!", "acrobacias", "✨", 2.0, (u, t) => {
      const pulse = A(S(u * PI * 2));
      return { scaleX: 1 - pulse * .35, scaleY: 1 + pulse * .3, hover: pulse * 14, mouth: "grin", eye: "star", aura: "#22D3EE", pType: "spark", pRate: .1 };
    })
  ];

  // =========================================================================
  // 6. VIDA & COTIDIANO (16)
  // =========================================================================
  const COTIDIANO = [
    mk("financas", "Modo Finanças", "cotidiano", "💰", 2.6, (u, t) => ({
      bobY: -A(S(t * 6)) * 6, rArm: -1.7 + S(t * 8) * .3, lArm: -.5, mouth: "grin", eye: "star", prop: "coin", pType: "spark", pRate: .22
    })),
    mk("moeda", "Cara ou Coroa", "cotidiano", "🪙", 2.4, (u, t) => ({
      bobY: -A(S(t * 5)) * 5, rArm: -1.9 + S(t * 10) * .4, mouth: "smile", eye: "look", prop: "coin", pType: "spark", pRate: .26
    })),
    mk("lendo", "Lendo Livro", "cotidiano", "📖", 2.8, (u, t) => ({
      headTilt: .08 + S(t * 2.5) * .06, lArm: -1.0, rArm: -1.0, mouth: "smile", eye: "look", prop: "book"
    })),
    mk("estudando", "Estudando", "cotidiano", "🎓", 2.8, (u, t) => ({
      headBob: S(t * 5) * 2, lArm: -1.0, rArm: -1.2 + S(t * 8) * .2, mouth: "smile", prop: "book", pType: "spark", pRate: .36
    })),
    mk("musica", "Curtindo Música", "cotidiano", "🎧", 2.8, (u, t) => ({
      bobY: -A(S(t * 9)) * 7, headTilt: S(t * 4.5) * .2, lArm: -1.3 + S(t * 9) * .4, rArm: -1.3 - S(t * 9) * .4,
      mouth: "grin", eye: "closed", pType: "note", pRate: .22
    })),
    mk("violao", "Tocando Violão", "cotidiano", "🎸", 2.8, (u, t) => ({
      bobY: -A(S(t * 8)) * 5, tilt: S(t * 4) * .1, lArm: -1.1, rArm: -.8 + S(t * 14) * .45,
      mouth: "grin", eye: "happy", prop: "guitar", pType: "note", pRate: .22
    })),
    mk("dj", "DJ na Pista", "cotidiano", "🎛️", 2.8, (u, t) => ({
      bobY: -A(S(t * 11)) * 7, headTilt: S(t * 5.5) * .18, lArm: -1.6, rArm: -.9 + S(t * 14) * .4,
      mouth: "grin", eye: "cool", aura: "#A855F7", pType: "note", pRate: .18
    })),
    mk("pintando", "Pintando Arte", "cotidiano", "🎨", 2.8, (u, t) => ({
      tilt: S(t * 4) * .1, lArm: -1.0, rArm: -1.4 + S(t * 9) * .45, mouth: "smile", prop: "brush", pType: "confetti", pRate: .28
    })),
    mk("foto", "Tirando Foto", "cotidiano", "📸", 2.2, (u, t) => ({
      headTilt: .12, lArm: -1.3, rArm: -1.3, mouth: "grin", eye: "wink", prop: "camera", pType: "spark", pRate: .22
    })),
    mk("selfie", "Pose Selfie", "cotidiano", "🤳", 2.4, (u, t) => ({
      headTilt: -.16, rArm: -2.0, lArm: -.9, mouth: "grin", eye: "wink", cheekGlow: 1, pType: "heart", pRate: .28
    })),
    mk("meditando", "Meditação", "cotidiano", "🪷", 3.0, (u, t) => ({
      hover: 12 + S(t * 2.4) * 5, lArm: -.85, rArm: -.85, mouth: "smile", eye: "closed", aura: "#2DD4BF", pType: "spark", pRate: .34
    })),
    mk("regando", "Regando Planta", "cotidiano", "🪴", 2.6, (u, t) => ({
      tilt: .12, rArm: -1.3 + S(t * 6) * .2, lArm: -.5, mouth: "smile", eye: "happy", pType: "water", pRate: .2
    })),
    mk("limpando", "Faxina Brilho", "cotidiano", "🧹", 2.6, (u, t) => ({
      shiftX: S(t * 7) * 10, tilt: S(t * 7) * .14, lArm: -1.0, rArm: -1.0 + S(t * 14) * .3, mouth: "grin", pType: "spark", pRate: .22
    })),
    mk("comprando", "Dia de Feira", "cotidiano", "🛒", 2.6, (u, t) => ({
      bobY: -A(S(t * 7)) * 6, shiftX: S(t * 3.5) * 8, lArm: -.8, rArm: -.8, mouth: "grin", eye: "happy", pType: "spark", pRate: .3
    })),
    mk("relogio", "Hora da Meta!", "cotidiano", "⏰", 2.2, (u, t) => ({
      bobY: -A(S(t * 14)) * 6, rArm: -1.6, lArm: -.5, mouth: "o", eye: "wide", pType: "spark", pRate: .22
    })),
    mk("aceno", "Aceno Amigo", "cotidiano", "👋", 2.2, (u, t) => ({
      bobY: -A(S(t * 5)) * 5, headTilt: .12, rArm: -2.2 + S(t * 14) * .45, lArm: -.4, rHand: "open", mouth: "grin", eye: "happy"
    }))
  ];

  // Helper multi-fase estilo Duolingo/Pixar: antecipação -> explosão -> impacto -> retorno
  const phase = (u, a, b) => Math.max(0, Math.min(1, (u - a) / Math.max(0.001, b - a)));
  const easeOutBack = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };

  // =========================================================================
  // 7. EXCLUSIVAS POR ESPÉCIE — CADA ANIMAL 100% ÚNICO (12+ assinaturas ricas)
  // =========================================================================
  const EXC_MACACO = [
    mk("bater_peito", "Bater no Peito", "exclusivas", "🦍", 2.4, (u, t) => {
      const prep = u < .18 ? phase(u, 0, .18) : 0;
      const beat = u >= .18 ? S((t * 15)) : 0;
      return { bobY: prep * 10 - A(beat) * 6, kneeBend: prep * .55 + .2, scaleX: 1 + prep * .1, scaleY: 1 - prep * .08, turnX: beat * .35, lArm: -1.1 + beat * .65, rArm: -1.1 - beat * .65, lBend: -1.25, rBend: -1.25, lHand: "fist", rHand: "fist", mouth: "o", brow: "determined", smear: "wind", pType: "spark", pRate: .2 };
    }, { species: "macaco" }),
    mk("cipo_selva", "Cipó da Selva", "exclusivas", "🌿", 2.6, (u, t) => {
      const sw = S(u * PI * 2);
      return { shiftX: sw * 22, bobY: -16 + A(sw) * 10, tilt: sw * .3, turnX: sw * .6, lArm: -2.5, rArm: -1.8, lBend: -.3, rBend: -.8, mouth: "grin", eye: "happy", smear: "wind", pType: "spark", pRate: .22 };
    }, { species: "macaco" }),
    mk("chuva_banana", "Chuva de Bananas", "exclusivas", "🍌", 2.6, (u, t) => ({
      bobY: -A(S(t * 7)) * 12, kneeBend: .2, turnX: S(t * 4) * .45, lArm: -2.1, rArm: -2.1, lBend: -.5, rBend: -.5, mouth: "grin", eye: "star", prop: "banana", pType: "confetti", pRate: .14
    }), { species: "macaco" }),
    mk("escalada", "Escalando Árvore", "exclusivas", "🧗", 2.6, (u, t) => ({
      bobY: -A(S(t * 9)) * 10, kneeBend: .3, turnY: -.4, lArm: -1.9 + S(t * 9) * .8, rArm: -1.9 - S(t * 9) * .8, lBend: -.8, rBend: -.8, legKick: S(t * 9) * .45, mouth: "effort", pType: "dust", pRate: .24
    }), { species: "macaco" }),
    mk("rabo_helicop", "Rabo Helicóptero", "exclusivas", "🚁", 2.6, (u, t) => ({
      hover: 22 + S(t * 7) * 6, tailFreq: 24, tailAmp: 2.3, turnX: S(t * 5) * .5, lArm: -1.55, rArm: -1.55, lBend: -.25, rBend: -.25, mouth: "grin", eye: "happy", smear: "wind", pType: "spark", pRate: .2
    }), { species: "macaco" }),
    mk("macaco_rei", "Rei da Selva", "exclusivas", "👑", 2.6, (u, t) => ({
      bobY: -4, kneeBend: .15, scaleX: 1.07, turnX: S(t * 2.5) * .35, lArm: -1.8, rArm: -.7, lBend: -1.1, rBend: .75, lHand: "fist", rHand: "fist", mouth: "grin", eye: "star", aura: "#58CC02", pType: "spark", pRate: .18
    }), { species: "macaco" }),
    mk("soco_kong", "Soco da Selva", "exclusivas", "💥", 2.2, (u, t) => {
      const prep = u < .3 ? phase(u, 0, .3) : 0;
      const hit = u >= .3 && u < .72 ? easeOutBack(phase(u, .3, .55)) : 0;
      return { bobY: prep * 10 - hit * 10, kneeBend: prep * .6 + hit * .3, turnX: -prep * .6 + hit * .8, lArm: -.7, rArm: -1.6 + hit * 1.3, lBend: .8, rBend: -.3, lHand: "fist", rHand: "fist", mouth: "o", brow: "determined", smear: hit > .2 ? "wind" : null, pType: "dust", pRate: .16 };
    }, { species: "macaco" }),
    mk("cocar_cabeca", "Coçar Cabeça", "exclusivas", "🐒", 2.4, (u, t) => ({
      headTilt: .22, turnX: .45, turnY: -.25, rArm: -2.0 + S(t * 12) * .2, rBend: -1.25, lArm: -.3, mouth: "smirk", eye: "look"
    }), { species: "macaco" }),
    mk("grito_selva", "Grito da Selva!", "exclusivas", "📣", 2.2, (u, t) => ({
      bobY: -8, scaleY: 1.08, turnY: -.45, lArm: -2.3, rArm: -2.3, lBend: -.5, rBend: -.5, mouth: "o", eye: "wide", aura: "#58CC02", pType: "spark", pRate: .16
    }), { species: "macaco" }),
    mk("bananada", "Festa Bananada", "exclusivas", "🍌", 2.6, (u, t) => ({
      bobY: -A(S(t * 9)) * 10, tilt: S(t * 5) * .16, turnX: S(t * 5) * .4, lArm: -1.5, rArm: -1.9, lBend: -.7, rBend: -.7, mouth: "grin", prop: "juggle", pType: "spark", pRate: .22
    }), { species: "macaco" }),
    mk("salto_galho", "Salto no Galho", "exclusivas", "🌳", 2.2, (u, t) => {
      const prep = u < .22 ? phase(u, 0, .22) : 0;
      const air = u >= .22 && u < .76 ? S(phase(u, .22, .76) * PI) : 0;
      const land = u >= .76 ? S(phase(u, .76, 1) * PI) : 0;
      return { bobY: -air * 38 + (prep + land) * 11, kneeBend: (prep + land) * .65, scaleX: 1 + (prep + land) * .14 - air * .08, scaleY: 1 - (prep + land) * .14 + air * .14, shiftX: air * 14, turnX: air * .5, lArm: -2.2, rArm: -1.7, smear: air > .2 ? "wind" : null, mouth: "grin", eye: "happy", pType: "dust", pRate: .2 };
    }, { species: "macaco" }),
    mk("pendurado", "Pendurado", "exclusivas", "🙃", 2.6, (u, t) => ({
      bobY: -10 + S(t * 3.5) * 5, tilt: S(t * 3.5) * .2, turnX: S(t * 3.5) * .4, lArm: -2.4, rArm: -2.4, lBend: -.3, rBend: -.3, mouth: "grin", eye: "happy"
    }), { species: "macaco" })
  ];

  const EXC_PANDA = [
    mk("kung_fu_panda", "Golpe Kung Fu!", "exclusivas", "🥋", 2.6, (u, t) => {
      const prep = u < .24 ? phase(u, 0, .24) : 0;
      const strike = u >= .24 && u < .78 ? easeOutBack(phase(u, .24, .5)) : 0;
      const settle = u >= .78 ? 1 - phase(u, .78, 1) : 1;
      return {
        bobY: prep * 14 - strike * 16 * settle, kneeBend: .45 + prep * .45,
        scaleX: 1 + prep * .14 - strike * .06, scaleY: 1 - prep * .12 + strike * .08,
        turnX: -prep * .65 + strike * .85 * settle, legKick: strike * .85 * settle,
        lArm: -1.9, rArm: -.3 + strike * 1.35 * settle, lBend: -1.0, rBend: -.35,
        lHand: "open", rHand: "open", mouth: strike > .2 ? "o" : "effort", brow: "determined",
        prop: "staff", aura: "#FACC15", smear: strike > .25 ? "dragon" : null, pType: "spark", pRate: .14
      };
    }, { species: "panda" }),
    mk("chute_bambu", "Chute do Dragão", "exclusivas", "🐉", 2.4, (u, t) => {
      const prep = u < .22 ? phase(u, 0, .22) : 0;
      const air = u >= .22 && u < .75 ? S(phase(u, .22, .75) * PI) : 0;
      const land = u >= .75 ? S(phase(u, .75, 1) * PI) : 0;
      return {
        bobY: -air * 40 + (prep + land) * 14, kneeBend: (prep + land) * .75,
        scaleX: 1 + (prep + land) * .16 - air * .08, scaleY: 1 - (prep + land) * .15 + air * .12,
        tilt: -air * .26, turnX: air * .75, legKick: air * 1.1,
        lArm: -2.1, rArm: -.5, lBend: -.8, rBend: .7, mouth: "o", brow: "determined",
        aura: "#F59E0B", smear: air > .2 ? "dragon" : null, pType: "spark", pRate: .12
      };
    }, { species: "panda" }),
    mk("mastigar_bambu", "Banquete de Baozi", "exclusivas", "🥟", 2.8, (u, t) => ({
      bobY: -A(S(t * 5)) * 4, headBob: S(t * 11) * 3, turnX: .35,
      lArm: -.8, rArm: -1.45 + S(t * 11) * .22, lBend: .8, rBend: -1.1,
      mouth: "grin", eye: "happy", prop: "baozi", pType: "steam", pRate: .22
    }), { species: "panda" }),
    mk("panda_zen", "Palma de Chi Zen", "exclusivas", "☯️", 3.0, (u, t) => ({
      hover: 14 + S(t * 2.5) * 6, kneeBend: .4, turnX: S(t * 1.8) * .35,
      lArm: -1.1 + S(t * 3) * .3, rArm: -1.1 - S(t * 3) * .3, lBend: -.85, rBend: -.85,
      lHand: "open", rHand: "open", mouth: "smile", eye: "closed", aura: "#FACC15", smear: "chi", pType: "spark", pRate: .24
    }), { species: "panda" }),
    mk("rolar_panda", "Giro do Bastão", "exclusivas", "🎋", 2.6, (u, t) => ({
      bobY: -A(S(t * 7)) * 6, kneeBend: .45, turnX: S(t * 5) * .55,
      lArm: -1.5, rArm: -1.6 + S(t * 12) * .4, lBend: -.9, rBend: -.6,
      mouth: "grin", brow: "determined", prop: "staff", smear: "chi", pType: "spark", pRate: .18
    }), { species: "panda" }),
    mk("barriguinha", "Bater Barriguinha", "exclusivas", "🥁", 2.4, (u, t) => ({
      bobY: -A(S(t * 10)) * 5, scaleX: 1.12 + S(t * 14) * .04, kneeBend: .25,
      lArm: -.7 + S(t * 14) * .45, rArm: -.7 - S(t * 14) * .45, lBend: .95, rBend: .95,
      mouth: "grin", eye: "happy", pType: "note", pRate: .22
    }), { species: "panda" }),
    mk("abracar_bambu", "Guarda do Bambu", "exclusivas", "🐼", 2.6, (u, t) => ({
      headTilt: S(t * 3) * .12, kneeBend: .55, turnX: S(t * 2.5) * .5,
      lArm: -1.3, rArm: -1.6, lBend: -.8, rBend: -.9, mouth: "smile", brow: "determined", prop: "bamboo", pType: "spark", pRate: .26
    }), { species: "panda" }),
    mk("cambalhota_bola", "Pulo do Guerreiro", "exclusivas", "⚡", 2.2, (u, t) => {
      const air = S(u * PI);
      return { bobY: -air * 34, kneeBend: (1 - air) * .6, scaleX: 1.08 - air * .1, scaleY: .94 + air * .14, lArm: -2.2, rArm: -2.2, mouth: "grin", eye: "star", smear: "chi", pType: "dust", pRate: .18 };
    }, { species: "panda" }),
    mk("panda_soneca", "Soneca no Dojo", "exclusivas", "😴", 3.2, (u, t) => ({
      bobY: 8 + S(t * 1.8) * 3, kneeBend: .45, headTilt: .24, turnX: .3, lArm: -.3, rArm: -.3, lBend: .8, rBend: .8, mouth: "smile", eye: "closed", pType: "zzz", pRate: .3
    }), { species: "panda" }),
    mk("panda_danca", "Dança do Dragão", "exclusivas", "💃", 2.8, (u, t) => ({
      bobY: -A(S(t * 9)) * 8, kneeBend: .25, shiftX: S(t * 4.5) * 10, tilt: S(t * 4.5) * .16, turnX: S(t * 4.5) * .55,
      lArm: -1.5 + S(t * 9) * .7, rArm: -1.5 - S(t * 9) * .7, lBend: -.8, rBend: -.8, mouth: "grin", eye: "happy", pType: "note", pRate: .22
    }), { species: "panda" }),
    mk("panda_coracao", "Abraço de Panda", "exclusivas", "❤️", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 7, turnX: S(t * 3) * .3, lArm: -1.4, rArm: -1.4, lBend: -.9, rBend: -.9, mouth: "grin", eye: "heart", pType: "heart", pRate: .16
    }), { species: "panda" }),
    mk("panda_fofo", "Reverência Mestre", "exclusivas", "🙏", 2.6, (u, t) => {
      const bow = S(u * PI);
      return { bobY: bow * 8, headTilt: bow * .25, turnY: bow * .5, kneeBend: bow * .3, lArm: -.9, rArm: -.9, lBend: 1.1, rBend: 1.1, mouth: "smile", eye: "closed", aura: "#FACC15", pType: "spark", pRate: .28 };
    }, { species: "panda" })
  ];

  const EXC_COALA = [
    mk("abracar_tronco", "Abraço no Galho", "exclusivas", "🐨", 2.8, (u, t) => ({
      bobY: S(t * 2.8) * 4, headTilt: -.18 + S(t * 2.8) * .08, turnX: -.45, shiftX: -14,
      lArm: -1.3, rArm: -1.0, lBend: -.9, rBend: .9, mouth: "smile", eye: "happy", prop: "tree", pType: "heart", pRate: .24
    }), { species: "coala" }),
    mk("mastigar_folha", "Mastigar Eucalipto", "exclusivas", "🌿", 2.8, (u, t) => ({
      headBob: S(t * 10) * 2.5, turnX: .25, rArm: -1.3 + S(t * 10) * .18, lArm: -.5, rBend: -1.1, lBend: .8,
      mouth: "chew", eye: "happy", prop: "leaf", pType: "spark", pRate: .3
    }), { species: "coala" }),
    mk("coala_zen", "Meditação Zen", "exclusivas", "🧘", 3.0, (u, t) => ({
      hover: 14 + S(t * 2.2) * 6, turnX: S(t * 1.5) * .25, lArm: -.8, rArm: -.8, lBend: .9, rBend: .9,
      mouth: "smile", eye: "closed", aura: "#34D399", smear: "zen", pType: "spark", pRate: .32
    }), { species: "coala" }),
    mk("coala_soneca", "Bolha de Sono", "exclusivas", "🫧", 3.2, (u, t) => ({
      bobY: 6 + S(t * 1.8) * 3, headTilt: .26, turnX: .3, lArm: -.25, rArm: -.25, lBend: .85, rBend: .85,
      mouth: "smile", eye: "closed", prop: "bubble", pType: "zzz", pRate: .28
    }), { species: "coala" }),
    mk("coala_escalada", "Abanar Orelhas", "exclusivas", "✨", 2.6, (u, t) => ({
      hover: 10 + A(S(t * 7)) * 10, earFlap: true, turnX: S(t * 4) * .4, lArm: -1.6, rArm: -1.6, lBend: -.4, rBend: -.4,
      mouth: "grin", eye: "happy", pType: "spark", pRate: .2
    }), { species: "coala" }),
    mk("coala_brisa", "Brisa da Floresta", "exclusivas", "🍃", 2.8, (u, t) => ({
      tilt: S(t * 2.8) * .14, headTilt: S(t * 2.8) * .18, turnX: S(t * 2.8) * .5, lArm: -1.5, rArm: -1.5, mouth: "smile", eye: "closed", smear: "zen", pType: "spark", pRate: .26
    }), { species: "coala" }),
    mk("coala_estrela", "Coala Estrela", "exclusivas", "⭐", 2.4, (u, t) => ({
      bobY: -A(S(t * 6)) * 12, earFlap: true, lArm: -2.1, rArm: -2.1, lBend: -.5, rBend: -.5, mouth: "grin", eye: "star", aura: "#38BDF8", pType: "spark", pRate: .18
    }), { species: "coala" }),
    mk("coala_piscada", "Piscada Doce", "exclusivas", "😉", 2.4, (u, t) => ({
      headTilt: -.2, turnX: -.4, rArm: -1.9, rBend: -.8, lArm: -.4, mouth: "smile", eye: "wink", pType: "heart", pRate: .26
    }), { species: "coala" }),
    mk("coala_coracao", "Abraço Quentinho", "exclusivas", "💙", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 7, turnX: S(t * 3) * .3, lArm: -1.35, rArm: -1.35, lBend: -.9, rBend: -.9, mouth: "grin", eye: "heart", pType: "heart", pRate: .16
    }), { species: "coala" }),
    mk("coala_alongar", "Espreguiçar Fofo", "exclusivas", "🌤️", 2.6, (u, t) => {
      const s = S(u * PI);
      return { scaleY: 1 + s * .14, scaleX: 1 - s * .08, lArm: -2.35, rArm: -2.35, lBend: -.3, rBend: -.3, mouth: "o", eye: "closed" };
    }, { species: "coala" }),
    mk("coala_danca", "Dança das Folhas", "exclusivas", "🎶", 2.8, (u, t) => ({
      shiftX: S(t * 4) * 10, tilt: S(t * 4) * .15, turnX: S(t * 4) * .5, lArm: -1.4 + S(t * 8) * .6, rArm: -1.4 - S(t * 8) * .6, lBend: -.7, rBend: -.7, mouth: "grin", eye: "happy", pType: "note", pRate: .22
    }), { species: "coala" }),
    mk("coala_fofo", "Fofura Máxima", "exclusivas", "🥰", 2.6, (u, t) => ({
      headTilt: S(t * 3.2) * .22, turnX: S(t * 3.2) * .45, lArm: -1.0, rArm: -1.0, lBend: 1.0, rBend: 1.0, mouth: "smile", eye: "happy", pType: "heart", pRate: .22
    }), { species: "coala" })
  ];

  const EXC_LEAO = [
    mk("rugido_rei", "Rugido do Rei!", "exclusivas", "🦁", 2.6, (u, t) => {
      const prep = u < .24 ? phase(u, 0, .24) : 0;
      const roar = u >= .24 && u < .82 ? S(phase(u, .24, .82) * PI) : 0;
      return {
        bobY: prep * 14 - roar * 12, kneeBend: prep * .7 + roar * .25,
        scaleX: 1 + prep * .14 + roar * .08, scaleY: 1 - prep * .14 + roar * .1,
        turnY: -roar * .55, manePulse: roar * .16, maneShake: roar > .2,
        lArm: -2.05, rArm: -2.05, lBend: -.42, rBend: -.42, lHand: "fist", rHand: "fist",
        mouth: roar > .15 ? "roar" : "effort", brow: "determined",
        aura: "#F59E0B", smear: roar > .18 ? "roar" : null, pType: "spark", pRate: .12
      };
    }, { species: "leao" }),
    mk("sacudir_juba", "Sacudir a Juba", "exclusivas", "✨", 2.4, (u, t) => ({
      headTilt: S(t * 16) * .26, turnX: S(t * 16) * .7, maneShake: true, kneeBend: .22,
      lArm: -.7, rArm: -.7, lBend: .75, rBend: .75, mouth: "grin", eye: "happy", pType: "spark", pRate: .15
    }), { species: "leao" }),
    mk("salto_savana", "Bote da Savana", "exclusivas", "⚡", 2.4, (u, t) => {
      const prep = u < .28 ? phase(u, 0, .28) : 0;
      const air = u >= .28 && u < .76 ? S(phase(u, .28, .76) * PI) : 0;
      const land = u >= .76 ? S(phase(u, .76, 1) * PI) : 0;
      return {
        bobY: -air * 42 + (prep + land) * 14, kneeBend: (prep + land) * .75,
        scaleX: 1 + (prep + land) * .16 - air * .08, scaleY: 1 - (prep + land) * .15 + air * .14,
        turnX: air * .6, lArm: -2.1, rArm: -1.6, lBend: -.4, rBend: -.4,
        mouth: air > .2 ? "roar" : "effort", brow: "determined",
        smear: air > .25 ? "claw" : null, pType: "dust", pRate: .16
      };
    }, { species: "leao" }),
    mk("patada_leao", "Patada Real", "exclusivas", "💥", 2.2, (u, t) => {
      const prep = u < .25 ? phase(u, 0, .25) : 0;
      const slash = u >= .25 && u < .75 ? easeOutBack(phase(u, .25, .52)) : 0;
      return {
        kneeBend: .35 + prep * .3, tilt: -prep * .18 + slash * .22, turnX: -prep * .6 + slash * .85,
        lArm: -.8, rArm: -1.9 + slash * 1.4, lBend: .8, rBend: -.5,
        lHand: "fist", rHand: "open", mouth: "roar", brow: "determined",
        smear: slash > .2 ? "claw" : null, pType: "spark", pRate: .16
      };
    }, { species: "leao" }),
    mk("leao_coroa", "Rei da Pedra", "exclusivas", "👑", 2.8, (u, t) => ({
      bobY: -4, kneeBend: .15, scaleX: 1.07, turnX: S(t * 2.2) * .45, turnY: -.25,
      lArm: -.75, rArm: -1.8, lBend: .85, rBend: -1.0, lHand: "fist", rHand: "fist",
      mouth: "grin", eye: "star", prop: "crown", aura: "#FACC15", pType: "spark", pRate: .18
    }), { species: "leao" }),
    mk("soneca_sol", "Bocejo ao Sol", "exclusivas", "☀️", 3.0, (u, t) => ({
      bobY: 8 + S(t * 2) * 2, kneeBend: .5, headTilt: .2, turnY: -.2, lArm: -2.1, rArm: -2.1, lBend: -.4, rBend: -.4,
      mouth: "roar", eye: "closed", aura: "#FDE047", pType: "zzz", pRate: .32
    }), { species: "leao" }),
    mk("corrida_savana", "Corrida do Rei", "exclusivas", "🏃", 2.6, (u, t) => ({
      bobY: -A(S(t * 15)) * 12, kneeBend: .3, tilt: .24, turnX: .5, legKick: S(t * 15) * .65,
      lArm: -.6 + S(t * 15) * 1.2, rArm: -.6 - S(t * 15) * 1.2, lBend: -1.1, rBend: -1.1,
      lHand: "fist", rHand: "fist", mouth: "grin", pType: "dust", pRate: .12
    }), { species: "leao" }),
    mk("leao_campeao", "Brado Campeão", "exclusivas", "🏆", 2.6, (u, t) => ({
      bobY: -A(S(t * 5)) * 7, kneeBend: .2, turnX: S(t * 3) * .35, lArm: -2.2, rArm: -2.2, lBend: -.7, rBend: -.7,
      lHand: "fist", rHand: "fist", mouth: "grin", eye: "star", prop: "crown", aura: "#FACC15", pType: "confetti", pRate: .18
    }), { species: "leao" }),
    mk("leao_danca", "Dança Hakuna", "exclusivas", "🎶", 2.8, (u, t) => ({
      bobY: -A(S(t * 9)) * 8, kneeBend: .25 + A(S(t * 9)) * .2, shiftX: S(t * 4.5) * 10, tilt: S(t * 4.5) * .16, turnX: S(t * 4.5) * .55,
      lArm: -1.4 + S(t * 9) * .7, rArm: -1.4 - S(t * 9) * .7, lBend: -.85, rBend: -.85, mouth: "grin", eye: "happy", pType: "note", pRate: .22
    }), { species: "leao" }),
    mk("leao_zen", "Olhar da Savana", "exclusivas", "🌅", 3.0, (u, t) => ({
      bobY: S(t * 2.2) * 3, turnX: S(t * 1.8) * .65, lArm: -.7, rArm: -.7, lBend: .85, rBend: .85, mouth: "smile", eye: "cool", aura: "#F59E0B", pType: "spark", pRate: .32
    }), { species: "leao" }),
    mk("leao_fofo", "Carinho na Juba", "exclusivas", "🧡", 2.6, (u, t) => ({
      headTilt: S(t * 3.5) * .2, turnX: S(t * 3.5) * .4, lArm: -1.1, rArm: -1.1, lBend: -.8, rBend: -.8, mouth: "smile", eye: "heart", pType: "heart", pRate: .2
    }), { species: "leao" }),
    mk("leao_turbo", "Fúria do Treino", "exclusivas", "🔥", 2.4, (u, t) => ({
      bobY: -A(S(t * 14)) * 10, kneeBend: .35, manePulse: .1, lArm: -1.8, rArm: -1.8, lBend: -1.1, rBend: -1.1,
      lHand: "fist", rHand: "fist", mouth: "roar", brow: "determined", aura: "#FB923C", smear: "roar", pType: "spark", pRate: .14
    }), { species: "leao" })
  ];

  const SHARED = [...FESTA, ...TREINO, ...COMIDA, ...EMOCOES, ...ACROBACIAS, ...COTIDIANO];
  const ALL = [...SHARED, ...EXC_MACACO, ...EXC_PANDA, ...EXC_COALA, ...EXC_LEAO];
  const BY_ID = Object.fromEntries(ALL.map(a => [a.id, a]));

  window.ZecaAnims = {
    CATS,
    SHARED,
    ALL,
    BY_ID,
    forSpecies(sp = "macaco") {
      return ALL.filter(a => !a.species || a.species === sp);
    },
    randomFor(sp = "macaco") {
      const list = this.forSpecies(sp);
      return list[Math.floor(Math.random() * list.length)];
    },
    get(id) {
      return BY_ID[id] || null;
    }
  };
})();
