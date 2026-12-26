/* ---------- Zeca · cenas escritas pose a pose ----------
 * Zeca é travesso e rápido: prepara pouco, chega de uma vez, segura a pose e ainda dá um sorrisinho.
 * Tempos em segundos. Curvas: ver CURVA em zeca_motor.js. O corpo volta para CASA sozinho no fim. */
(() => {
  const M = self.ZecaMotor, { cena, seq } = M;
  /* dois lados de uma vez: L("sob", 1) = sobE e sobD */
  const L = (n, v, w = v) => /^m|^pe/.test(n) ? { ["mE" + n.slice(1)]: v, ["mD" + n.slice(1)]: w } : { [n + "E"]: v, [n + "D"]: w };

  /* Em casa: peso numa perna, uma mão na cintura, a outra solta. Nada simétrico. */
  const CASA = {
    quadX: 5, quadR: .05, peitoR: -.055, cabR: .045, vira: .1,
    mEa: .5, mEr: .77, mEc: .8, mEg: -.1, mEf: .12, mEd: .2,
    mDa: .3, mDr: .74, mDc: 1, mDg: -.35, mDf: 1, mDd: 0,
    peEx: -3, peEr: -.05, peDx: 2, peDr: .03,
    bW: 15, bS: .7, bX: 2, sobD: .15
  };
  const Z = {};

  /* ---- repouso: 3 variações de 7 s ---- */
  // espia para o lado, troca o peso de perna, olha para o próprio topete e sopra
  Z.repouso = cena({ dur: 7.4, volta: true, base: CASA, chaves: [
    { t: .9, p: { olhX: 0, vira: .1, cabR: .045, inclina: 0 } },
    { t: 1.08, e: "seco", p: { olhX: -.95, ...L("sob", .35, .5) } },
    { t: 1.32, e: "molinha", p: { vira: -.85, cabR: -.1, cabX: -5, peitoR: -.08 } },
    { t: 2.0, p: { olhX: -.95, vira: -.85, cabR: -.1, cabX: -5, bS: .7, quadX: 5, quadR: .05, peitoR: -.08, peEy: 0, peDy: 0 } },
    { t: 2.2, e: "seco", p: { olhX: .1, ...L("sob", 0, .15) } },
    { t: 2.5, e: "molinha", p: { vira: .15, cabR: .02, cabX: 0 } },
    { t: 2.62, p: { quadX: 0, quadR: 0, quadY: -1.5, peitoR: 0 } },
    { t: 2.95, e: "molinha", p: { quadX: -7, quadR: -.06, quadY: 1, peitoR: .06, cabR: -.05, mEa: .3, mEr: .82 } },
    { t: 3.35, e: "seco", p: { olhX: .15, olhY: 0 } },
    { t: 3.5, e: "seco", p: { olhX: .1, olhY: -1, ...L("sob", 1), bW: 9, bS: .1, bX: 0, bO: 0 } },
    { t: 3.7, e: "molinha", p: { inclina: -.6, vira: 0, infla: 0 } },
    { t: 3.98, p: { infla: 1, bW: 6, peitoY: 3, cabY: 2, boch: .55 } },
    { t: 4.12, p: { infla: 1, cabY: 2, bO: 0 } },
    { t: 4.2, e: "seco", p: { infla: .15, bO: .3, bW: 6, bS: 0, cabY: -3, inclina: -.75 } },
    { t: 4.5, p: { infla: 0, bO: .22, bW: 6, bS: 0, peitoY: -2, inclina: -.7, cabY: -2 } },
    { t: 4.72, p: { bO: 0, bW: 13, bS: .5, olhY: -1, inclina: -.6, peitoY: 0 } },
    { t: 4.95, e: "seco", p: { olhX: 0, olhY: 0, sobE: 0, sobD: 1 } },
    { t: 5.15, e: "molinha", p: { inclina: .05, cabY: 0, vira: .12, cabR: .09, bW: 17, bS: 1, bX: 4, palD: .28 } },
    { t: 5.75, p: { cabR: .09, sobD: 1, bW: 17, bS: 1, bX: 4, palD: .28, quadX: -7, quadR: -.06, quadY: 1, peitoR: .06, boch: .55, mEa: .3, mEr: .82 } },
    { t: 6.0, p: { quadX: 0, quadR: 0, quadY: -1.5, peitoR: 0 } }
  ], eventos: [{ t: 4.18, tipo: "sopro" }] });

  // coça a cabeça sem lembrar de alguma coisa, e disfarça
  Z.repouso2 = cena({ dur: 7.2, volta: true, base: CASA, chaves: [
    { t: .9, p: { olhX: 0, mEa: .5, mEr: .77, mEf: .12, mEz: 0, vira: .1, cabR: .045, peitoR: -.055, olhY: 0 } },
    { t: 1.05, e: "seco", p: { olhX: .7, olhY: -.75, sobE: -.1, sobD: .8, bW: 9, bS: -.1, bX: 3 } },
    { t: 1.15, p: { mEa: .2, mEr: .78 } },
    { t: 1.5, e: "molinha", p: { mEa: 2.72, mEr: 1.08, mEc: 1, mEf: .3, mEd: .3, mEg: .95, mEz: 1, vira: .3, inclina: -.25, cabR: .13, peitoR: -.02, ombE: 5, quadX: 7 } },
    ...[0, 1, 2, 3, 4].map(i => ({ t: 1.66 + i * .13, p: { mEg: i % 2 ? .9 : 1.35, mEr: i % 2 ? 1.09 : 1.0, cabR: i % 2 ? .13 : .16 } })),
    { t: 2.35, p: { mEg: .95, mEr: 1.08, cabR: .15, olhX: .7, olhY: -.75 } },
    { t: 2.75, e: "seco", p: { olhX: 0, olhY: 0, sobE: .7, sobD: .7, bS: .2, bW: 10 } },
    { t: 2.95, e: "molinha", p: { vira: 0, inclina: 0, cabR: .02, bW: 19, bS: 1, bX: 0, ...L("pal", .3), boch: .6 } },
    { t: 3.3, p: { mEa: 2.72, mEf: .3, mEr: 1.08, mEz: 1, ombE: 5, bW: 19, bS: 1, ...L("pal", .3), boch: .6, mEc: 1, mEd: .1 } },
    { t: 3.7, p: { mEa: 1.2, mEr: .85, mEf: .1, mEd: .7, mEz: 0, mEg: .2, ombE: 7, ombD: 5, cabY: 3, cabR: -.08 } },
    { t: 4.05, p: { mEa: 1.2, ombE: 7, ombD: 5, cabY: 3, cabR: -.08, quadX: 7, peitoR: -.02 } },
    { t: 4.5, e: "molinha", p: { mEa: .5, mEr: .77, mEg: -.1, mEf: .12, mEd: .15, ombE: 0, ombD: 0, cabY: 0, cabR: .045, quadX: 5, peitoR: -.055 } }
  ] });

  // o próprio rabo chama a atenção dele
  Z.repouso3 = cena({ dur: 7, volta: true, base: CASA, chaves: [
    { t: 1, p: { raboC: 0, raboR: 0, raboO: 1, vira: .1, inclina: 0, olhX: 0, olhY: 0, cabR: .045, quadX: 5, peitoR: -.055, mEa: .5, mEr: .77 } },
    { t: 1.35, e: "mola", p: { raboC: -.3, raboR: .28, raboO: 2.2 } },
    { t: 1.5, e: "seco", p: { olhX: -1, olhY: .35, ...L("sob", .8, .6), ...L("olho", 1.12) } },
    { t: 1.75, e: "molinha", p: { vira: -.95, inclina: .3, cabR: -.13, cabX: -4, peitoR: -.09, quadX: 9, mEa: .3, mEr: .74, mEf: 1, mEd: 0, mEg: -.35, bW: 8, bS: .2, bO: .16 } },
    { t: 2.3, p: { raboC: -.3, raboR: .28, olhX: -1, olhY: .35, ...L("olho", 1.12) } },
    { t: 2.5, e: "mola", p: { raboC: .25, raboR: -.16 } },
    { t: 2.65, p: { cabR: -.13, vira: -.95, bO: .16, bW: 8, bS: .2, ...L("sob", .8, .6), cabX: -4 } },
    { t: 2.95, p: { ...L("olho", 1), ...L("sob", .1, .7), bW: 16, bS: 1, bO: 0, ...L("pal", .2), cabR: -.18 } },
    { t: 3.3, p: { olhX: -1, olhY: .35, vira: -.95, inclina: .3, cabR: -.18, raboC: .25, raboR: -.16, raboO: 2.2, peitoR: -.09, quadX: 9, mEa: .3, mEr: .74, mEf: 1, mEd: 0, mEg: -.35 } },
    { t: 3.55, e: "seco", p: { olhX: 0, olhY: 0 } },
    { t: 3.9, e: "molinha", p: { vira: .1, inclina: 0, cabR: .06, cabX: 0, peitoR: -.055, quadX: 5, mEa: .5, mEr: .77, mEf: .12, mEd: .15, mEg: -.1, raboC: 0, raboR: 0, raboO: 1 } },
    { t: 4.6, p: { ...L("pal", .2), bS: 1, bW: 16, sobD: .7, sobE: .1 } }
  ] });

  /* ---- oi: junta impulso, o braço sobe em arco, três acenos que vão morrendo e uma piscadinha ---- */
  Z.oi = cena({ dur: 2.9, base: CASA, quieto: 1.75, chaves: [
    { t: .02, p: { olhX: 0, olhY: 0 } },
    { t: .2, p: { quadY: 9, quadX: 1, peitoR: .07, cabR: .1, cabY: 3, vira: 0, inclina: .12, mDa: .55, mDr: .72, mDf: .9, mDg: -.5, mEa: .5, ...L("sob", .7), ...L("olho", 1.1), bW: 11, bS: .5, ombD: -3 } },
    { t: .3, p: { quadY: 9 } },
    { t: .47, e: "molinha", p: { quadY: -4, quadX: 9, quadR: .09, peitoR: -.13, cabR: -.14, cabY: -2, inclina: -.1, estica: .03, vira: .15, ombD: 5, mDa: 2.21, mDr: 1.30, mDf: 0, mDd: 1, mDg: .1, mDc: .9, mDz: 1,
        bW: 21, bS: 1, bO: .72, bX: 0, ...L("pal", .22), boch: .65, ...L("sob", .9), raboC: .3, raboO: 2 } },
    { t: .47, e: "molinha", p: { mEa: .3, mEr: .74, mEc: 1, mEf: 1, mEg: -.35, peEy: 3, peEr: -.32, peEx: -5 } },
    { t: .72, p: { mDa: 1.85, mDr: 1.24, mDg: .42, cabR: -.13 } },
    { t: .92, p: { mDa: 2.23, mDr: 1.27, mDg: -.4, cabR: -.145, estica: 0 } },
    { t: 1.12, p: { mDa: 1.87, mDr: 1.24, mDg: .4, cabR: -.13, bO: .55 } },
    { t: 1.31, p: { mDa: 2.19, mDr: 1.27, mDg: -.32, cabR: -.145 } },
    { t: 1.49, p: { mDa: 1.93, mDr: 1.25, mDg: .25, bO: .45, ...L("olho", 1.1), ...L("sob", .9), palD: .22 } },
    { t: 1.62, e: "seco", p: { olhoD: 0, palD: .55, sobD: -.35, sobE: 1.2, bX: 5 } },
    { t: 1.72, e: "molinha", p: { mDa: 2.13, mDg: .1, cabR: -.2, cabX: 2 } },
    { t: 2.02, p: { olhoD: 0, palD: .55, sobD: -.35, sobE: 1.2, bX: 5, mDa: 2.13, mDr: 1.26, mDg: .1, cabR: -.2, bO: .45, bW: 21, bS: 1, quadY: -4, quadX: 9, quadR: .09, peitoR: -.13, mDd: 1, mDf: 0, mDz: 1, ombD: 5, peEy: 3, peEr: -.32, peEx: -5, mEa: .3, mEr: .74, mEf: 1, mEg: -.35, inclina: -.1, cabX: 2, raboC: .3, raboO: 2, boch: .65, palE: .22 } },
    { t: 2.16, p: { olhoD: 1, palD: .22 } },
    { t: 2.1, p: { peEx: -5 } }, { t: 2.18, p: { peEy: 8 } }, { t: 2.25, p: { peEx: -3 } }, { t: 2.29, e: "cai", p: { peEy: 0, peEr: -.05 } },
    { t: 2.32, p: { mDa: 1.1, mDr: .86, mDf: .35, mDd: .4, mDz: 0, mDg: .1, quadY: 3, bO: 0, cabR: .02, peitoR: -.02 } },
    { t: 2.62, e: "molinha", p: { mDa: .3, mDr: .74, mDg: -.35, mDf: 1, mDd: 0, quadY: 0, quadX: 5, quadR: .05, peitoR: -.055, cabR: .045, mEa: .5, mEr: .77, mEf: .12, mEg: -.1, inclina: 0, cabX: 0, ombD: 0 } }
  ] });

  /* ---- comemorar: susto bom, agacha apertando os punhos, salto, pousa com peso, segundo pulinho e punho no alto ---- */
  Z.comemorar = cena({ dur: 4.4, pisca: false, base: CASA, quieto: 2.8, chaves: [
    { t: 0.12, e: "seco", p: { bri: 1, ...L("olho", 1.25), pup: 1.12, ...L("sob", 1.3), bW: 8, bS: .1, bO: .42, bX: 0, cabY: -5, inclina: -.1, vira: 0, olhX: 0, estica: .035, quadX: 0, quadR: 0, peitoR: 0, cabR: 0 } },
    { t: 0.3, p: { bri: 1, ...L("olho", 1.25), pup: 1.12, ...L("sob", 1.3), bW: 8, bS: .1, bO: .42, cabY: -5, estica: .035, inclina: -.1, quadY: 0, mEa: .5, mEr: .77, mDa: .3, mDr: .74, mEf: .12, mDf: 1 } },
    { t: 0.58, p: { quadY: 24, estica: -.07, cabY: 5, inclina: .5, peitoR: .03, cabR: -.05, mEa: .72, mEr: .74, mDa: .8, mDr: .7, mEf: 1, mDf: 1, mEg: .3, mDg: .3, ...L("omb", 6), ...L("olho", 0), ...L("pal", .75), ...L("sobR", .7), ...L("sob", -.5), bW: 19, bS: .75, bO: .16, boch: .7, pup: 1 } },
    { t: 0.72, p: { quadY: 26, estica: -.09, raizY: 0, mEa: .72, mDa: .8, mEr: .74, mDr: .7, ...L("olho", 0), ...L("pal", .75), ...L("sobR", .7), ...L("sob", -.5), bO: .16, inclina: .5, cabY: 5, mEz: 0, mDz: 0, ...L("omb", 6), giro: 0, peEx: -3, peEy: 0, peEr: -.05, peDx: 2, peDy: 0, peDr: .03 } },
    { t: 0.84, e: "cai", p: { quadY: -8, estica: .1, raizY: 5, cabY: 0, inclina: -.25, mEa: 1.7, mDa: 1.6, mEr: .95, mDr: .95, peEr: .35, peDr: -.35 } },
    { t: 1, e: "seco", p: { ...L("olho", 1), ...L("pal", .3), ...L("sobR", 0), ...L("sob", 1), bri: 1, pup: 1.1, bW: 24, bS: 1, bO: 1, mEf: 0, mDf: 0, mEd: 1.1, mDd: 1.1 } },
    { t: 1.08, e: "molinha", p: { mEa: 2.16, mDa: 2.34, mEr: 1.3, mDr: 1.4, mEz: 1, mDz: 1, mEg: .1, mDg: .05, estica: .03, giro: .07, cabR: .1, raboC: -.15, raboR: .2 } },
    { t: 1.12, e: "sai", p: { raizY: 40, quadY: 0, peEx: -9, peEy: 15, peEr: -.5, peDx: 4, peDy: 5, peDr: .35 } },
    { t: 1.68, p: { ...L("olho", 1), ...L("pal", .3) } },
    { t: 1.73, p: { ...L("olho", 0), ...L("pal", .8) } },
    { t: 1.24, p: { peEy: 5, peEr: .1, peDy: 16, peDr: .6 } },
    { t: 1.36, p: { peEy: 16, peEr: -.55, peDy: 5, peDr: .1 } },
    { t: 1.34, p: { raizY: 43 } },
    { t: 1.5, p: { raizY: 39, mEa: 2.16, mDa: 2.34, mEr: 1.3, mDr: 1.4, mEz: 1, mDz: 1, giro: -.03, peEy: 6, peEr: -.1, peDy: 14, peDr: .45, bO: 1, mEf: 0, mDf: 0, mEd: 1.1, mDd: 1.1 } },
    { t: 1.74, e: "cai", p: { raizY: 0, estica: .08, giro: 0, peEx: -6, peEy: 0, peEr: -.05, peDx: 6, peDy: 0, peDr: .05, raboR: 0, raboC: 0 } },
    { t: 1.84, e: "sai", p: { quadY: 23, estica: -.12, cabY: 6, inclina: .3, mEa: 1.35, mDa: 1.2, mEr: .85, mDr: .74, mEf: .4, mDf: 1, mEz: 0, ...L("olho", 0), ...L("pal", .8), bO: .6, cabR: 0 } },
    { t: 1.92, p: { quadY: 21, estica: -.09, mDa: 1.0, mDr: .66, mEa: .9, raizY: 0 } },
    { t: 2.04, e: "cai", p: { peEx: -6, peEy: 0, peDx: 6, quadY: -5, estica: .07, raizY: 4, cabY: 0, inclina: -.2 } },
    { t: 2.18, e: "sai", p: { raizY: 18, estica: .03, quadX: 7, peEx: -11, peEy: 11, peEr: -.45, peDx: 2 } },
    { t: 2.22, e: "mola", p: { mDa: 2.36, mDr: 1.46, mDz: 1, mDf: 1, mDg: .05, mDd: 0, ombD: 9, peitoR: -.15, quadR: .1, cabR: .1, vira: .25, mEa: .3, mEr: .74, mEf: 1, mEg: -.35 } },
    { t: 2.34, e: "cai", p: { raizY: 0, bO: .85 } },
    { t: 2.44, e: "sai", p: { quadY: 8, estica: -.05, peEy: 0, peEx: -9, peEr: -.12 } },
    { t: 2.62, e: "molinha", p: { quadY: -2, estica: 0, cabR: .15, ...L("olho", 0), ...L("pal", .8), ...L("sob", 1.1), bW: 23, bS: 1, bO: .7, boch: .75, peEy: 3, peEr: -.3 } },
    { t: 2.72, p: { mDr: 1.46, cabR: .15 } }, { t: 2.86, p: { mDr: 1.3 } }, { t: 3, p: { mDr: 1.47 } }, { t: 3.14, p: { mDr: 1.34 } },
    { t: 3.44, p: { quadY: -2, quadX: 7, quadR: .1, peitoR: -.15, cabR: .15, ...L("olho", 0), ...L("pal", .8), ...L("sob", 1.1), bW: 23, bS: 1, bO: .7, mDa: 2.36, mDr: 1.46, mDz: 1, mDf: 1, ombD: 9, mEa: .3, mEr: .74, mEf: 1, mEg: -.35, vira: .25, inclina: -.2, boch: .75, peEy: 3, peEr: -.3, peEx: -9 } },
    { t: 3.6, e: "seco", p: { bri: 0, pup: 1, ...L("olho", 1), palE: .1, palD: .35, sobE: 0, sobD: 1, bO: 0, bW: 19, bX: 4 } },
    { t: 3.58, p: { peEx: -9, peEy: 4 } },
    { t: 3.68, p: { peEy: 9 } },
    { t: 3.78, e: "cai", p: { peEy: 0, peEr: -.05 } },
    { t: 3.75, p: { peEx: -3 } },
    { t: 3.76, p: { mDa: 1.5, mDr: .78, mDz: 0, quadY: 5, peitoR: -.02, cabR: -.04 } },
    { t: 4.06, e: "molinha", p: { mDa: .3, mDr: .74, mDf: 1, mDg: -.35, ombD: 0, quadY: 0, quadX: 5, quadR: .05, peitoR: -.055, cabR: .06, inclina: 0, mEa: .5, mEr: .77, mEf: .12, mEg: -.1, vira: .1 } }
  ], eventos: [{ t: 1.74, tipo: "pouso" }, { t: 2.24, tipo: "brilho" }] });

  /* ---- rostos: uma emoção só, olhos, sobrancelhas, bochechas e boca juntos ---- */
  const CARA = M.CARA = {
    feliz: { ...L("pal", .22), bW: 18, bS: 1, bO: .25, boch: .6, ...L("sob", .5) },
    riso: { ...L("olho", 0), ...L("pal", .8), ...L("sob", .9), bW: 22, bS: 1, bO: .75, boch: .75 },
    calmo: { ...L("olho", 0), ...L("pal", .6), bW: 13, bS: .9, bO: 0, boch: .6, ...L("sob", .2) },
    uau: { ...L("olho", 1.22), ...L("sob", 1.2), bri: 1, pup: 1.1, bW: 8, bS: .1, bO: .45, bX: 0 },
    susto: { ...L("olho", 1.22), ...L("sob", 1.3), pup: .72, bW: 9, bS: -.2, bO: .4, bX: 0 },
    triste: { ...L("sob", .1), ...L("sobR", -.85), lidR: .55, ...L("olho", .86), pup: 1.12, bri: 1, bW: 11, bS: -.75, bO: 0, boch: .3, bX: 0 },
    sono: { ...L("olho", .38), ...L("sob", .25), ...L("sobR", -.25), bW: 9, bS: .2, bO: 0, boch: .4 },
    dorme: { ...L("olho", 0), ...L("pal", 0), ...L("sob", -.1), bW: 8, bS: .5, bO: .1, boch: .55, dente: 0 },
    bocejo: { ...L("olho", 0), ...L("pal", .35), ...L("sob", .8), ...L("sobR", -.4), bW: 13, bS: .1, bO: 1, dente: 0 },
    forca: { ...L("olho", 0), ...L("pal", .55), ...L("sobR", .8), ...L("sob", -.5), bW: 17, bS: .3, bO: .16, boch: .75 },
    foco: { ...L("sobR", .7), ...L("sob", -.25), ...L("olho", .84), ...L("pal", .16), bW: 12, bS: .35, bO: 0 },
    esperto: { sobE: -.1, sobD: 1.05, palE: .15, palD: .3, bW: 17, bS: 1, bX: 4, boch: .5 },
    mastiga: { infla: .95, ...L("olho", 1), ...L("pal", .3), bW: 8, bS: .5, bO: 0, boch: .75, ...L("sob", .4) },
    duvida: { sobE: -.15, sobD: 1.1, olhX: .6, olhY: -.8, bW: 9, bS: -.1, bX: 3, bO: 0 }
  };
  const fx = (t, p, x, y, n) => ({ t, tipo: "fx", p, x, y, n });
  /* dentada: abre, leva à boca e fecha */
  const dente = (t, resto, k = 1) => [[t, .13 * k, "sai", { ...resto, mDb: .62, bO: .95, bW: 17, bS: .7, inclina: .1, cabX: 3 }], [t + .15 * k, .1 * k, "seco", { ...resto, mDb: .92, bO: .05, bW: 12, bS: .5, inclina: .18, cabX: 4, infla: .5 }]];

  /* ---- comer: tira a banana do nada, três dentadas de uma vez e a bochecha cheia ---- */
  Z.comer = seq({ dur: 5.8, base: CASA, adereco: "banana", dados: { surge: .5, mord: [1.42, 1.76, 2.1], some: 2.46 }, quieto: 1.1, passos: [
    [0, .2, "seco", { ...CARA.esperto, olhX: -.9, vira: -.55, quadX: -2, peitoR: .05, mDa: .1, mDr: .5, mDf: 1, ombD: 3 }],
    [.42, .2, "molinha", { ...CARA.uau, bO: .3, olhX: .75, olhY: -.1, vira: .35, cabR: .1, quadX: 7, quadR: .07, peitoR: -.1, mDa: 1.4, mDr: .82, mDf: .95, mDz: 1, mDg: -.5, estica: .02 }, { ant: .12 }],
    ...dente(1.22, { mDf: .95, mDz: 1, ...L("olho", .9), ...L("sob", .6), quadX: 4 }), ...dente(1.56, { mDf: .95, mDz: 1, ...L("olho", 1), quadX: 6, cabR: .08 }), ...dente(1.9, { mDf: .95, mDz: 1, ...L("olho", 0), ...L("pal", .7), quadX: 3, cabR: -.03 }),
    [2.3, .16, "seco", { ...CARA.mastiga, mDb: .9, mDf: .6, mDz: 1, olhX: 0 }],
    [2.5, .22, "molinha", { ...CARA.mastiga, mDa: .5, mDr: .77, mDf: .3, vira: .05, cabR: -.05, quadX: 0 }],
    [3.6, .12, "seco", { ...L("olho", 1.15), ...L("sob", 1), infla: 0, cabY: -5, bW: 6, bS: .2, inclina: -.1, estica: .03 }],
    [3.86, .24, "molinha", { ...CARA.riso, bO: .4, mEv: 1, mEf: 0, mEd: .4, quadY: 2, peitoR: -.1, inclina: -.12, cabR: .08, mDa: .5, mDr: .77 }],
    [5.1, .4, "molinha", { ...CARA.esperto }]],
    vivo: [["bW", 2.6, 3.55, 3, .23], ["infla", 2.6, 3.55, .16, .23], ["cabY", 2.6, 3.55, 1.6, .23], ["mEg", 4.15, 4.95, .35, .27, .5], ["quadX", 4.15, 4.95, 1.6, .27, .5]],
    eventos: [fx(1.45, "migalha", 168, 164, 2), fx(1.79, "migalha", 168, 164, 2), fx(2.13, "migalha", 168, 164, 3), fx(4, "heart", 214, 96)] });

  /* ---- beber: vira a garrafa de uma vez, goles contados no pescoço, e limpa a boca no braço ---- */
  Z.beber = seq({ dur: 4.8, volta: true, base: { ...CASA, mDa: .62, mDr: .66, mDf: .9, mDg: -.35, mDz: 1 }, adereco: "garrafa", quieto: 1.6, passos: [
    [.15, .2, "seco", { ...CARA.feliz, olhX: .8, olhY: .4, vira: .3, mDa: .85, mDr: .72 }],
    [.6, .12, "sai", { quadY: 6, cabY: 3, inclina: .15, vira: .1, mDa: .7, mDr: .6, bW: 10, bO: .2 }],
    [.74, .2, "molinha", { mDb: 1, mDt: .78, mDg: .1, ...L("olho", 0), ...L("pal", .5), ...L("sob", .7), bW: 7, bS: 0, bO: .3, inclina: -.5, cabR: -.1, peitoR: -.12, quadX: 8, quadY: -2, mEa: .3, mEr: .74, mEf: 1 }],
    [2.35, .14, "cai", { quadY: 5, inclina: .1, bO: 0, bW: 7, ...L("olho", 0), ...L("pal", .6), infla: .5 }],
    [2.55, .2, "molinha", { ...CARA.riso, bO: .9, inclina: -.15, peitoY: 3, cabR: .06, mDa: .85, mDr: .74 }],
    [3.3, .2, "seco", { mEb: 1, mEg: 1.2, mEf: .6, ...L("olho", 0), ...L("pal", .5), bO: 0, vira: -.2, cabR: -.08 }],
    [3.52, .22, "sai", { mEb: .5, mEa: 1.3, mEr: .8, mEg: .6, mEf: .5, ...CARA.esperto, vira: .2, cabR: .06 }],
    [4.05, .3, "molinha", { ...CARA.esperto }]],
    vivo: [["cabY", .98, 2.3, 2.3, .29], ["peitoY", 1.02, 2.3, 1.6, .29], ["infla", .98, 2.3, .22, .29]],
    eventos: [fx(1.3, "water", 178, 166), fx(2.62, "water", 172, 158, 4)] });

  /* ---- treinar: duas subidas fáceis, a terceira treme, e ele finge que foi tranquilo ---- */
  const BARRA = { quadX: 0, quadR: 0, peitoR: 0, cabR: 0, vira: 0, ...L("ma", 2.05), ...L("mr", .76), ...L("mc", 1), ...L("mf", 1), ...L("mg", .2), ...L("md", 0), peEx: -8, peDx: 8, peEr: -.05, peDr: .05, quadY: 5 };
  const ALTO = { ...L("ma", 2.5), ...L("mr", 1.17), quadY: -1, inclina: -.15, estica: .02 };
  Z.treinar = seq({ dur: 6.2, volta: true, base: { ...CASA, ...BARRA, ...CARA.foco }, adereco: "barra", quieto: .9, passos: [
    [.25, .16, "sai", { quadY: 14, cabY: 3 }], [.42, .2, "molinha", { ...ALTO, ...CARA.feliz }], [.95, .28, 0, { quadY: 8 }],
    [1.4, .14, "sai", { quadY: 15, cabY: 3 }], [1.55, .22, "molinha", { ...ALTO, ...CARA.feliz }], [2.1, .3, 0, { quadY: 9, ...CARA.foco }],
    [2.6, .2, "sai", { quadY: 19, cabY: 5, ...CARA.forca }], [2.85, .5, 0, { ...L("ma", 2.25), ...L("mr", .95), quadY: 9, quadR: .05, ...CARA.forca, infla: .5 }],
    [3.75, .34, "molinha", { ...ALTO, quadR: -.02, ...CARA.forca, bO: .3, bW: 21 }],
    [4.3, .18, "seco", { ...ALTO, ...CARA.esperto, vira: .25, cabR: .08 }],
    [5.2, .4, "cai", { quadY: 12, cabY: 4 }]],
    vivo: [["quadR", 3.3, 3.75, .035, .1], ["raizX", 3.3, 4.2, 1.4, .1, .4], ["mEr", 3.3, 3.75, .02, .13]],
    eventos: [fx(2.9, "sweat", 112, 110), fx(3.25, "sweat", 212, 106), fx(3.6, "sweat", 116, 104), fx(4.36, "brilho", 230, 84)] });
  Z.treinar.eventos.pop(); Z.treinar.eventos.push({ t: 4.36, tipo: "fx", p: "star", x: 238, y: 88, n: 2 });

  /* ---- triste: murcha inteiro, chuta uma pedrinha, funga e olha para você ---- */
  const MURCHO = { ...CARA.triste, ...L("omb", -6), quadY: 5, cabY: 6, inclina: .45, olhY: .5, peitoR: .02, quadX: 0, quadR: 0, cabR: .08, vira: 0, mEa: .1, mEr: .88, mEf: .4, mEg: 0, mDa: .12, mDr: .88, mDf: .4, mDg: 0, estica: -.03, raboR: -.3, raboC: -.2, raboO: .3, orel: -.25 };
  Z.triste = seq({ dur: 6.4, base: CASA, quieto: 1.6, passos: [
    [0, .7, 0, MURCHO],
    [1.5, .2, "sai", { ...MURCHO, olhX: .6, peDx: 7, peDy: 6, peDr: .3, quadX: -5 }], [1.74, .14, "cai", { ...MURCHO, olhX: .8, peDx: 17, peDy: 9, peDr: -.35, quadX: -6, vira: .3 }], [2.2, .3, 0, { ...MURCHO, olhX: .5, vira: .2, lag: .9 }],
    [3.1, .16, "seco", { ...MURCHO, ...L("omb", 3), cabY: 1, lag: .9, ...L("olho", 0), bW: 8 }], [3.4, .4, 0, { ...MURCHO, lag: 1 }],
    [4.2, .3, "seco", { ...MURCHO, olhY: -.35, olhX: 0, ...L("olho", 1.12), ...L("sob", .8), lag: .8 }], [4.4, .4, 0, { ...MURCHO, inclina: .1, olhY: -.25, olhX: 0, ...L("olho", 1.12), ...L("sob", .8), cabR: .14, bS: -.3, lag: .5 }]] });

  /* ---- dormir: boceja, senta de uma vez, pesca, apaga, e acorda num susto disfarçado ---- */
  const SENTA = { quadY: 36, quadX: 0, quadR: 0, peEx: -19, peDx: 19, peEr: -.55, peDr: .55, peEy: 2, peDy: 2, mEa: .42, mEr: .72, mEf: .3, mEg: 0, mDa: .42, mDr: .72, mDf: .3, mDg: 0, peitoR: 0, cabR: 0, vira: 0 };
  const COCHILA = { ...SENTA, ...CARA.dorme, inclina: .4, cabR: .26, cabX: 5, cabY: 6, peitoR: .07, ...L("omb", -4), estica: -.02, raboO: .3 };
  Z.dormir = seq({ dur: 9.4, base: CASA, quieto: 4, passos: [
    [0, .35, 0, { ...CARA.sono, inclina: .1, cabR: .1 }],
    [.6, .4, 0, { ...CARA.bocejo, inclina: -.45, cabY: -3, peitoY: 4, peitoR: -.06, mDb: .75, mDf: 0, mDd: .2, mEa: 2.2, mEr: 1.24, mEf: 1, mEz: 1, estica: .05 }],
    [1.6, .28, 0, { ...CARA.sono, quadY: 6 }], [1.95, .24, "cai", { ...SENTA, ...CARA.sono, estica: -.08 }], [2.2, .25, "molinha", { ...SENTA, ...CARA.sono }],
    [2.7, .6, "cai", { ...SENTA, ...CARA.dorme, cabR: .18, inclina: .4, cabY: 5 }], [3.32, .14, "seco", { ...SENTA, ...CARA.sono, ...L("olho", .8), inclina: -.1, cabR: -.05 }], [3.75, .8, "cai", COCHILA],
    [7.3, .12, "seco", { ...SENTA, ...CARA.susto, inclina: -.2, cabY: -6, estica: .05, ...L("ma", 1.1), ...L("mr", .9), ...L("mf", 0), ...L("md", 1), ...L("omb", 8), orel: .3 }],
    [7.75, .2, "seco", { ...SENTA, ...CARA.susto, bO: 0, olhX: -.9, vira: -.4 }], [8.1, .2, "seco", { ...SENTA, ...CARA.esperto, olhX: .6, vira: .3 }],
    [8.5, .32, "molinha", { ...CARA.esperto, quadY: -2 }]],
    vivo: [["peitoY", 4.6, 7.2, 2.6, 1.3], ["cabY", 4.7, 7.25, 2, 1.3], ["bO", 4.6, 7.2, .1, 1.3]],
    eventos: [fx(4.9, "zzz", 206, 120), fx(5.7, "zzz", 210, 116), fx(6.5, "zzz", 206, 118), { t: 2.19, tipo: "pouso" }] });

  /* ---- carinho: derrete para o lado da mão e a perna dispara sozinha ---- */
  const DERRETE = { ...CARA.calmo, bW: 18, bS: 1, bO: .3, quadX: 9, quadR: .1, peitoR: .07, cabR: .2, cabX: 7, inclina: -.2, mEa: .25, mEr: .8, mEf: .1, mDa: .3, mDr: .7, mDf: .2, ...L("omb", 4), boch: .85, orel: -.2, raboO: 2.4 };
  Z.carinho = seq({ dur: 3.8, base: CASA, quieto: 1, passos: [
    [0, .2, "seco", { ...CARA.uau, bO: .15, olhY: -.8, inclina: -.2, estica: .02 }], [.35, .35, "molinha", DERRETE], [.9, .15, 0, { ...DERRETE, peEx: -6, peEy: 7, peEr: -.3 }], [2.9, .2, "seco", { ...CARA.esperto, cabR: .1 }]],
    vivo: [["cabR", .9, 2.8, .05, .5], ["peEy", 1.05, 2.8, 5, .15]], eventos: [fx(.6, "heart", 214, 92), fx(1.3, "heart", 110, 90), fx(2, "heart", 220, 100)] });

  /* ---- toque repetido: cócegas, ri dobrado, pede trégua e provoca ---- */
  const RI = { ...CARA.riso, bO: .95, bW: 24, quadY: 11, peitoR: .07, inclina: .25, mEv: 1, mDv: 1, ...L("mf", .1), ...L("omb", 5), estica: -.04 };
  Z.toque = seq({ dur: 4, base: CASA, quieto: .8, passos: [
    [0, .12, "seco", { ...CARA.susto, estica: .06, quadY: -4, cabY: -4, ...L("omb", 8), ...L("ma", .8), ...L("mr", .72) }], [.2, .2, "molinha", RI], [1.0, .2, "sai", { ...RI, inclina: -.35, peitoR: -.1, quadY: 4, cabR: -.1 }], [1.6, .2, "sai", { ...RI, cabR: .12 }],
    [2.25, .2, "molinha", { ...CARA.feliz, bO: .5, ...L("sob", 1), ...L("olho", 1), mDa: 1.55, mDr: .9, mDf: 0, mDd: 1, mDz: 1, mDg: .2, mEv: 1, peitoR: -.08, cabR: .06 }, { ant: .1 }], [3, .18, "seco", { ...CARA.esperto, palD: .55, olhoD: 0, cabR: .1, bO: .1 }]],
    vivo: [["peitoY", .4, 2.2, 3, .17], ["cabY", .42, 2.2, 2.6, .17], ["mDg", 2.5, 2.95, .3, .22]], eventos: [fx(.3, "star", 100, 100, 2)] });

  /* ---- pensar: queixo na mão, pé batendo, a ideia chega e ele salta para ela ---- */
  Z.pensar = seq({ dur: 5, base: CASA, quieto: 1, passos: [
    [.05, .24, "molinha", { ...CARA.duvida, vira: .25, inclina: -.25, cabR: .12, mDb: .82, mDf: .75, mDg: .4, mEa: .1, mEr: .66, mEz: 0, mEf: 1, quadX: -5, quadR: -.05 }],
    [1.35, .22, "seco", { ...CARA.duvida, olhX: -.7, vira: -.3, inclina: -.25, cabR: -.1, mDb: .82, mDf: .75, mDg: .4, mEa: .1, mEr: .66, mEf: 1, quadX: -5, quadR: -.05, sobE: 1, sobD: -.1 }],
    [2.45, .1, "seco", { ...CARA.uau, mDb: .7, mDf: .5, estica: .03, cabY: -4 }], [2.75, .1, "sai", { quadY: 9, cabY: 3, ...CARA.feliz, ...L("olho", 1.1), mDa: .7, mDr: .7, mDf: 1 }],
    [2.87, .18, "molinha", { ...CARA.feliz, ...L("olho", 1.12), bri: 1, bO: .7, bW: 21, ...L("sob", 1), mDa: 2.28, mDr: 1.34, mDf: .25, mDd: .1, mDz: 1, ombD: 7, quadY: -3, quadX: 7, quadR: .08, peitoR: -.12, cabR: .08, estica: .03 }], [4.1, .2, "seco", { ...CARA.esperto, mDa: .5, mDr: .77 }]],
    vivo: [["peDr", .5, 2.3, .22, .34], ["mDr", 3.15, 4, .05, .3, .3]], eventos: [fx(2.95, "star", 250, 70, 4)] });

  /* ---- assinaturas ---- */
  // cipó: agarra, balança de um lado ao outro com as pernas atrasadas e pousa de braço aberto
  const VOO = { mDa: 2.75, mDr: 1.36, mDf: 1, mDz: 0, ombD: 10, ...CARA.riso, ...L("olho", 1), ...L("pal", .35), bO: 1, raizY: 26, raboO: 2 };
  Z.cipo = seq({ dur: 5.4, base: CASA, adereco: "cipo", quieto: 1.4, pisca: false, passos: [
    [0, .16, "seco", { ...CARA.uau, bO: .2, olhX: .5, olhY: -1, inclina: -.4, mDa: 2.75, mDr: 1.3, mDf: 0, mDd: 1, ombD: 8 }], [.34, .16, "sai", { ...CARA.esperto, quadY: 15, mDa: 2.75, mDr: 1.36, mDf: 1, ombD: 10, quadX: -7, cabR: .08 }],
    [.55, .5, 0, { ...VOO, raizX: -34, giro: .32, peEx: 5, peEy: 10, peEr: .4, peDx: 8, peDy: 4, peDr: .3, mEa: 1.2, mEr: 1.05, mEf: 0, mEd: 1, vira: -.3 }],
    [1.1, .8, 0, { ...VOO, raizX: 34, raizY: 30, giro: -.34, peEx: -13, peEy: 6, peEr: -.4, peDx: -4, peDy: 12, peDr: -.4, mEa: 2, mEr: 1.1, mEf: 0, mEd: 1, vira: .4 }],
    [1.95, .8, 0, { ...VOO, raizX: -34, raizY: 30, giro: .34, peEx: 3, peEy: 12, peEr: .4, peDx: 12, peDy: 5, peDr: .4, mEa: 1.1, mEr: 1.05, mEf: 0, mEd: 1, vira: -.4 }],
    [2.8, .72, 0, { ...VOO, raizX: 20, raizY: 34, giro: -.2, peEx: -10, peEy: 12, peEr: -.3, peDx: -2, peDy: 8, mEa: 2, mEr: 1.1, vira: .3 }],
    [3.55, .2, "cai", { raizX: 0, raizY: 0, giro: 0, ...CARA.forca, mDa: 2, mDr: 1, estica: .06 }], [3.75, .1, "sai", { quadY: 22, estica: -.1, cabY: 5, ...L("ma", 1.2), ...L("mr", .85), ...CARA.forca }],
    [3.92, .2, "molinha", { ...CARA.riso, ...L("ma", 1.75), ...L("mr", 1.12), ...L("mf", 0), ...L("md", 1), ...L("mz", 0), estica: .03, peitoR: -.06, cabR: .08 }]],
    dados: {}, eventos: [{ t: 3.76, tipo: "pouso" }, fx(4, "star", 230, 90, 3)] });
  // bate no peito que nem gorila, ruge... e engasga
  const BATE = i => ({ ...CARA.foco, bO: .7, bW: 20, bS: .2, peitoY: 6, peitoR: i % 2 ? .06 : -.06, cabR: i % 2 ? -.07 : .07, inclina: -.25, ...L("mf", 1), ...L("mz", 1), ...L("omb", 7), [i % 2 ? "mEj" : "mDj"]: 1, [i % 2 ? "mDa" : "mEa"]: 1.45, [i % 2 ? "mDr" : "mEr"]: .82, peEx: -9, peDx: 9 });
  Z.bater_peito = seq({ dur: 5, base: CASA, quieto: .5, passos: [
    [0, .3, "sai", { ...CARA.foco, infla: .4, peitoY: 9, inclina: -.3, ...L("omb", 8), ...L("ma", 1), ...L("mr", .86), ...L("mf", 1), peEx: -9, peDx: 9, estica: .04 }],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => [.45 + i * .15, .11, "seco", BATE(i)]),
    [1.72, .2, "molinha", { ...CARA.riso, ...L("olho", 0), ...L("sobR", .6), bO: 1, bW: 25, bS: .6, inclina: -.5, ...L("ma", 1.9), ...L("mr", 1.2), ...L("mf", 1), estica: .06, peitoY: 6, peEx: -9, peDx: 9 }, { ant: .15 }],
    [2.75, .1, "seco", { ...CARA.susto, bO: .1, bW: 7, infla: .7, ...L("ma", 1.1), ...L("mr", .8), peEx: -9, peDx: 9 }], [3.0, .12, "cai", { ...CARA.forca, bO: .5, bW: 9, mDb: .9, mDf: 1, inclina: .35, peitoR: .1, quadY: 8, peEx: -9, peDx: 9 }],
    [3.75, .22, "molinha", { ...CARA.esperto, mDa: .35, mDr: .74 }]],
    vivo: [["cabR", 1.95, 2.7, .035, .09], ["cabY", 3.15, 3.65, 3.5, .2]], eventos: [fx(.5, "ring", 160, 200), fx(1.1, "ring", 160, 200), fx(1.85, "ring", 160, 166)] });
  // três bananas no ar
  const JOGA = { ...L("ma", 1.15), ...L("mr", .72), ...L("mc", -.6), ...L("mf", .25), ...L("md", .4), ...L("mz", 1), ...L("mg", .3), olhY: -.9, inclina: -.3, quadX: 0, quadR: 0, cabR: 0, vira: 0, peitoR: 0, peEx: -5, peDx: 5 };
  Z.malabares = seq({ dur: 6, base: CASA, topo: 78, adereco: "malabares", dados: { de: .35, ate: 4.45 }, quieto: 1, passos: [
    [0, .25, "molinha", { ...JOGA, ...CARA.esperto }], [.9, .2, 0, { ...JOGA, ...CARA.foco, olhY: -.9, bW: 9, bO: .15 }], [2.4, .2, 0, { ...JOGA, ...CARA.feliz, olhY: -.9, bO: .6 }],
    [4.3, .18, "seco", { ...CARA.riso, ...L("ma", 1.9), ...L("mr", 1.15), ...L("mf", 1), estica: .03 }], [4.85, .22, 0, { ...CARA.calmo, bS: 1, bW: 18, mDj: .9, mDf: 0, inclina: .55, peitoR: .1, cabY: 6, quadY: 5 }]],
    vivo: [["mEr", .4, 4.3, .12, .54], ["mDr", .53, 4.3, .12, .54], ["quadX", .4, 4.3, 3, 1.08], ["olhX", .4, 4.3, .55, 1.08], ["cabR", .4, 4.3, .05, 1.08]], eventos: [fx(4.35, "star", 160, 60, 5)] });

  /* ---- mexer a tigela e correr: laços do app, com o ritmo de cada um ---- */
  M.fazMexer = (base, dur, cara, k = 1) => cena({ dur, volta: true, adereco: "tigela", quieto: .1, base: { ...base, ...cara, mEv: 1, mEf: .4, mEd: .4, mDa: -.05, mDr: .6, mDf: 1, mDz: 1, inclina: .22, vira: -.05, olhY: .55, quadX: 0, quadR: 0, peitoR: 0 },
    chaves: [0, .25, .5, .75, .9999].map((u, i) => ({ t: u * dur, e: i ? "passa" : 0, p: { mDa: [-.02, -.2, -.36, -.18, -.02][i], mDr: [.6, .66, .6, .54, .6][i], cabR: [.06, 0, -.06, 0, .06][i] * k, quadX: [4, 0, -4, 0, 4][i] * k, peitoR: [-.04, 0, .04, 0, -.04][i] * k } })) });
  M.fazCorrer = (base, dur, cara, k) => cena({ dur, volta: true, quieto: .01, base: { ...base, ...cara, vira: .5, quadX: 0, peitoR: k.pende, cabR: 0, ...L("mf", 1), ...L("mc", 1), ...L("mr", k.braco), ...L("mz", 0), ...L("mv", 0), ...L("mj", 0) },
    chaves: [0, .25, .5, .75, .9999].map((u, i) => ({ t: u * dur, e: i ? "passa" : 0, p: { raizY: [1, k.alto, 1, k.alto, 1][i], peEy: [0, 5, k.pe, 8, 0][i], peDy: [k.pe, 8, 0, 5, k.pe][i], peEx: [6, -2, -9, 0, 6][i], peDx: [-9, 0, 6, -2, -9][i], peEr: [-.1, .1, .45, .1, -.1][i], peDr: [.45, .1, -.1, .1, .45][i],
      quadR: [k.ginga, 0, -k.ginga, 0, k.ginga][i], peitoR: k.pende + [-k.ginga, 0, k.ginga, 0, -k.ginga][i], mEa: [-.4, .35, 1.1, .35, -.4][i], mDa: [1.1, .35, -.4, .35, 1.1][i], estica: [-.04, .02, -.04, .02, -.04][i] } })) });
  Z.mexer = M.fazMexer(CASA, 1.1, { ...CARA.feliz, bO: 0 });
  Z.correr = M.fazCorrer(CASA, .54, CARA.feliz, { pende: .13, braco: .72, alto: 10, pe: 17, ginga: .05 });
  M.CENAS.macaco = Z;

  /* Nomes que o app já usa e que agora têm cena própria */
  const COMUNS = M.COMUNS = { wave: "oi", aceno: "oi", feliz: "oi", festa: "comemorar", vitoria: "comemorar", pulando: "comemorar", parabens: "comemorar", dance: "comemorar", giggle: "toque", stretch: "dormir", look: "pensar", flex: "treinar" };
  M.APELIDO.macaco = { ...COMUNS, bater_peito: "bater_peito", chestBeat: "bater_peito", soco_kong: "bater_peito", grito_selva: "bater_peito", cipo_selva: "cipo", pendurado: "cipo", salto_galho: "cipo", juggle: "malabares", chuva_banana: "malabares", bananada: "comer", cocar_cabeca: "pensar" };
  M.CASA = { macaco: CASA };
  M.REPOUSOS = { macaco: ["repouso", "repouso2", "repouso3"] };
  M.SORTEIO.macaco = ["oi", "pensar", "malabares", "bater_peito", "comer"];
  /* o que aparece para a pessoa escolher: [cena, nome, ícone] */
  const FAZ = M.FAZ = [["oi", "Oi", "👋"], ["comemorar", "Comemorar", "🎉"], ["comer", "Comer", "🍽️"], ["beber", "Beber água", "💧"], ["treinar", "Treinar", "🏋️"], ["correr", "Correr", "🏃"], ["carinho", "Carinho", "💚"], ["toque", "Cócegas", "🤭"], ["pensar", "Pensar", "💡"], ["triste", "Saudade", "🥺"], ["dormir", "Dormir", "😴"], ["mexer", "Cozinhar", "🥣"]];
  M.UNICAS = { macaco: [["cipo", "Cipó", "🌿"], ["bater_peito", "Bater no peito", "🦍"], ["malabares", "Malabares", "🍌"]] };

  /* ---- animações antigas no esqueleto novo ---- */
  const BOCA = { grin: [21, 1, .6], smile: [17, .9, 0], o: [8, 0, .45], effort: [15, .2, .14], smirk: [15, .9, 0], chew: [10, .4, .1], roar: [20, .25, 1] };
  M.daAntiga = (ap, sp = "macaco") => {
    const p = Object.assign({}, M.NEUTRO, M.CASA[sp], { quadX: 0, quadR: 0, peitoR: 0, cabR: 0, vira: 0 });
    const braco = (s, a, b) => {
      if (a == null) return;
      b ??= a < -1.1 ? -.65 : .45;
      const x = cos(a) * 43 + cos(a + b) * 41, y = sin(a) * 43 + sin(a + b) * 41;
      p["m" + s + "a"] = Math.atan2(x, y); if (p["m" + s + "a"] < -1.6) p["m" + s + "a"] += PI * 2;
      p["m" + s + "r"] = min(1, hypot(x, y) / 84); p["m" + s + "c"] = b < 0 ? 1 : -1; p["m" + s + "g"] = 0;
      const h = ap[s === "E" ? "lHand" : "rHand"]; p["m" + s + "f"] = h === "fist" ? 1 : .05; p["m" + s + "d"] = h === "fist" ? 0 : .6; p["m" + s + "z"] = 1;
      /* mão para o alto passa por fora da orelha, senão some atrás da cabeça */
      if (p["m" + s + "a"] > 2) { p["m" + s + "a"] = min(p["m" + s + "a"], 2.55); p["m" + s + "r"] = max(p["m" + s + "r"], 1.08); }
    };
    const { PI, sin, cos, min, max, hypot } = Math;
    braco("E", ap.lArm ?? (ap.prop ? -.5 : null), ap.lBend); braco("D", ap.rArm ?? (ap.prop ? -.5 : null), ap.rBend);
    const bob = ap.bobY || 0, k = ap.legKick || 0;
    if (bob < 0) p.raizY = -bob * .75; else p.quadY = min(20, bob);
    p.raizY += ap.hover || 0; p.quadY += (ap.kneeBend || 0) * 16; p.quadX = max(-15, min(15, ap.shiftX || 0)); p.raizX = (ap.shiftX || 0) - p.quadX;
    p.giro = (ap.spin || 0) + (ap.tilt || 0) * .3; p.peitoR = (ap.tilt || 0) * .45; p.cabR = (ap.headTilt || 0) + (ap.tilt || 0) * .2; p.vira = max(-1, min(1, ap.turnX || 0)); p.inclina = max(-1, min(1, (ap.turnY || 0))); p.cabY = max(-6, min(6, ap.headBob || 0));
    p.peEy = max(0, k) * 17; p.peDy = max(0, -k) * 17;
    p.estica = max(-.12, min(.12, (ap.scaleY || 1) - 1));
    const b = BOCA[ap.mouth] || BOCA.smile; p.bW = b[0]; p.bS = b[1]; p.bO = b[2]; p.bX = ap.mouth === "smirk" ? 5 : 0;
    if (ap.brow === "determined") { p.sobRE = p.sobRD = .7; p.sobE = p.sobD = -.3; } else if (ap.brow === "curious") p.sobD = 1;
    const o = ap.eye;
    if (o === "happy" || o === "heart") { p.olhoE = p.olhoD = 0; p.palE = p.palD = .8; }
    else if (o === "closed") p.olhoE = p.olhoD = 0;
    else if (o === "wink") { p.olhoD = 0; p.palD = .6; }
    else if (o === "wide" || o === "star" || o === "cute") { p.olhoE = p.olhoD = 1.15; p.sobE = p.sobD = .8; }
    else if (o === "cool") { p.olhoE = p.olhoD = .68; }
    if (ap.cheekGlow) p.boch = .7;
    p.raboO = 1 + (ap.tailAmp || 0);
    return p;
  };
  /* atalhos antigos sem entrada na biblioteca */
  M.SOLTAS = {
    look: () => ({ mouth: "smile", turnX: 0 }), giggle: (u, t) => ({ bobY: -Math.abs(Math.sin(t * 12)) * 5, mouth: "grin", eye: "happy", lArm: .9, rArm: .9, lBend: 1.2, rBend: 1.2 }),
    stretch: u => { const k = Math.sin(u * Math.PI); return { lArm: 1.2 - k * 2.6, rArm: 1.2 - k * 2.7, scaleY: 1 + k * .08, mouth: "o", eye: "closed" }; },
    flex: () => ({ lArm: -.1, rArm: -.1, lBend: -1.6, rBend: -1.6, lHand: "fist", rHand: "fist", mouth: "smirk", brow: "determined" }),
    juggle: (u, t) => ({ lArm: .5 + Math.sin(t * 9) * .3, rArm: .5 - Math.sin(t * 9) * .3, lBend: -1, rBend: -1, mouth: "grin", eye: "star" })
  };
})();
