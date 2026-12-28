package app.dieta;
import java.util.*;

/** Simula dias, noites, séries e ladeiras, e confere Steps, Night, Reps e Climb. */
public class BodyTest {
    static int bad;
    static void ok(boolean c, String s) { System.out.println((c ? "ok    " : "FALHA ") + s); if (!c) bad++; }
    static final TimeZone Z = TimeZone.getTimeZone("America/Sao_Paulo");
    static long at(int day, int h, int m) { Calendar c = Calendar.getInstance(Z); c.clear(); c.set(2026, 0, day, h, m); return c.getTimeInMillis(); }
    static long[] u(long a, int min) { return new long[]{a, a + min * 60000L}; }

    static double reps(int n, double period, double amp, double noise, boolean arm, long seed) {
        Random r = new Random(seed); Reps c = new Reps(); long t = 0;
        double pause = 2 + r.nextDouble() * 2, total = pause + n * period + 3;
        for (double s = 0; s < total; s += .02, t += 20) {
            double p = s < pause || s > pause + n * period ? 0 : (1 - Math.cos((s - pause) / period * 2 * Math.PI)) / 2, g = 9.81;
            double x, y, z = r.nextGaussian() * noise;
            if (arm) { double a = p * amp; x = g * Math.sin(a); y = g * Math.cos(a); }
            else { x = 0; double w = 2 * Math.PI / period; y = g + (s < pause || s > pause + n * period ? 0 : amp * w * w / 2 * Math.cos((s - pause) * w)); }
            c.add(t, x + r.nextGaussian() * noise, y + r.nextGaussian() * noise, z);
        }
        return c.count;
    }

    /** passos por minuto na corrida */
    static void cadence() {
        Cadence q = new Cadence(); Random r = new Random(3); double w = 100000; int warned = 0, low = 0; long shown = 0;
        for (long now = 100000; now < 100000 + 600000; now += 1000) {
            int rate = now < 500000 ? 172 : 156;
            while (w < now) { q.step((long) (w + r.nextGaussian() * 25)); w += 60000.0 / rate; }
            if (now == 400000) low = q.now(now);
            if (q.tick(now)) { warned++; if (shown == 0) shown = now; }
        }
        ok(Math.abs(low - 172) <= 5, "passos por minuto na corrida: " + low);
        ok(warned == 1 && shown > 515000 && shown < 545000, "o ritmo caiu e ele avisou uma vez, " + (shown - 500000) / 1000 + " s depois");
        ok(Math.abs(q.mean() - 170) <= 4, "média da corrida: " + q.mean());
        ok(q.now(710000) == 0, "parado marca zero");
        Cadence v = new Cadence(); for (long t0 = 0; t0 < 60000; t0 += 545) { v.step(t0); v.tick(t0); }
        ok(Math.abs(v.now(60000) - 110) <= 3 && v.mean() == 0, "andar mostra o ritmo mas não entra na média");
    }

