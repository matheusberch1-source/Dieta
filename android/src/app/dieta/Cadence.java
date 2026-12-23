package app.dieta;
import java.util.ArrayDeque;

/** Passos por minuto pelos passos que o celular sente. Sem nada do Android, para poder ser testado no computador. */
class Cadence {
    private static final long WINDOW = 12000, QUIET = 3000;
    private final ArrayDeque<Long> steps = new ArrayDeque<Long>();
    private double usual, sum; private int seen; private long low, warned = -1000000;
    int total;

    /** hora do passo; em celular que usa outro relógio no sensor, vale a hora em que chegou */
    static long when(long sensorNs, long now) { long ms = sensorNs / 1000000L; return Math.abs(now - ms) > 5000 ? now : ms; }

    void step(long ms) {
        if (!steps.isEmpty() && ms - steps.peekLast() < 180) return; // dois sinais do mesmo passo
        steps.addLast(ms); total++;
        while (steps.size() > 60) steps.removeFirst();
    }

    /** ritmo dos últimos 12 s; 0 = parado ou ainda sem passos suficientes */
    int now(long ms) {
        while (!steps.isEmpty() && ms - steps.peekFirst() > WINDOW) steps.removeFirst();
        if (steps.size() < 6 || ms - steps.peekLast() > QUIET) return 0;
        return (int) Math.round((steps.size() - 1) * 60000.0 / (steps.peekLast() - steps.peekFirst()));
    }

    /** chamar uma vez por segundo. Devolve true quando o ritmo caiu e ficou baixo por 15 s, no máximo a cada 2 min e meio. */
    boolean tick(long ms) {
        int n = now(ms);
        if (n < 130) { low = 0; return false; }                      // andando ou parado não conta para a média da corrida
        sum += n; seen++;
        usual = usual == 0 ? n : usual + (n - usual) * .02;
        if (seen < 60 || n >= usual * .94) { low = 0; return false; }
        if (low == 0) low = ms;
        if (ms - low < 15000 || ms - warned < 150000) return false;
        warned = ms;
        return true;
    }
    int mean() { return seen < 30 ? 0 : (int) Math.round(sum / seen); }
}
