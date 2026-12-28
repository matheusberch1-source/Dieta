package app.dieta;
import android.app.*;
import android.content.*;
import java.util.*;
import org.json.*;

/** Lembretes: refeições, água, treino e suplementos, nos horários que o app aprendeu. */
public class Alarms extends BroadcastReceiver {
    private static final String DEFAULT = "[{\"id\":\"cafe\",\"t\":480,\"txt\":\"Registre o café da manhã\"},{\"id\":\"almoco\",\"t\":720,\"txt\":\"Registre o almoço\"},{\"id\":\"lanche\",\"t\":960,\"txt\":\"Registre o lanche\"},{\"id\":\"janta\",\"t\":1200,\"txt\":\"Registre o jantar\"},{\"id\":\"agua1\",\"t\":890,\"txt\":\"Hora de beber água 💧\"},{\"id\":\"agua2\",\"t\":1110,\"txt\":\"Hora de beber água 💧\"}]";
    private static final int FIRST = 200, MAX = 40;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }
    static boolean on(Context c) { return prefs(c).getBoolean("reminders", false); }
    static void set(Context c, boolean on) { prefs(c).edit().putBoolean("reminders", on).apply(); schedule(c); }
    static void slots(Context c, String json) { prefs(c).edit().putString("slots", json).apply(); schedule(c); }

    private static JSONArray list(Context c) {
        try { return new JSONArray(prefs(c).getString("slots", DEFAULT)); } catch (JSONException e) { return new JSONArray(); }
    }

    private static PendingIntent alarm(Context c, int code) {
        return PendingIntent.getBroadcast(c, code, new Intent(c, Alarms.class).putExtra("n", code - FIRST), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static void schedule(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        for (int h = 8; h <= 22; h += 2) am.cancel(alarm(c, h)); // horários fixos das versões antigas
        JSONArray all = list(c);
        for (int i = 0; i < MAX; i++) {
            PendingIntent p = alarm(c, FIRST + i);
            am.cancel(p);
            JSONObject s = all.optJSONObject(i);
            if (s == null || !(on(c) || s.optBoolean("sempre"))) continue;
            int t = s.optInt("t");
            Calendar when = Calendar.getInstance();
            when.set(Calendar.HOUR_OF_DAY, t / 60);
            when.set(Calendar.MINUTE, t % 60);
            when.set(Calendar.SECOND, 0);
            if (when.getTimeInMillis() <= System.currentTimeMillis()) when.add(Calendar.DATE, 1);
            if (s.optBoolean("exato")) { // a pessoa marcou a hora: toca nela, e só no dia certo
                for (int k = 0; k < 8 && !today(s, when); k++) when.add(Calendar.DATE, 1);
                if (!today(s, when)) continue;
                if (android.os.Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), p);
                else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), p);
                continue;
            }
            am.setInexactRepeating(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), AlarmManager.INTERVAL_DAY, p);
        }
    }

    /** o aviso vale neste dia? dia da semana, data única e datas de folga */
    private static boolean today(JSONObject s, Calendar d) {
        String day = String.format(Locale.US, "%04d-%02d-%02d", d.get(Calendar.YEAR), d.get(Calendar.MONTH) + 1, d.get(Calendar.DAY_OF_MONTH));
        JSONArray w = s.optJSONArray("w"), no = s.optJSONArray("nao");
        return (w == null || contains(w.toString(), String.valueOf(d.get(Calendar.DAY_OF_WEEK) - 1))) && (!s.has("so") || day.equals(s.optString("so"))) && (no == null || !contains(no.toString(), day));
    }

    static void done(Context c, String day, String ids) { prefs(c).edit().putString("doneDay", day).putString("doneIds", ids).apply(); if (Widget.today().equals(day)) clear(c, ids); }

    /** registrou no app: o aviso que ainda estava na tela do celular sai sozinho. O que juntava vários só sai com todos feitos */
    private static void clear(Context c, String ids) {
        try {
            JSONObject up = new JSONObject(prefs(c).getString("naTela", "{}")), left = new JSONObject();
            for (Iterator<String> i = up.keys(); i.hasNext(); ) {
                String note = i.next(); JSONArray of = up.optJSONArray(note); boolean all = of != null && of.length() > 0;
                for (int k = 0; all && k < of.length(); k++) all = contains(ids, of.optString(k));
                if (all) ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(Integer.parseInt(note)); else left.put(note, of);
            }
            prefs(c).edit().putString("naTela", left.toString()).apply();
        } catch (JSONException e) { prefs(c).edit().remove("naTela").apply(); }
    }
    private static void remember(Context c, int note, String id, JSONArray with) {
        try {
            JSONArray of = new JSONArray().put(id);
            for (int i = 0; with != null && i < with.length(); i++) of.put(with.optString(i));
            prefs(c).edit().putString("naTela", new JSONObject(prefs(c).getString("naTela", "{}")).put(String.valueOf(note), of).toString()).apply();
        } catch (JSONException e) { prefs(c).edit().remove("naTela").apply(); }
    }

    private static boolean contains(String json, String id) {
        try { JSONArray a = new JSONArray(json); for (int i = 0; i < a.length(); i++) if (id.equals(a.optString(i))) return true; } catch (JSONException e) { /* lista vazia */ }
        return false;
    }

    /** "Tomei" tocado na notificação: fica guardado até o app abrir */
    private static synchronized void took(Context c, String id) {
        SharedPreferences p = prefs(c);
        boolean same = Widget.today().equals(p.getString("takenDay", ""));
        JSONArray a;
        try { a = same ? new JSONArray(p.getString("taken", "[]")) : new JSONArray(); } catch (JSONException e) { a = new JSONArray(); }
        a.put(id);
        p.edit().putString("takenDay", Widget.today()).putString("taken", a.toString()).apply();
    }

    static synchronized String pending(Context c) {
        SharedPreferences p = prefs(c);
        try {
            JSONObject o = new JSONObject().put("day", p.getString("takenDay", "")).put("taken", new JSONArray(p.getString("taken", "[]"))).put("water", Widget.takeWater(c));
            p.edit().remove("taken").apply();
            return o.toString();
        } catch (JSONException e) { return "{}"; }
    }

    public void onReceive(Context c, Intent i) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction())) { schedule(c); Widget.refresh(c); Creatina.resume(c); Wake.resume(c); Body.resume(c); RunService.offer(c); return; }
        Body.resume(c); // se o sistema tiver fechado o contador, volta aqui
        if ("tomei".equals(i.getAction())) { answered(c, i.getStringExtra("id"), i.getLongExtra("mostrou", 0)); took(c, i.getStringExtra("id")); nm.cancel(i.getIntExtra("nota", 0)); return; }
        if ("bebi".equals(i.getAction())) { answered(c, i.getStringExtra("id"), i.getLongExtra("mostrou", 0)); Widget.drink(c, 250); nm.cancel(i.getIntExtra("nota", 0)); return; }
        if ("dito".equals(i.getAction())) { wrote(c, i, nm); return; }
        Widget.refresh(c); // o Zeca do widget muda de pose com a hora
        int n = i.getIntExtra("n", -1);
        JSONArray all = list(c);
        JSONObject s = all.optJSONObject(n);
        if (s != null && s.optBoolean("exato")) schedule(c); // a hora marcada toca uma vez: já deixa a próxima pronta
        if (s == null || !due(c, s)) return;
        String id = s.optString("id");
        if ("depois".equals(i.getAction()) && !id.equals(i.getStringExtra("id"))) return; // a lista mudou enquanto ele esperava
        if (Calma.hold(c, s, i, n)) return;
        if (id.equals("manha")) { // com o contador ligado, espera a pessoa acordar de verdade
            if (Widget.today().equals(prefs(c).getString("manha", "")) || Tela.showing()) return;
            Night g = Body.on(c) ? Body.tonight() : null;
            if (g == null && Body.on(c)) return;
            prefs(c).edit().putString("manha", Widget.today()).apply();
            morning(c, g == null ? "" : "😴 Você dormiu " + Body.hours(Body.mine(c, g)));
            return;
        }
        if (id.equals("pausa")) { pause(c, s); return; }
        if (id.equals("andar")) { walk(c, s); return; }
        show(c, together(c, vary(s), all, n));
    }

    /** hoje é dia deste aviso e ele ainda faz falta */
    private static boolean due(Context c, JSONObject s) {
        String id = s.optString("id"), day = Widget.today();
        if (!on(c) && !s.optBoolean("sempre")) return false;
        if (!today(s, Calendar.getInstance())) return false;
        SharedPreferences p = prefs(c);
        return !(day.equals(p.getString("doneDay", "")) && contains(p.getString("doneIds", "[]"), id)) // já registrado
            && !(day.equals(p.getString("takenDay", "")) && contains(p.getString("taken", "[]"), id))
            && !(day.equals(p.getString("juntoDay", "")) && contains(p.getString("juntos", "[]"), id)); // já foi junto com outro
    }

    private static String words(JSONObject s) { return Widget.today().equals(s.optString("dia")) ? s.optString("hoje", s.optString("txt")) : s.optString("txt"); }

    /** avisos que tocariam logo depois entram neste, e não tocam de novo */
    private static synchronized JSONObject together(Context c, JSONObject s, JSONArray all, int n) {
        String[] ids = new String[all.length()]; int[] t = new int[ids.length]; boolean[] ok = new boolean[ids.length];
        for (int i = 0; i < ids.length; i++) { JSONObject o = all.optJSONObject(i); ids[i] = o == null ? "" : o.optString("id"); t[i] = o == null ? -1 : o.optInt("t"); ok[i] = o != null && !ids[i].equals("andar") && due(c, o); }
        int[] with = Junta.com(n, ids, t, ok);
        if (with.length == 0) return s;
        SharedPreferences p = prefs(c);
        try {
            JSONArray a = Widget.today().equals(p.getString("juntoDay", "")) ? new JSONArray(p.getString("juntos", "[]")) : new JSONArray();
            StringBuilder b = new StringBuilder(words(s)); JSONArray com = new JSONArray();
            for (int i : with) { JSONObject o = vary(all.getJSONObject(i)); b.append("\n").append(words(o)); a.put(ids[i]); com.put(ids[i]); if (ids[i].startsWith("agua")) s.put("comAgua", true); }
            p.edit().putString("juntoDay", Widget.today()).putString("juntos", a.toString()).apply();
            return s.put("dia", Widget.today()).put("hoje", b.toString()).put("com", com);
        } catch (JSONException e) { return s; }
    }

    // ---------- resumo da manhã: um aviso só ----------
    /** devolve false se a página ainda não mandou o resumo */
    static boolean morning(Context c, String sleep) {
        JSONArray all = list(c); JSONObject s = null;
        for (int i = 0; i < all.length(); i++) { JSONObject o = all.optJSONObject(i); if (o != null && "manha".equals(o.optString("id"))) s = o; }
        if (s == null || !on(c)) return false;
        StringBuilder b = new StringBuilder(sleep);
        JSONObject days = s.optJSONObject("dias");
        JSONArray l = days == null ? null : days.optJSONArray(Widget.today());
        for (int i = 0; l != null && i < l.length(); i++) b.append(b.length() > 0 ? "\n" : "").append(l.optString(i));
        JSONObject m = Money.table(c), next = m.optJSONObject("amanha");
        double v = Widget.today().equals(m.optString("dia")) ? m.optDouble("resta", -1) : next != null && Widget.today().equals(next.optString("dia")) ? next.optDouble("v", -1) : -1;
        if (v >= 0 && !prefs(c).getBoolean("escondeDin", false)) b.append(b.length() > 0 ? "\n" : "").append("💰 Dá para gastar ").append(Money.money(v)).append(" hoje");
        if (b.length() == 0) return false;
        boolean ate = Widget.today().equals(prefs(c).getString("doneDay", "")) && contains(prefs(c).getString("doneIds", "[]"), "cafe");
        if (!ate) try { // o café já foi perguntado aqui
            SharedPreferences p = prefs(c);
            JSONArray a = Widget.today().equals(p.getString("juntoDay", "")) ? new JSONArray(p.getString("juntos", "[]")) : new JSONArray();
            p.edit().putString("juntoDay", Widget.today()).putString("juntos", a.put("cafe").toString()).apply();
        } catch (JSONException e) { /* o café avisa de novo */ }
        try { show(c, new JSONObject().put("id", "manha").put("tit", "Bom dia! ☀️").put("txt", b.toString()).put("pergunta", !ate)); } catch (JSONException e) { return false; }
        return true;
    }

    // ---------- responder direto no aviso ----------
    private static synchronized void wrote(Context c, Intent i, NotificationManager nm) {
        android.os.Bundle r = RemoteInput.getResultsFromIntent(i);
        CharSequence x = r == null ? null : r.getCharSequence("dito");
        String text = x == null ? "" : x.toString().trim(), id = String.valueOf(i.getStringExtra("id"));
        int note = i.getIntExtra("nota", 1);
        if (text.isEmpty()) { nm.cancel(note); return; }
        if (text.length() > 400) text = text.substring(0, 400);
        SharedPreferences p = prefs(c);
        JSONArray a;
        try { a = new JSONArray(p.getString("ditos", "[]")); } catch (JSONException e) { a = new JSONArray(); }
        p.edit().putString("ditos", a.put(new JSONArray().put(System.currentTimeMillis()).put(id.equals("manha") ? "cafe" : id).put(text)).toString()).commit();
        answered(c, id, i.getLongExtra("mostrou", 0));
        boolean now = Tela.js("self.takeSaid&&takeSaid()");
        // o Android só para de girar o "enviando" quando o aviso é trocado
        Notification.Builder b = android.os.Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, channel(c, true)).setTimeoutAfter(12000) : new Notification.Builder(c);
        nm.notify(note, b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(Look.face(c, "nt_festa")).setContentTitle("Anotado! 🍌").setAutoCancel(true)
            .setContentText("“" + text + "”" + (now ? "" : ". Faço a conta quando você abrir o app.")).setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000)).build());
    }
    static synchronized String said(Context c) { SharedPreferences p = prefs(c); String s = p.getString("ditos", "[]"); p.edit().remove("ditos").commit(); return s; }
    private static void reply(Notification.Builder b, Context c, String id, long at, int note) {
        RemoteInput in = new RemoteInput.Builder("dito").setLabel(id.startsWith("agua") ? "Quanto você bebeu?" : "O que você comeu ou bebeu?").build();
        PendingIntent p = PendingIntent.getBroadcast(c, 3000 + (id.hashCode() & 0xffff), new Intent(c, Alarms.class).setAction("dito").putExtra("id", id).putExtra("mostrou", at).putExtra("nota", note),
            (android.os.Build.VERSION.SDK_INT >= 31 ? 0x02000000 : 0) | PendingIntent.FLAG_UPDATE_CURRENT); // o Android precisa poder pôr o texto dentro
        b.addAction(new Notification.Action.Builder(null, "✍️ Responder", p).addRemoteInput(in).build());
    }

    /** passos: diz quanto falta agora; se a meta já foi, ou se não há contagem, fica quieto */
    private static void walk(Context c, JSONObject s) {
        int n = Body.on(c) ? Body.today(c) : 0, goal = prefs(c).getInt("passosMeta", 0), left = goal - n;
        if (n <= 0 || goal <= 0 || left <= 0) return;
        try { s.put("dia", Widget.today()).put("hoje", s.optString("txt", "Bora andar?") + " Faltam " + Body.pt(left) + " passos, uns " + Math.max(5, Math.round(left / 100f / 5) * 5) + " min."); } catch (JSONException e) { return; }
        show(c, vary(s));
    }

    /** a frase muda a cada dia, mesmo sem abrir o app */
    static JSONObject vary(JSONObject s) {
        JSONArray v = s.optJSONArray("var");
        if (v == null || v.length() == 0) return s;
        try {
            java.text.SimpleDateFormat f = new java.text.SimpleDateFormat("yyyy-MM-dd", Locale.US);
            long days = Math.round((f.parse(Widget.today()).getTime() - f.parse(s.optString("vd", Widget.today())).getTime()) / 864e5);
            String was = s.optString("txt"), now = v.optString((int) (Math.max(0, days) % v.length()), was);
            s.put("txt", now).put("hoje", s.optString("hoje", now).replace(was, now));
        } catch (Exception e) { /* fica com a frase do dia */ }
        return s;
    }

    // ---------- o que a pessoa fez com cada aviso: a página usa para acertar o horário ----------
    static synchronized String log(Context c) { return prefs(c).getString("avisos", "[]"); }
    private static synchronized void showed(Context c, String id, long at) {
        try {
            JSONArray old = new JSONArray(log(c)), a = new JSONArray();
            for (int i = Math.max(0, old.length() - 59); i < old.length(); i++) a.put(old.get(i));
            prefs(c).edit().putString("avisos", a.put(new JSONArray().put(id).put(at).put(0)).toString()).apply();
        } catch (JSONException e) { prefs(c).edit().remove("avisos").apply(); }
    }
    static synchronized void answered(Context c, String id, long at) {
        try {
            JSONArray a = new JSONArray(log(c));
            for (int i = a.length() - 1; i >= 0; i--) {
                JSONArray q = a.getJSONArray(i);
                if (q.optLong(1) == at && q.optString(0).equals(id) && q.optLong(2) == 0) { q.put(2, System.currentTimeMillis()); prefs(c).edit().putString("avisos", a.toString()).apply(); return; }
            }
        } catch (JSONException e) { /* sem registro */ }
    }

    /** canal com o som do Zeca; o calmo não faz barulho. Quem tinha desligado os avisos antigos continua com eles desligados. */
    static String channel(Context c, boolean calm) {
        String id = calm ? "zeca_calmo" : "zeca_oi";
        if (android.os.Build.VERSION.SDK_INT < 26) return id;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm.getNotificationChannel(id) != null) return id;
        NotificationChannel old = nm.getNotificationChannel("lembretes");
        int level = calm ? NotificationManager.IMPORTANCE_LOW : NotificationManager.IMPORTANCE_DEFAULT;
        NotificationChannel n = new NotificationChannel(id, calm ? "Avisos calmos do Zeca" : "Avisos do Zeca", old == null ? level : Math.min(level, old.getImportance()));
        if (!calm) n.setSound(android.net.Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.oi), new android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_NOTIFICATION).build());
        nm.createNotificationChannel(n);
        if (nm.getNotificationChannel("zeca_oi") != null && nm.getNotificationChannel("zeca_calmo") != null) nm.deleteNotificationChannel("lembretes");
        return id;
    }

    /** levantar: se o contador de passos mostrar que a pessoa já andou, não avisa */
    private void pause(final Context c, final JSONObject s) {
        final android.hardware.SensorManager sm = (android.hardware.SensorManager) c.getSystemService(Context.SENSOR_SERVICE);
        android.hardware.Sensor step = sm.getDefaultSensor(19);
        if (step == null || (android.os.Build.VERSION.SDK_INT >= 29 && c.checkSelfPermission("android.permission.ACTIVITY_RECOGNITION") != android.content.pm.PackageManager.PERMISSION_GRANTED)) { show(c, vary(s)); return; }
        final PendingResult wait = goAsync();
        final android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        final boolean[] ended = {false};
        final android.hardware.SensorEventListener[] ear = new android.hardware.SensorEventListener[1];
        final Runnable end = new Runnable() { public void run() {
            if (ended[0]) return;
            ended[0] = true;
            sm.unregisterListener(ear[0]);
            show(c, vary(s)); // sem leitura (o Android pode negar em segundo plano): avisa mesmo assim
            wait.finish();
        }};
        ear[0] = new android.hardware.SensorEventListener() {
            public void onSensorChanged(android.hardware.SensorEvent e) {
                if (ended[0]) return;
                SharedPreferences p = prefs(c);
                int now = (int) e.values[0], was = p.getInt("pauseSteps", -1);
                long at = p.getLong("pauseAt", 0), t = System.currentTimeMillis();
                p.edit().putInt("pauseSteps", now).putLong("pauseAt", t).apply();
                if (was >= 0 && now - was >= 250 && t - at < 100 * 60000L) {
                    ended[0] = true;
                    h.removeCallbacks(end);
                    sm.unregisterListener(this);
                    wait.finish();
                } else { h.removeCallbacks(end); end.run(); }
            }
            public void onAccuracyChanged(android.hardware.Sensor x, int a) {}
        };
        sm.registerListener(ear[0], step, android.hardware.SensorManager.SENSOR_DELAY_NORMAL);
        h.postDelayed(end, 4000);
    }

    private static String face(String id) {
        return id.startsWith("agua") ? "nt_agua" : id.equals("cafe") ? "nt_cafe" : id.equals("almoco") || id.equals("lanche") || id.equals("janta") ? "nt_fome" : id.startsWith("treino") ? "nt_treino"
            : id.equals("dormir") ? "nt_dormir" : id.equals("pausa") || id.equals("andar") ? "nt_passos" : id.equals("resumo") ? "nt_resumo" : id.equals("manha") ? "nt_cafe" : "nt_remedio";
    }

    private static void show(Context c, JSONObject s) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        String id = s.optString("id");
        boolean always = s.optBoolean("sempre");
        String text = words(s); // o que falta só vale no dia em que foi calculado
        int note = always ? 1000 + (id.hashCode() & 0xffff) : 1;
        Notification.Builder b;
        boolean calm = id.equals("dormir") || id.equals("resumo") || id.equals("manha");
        long at = System.currentTimeMillis();
        if (android.os.Build.VERSION.SDK_INT >= 26) b = new Notification.Builder(c, channel(c, calm)); else b = new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(Look.face(c, face(id)))
            .setContentTitle(s.optString("tit", "Zeca")).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 400 + (id.hashCode() & 0xffff), new Intent(c, Tela.class).putExtra("aviso", id).putExtra("mostrou", at), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT));
        if (always && !id.equals("pausa") && !id.equals("dormir") && !id.equals("resumo") && !id.equals("andar")) b.addAction(new Notification.Action.Builder(null, s.optBoolean("exato") ? "✅ Feito" : "✅ Tomei", PendingIntent.getBroadcast(c, note,
            new Intent(c, Alarms.class).setAction("tomei").putExtra("id", id).putExtra("mostrou", at).putExtra("nota", note), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT)).build());
        if (id.matches("cafe|almoco|lanche|janta|agua\\d*") || s.optBoolean("pergunta")) reply(b, c, id, at, note);
        if (id.startsWith("agua") || s.optBoolean("comAgua")) b.addAction(new Notification.Action.Builder(null, "💧 Bebi 250 ml", PendingIntent.getBroadcast(c, 2000 + (id.hashCode() & 0xffff),
            new Intent(c, Alarms.class).setAction("bebi").putExtra("id", id).putExtra("mostrou", at).putExtra("nota", note), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT)).build());
        showed(c, id, at);
        nm.notify(note, b.build());
        remember(c, note, id, s.optJSONArray("com"));
    }
}
