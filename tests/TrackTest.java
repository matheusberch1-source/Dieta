package app.dieta;

import java.util.Random;

/** 40 corridas simuladas por tipo de sinal: 5 km a 3 m/s, com erro que se arrasta, tremida e saltos. */
class TrackTest {
    public static void main(String[] a) {
        String[] name = {"ceu aberto", "rua com predios", "sinal ruim", "correr 1 min e parar 10"};
        double[] noise = {3, 7, 13, 7}, limit = {4, 8, 12, 40};
        boolean fine = true;
        for (int c = 0; c < 4; c++) {
            boolean still = c == 3;
            double worst = 0;
            for (int r = 0; r < 40; r++) {
                Random g = new Random(r * 97 + c);
                Track t = new Track();
                double x = 0, y = 0, h = 0, bx = 0, by = 0, real = 0, sum = 0, s = noise[c], rho = .94, w = Math.sqrt(1 - rho * rho) * s * .8;
                for (int i = 0; i < (still ? 660 : 1667); i++) {
                    boolean go = !still || i < 60;
                    if (go) { h += g.nextGaussian() * .04; if (i % 150 == 149) h += Math.PI / 2; x += 3 * Math.cos(h); y += 3 * Math.sin(h); real += 3; }
                    bx = rho * bx + w * g.nextGaussian(); by = rho * by + w * g.nextGaussian();
                    double ex = bx + g.nextGaussian() * s * .25 + (c > 0 && g.nextDouble() < .004 ? 90 : 0), ey = by + g.nextGaussian() * s * .25;
                    double d = t.add(-22.2 + (y + ey) / 111195, -50.9 + (x + ex) / (111195 * Math.cos(Math.toRadians(22.2))), Math.max(3, s * (1 + .25 * g.nextGaussian())), i * 1000L, !go ? Math.abs(g.nextGaussian()) * .2 : 3 + g.nextGaussian() * .3);
                    if (d > 0) sum += d;
                }
                worst = Math.max(worst, Math.abs(still ? sum - real : (sum - real) / real * 100));
            }
            boolean ok = worst <= limit[c];
            fine &= ok;
            System.out.println((ok ? "ok    " : "FALHA ") + "GPS, " + name[c] + ": pior erro " + Math.round(worst * 10) / 10.0 + (still ? " m" : "%"));
        }
        System.exit(fine ? 0 : 1);
    }
}
