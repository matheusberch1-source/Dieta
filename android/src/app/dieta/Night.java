package app.dieta;
import java.util.*;

/** Descobre a noite de sono pelo que o celular viu: a maior parada entre 19h e 13h, sem uso e sem passos. Sem nada do Android, para poder ser testado no computador. */
class Night {
    static final long MIN = 60000L, HOUR = 60 * MIN;
    private static final long NAP = 3 * HOUR, FALL = 10 * MIN, PEEK = 6 * MIN, BACK = 25 * MIN;
    long from, to, awake; int peeks; final List<long[]> up = new ArrayList<long[]>(); // up = quando pegou o celular, {começo, fim}

    /**
     * use = {começo, fim} de cada uso do celular ou caminhada, em ordem; noon = 13h do dia em que acordou; now = agora.
     * Olhar o celular por pouco tempo, ou ir ao banheiro, não quebra a noite: conta como uma acordada. Devolve null se não houve noite.
     */
    static Night find(List<long[]> use, long noon, long now) {
        long a = noon - 18 * HOUR, b = Math.min(noon, now);
        List<long[]> u = new ArrayList<long[]>();
        boolean before = false;
        for (long[] x : use) {
            if (x[1] < a) { before = true; continue; }
            if (x[0] > b) break;
            long[] y = {Math.max(a, x[0]), Math.min(b, Math.max(x[0], x[1]))};
            if (!u.isEmpty() && y[0] - u.get(u.size() - 1)[1] < 2 * MIN) u.get(u.size() - 1)[1] = Math.max(u.get(u.size() - 1)[1], y[1]);
            else u.add(y);
        }
        if (u.isEmpty()) return null;                          // sem nenhum sinal não dá para saber
        List<long[]> quiet = new ArrayList<long[]>();          // {começo, fim}
        if (before && u.get(0)[0] - a > NAP) quiet.add(new long[]{a, u.get(0)[0]});
        for (int i = 0; i + 1 < u.size(); i++) quiet.add(new long[]{u.get(i)[1], u.get(i + 1)[0]});
        Night best = null;
        for (int i = 0; i < quiet.size(); i++) {
            if (quiet.get(i)[1] - quiet.get(i)[0] < 40 * MIN) continue;
            Night n = new Night();
            n.from = quiet.get(i)[0]; n.to = quiet.get(i)[1];
            for (int j = i + 1; j < quiet.size(); j++) {       // junta os pedaços separados por acordadas curtas
                long up = quiet.get(j)[0] - n.to, more = quiet.get(j)[1] - quiet.get(j)[0];
                if (more < (n.to < noon - 8 * HOUR ? 40 : 90) * MIN) break; // depois das 5h, um cochilo curto já é a manhã
                if (!(up <= PEEK || up <= BACK && more >= 90 * MIN && n.to - n.from >= 90 * MIN)) break;
                n.awake += up; n.peeks++; n.up.add(new long[]{n.to, quiet.get(j)[0]}); n.to = quiet.get(j)[1];
            }
            if (best == null || n.sleep() > best.sleep()) best = n;
        }
        if (best == null) return null;
        best.from += FALL;                                     // ninguém dorme no segundo em que larga o celular
        long mid = (best.from + best.to) / 2;
        return best.sleep() < NAP || mid < noon - 16 * HOUR || mid > noon - 2 * HOUR ? null : best;
    }
    long sleep() { return to - from - awake; }
}
