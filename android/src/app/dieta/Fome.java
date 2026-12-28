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

    /** a cara dele por copos de água: o que já devia ter bebido até agora, das 7h às 22h */
    static int agua(int hora, int ml, int meta) {
        if (hora >= 22 || hora < 6) return NOITE;
        if (ml >= meta) return BEM;
        if (hora < 10) return BEM; // cedo ainda
        double devia = meta * Math.max(0, Math.min(1, (hora - 7) / 14.0));
        return ml >= devia * .65 ? BEM : ml >= devia * .35 ? ESPERA : TRISTE;
    }
    /** a cara dele pelo foguinho: nada registrado hoje, e o dia acabando */
    static int fogo(int hora, boolean registrou) { return registrou ? (hora >= 22 || hora < 6 ? NOITE : BEM) : hora < 6 ? NOITE : hora < 14 ? BEM : hora < 19 ? ESPERA : TRISTE; }
    /** a cara dele pelo treino de hoje */
    static int treino(int hora, boolean tem, boolean feito) { return hora >= 22 || hora < 6 ? NOITE : !tem || feito || hora < 17 ? BEM : hora < 20 ? ESPERA : TRISTE; }

    /** daqui a quantos minutos a cara ou o número pode mudar: o widget se redesenha sozinho nessa hora. minDia = minutos desde a meia-noite */
    static long muda(long agora, int minDia, long comeu, long jejum, int h) {
        long m = 60 - minDia % 60; // hora cheia: 6h, 10h, 14h, 17h, 19h, 20h e 22h mudam o humor
        if (comeu > 0 && comeu <= agora) { long foi = (agora - comeu) / 60000; m = Math.min(m, foi < 5 ? 5 - foi : foi < 60 ? 15 - foi % 15 : 60 - foi % 60); }
        if (jejum > 0 && jejum <= agora && h > 0) { long falta = h * 60L - (agora - jejum) / 60000; if (falta > 0) m = Math.min(m, falta < 60 ? Math.min(falta, 15) : falta % 60 + 1); }
        return Math.max(1, m);
    }
}
