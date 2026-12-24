package app.dieta;

/** Corrida leve: olha o ritmo dos últimos 45 s e diz quando passou do combinado, no máximo uma vez a cada 75 s. */
class Leve {
    private static final int N = 60;
    private final long[] ms = new long[N];
    private final double[] m = new double[N];
    private int size;
    private long said = -75000;

    void clear() { size = 0; said = -75000; }

    boolean fast(long now, double meters, int secPerKm) {
        if (size > 0 && now <= ms[size - 1]) return false;
        if (size == N) { System.arraycopy(ms, 1, ms, 0, N - 1); System.arraycopy(m, 1, m, 0, N - 1); size--; }
        ms[size] = now; m[size] = meters; size++;
        while (size > 2 && now - ms[1] > 45000) { System.arraycopy(ms, 1, ms, 0, size - 1); System.arraycopy(m, 1, m, 0, size - 1); size--; }
        long t = now - ms[0];
        double d = meters - m[0];
        if (now < 60000 || t < 40000 || d < 60 || now - said < 75000) return false;
        if (t / d >= secPerKm * .97) return false; // ms por metro = s por km; 3% de folga por causa do GPS
        said = now;
        return true;
    }
}
