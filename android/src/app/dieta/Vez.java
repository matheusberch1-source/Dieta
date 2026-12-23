package app.dieta;

/** O que importa agora, para o widget: muda com a hora e com o que falta. Sem nada do Android, para poder ser testado no computador. */
class Vez {
    static String n(int v) { String s = String.valueOf(Math.abs(v)); return s.length() > 3 ? s.substring(0, s.length() - 3) + "." + s.substring(s.length() - 3) : s; }

    /** min = minutos do dia; treino = nome do treino de hoje, vazio se é descanso; agora = "corrida", nome do exercício ou vazio */
    static String de(int min, String agora, String treino, boolean feito, int k, int gk, int p, int gp, int w, int gw, int passos, int gn) {
        if (agora.equals("corrida")) return "🏃 Gravando sua corrida";
        if (!agora.isEmpty()) return "💪 Agora: " + agora;
        if (min >= 1320 || min < 300) return "😴 Hora de descansar";
        boolean treina = !treino.isEmpty() && !feito;
        if (min < 600 && k == 0) return treina ? "☀️ Hoje tem " + treino : "☀️ Bom dia! E o café?";
        int agua = gw * Math.max(0, Math.min(840, min - 480)) / 840; // a esta hora, já devia ter bebido isto
        if (w < agua - 700) return "💧 Beba água: faltam " + n(gw - w) + " ml";
        if (treina && min >= 960) return "💪 Hoje tem " + treino;
        int falta = gk - k, prot = gp - p;
        if (min >= 1080 && falta > 150) return prot > 25 ? "🍽️ Na janta: " + n(prot) + " g de proteína" : "🍽️ Cabem " + n(falta) + " kcal na janta";
        int andar = gn - passos;
        if (min >= 1020 && passos > 0 && andar > 0 && andar <= 3000) return "👟 Faltam " + n(andar) + " passos";
        if (falta < -150) return "🌿 Passou " + n(falta) + " kcal. Pega leve";
        if (min >= 1080) return "✅ Dia no ponto";
        return feito ? "💪 Treino feito! Cabem " + n(Math.max(0, falta)) + " kcal" : "🍽️ Cabem " + n(Math.max(0, falta)) + " kcal";
    }

    /** quantas linhas cabem no widget grande, pela altura em dp: sempre a comida, depois proteína, água e passos */
    static int linhas(int alto) { return alto <= 0 || alto >= 200 ? 4 : alto >= 165 ? 3 : 2; }
}
