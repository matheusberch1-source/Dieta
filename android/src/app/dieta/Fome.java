package app.dieta;

/** O que o widget mostra: há quanto tempo a pessoa não registra comida e como o Caramelo está. Conta pura, testada sem celular. */
class Fome {
    static final int BEM = 0, ESPERA = 1, TRISTE = 2, NOITE = 3;
    final int cara; final String titulo, numero;
    Fome(int cara, String titulo, String numero) { this.cara = cara; this.titulo = titulo; this.numero = numero; }

    static String tempo(long min) {
        if (min < 60) return Math.max(1, min) + " min";
        long h = min / 60;
        if (h < 24) return h + (h == 1 ? " hora" : " horas");
        long d = h / 24;
        return d + (d == 1 ? " dia" : " dias");
    }

    /** comeu = hora do último registro (0 = nunca); jejum = hora em que começou (0 = não está), h = horas combinadas */
    static Fome de(long agora, int hora, long comeu, long jejum, int h) {
        if (jejum > 0 && jejum <= agora && h > 0) {
            long falta = h * 60L - (agora - jejum) / 60000;
            return falta > 0 ? new Fome(NOITE, "Em jejum. Faltam", tempo(falta)) : new Fome(BEM, "Jejum completo!", "Bora comer!");
        }
        if (hora >= 22 || hora < 6) return new Fome(NOITE, "Boa noite", "Zzz…");
        if (comeu <= 0 || comeu > agora + 60000) return new Fome(BEM, "Oi! Me conta", "O que comeu?");
        long min = Math.max(0, (agora - comeu) / 60000);
        if (min >= 60L * 24 * 30) return new Fome(TRISTE, "Que saudade!", "Volta?"); // nunca "56 anos"
        if (min < 5) return new Fome(BEM, "Hmm, que delícia", "Acabei de comer");
        if (min < 180) return new Fome(BEM, "Comi há", tempo(min));
        if (min < 360) return new Fome(ESPERA, "Sem comer há", tempo(min));
        // depois de uma noite dormida, a manhã começa com fome, não com tristeza
        if (min < 14 * 60 && hora < 10) return new Fome(ESPERA, "Bom dia! Sem comer há", tempo(min));
        return new Fome(TRISTE, "Sem comer há", tempo(min));
    }
}
