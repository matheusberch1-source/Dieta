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
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction())) { schedule(c); Creatina.resume(c); Wake.resume(c); Body.resume(c); return; }
        Body.resume(c); // se o sistema tiver fechado o contador, volta aqui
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
        if (id.equals("pausa")) { pause(c, s); return; }
        show(c, s);
    }

    /** levantar: se o contador de passos mostrar que a pessoa já andou, não avisa */
    private void pause(final Context c, final JSONObject s) {
        final android.hardware.SensorManager sm = (android.hardware.SensorManager) c.getSystemService(Context.SENSOR_SERVICE);
        android.hardware.Sensor step = sm.getDefaultSensor(19);
        if (step == null || (android.os.Build.VERSION.SDK_INT >= 29 && c.checkSelfPermission("android.permission.ACTIVITY_RECOGNITION") != android.content.pm.PackageManager.PERMISSION_GRANTED)) { show(c, s); return; }
        final PendingResult wait = goAsync();
        final android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        final boolean[] ended = {false};
        final android.hardware.SensorEventListener[] ear = new android.hardware.SensorEventListener[1];
        final Runnable end = new Runnable() { public void run() {
            if (ended[0]) return;
            ended[0] = true;
            sm.unregisterListener(ear[0]);
            show(c, s); // sem leitura (o Android pode negar em segundo plano): avisa mesmo assim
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
            : id.equals("dormir") ? "nt_dormir" : id.equals("pausa") ? "nt_passos" : id.equals("resumo") ? "nt_festa" : "nt_remedio";
    }

    private static void show(Context c, JSONObject s) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        String id = s.optString("id");
        boolean always = s.optBoolean("sempre");
        String text = Widget.today().equals(s.optString("dia")) ? s.optString("hoje", s.optString("txt")) : s.optString("txt"); // o que falta só vale no dia em que foi calculado
        int note = always ? 1000 + (id.hashCode() & 0xffff) : 1;
        Notification.Builder b;
        if (android.os.Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("lembretes", "Lembretes", NotificationManager.IMPORTANCE_DEFAULT));
            b = new Notification.Builder(c, "lembretes");
        } else b = new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(Look.face(c, face(id)))
            .setContentTitle("Zeca").setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        if (always && !id.equals("pausa") && !id.equals("dormir") && !id.equals("resumo")) b.addAction(new Notification.Action.Builder(null, "✅ Tomei", PendingIntent.getBroadcast(c, note,
            new Intent(c, Alarms.class).setAction("tomei").putExtra("id", id).putExtra("nota", note), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT)).build());
        nm.notify(note, b.build());
    }
}
