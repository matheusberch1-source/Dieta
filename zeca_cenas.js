/* ---------- Zeca · cenas escritas pose a pose ----------
 * Zeca é travesso e rápido: prepara pouco, chega de uma vez, segura a pose e ainda dá um sorrisinho.
 * Tempos em segundos. Curvas: ver CURVA em zeca_motor.js. O corpo volta para CASA sozinho no fim. */
(() => {
  const M = self.ZecaMotor, { cena } = M;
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

  /* ---- modos do app: ainda simples, serão refeitos na próxima etapa ---- */
  Z.modo_treino = cena({ dur: 2.4, volta: true, base: { ...CASA, quadX: 0, quadR: 0, peitoR: 0, cabR: 0, vira: 0, ...L("ma", 2.05), ...L("mr", .72), ...L("mf", 1), ...L("mg", .2), mDc: 1, mEc: 1, peEx: -7, peDx: 7, quadY: 5, ...L("sobR", .6), bW: 14, bS: .3, bO: .12, boch: .6 }, adereco: "barra", chaves: [
    { t: .25, p: { quadY: 9, ...L("mr", .68), ...L("ma", 2.05), bO: .12, inclina: 0, ...L("pal", 0) } },
    { t: .75, e: "molinha", p: { quadY: 0, ...L("mr", 1.06), ...L("ma", 2.5), inclina: -.2, bO: .3, bW: 18, ...L("pal", .4) } },
    { t: 1.25, p: { quadY: 0, ...L("mr", 1.06), ...L("ma", 2.5), inclina: -.2, bO: .3, bW: 18, ...L("pal", .4) } }] });
  Z.modo_corrida = cena({ dur: .56, volta: true, base: { ...CASA, vira: .55, quadX: 0, peitoR: .13, cabR: 0, ...L("mf", .9), ...L("mr", .72), bO: .3, bW: 15 }, chaves: [0, .14, .28, .42, .559].map((t, i) => ({ t, e: i ? "passa" : 0, p: {
    raizY: [2, 9, 2, 9, 2][i], peEy: [0, 6, 17, 8, 0][i], peDy: [17, 8, 0, 6, 17][i], peEx: [5, -2, -9, 0, 5][i], peDx: [-9, 0, 5, -2, -9][i], quadR: [.06, 0, -.06, 0, .06][i], mEa: [-.35, .4, 1.1, .4, -.35][i], mDa: [1.1, .4, -.35, .4, 1.1][i] } })) });
  Z.modo_agua = cena({ dur: 3, volta: true, base: { ...CASA, mDa: .45, mDr: .62, mDf: .7, mDz: 2, mDg: 0 }, adereco: "garrafa", chaves: [
    { t: .5, p: { mDa: .45, mDr: .62, inclina: 0, ...L("olho", 1), bW: 15, bS: .7, bO: 0 } },
    { t: .85, e: "molinha", p: { mDa: -.98, mDr: .32, inclina: -.4, cabR: -.1, bW: 6, bS: 0, bO: .15, ...L("pal", .6), ...L("olho", .2) } },
    { t: 1.9, p: { mDa: -.98, mDr: .32, inclina: -.5, cabR: -.12, bW: 6, bS: 0, bO: .15, ...L("pal", .6), ...L("olho", .2) } },
    { t: 2.25, p: { mDa: .45, mDr: .62, inclina: 0, cabR: .06, ...L("pal", .5), ...L("olho", 1), bW: 19, bS: 1, bO: .3 } }] });
  Z.modo_chef = cena({ dur: 1.6, volta: true, base: { ...CASA, mEa: -.1, mEr: .62, mEf: .6, mEz: 1, mDa: -.15, mDr: .5, mDf: .9, mDz: 1, inclina: .25, vira: -.1, olhY: .5 }, adereco: "tigela", chaves: [0, .4, .8, 1.2, 1.599].map((t, i) => ({ t, e: i ? "passa" : 0, p: { mDa: [-.15, -.3, -.42, -.3, -.15][i], mDr: [.5, .54, .5, .46, .5][i], cabR: [.05, 0, -.05, 0, .05][i], quadX: [4, 0, -4, 0, 4][i] } })) });
  M.CENAS.macaco = Z;

  /* Nomes que o app já usa e que agora têm cena própria */
  M.APELIDO.macaco = { wave: "oi", aceno: "oi", feliz: "oi", festa: "comemorar", vitoria: "comemorar", pulando: "comemorar", parabens: "comemorar", dance: "comemorar" };
  M.CASA = { macaco: CASA };
  M.REPOUSOS = { macaco: ["repouso", "repouso2", "repouso3"] };
  /* Só o que já está no nível entra no sorteio automático */
  M.SORTEIO.macaco = ["oi"];

  /* ---- animações antigas no esqueleto novo ---- */
  const BOCA = { grin: [21, 1, .6], smile: [17, .9, 0], o: [8, 0, .45], effort: [15, .2, .14], smirk: [15, .9, 0], chew: [10, .4, .1], roar: [20, .25, 1] };
  M.daAntiga = (ap, act, modo) => {
    const p = Object.assign({}, M.NEUTRO, CASA, { quadX: 0, quadR: 0, peitoR: 0, cabR: 0, vira: 0 });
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
