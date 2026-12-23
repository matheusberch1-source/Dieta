package app.dieta;
import java.text.Normalizer;
import java.util.regex.*;

/** Tira de um aviso de banco o valor, se saiu ou entrou, e o lugar. O que não for compra ou Pix é ignorado. */
class Spend {
    final double value; final boolean out; final String place;
    Spend(double v, boolean o, String p) { value = v; out = o; place = p; }

    private static final Pattern MONEY = Pattern.compile("R\\$\\s*(\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,(\\d{2}))?");
    private static final Pattern NO = Pattern.compile("limite|oferta|promoc|ganhe|cashback|emprestimo|desconto|aproveite|simule|fatura|agendad|codigo|token|ate r\\$|a partir de|cupom|sorteio|boleto (?:vence|disponivel|em aberto)|lembrete|cobranca|vence ");
    private static final Pattern NEVER = Pattern.compile("recusad|negad|nao autorizad|nao foi (?:aprovad|autorizad|concluid)|cancelad|pre-?aprovad");
    private static final Pattern BOUGHT = Pattern.compile("compra (?:[a-z ]{0,24})?(?:aprovad|realizad|autorizad)|compra de r\\$");
    private static final Pattern IN = Pattern.compile("receb|entrou|creditad|deposito|caiu na (?:sua )?conta|estorn|reembols");
    private static final Pattern OUT = Pattern.compile("compra|pagamento|pagou|pago|debito|debitad|voce (?:enviou|transferiu|gastou)|pix (?:enviad|realizad|feito)|transferencia (?:enviad|realizad|feita)|enviamos|saque");
    private static final Pattern AT = Pattern.compile("(?:\\bem|\\bno estabelecimento|\\bna loja|\\bpara|\\bde|\\bpor|\\bat|\\s-)\\s+([\\p{L}\\d*&'./ -]{2,60})", Pattern.CASE_INSENSITIVE | Pattern.UNICODE_CASE);

    static String plain(String t) { return Normalizer.normalize(t, Normalizer.Form.NFD).replaceAll("\\p{M}", "").toLowerCase(java.util.Locale.ROOT); }

    static Spend read(String title, String text) {
        String all = (title + ". " + text).replace(' ', ' ').replaceAll("\\s+", " ").trim(), low = plain(all);
        Matcher m = MONEY.matcher(all);
        if (!m.find() || NEVER.matcher(low).find() || !BOUGHT.matcher(low).find() && NO.matcher(low).find()) return null;
        double v = Double.parseDouble(m.group(1).replace(".", "") + "." + (m.group(2) == null ? "00" : m.group(2)));
        boolean in = IN.matcher(low).find(), out = OUT.matcher(low).find();
        if (v <= 0 || !in && !out) return null;
        // o lugar costuma vir logo depois do valor; se não vier, procura no texto antes dele
        String place = place(all.substring(m.end()));
        if (place.isEmpty()) place = place(text.replace(' ', ' '));
        return new Spend(v, !in, place);
    }

    /** o mesmo lugar escrito de jeitos diferentes vira uma chave só (igual à da página) */
    static String key(String place) {
        StringBuilder o = new StringBuilder();
        int n = 0;
        for (String w : plain(place).replaceAll("[^a-z&]+", " ").trim().split(" ")) if (w.length() > 1 && n++ < 3) o.append(o.length() > 0 ? " " : "").append(w);
        return o.toString();
    }

    private static String place(String t) {
        Matcher m = AT.matcher(t);
        while (m.find()) {
            String p = m.group(1).split("(?i)\\s+(?:para o cart|no cart|com o cart|cart[aã]o|final|em \\d|[àa]s \\d|dia \\d|no dia|no valor|foi|usando|via|com seu|no d[eé]bito|no cr[eé]dito|pelo|pela|aprovad|caiu)|\\.\\s|\\s\\d{2}/\\d{2}")[0].replaceAll("^[ .*-]+|[ .,*-]+$", "").trim();
            String low = plain(p);
            if (p.length() < 2 || p.matches("[\\d/ .-]+") || low.matches("(?:o |a |seu |sua |um |uma )?(?:cartao|conta|credito|debito|voce|pix|compra|valor|r)\\b.*")) continue;
            return p.length() > 40 ? p.substring(0, 40).trim() : p;
        }
        return "";
    }
}
