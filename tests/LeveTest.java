package app.dieta;
/** ritmo leve: avisa quando passa, fica quieto quando está certo */
class LeveTest {
    static int run(double mps, int secs, int easy) { Leve l = new Leve(); int n = 0; for (int i = 0; i < secs; i++) if (l.fast(i * 1000L, i * mps, easy)) n++; return n; }
    public static void main(String[] a) {
        boolean ok = run(3.0, 600, 420) >= 6 && run(3.0, 600, 420) <= 8 && run(2.3, 600, 420) == 0 && run(2.38, 600, 420) == 0 && run(3.5, 50, 420) == 0;
        System.out.println((ok ? "ok    " : "FALHA ") + "ritmo leve avisa so quando passa: " + run(3.0, 600, 420) + " " + run(2.3, 600, 420));
        if (!ok) System.exit(1);
    }
}
