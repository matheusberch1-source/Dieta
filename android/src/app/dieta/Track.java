package app.dieta;

/** Limpa o sinal do GPS: espera firmar, suaviza (filtro de Kalman pela precisão de cada ponto) e descarta saltos. Sem nada do Android, para poder ser testado no computador. */
class Track {
    private static final double DRIFT = 3;      // quanto a posição pode mudar por segundo além do previsto (m)
    private static final double TOP = 12;       // mais rápido que isso não é corrida (m/s)
    double lat, lon;                            // posição suavizada
    private double var = -1, cLat, cLon;        // incerteza; último ponto que contou
    private double rLat, rLon; private long rAt; // última leitura aceita
    private int good, bad, tries;
    private boolean trust;                      // a velocidade já passou de uma caminhada nesta corrida
    private double pace = -1;                   // velocidade média das últimas leituras

    /** Metros a somar; 0 quando não andou; -1 quando a leitura não serve. */
    double add(double la, double lo, double acc, long ms, double speed) {
        if (acc <= 0) acc = 5;
        if (acc > 30) { good = 0; return -1; }
        if (var < 0) {                          // começo: duas leituras boas seguidas, ou dez aceitáveis
            good = acc <= 15 ? good + 1 : 0;
            if (good < 2 && ++tries < 10) return -1;
            start(la, lo, acc, ms);
            return 0;
        }
        double dt = Math.max(.2, (ms - rAt) / 1000.0), jump = dist(rLat, rLon, la, lo);
        if (jump > TOP * dt + acc) {            // salto: espera confirmar três vezes antes de recomeçar dali
            if (++bad < 3) return -1;
            start(la, lo, acc, ms);
            return 0;
        }
        bad = 0; rLat = la; rLon = lo; rAt = ms;
        var += dt * DRIFT * DRIFT;
        double k = var / (var + acc * acc);
        lat += k * (la - lat); lon += k * (lo - lon); var *= 1 - k;
        double d = dist(cLat, cLon, lat, lon);
        // a velocidade do GPS é medida à parte da posição. Depois que ela mostrou que funciona, parado é parado
        if (speed >= 0) { pace = pace < 0 ? speed : pace * .7 + speed * .3; trust |= pace > 1.2; }
        if (speed >= 0 && pace < .5) {
            if (trust) { cLat = lat; cLon = lon; return 0; }
            if (d < Math.max(20, acc * 3)) return 0;
        }
        if (d < Math.max(3, Math.min(8, acc * .5))) return 0;
        cLat = lat; cLon = lon;
        return d;
    }

    /** Depois de uma pausa: recomeça de onde estiver, sem contar o caminho. */
    void cut() { var = pace = -1; good = bad = tries = 0; }

    private void start(double la, double lo, double acc, long ms) {
        lat = cLat = rLat = la; lon = cLon = rLon = lo; rAt = ms; var = acc * acc; bad = 0;
    }

    static double dist(double a, double b, double c, double d) {
        double k = Math.PI / 180, u = Math.pow(Math.sin((c - a) * k / 2), 2) + Math.cos(a * k) * Math.cos(c * k) * Math.pow(Math.sin((d - b) * k / 2), 2);
        return 12742e3 * Math.asin(Math.sqrt(u));
    }
}
