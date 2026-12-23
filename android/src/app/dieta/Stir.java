package app.dieta;

/** Percebe se a pessoa já está se mexendo na cama, pelo balanço do celular. Sem nada do Android, para poder ser testado no computador. */
class Stir {
    private static final long BLOCK = 10000, NEAR = 6 * 60000L;
    private double mean = -1, peak; private long block = -1, lastStir = -1, first = -1;
    /** Devolve true quando houve dois movimentos separados em poucos minutos: sono leve. */
    boolean add(long ms, double x, double y, double z) {
        double m = Math.sqrt(x * x + y * y + z * z);
        if (first < 0) first = ms;
        mean = mean < 0 ? m : mean + .02 * (m - mean);
        if (ms - first < 5000) return false;
        peak = Math.max(peak, Math.abs(m - mean));
        if (block < 0) block = ms;
        if (ms - block < BLOCK) return false;
        boolean moved = peak > .35; peak = 0; block = ms;
        if (!moved) return false;
        boolean light = lastStir >= 0 && ms - lastStir <= NEAR && ms - lastStir >= 2 * BLOCK - 500;
        if (lastStir < 0 || ms - lastStir > NEAR) lastStir = ms;
        return light;
    }
}
