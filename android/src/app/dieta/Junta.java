package app.dieta;

/** Quais avisos cabem no mesmo aviso. Sem nada do Android, para poder ser testado no computador. */
class Junta {
    static final int PERTO = 40;
    /** só estes esperam ou adiantam sem perder o sentido; treino, remédio, sono e contas têm hora certa */
    static boolean pode(String id) { return id.matches("cafe|almoco|lanche|janta|agua\\d*|andar|resumo"); }
    /** os outros que tocariam nos próximos minutos, em ordem de horário */
    static int[] com(int n, String[] ids, int[] t, boolean[] vale) {
        int[] out = new int[ids.length]; int q = 0;
        if (n < 0 || n >= ids.length || !pode(ids[n])) return new int[0];
        for (int m = 0; m <= PERTO; m++) for (int i = 0; i < ids.length; i++) if (i != n && vale[i] && pode(ids[i]) && t[i] - t[n] == m && (m > 0 || i > n)) out[q++] = i;
        return java.util.Arrays.copyOf(out, q);
    }
}