    public static void main(String[] a) {
        // passos
        Steps s = new Steps(Z); long c = 5000, t = at(5, 8, 0), boot = at(1, 0, 0);
        s.add(c, t, boot);
        for (int i = 0; i < 20; i++) { t += 60000; c += 105; s.add(c, t, boot); }           // 20 min andando
        for (int i = 0; i < 30; i++) { t += 60000; c += i % 7 == 0 ? 12 : 0; s.add(c, t, boot); } // parado
        ok(s.today(t) == 2100 + 60, "passos do dia: " + s.today(t));
        ok(s.walks.size() == 1 && Math.abs((s.walks.get(0)[1] - s.walks.get(0)[0]) / 60000 - 20) <= 1 && s.walks.get(0)[2] == 2100, "caminhada de 20 min achada sozinha");
        for (int i = 0; i < 6; i++) { t += 60000; c += 110; s.add(c, t, boot); }
        for (int i = 0; i < 6; i++) { t += 60000; s.add(c, t, boot); }
        ok(s.walks.size() == 1, "6 minutos não viram caminhada");
        int before = s.today(t); t = at(5, 15, 0); s.add(300, t, at(5, 14, 30));
        ok(s.today(t) == before + 300, "celular reiniciado não perde nem dobra passos");
        long tn = at(6, 9, 0); s.add(1300, tn, at(5, 14, 30));
        ok(s.today(tn) > 50 && s.today(tn) < 500 && s.today(t) + s.today(tn) == before + 1300, "sem leitura à noite, reparte entre os dois dias");
        ok(s.add(1300, tn - 5000, 0) == 0, "leitura atrasada é ignorada");

        cadence();

        // sono
        List<long[]> n = new ArrayList<long[]>();
        n.add(u(at(5, 18, 0), 10)); n.add(u(at(5, 21, 0), 30)); n.add(u(at(5, 22, 40), 25)); n.add(u(at(6, 6, 45), 5)); n.add(u(at(6, 8, 0), 5));
        Night g = Night.find(n, at(6, 13, 0), at(6, 8, 10));
        ok(g != null && g.from == at(5, 23, 15) && g.to == at(6, 6, 45) && g.peeks == 0, "noite simples das 23h15 às 6h45");
        n.add(3, u(at(6, 3, 0), 3));
        g = Night.find(n, at(6, 13, 0), at(6, 8, 10));
        ok(g != null && g.to == at(6, 6, 45) && g.peeks == 1 && g.sleep() == 447 * 60000L, "olhar a hora às 3h não quebra a noite");
        ok(g.up.size() == 1 && g.up.get(0)[0] == at(6, 3, 0) && g.up.get(0)[1] == at(6, 3, 3), "guarda a hora em que o celular foi pego");
        n.set(3, u(at(6, 3, 0), 55));
        g = Night.find(n, at(6, 13, 0), at(6, 8, 10));
        ok(g != null && g.to - g.from < 5 * Night.HOUR, "uma hora no celular de madrugada separa a noite");
        List<long[]> d = new ArrayList<long[]>(); for (int h = 13; h < 24; h++) d.add(u(at(5, h, 5), 20)); for (int h = 0; h < 13; h++) d.add(u(at(6, h, 5), 20));
        ok(Night.find(d, at(6, 13, 0), at(6, 13, 0)) == null, "noite em claro não vira sono");
        List<long[]> w = new ArrayList<long[]>(); w.add(u(at(5, 23, 0), 20)); w.add(u(at(6, 6, 0), 30)); w.add(u(at(6, 12, 50), 5));
        g = Night.find(w, at(6, 13, 0), at(6, 13, 0)); ok(g != null && g.to == at(6, 6, 0) , "manhã sem mexer no celular não vira sono" + (g == null ? "" : " (" + g.sleep() / 60000 + " min)"));
        ok(Night.find(n.subList(0, 3), at(6, 13, 0), at(6, 2, 0)) == null, "ainda dormindo: espera acordar");
        List<long[]> late = new ArrayList<long[]>(); late.add(u(at(6, 1, 0), 90)); late.add(u(at(6, 11, 10), 10));
        g = Night.find(late, at(6, 13, 0), at(6, 11, 30)); ok(g != null && g.from == at(6, 2, 40), "dormir às 2h30 também conta");

        // repetições: rosca com o celular no braço e agachamento com ele no bolso
        double err = 0; int k = 0;
        for (int i = 0; i < 40; i++) { int want = 6 + i % 10; double got = i % 2 == 0 ? reps(want, 2.2 + i % 5 * .4, 1.6, .5, true, i) : reps(want, 2 + i % 4 * .3, .45, .4, false, i); err += Math.abs(got - want); k++; if (a.length > 0) System.out.println((i % 2 == 0 ? "braco " : "bolso ") + want + " -> " + got); }
        ok(err / k <= .6, "repetições: erro médio de " + Math.round(err / k * 100) / 100.0 + " por série");
        Random r = new Random(4); Reps still = new Reps(); for (int i = 0; i < 3000; i++) still.add(i * 20, r.nextGaussian() * .3, 9.8 + r.nextGaussian() * .3, r.nextGaussian() * .3);
        ok(still.count == 0, "parado não conta repetição (" + still.count + ")");

        // subidas
        Climb b = new Climb(2); for (int i = 0; i < 1000; i++) b.add(600 + (i < 500 ? i * .08 : 40 - (i - 500) * .08) + r.nextGaussian() * .5, .15);
        ok(Math.abs(b.up - 40) < 4 && Math.abs(b.down - 40) < 4, "ladeira de 40 m: subiu " + Math.round(b.up) + ", desceu " + Math.round(b.down));
        Climb f = new Climb(6); for (int i = 0; i < 2000; i++) f.add(600 + r.nextGaussian() * 4, .06);
        ok(f.up < 13, "no plano com GPS tremendo: subiu " + Math.round(f.up) + " m");

        // acordar na hora leve: um movimento só não acorda, dois em poucos minutos sim
        ok(stir(new int[]{}, 11) == 0, "dormindo parado o alarme não adianta");
        ok(stir(new int[]{300}, 12) == 0, "virar uma vez na cama não acorda");
        ok(stir(new int[]{300, 420}, 13) == 1, "dois movimentos em 2 min: sono leve");
        ok(stir(new int[]{300, 1100}, 14) == 0, "movimentos longe um do outro não contam");

        // avisos que tocariam quase juntos viram um só
        String[] ids = {"cafe", "almoco", "agua1", "treino", "janta", "agua2"}; int[] tt = {480, 720, 745, 730, 1200, 1190}; boolean[] v = {true, true, true, true, true, true};
        ok(Arrays.toString(Junta.com(1, ids, tt, v)).equals("[2]"), "almoço leva a água de 25 min depois, e o treino fica na hora dele");
        ok(Arrays.toString(Junta.com(5, ids, tt, v)).equals("[4]") && Junta.com(4, ids, tt, v).length == 0 && Junta.com(3, ids, tt, v).length == 0, "quem toca primeiro leva o outro");
        v[2] = false; ok(Junta.com(1, ids, tt, v).length == 0 && Junta.com(0, ids, tt, v).length == 0, "o que já foi feito não entra");
        // widget: a frase do momento
        ok(Vez.de(900, "corrida", "Peito", false, 0, 2000, 0, 150, 0, 2500, 0, 8000).contains("corrida") && Vez.de(900, "Supino", "Peito", false, 0, 2000, 0, 150, 0, 2500, 0, 8000).equals("💪 Agora: Supino"), "correndo ou treinando, o widget mostra isso primeiro");
        ok(Vez.de(420, "", "Peito", false, 0, 2000, 0, 150, 0, 2500, 0, 8000).equals("☀️ Hoje tem Peito"), "de manhã, o treino do dia");
        ok(Vez.de(900, "", "", false, 900, 2000, 60, 150, 250, 2500, 0, 8000).equals("💧 Beba água: faltam 2.250 ml"), "água atrasada");
        ok(Vez.de(900, "", "Peito", false, 900, 2000, 60, 150, 1500, 2500, 0, 8000).equals("🍽️ Cabem 1.100 kcal") && Vez.de(1000, "", "Peito", false, 900, 2000, 60, 150, 1500, 2500, 0, 8000).equals("💪 Hoje tem Peito"), "à tarde, a comida e depois o treino");
        ok(Vez.de(1170, "", "Peito", true, 1300, 2000, 90, 150, 2300, 2500, 7000, 8000).equals("🍽️ Na janta: 60 g de proteína") && Vez.de(1200, "", "", false, 1950, 2000, 150, 150, 2400, 2500, 7000, 8000).equals("👟 Faltam 1.000 passos"), "à noite, a janta e os passos");
        ok(Vez.de(1380, "", "", false, 1950, 2000, 150, 150, 2400, 2500, 7000, 8000).equals("😴 Hora de descansar") && Vez.linhas(140) == 2 && Vez.linhas(180) == 3 && Vez.linhas(0) == 4, "tarde, descanso; e o widget menor mostra menos linhas");
        // widget: há quanto tempo não come
        long ag = 1800000000000L, mi = 60000L;
        ok(Fome.de(ag, 15, 0, 0, 0).titulo.equals("Oi! Me conta") && Fome.de(ag, 15, ag - 3 * mi, 0, 0).numero.equals("Acabei de comer"), "widget: começo e logo depois de comer");
        ok(Fome.de(ag, 15, ag - 60 * mi, 0, 0).numero.equals("1 hora") && Fome.de(ag, 15, ag - 60 * mi, 0, 0).cara == Fome.BEM && Fome.de(ag, 15, ag - 240 * mi, 0, 0).cara == Fome.ESPERA && Fome.de(ag, 15, ag - 480 * mi, 0, 0).cara == Fome.TRISTE, "widget: contente, com fome e triste");
        ok(Fome.de(ag, 23, ag - 480 * mi, 0, 0).cara == Fome.NOITE && Fome.de(ag, 8, ag - 700 * mi, 0, 0).cara == Fome.ESPERA, "widget: dorme de noite e acorda com fome, sem tristeza");
        ok(Fome.de(ag, 15, ag - 1440L * 90 * mi, 0, 0).numero.equals("Volta?") && Fome.de(ag, 15, ag - 2880 * mi, 0, 0).numero.equals("2 dias"), "widget: dias sem abrir, nunca um número absurdo");
        ok(Fome.de(ag, 15, ag - 480 * mi, ag - 120 * mi, 14).numero.equals("12 horas") && Fome.de(ag, 15, ag - 480 * mi, ag - 900 * mi, 14).titulo.equals("Jejum completo!"), "widget: jejum");
        // widget: a cara muda na hora certa, sem abrir o app
        ok(Fome.muda(ag, 15 * 60, ag - 170 * mi, 0, 0) == 10 && Fome.muda(ag, 15 * 60 + 50, ag - 125 * mi, 0, 0) == 10, "widget: redesenha quando a fome chega ou na hora cheia");
        ok(Fome.muda(ag, 600, ag - 10 * mi, 0, 0) == 5 && Fome.muda(ag, 600, 0, 0, 0) == 60 && Fome.muda(ag, 600, ag - 60 * mi, ag - 13 * 60 * mi - 55 * mi, 14) == 5, "widget: logo depois de comer, sem registro e fim do jejum");
        for (int h = 0; h < 1440; h++) for (long fo = 0; fo < 1500; fo += 7) if (Fome.muda(ag, h, ag - fo * mi, 0, 0) < 1 || Fome.muda(ag, h, ag - fo * mi, 0, 0) > 60) { ok(false, "widget: espera fora do limite"); h = 1440; break; }
        ok(Fome.agua(16, 300, 2500) == Fome.TRISTE && Fome.agua(16, 800, 2500) == Fome.ESPERA && Fome.agua(16, 1500, 2500) == Fome.BEM && Fome.agua(8, 0, 2500) == Fome.TRISTE == false && Fome.agua(23, 0, 2500) == Fome.NOITE, "widget da água: triste só quando está bem atrasado");
        ok(Fome.fogo(10, false) == Fome.BEM && Fome.fogo(16, false) == Fome.ESPERA && Fome.fogo(20, false) == Fome.TRISTE && Fome.fogo(20, true) == Fome.BEM, "widget do foguinho: preocupa quando o dia vai acabando");
        ok(Fome.treino(12, true, false) == Fome.BEM && Fome.treino(21, true, false) == Fome.TRISTE && Fome.treino(21, true, true) == Fome.BEM && Fome.treino(21, false, false) == Fome.BEM, "widget do treino: fica feliz quando foi feito ou é descanso");
        if (bad > 0) System.exit(1);
    }

    /** 20 min de celular no colchão, com viradas de 2 s nos segundos dados */
    static int stir(int[] at, int seed) {
        Random r = new Random(seed); Stir s = new Stir();
        for (int i = 0; i < 20 * 60 * 5; i++) {
            double push = 0; for (int t : at) if (i >= t * 5 && i < t * 5 + 10) push = 1.2;
            if (s.add(i * 200L, r.nextGaussian() * .03 + push * Math.sin(i), r.nextGaussian() * .03, 9.8 + r.nextGaussian() * .03 + push * Math.cos(i * .7))) return 1;
        }
        return 0;
    }
}
