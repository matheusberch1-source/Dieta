package app.dieta;
import android.app.*;
import android.content.*;
import java.util.*;
import org.json.*;

/** Lembretes: refeições, água, treino e suplementos, nos horários que o app aprendeu. */
public class Alarms extends BroadcastReceiver {
    private static final String DEFAULT = "[{\"id\":\"cafe\",\"t\":480,\"txt\":\"Registre o café da manhã\"},{\"id\":\"almoco\",\"t\":720,\"txt\":\"Registre o almoço\"},{\"id\":\"lanche\",\"t\":960,\"txt\":\"Registre o lanche\"},{\"id\":\"janta\",\"t\":1200,\"txt\":\"Registre o jantar\"},{\"id\":\"agua\",\"t\":600,\"txt\":\"Hora de beber água 💧\"},{\"id\":\"agua\",\"t\":840,\"txt\":\"Hora de beber água 💧\"},{\"id\":\"agua\",\"t\":1080,\"txt\":\"Hora de beber água 💧\"}]";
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
            am.setInexactRepeating(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), AlarmManager.INTERVAL_DAY, p);
        }
    }

    static void done(Context c, String day, String ids) { prefs(c).edit().putString("doneDay", day).putString("doneIds", ids).apply(); }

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
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction())) { schedule(c); Creatina.resume(c); return; }
        if ("tomei".equals(i.getAction())) { took(c, i.getStringExtra("id")); nm.cancel(i.getIntExtra("nota", 0)); return; }
        JSONObject s = list(c).optJSONObject(i.getIntExtra("n", -1));
        if (s == null) return;
        String id = s.optString("id");
        boolean always = s.optBoolean("sempre");
        if (!on(c) && !always) return;
        JSONArray days = s.optJSONArray("w");
        if (days != null && !contains(days.toString(), String.valueOf(Calendar.getInstance().get(Calendar.DAY_OF_WEEK) - 1))) return;
        SharedPreferences p = prefs(c);
        if (Widget.today().equals(p.getString("doneDay", "")) && contains(p.getString("doneIds", "[]"), id)) return; // já registrado
        if (Widget.today().equals(p.getString("takenDay", "")) && contains(p.getString("taken", "[]"), id)) return;
        int note = always ? 1000 + (id.hashCode() & 0xffff) : 1;
        Notification.Builder b;
        if (android.os.Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("lembretes", "Lembretes", NotificationManager.IMPORTANCE_DEFAULT));
            b = new Notification.Builder(c, "lembretes");
        } else b = new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(android.graphics.BitmapFactory.decodeResource(c.getResources(), Widget.icon(c)))
            .setContentTitle("Cyberchomp").setContentText(s.optString("txt")).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Main.class), 0x04000000));
        if (always) b.addAction(new Notification.Action.Builder(null, "✅ Tomei", PendingIntent.getBroadcast(c, note,
            new Intent(c, Alarms.class).setAction("tomei").putExtra("id", id).putExtra("nota", note), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT)).build());
        nm.notify(note, b.build());
    }
}
