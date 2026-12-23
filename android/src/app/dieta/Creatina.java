package app.dieta;
import android.app.*;
import android.content.*;
import android.media.*;
import android.net.Uri;
import android.os.Build;
import java.util.Calendar;

/** Creatina diária: toca como ligação e repete a cada 10 min até tocar em "Já tomei". */
public class Creatina extends BroadcastReceiver {
    static final long REPEAT = 10 * 60 * 1000L;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }
    static boolean on(Context c) { return prefs(c).getBoolean("creOn", false); }
    static boolean taken(Context c) { return Widget.today().equals(prefs(c).getString("creTaken", "")); }

    static String state(Context c) {
        SharedPreferences p = prefs(c);
        return "{\"on\":" + on(c) + ",\"h\":" + p.getInt("creH", 9) + ",\"m\":" + p.getInt("creM", 0) + ",\"taken\":" + taken(c) + "}";
    }

    private static PendingIntent alarm(Context c) {
        return PendingIntent.getBroadcast(c, 100, new Intent(c, Creatina.class).setAction("ring"), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static void at(Context c, long when) {
        prefs(c).edit().putLong("creNext", when).apply();
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent open = PendingIntent.getActivity(c, 101, new Intent(c, Tela.class), 0x04000000);
        try { am.setAlarmClock(new AlarmManager.AlarmClockInfo(when, open), alarm(c)); }
        catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, alarm(c)); }
    }

    private static long dayTime(Context c, int addDays) {
        Calendar t = Calendar.getInstance();
        t.add(Calendar.DATE, addDays);
        t.set(Calendar.HOUR_OF_DAY, prefs(c).getInt("creH", 9));
        t.set(Calendar.MINUTE, prefs(c).getInt("creM", 0));
        t.set(Calendar.SECOND, 0);
        return t.getTimeInMillis();
    }

    /** próximo toque depois de ligar, confirmar ou mudar o horário */
    static void schedule(Context c) {
        ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).cancel(alarm(c));
        if (!on(c)) return;
        long today = dayTime(c, 0), now = System.currentTimeMillis();
        at(c, taken(c) ? dayTime(c, 1) : today > now ? today : now + REPEAT);
    }

    /** depois de reiniciar ou abrir o app: repõe o alarme sem adiar o que já estava marcado */
    static void resume(Context c) {
        if (!on(c)) return;
        long next = prefs(c).getLong("creNext", 0);
        if (next > System.currentTimeMillis()) at(c, next); else schedule(c);
    }

    static void set(Context c, boolean on, int h, int m) {
        prefs(c).edit().putBoolean("creOn", on).putInt("creH", h).putInt("creM", m).apply();
        if (!on) cancelNotification(c);
        schedule(c);
    }

    static void took(Context c, boolean yes) {
        prefs(c).edit().putString("creTaken", yes ? Widget.today() : "").apply();
        if (yes) cancelNotification(c);
        schedule(c);
        Widget.refresh(c);
    }

    static void test(Context c) { at(c, System.currentTimeMillis() + 10000); prefs(c).edit().putBoolean("creTest", true).apply(); }

    static void cancelNotification(Context c) { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(3); }

    public void onReceive(Context c, Intent i) {
        if ("took".equals(i.getAction())) { took(c, true); return; }
        boolean test = prefs(c).getBoolean("creTest", false);
        prefs(c).edit().putBoolean("creTest", false).apply();
        if (!test && !on(c)) return;
        if (!test && taken(c)) { schedule(c); return; }
        if (!test && Calma.moving(c)) { at(c, System.currentTimeMillis() + REPEAT); return; } // treinando ou correndo: espera
        ring(c);
        if (on(c) && !taken(c)) at(c, System.currentTimeMillis() + REPEAT); else schedule(c);
    }

    private void ring(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Uri sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
        AudioAttributes alarmAudio = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build();
        long[] pattern = {0, 1000, 800};
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("creatina", "Creatina", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(sound, alarmAudio);
            ch.enableVibration(true);
            ch.setVibrationPattern(pattern);
            nm.createNotificationChannel(ch);
            b = new Notification.Builder(c, "creatina").setTimeoutAfter(60000);
        } else b = new Notification.Builder(c).setSound(sound, alarmAudio).setVibrate(pattern).setPriority(Notification.PRIORITY_MAX);
        PendingIntent screen = PendingIntent.getActivity(c, 102, new Intent(c, Ring.class), 0x04000000);
        PendingIntent done = PendingIntent.getBroadcast(c, 103, new Intent(c, Creatina.class).setAction("took"), 0x04000000);
        b.setLargeIcon(Look.face(c, "nt_remedio")).setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setContentTitle("💊 Tomar creatina").setContentText("Toque em Já tomei para parar")
            .setCategory(Notification.CATEGORY_ALARM).setOngoing(true).setContentIntent(screen).setFullScreenIntent(screen, true)
            .addAction(new Notification.Action.Builder(null, "✅ JÁ TOMEI", done).build());
        Notification n = b.build();
        n.flags |= Notification.FLAG_INSISTENT; // o toque se repete como numa ligação
        nm.notify(3, n);
    }
}
