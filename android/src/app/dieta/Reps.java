package app.dieta;

/** Conta repetições pelo acelerômetro: segue o eixo que mais balança e conta cada ida e volta. Sem nada do Android, para poder ser testado no computador. */
class Reps {
    private final double[] slow = new double[3], mean = new double[3], var = new double[3];
    private long t = -1, start, lastRep;
    private int axis = -1; private boolean up, armed, first;
    int count;

    /** Devolve true quando fecha uma repetição. ms = hora da leitura; x, y, z em m/s². */
    boolean add(long ms, double x, double y, double z) {
        double[] v = {x, y, z};
        if (t < 0) { t = start = ms; for (int i = 0; i < 3; i++) slow[i] = mean[i] = v[i]; return false; }
        double dt = Math.min(.2, Math.max(.001, (ms - t) / 1000.0)); t = ms;
        double a = 1 - Math.exp(-dt / .22), m = 1 - Math.exp(-dt / 4), r = 1 - Math.exp(-dt / 3);
        for (int i = 0; i < 3; i++) { slow[i] += a * (v[i] - slow[i]); mean[i] += m * (slow[i] - mean[i]); double d = slow[i] - mean[i]; var[i] += r * (d * d - var[i]); }
        if (ms - start < 700) return false;
        int best = 0; for (int i = 1; i < 3; i++) if (var[i] > var[best]) best = i;
        if (axis < 0 || best != axis && var[best] > var[axis] * 1.8) { axis = best; armed = false; }
        double s = slow[axis] - mean[axis], amp = Math.sqrt(var[axis]) * 1.41, lim = Math.max(.35, amp * .45);
        // a primeira ida mostra para que lado a repetição começa; ela fecha quando volta para o outro lado
        if (!armed) { if (Math.abs(s) > lim) { armed = true; up = first = s > 0; } return false; }
        if (up ? s < -lim : s > lim) {
            up = !up;
            if (up != first && ms - lastRep > 900) { lastRep = ms; count++; return true; }
        }
        return false;
    }
}
