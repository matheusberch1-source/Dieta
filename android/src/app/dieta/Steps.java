package app.dieta;
import java.util.*;

/** Reparte o contador do celular por hora do dia e acha as caminhadas. O contador só cresce e zera ao reiniciar. Sem nada do Android, para poder ser testado no computador. */
class Steps {
    static final int KEEP = 21;                                   // dias guardados
    private static final int CADENCE = 55, LONG = 10, REST = 3;   // passos por minuto, minutos para valer, minutos parado que ainda contam
    final TreeMap<String, int[]> hours = new TreeMap<String, int[]>();
    final List<long[]> walks = new ArrayList<long[]>();           // {começo, fim, passos}
    long last = -1, lastAt;                                       // última leitura do contador
    long wFrom, wTo; int wSteps;                                  // caminhada em andamento
    private final TimeZone zone;
    Steps(TimeZone z) { zone = z; }

    private Calendar cal(long at) { Calendar c = Calendar.getInstance(zone); c.setTimeInMillis(at); return c; }
    String day(long at) { Calendar c = cal(at); return String.format(Locale.US, "%04d-%02d-%02d", c.get(Calendar.YEAR), c.get(Calendar.MONTH) + 1, c.get(Calendar.DAY_OF_MONTH)); }
    int today(long at) { int[] h = hours.get(day(at)); int n = 0; if (h != null) for (int v : h) n += v; return n; }

    private void put(long at, int n) {
        String d = day(at);
        int[] h = hours.get(d);
        if (h == null) { hours.put(d, h = new int[24]); while (hours.size() > KEEP) hours.remove(hours.firstKey()); }
        h[cal(at).get(Calendar.HOUR_OF_DAY)] += n;
    }

    /** total = leitura do contador; at = hora da leitura; boot = hora em que o celular ligou. Devolve os passos novos. */
    int add(long total, long at, long boot) {
        if (last < 0) { last = total; lastAt = at; return 0; }
        if (at < lastAt) return 0;                                // leitura atrasada
        long n = total - last, from = lastAt;
        if (n < 0) { n = total; from = Math.max(lastAt, boot); }  // reiniciou: vale tudo desde que ligou
        last = total; lastAt = at;
        if (n <= 0) { close(at); return 0; }
        if (n > 60000) return 0;                                  // número impossível
        long gap = at - from;
        if (gap <= 20 * 60000L) put(at, (int) n);
        else spread(from, at, (int) n);                           // ficou sem ler: reparte pelas horas acordado
        walk(from, at, (int) n);
        return (int) n;
    }

    private void spread(long from, long to, int n) {
        List<Long> slots = new ArrayList<Long>();
        for (long t = to; t > from && slots.size() < 200; t -= 15 * 60000L) { int h = cal(t).get(Calendar.HOUR_OF_DAY); if (h >= 7 && h < 23) slots.add(t); }
        if (slots.isEmpty()) slots.add(to);
        int k = slots.size(), done = 0;
        for (int i = 0; i < k; i++) { int v = (int) ((long) n * (i + 1) / k) - done; done += v; if (v > 0) put(slots.get(i), v); }
    }

    private void walk(long from, long to, int n) {
        double min = Math.max(.25, (to - from) / 60000.0);
        boolean moving = n / min >= (min <= 12 ? CADENCE : 75) && min <= 180;
        if (!moving) { close(to); return; }
        if (wSteps > 0 && from - wTo > REST * 60000L) end();
        if (wSteps == 0) wFrom = Math.max(from, to - (long) (n / 100.0 * 60000));
        wTo = to; wSteps += n;
    }
    /** parou há mais tempo que o descanso: fecha a caminhada */
    void close(long at) { if (wSteps > 0 && at - wTo > REST * 60000L) end(); }
    private void end() {
        if (wTo - wFrom >= LONG * 60000L) { walks.add(new long[]{wFrom, wTo, wSteps}); while (walks.size() > 40) walks.remove(0); }
        wSteps = 0;
    }
    /** a corrida gravada pelo GPS não vira caminhada também */
    void drop() { wSteps = 0; }
}
