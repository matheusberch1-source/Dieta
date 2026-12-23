package app.dieta;
import android.app.*;
import android.content.*;
import android.os.Build;
import org.json.*;
import java.util.*;
import java.util.concurrent.*;

/** O dinheiro no celular: cofre, conversa com os bancos, gastos ouvidos nos avisos e o widget. Nada daqui entra no backup. */
class Money {
    private static final String LOGIN = "banco.bin", DATA = "financas.bin", HEARD = "ouvidos.bin", TABLE = "limites.bin";
    private static final ExecutorService line = Executors.newSingleThreadExecutor();
    private static final Map<Integer, String> ready = new ConcurrentHashMap<Integer, String>();
    private static Bank bank;

    private static synchronized Bank bank(Context c) {
        if (bank != null) return bank;
        String[] p = Safe.unseal(c, LOGIN).split("\n");
        return bank = p.length == 2 ? new Bank("https://api.pluggy.ai", p[0], p[1]) : null;
    }
    static boolean on(Context c) { return new java.io.File(c.getFilesDir(), LOGIN).exists() && bank(c) != null; }

    /** guarda a chave só depois que o serviço aceitar; a página nunca lê de volta */
    static void login(final Context c, final String id, final String secret) {
        line.execute(new Runnable() { public void run() {
            int s = 400;
            if (Bank.valid(id, secret)) {
                Bank b = new Bank("https://api.pluggy.ai", id, secret);
                s = b.enter();
                if (s == 200) { if (Safe.seal(c, LOGIN, id + "\n" + secret)) synchronized (Money.class) { bank = b; } else s = 507; }
            }
            Tela.js("self.onBankLogin&&onBankLogin(" + s + ")");
        }});
    }

    static void ask(final Context c, final int n, final String path) {
        line.execute(new Runnable() { public void run() {
            Bank b = bank(c);
            Bank.Reply r = b == null ? new Bank.Reply(401, "") : b.get(path);
            ready.put(n, r.body);
            if (!Tela.js("self.onBankReply&&onBankReply(" + n + "," + r.status + ")")) ready.remove(n);
        }});
    }
    static String take(int n) { String s = ready.remove(n); return s == null ? "" : s; }

    static void keep(final Context c, final String json) { line.execute(new Runnable() { public void run() { Safe.seal(c, DATA, json); }}); }
    static String kept(Context c) { return Safe.unseal(c, DATA); }

    /** apaga chave, extrato e tudo que ouviu */
    static synchronized void clear(Context c, boolean all) {
        bank = null;
        for (String n : all ? new String[]{LOGIN, DATA, HEARD, TABLE} : new String[]{LOGIN}) new java.io.File(c.getFilesDir(), n).delete();
    }

    static void table(final Context c, final String json) {
        line.execute(new Runnable() { public void run() { Safe.seal(c, TABLE, json); WidgetMoney.refresh(c); }});
    }
    static JSONObject table(Context c) { try { return new JSONObject(Safe.unseal(c, TABLE)); } catch (JSONException e) { return new JSONObject(); } }

    static synchronized String heard(Context c) { String s = Safe.unseal(c, HEARD); return s.isEmpty() ? "[]" : s; }
    static synchronized void heardDone(Context c, long until) {
        try {
            JSONArray a = new JSONArray(heard(c)), b = new JSONArray();
            for (int i = 0; i < a.length(); i++) if (a.getJSONObject(i).getLong("t") > until) b.put(a.get(i));
            Safe.seal(c, HEARD, b.toString());
        } catch (JSONException e) { Safe.seal(c, HEARD, "[]"); }
    }

    static synchronized void hear(Context c, String app, String title, String text, long at) {
        Spend s = Spend.read(title, text);
        if (s == null) return;
        try {
            JSONArray a = new JSONArray(heard(c));
            for (int i = Math.max(0, a.length() - 12); i < a.length(); i++) {
                JSONObject o = a.getJSONObject(i);
                long gap = Math.abs(at - o.getLong("t"));
                boolean same = o.getDouble("v") == s.value && o.getBoolean("s") == s.out;
                // o mesmo aviso atualizado, ou a mesma compra avisada pelo banco e pela carteira do Google
                if (same && (gap < 5000 || gap < 180000 && !app.equals(o.getString("a")))) {
                    if (o.getString("n").isEmpty() && !s.place.isEmpty()) { o.put("n", s.place); Safe.seal(c, HEARD, a.toString()); }
                    return;
                }
            }
            if (a.length() > 400) a.remove(0);
            a.put(new JSONObject().put("t", at).put("a", app).put("v", s.value).put("s", s.out).put("n", s.place));
            Safe.seal(c, HEARD, a.toString());
        } catch (JSONException e) { return; }
        if (s.out) count(c, s);
        Tela.js("self.takeHeard&&takeHeard()");
    }

    /** soma no tipo certo e no gasto de hoje, e avisa quando chega perto do limite */
    private static void count(Context c, Spend s) {
        JSONObject t = table(c);
        String say = null;
        try {
            boolean day = Widget.today().equals(t.optString("dia")), month = Widget.today().startsWith(t.optString("mes", "-"));
            String key = Spend.key(s.place), cat = t.has("aprendi") ? t.getJSONObject("aprendi").optString(key) : "";
            JSONArray r = t.optJSONArray("regras");
            for (int i = 0; cat.isEmpty() && r != null && i < r.length(); i++) if (java.util.regex.Pattern.compile(r.getJSONArray(i).getString(1)).matcher(Spend.plain(s.place)).find()) cat = r.getJSONArray(i).getString(0);
            if (day) t.put("hoje", t.optDouble("hoje", 0) + s.value);
            if (month) t.put("noMes", t.optDouble("noMes", 0) + s.value);
            JSONObject k = month && t.has("cats") ? t.getJSONObject("cats").optJSONObject(cat) : null;
            if (k != null) {
                double was = k.getDouble("g"), now = was + s.value, lim = k.getDouble("l");
                k.put("g", now);
                if (now > lim && was <= lim) say = k.getString("n") + " passou do limite do mês em " + money(now - lim) + ".";
                else if (now >= lim * .8 && was < lim * .8) say = k.getString("n") + ": restam " + money(lim - now) + " até o limite do mês.";
            }
            if (say == null && day && t.has("resta")) {
                double was = t.getDouble("resta"), now = was - s.value;
                t.put("resta", now);
                if (was > 0 && now < 0) say = "Passou " + money(-now) + " do que dava para gastar hoje. Amanhã a gente compensa.";
            }
        } catch (Exception e) { /* tabela antiga: só não avisa */ }
        Safe.seal(c, TABLE, t.toString());
        WidgetMoney.refresh(c);
        if (say != null) warn(c, say);
    }

    static String money(double v) { return java.text.NumberFormat.getCurrencyInstance(new Locale("pt", "BR")).format(v); }

    private static void warn(Context c, String text) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(new NotificationChannel("dinheiro", "Limites de gasto", NotificationManager.IMPORTANCE_DEFAULT));
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, "dinheiro") : new Notification.Builder(c);
        try { nm.notify(880, b.setSmallIcon(R.drawable.ic_notif).setLargeIcon(Look.mood(c)).setContentTitle("Zeca sábio").setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setColor(0xFFFFD23F).setAutoCancel(true)
            .setVisibility(Notification.VISIBILITY_PRIVATE).setContentIntent(PendingIntent.getActivity(c, 880, new Intent(c, Tela.class).setAction("fin"), 0x04000000)).build()); } catch (SecurityException e) { /* sem permissão de avisar */ }
    }
}
