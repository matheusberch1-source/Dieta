package app.dieta;

/** Soma subidas e descidas sem contar o tremor da altitude: só vale quando passa do degrau. */
class Climb {
    private final double step; private double base = Double.NaN, soft = Double.NaN;
    double up, down;
    Climb(double step) { this.step = step; }
    /** devolve a altitude suavizada */
    double add(double alt, double weight) {
        soft = Double.isNaN(soft) ? alt : soft + weight * (alt - soft);
        if (Double.isNaN(base)) base = soft;
        double d = soft - base;
        if (d >= step) { up += d; base = soft; } else if (d <= -step) { down -= d; base = soft; }
        return soft;
    }
    void cut() { soft = base = Double.NaN; }
}
