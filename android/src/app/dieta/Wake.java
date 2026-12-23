package app.dieta;
import android.app.*;
import android.content.*;
import android.media.*;
import android.os.Build;
import java.text.SimpleDateFormat;
import java.util.*;

/** Despertador: tela cheia com o Zeca. Sem resposta, chama de novo a cada 5 min, até 6 vezes. */
public class Wake extends BroadcastReceiver {
    static final long SNOOZE = 5 * 60 * 1000L;
    static final int NOTE = 12, TRIES = 6;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }
    /** o despertador só para depois de 20 passos */
    static boolean mission(Context c) { return prefs(c).getBoolean("wkMissao", false); }
    static boolean on(Context c) { return prefs(c).getBoolean("wkOn", false); }

    static String state(Context c) {
        SharedPreferences p = prefs(c);
        long next = p.getLong("wkNext", 0);
        String when = on(c) && next > System.currentTimeMillis() ? new SimpleDateFormat("EEEE, HH:mm", new Locale("pt", "BR")).format(new Date(next)) : "";
        return "{\"on\":" + on(c) + ",\"h\":" + p.getInt("wkH", 6) + ",\"m\":" + p.getInt("wkM", 30) + ",\"w\":" + p.getInt("wkW", 62) + ",\"leve\":" + p.getBoolean("wkLeve", false) + ",\"missao\":" + mission(c) + ",\"next\":\"" + when + "\"}";
    }

    private static PendingIntent alarm(Context c) {
        return PendingIntent.getBroadcast(c, 110, new Intent(c, Wake.class).setAction("toca"), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static void at(Context c, long when) {
        prefs(c).edit().putLong("wkNext", when).apply();
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent open = PendingIntent.getActivity(c, 111, new Intent(c, Tela.class), 0x04000000);
        try { am.setAlarmClock(new AlarmManager.AlarmClockInfo(when, open), alarm(c)); }
        catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, alarm(c)); }
    }

    /** hora leve: meia hora antes, começa a escutar se a pessoa já se mexe */
    private static PendingIntent dawn(Context c) { return PendingIntent.getBroadcast(c, 115, new Intent(c, Wake.class).setAction("leve"), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT); }
    static final long LIGHT = 30 * 60 * 1000L;
    static void light(Context c, boolean yes) { prefs(c).edit().putBoolean("wkLeve", yes).apply(); if (on(c)) schedule(c); }
    private static void before(Context c, long when) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        am.cancel(dawn(c));
        if (!prefs(c).getBoolean("wkLeve", false)) return;
        long at = Math.max(System.currentTimeMillis() + 1000, when - LIGHT);
        try { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, dawn(c)); } catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, dawn(c)); }
    }
    /** já está em sono leve: toca agora em vez de esperar o horário */
    static void early(Context c) { if (on(c) && prefs(c).getInt("wkTry", 0) == 0 && prefs(c).getLong("wkNext", 0) > System.currentTimeMillis()) at(c, System.currentTimeMillis() + 500); }

    /** próximo dia marcado (bit 0 = domingo), sempre no futuro */
    static long next(long now, int h, int m, int days) {
        Calendar t = Calendar.getInstance();
        t.setTimeInMillis(now);
        t.set(Calendar.HOUR_OF_DAY, h);
        t.set(Calendar.MINUTE, m);
        t.set(Calendar.SECOND, 0);
        t.set(Calendar.MILLISECOND, 0);
        for (int i = 0; i < 8; i++) {
            if (t.getTimeInMillis() > now && (days >> (t.get(Calendar.DAY_OF_WEEK) - 1) & 1) == 1) return t.getTimeInMillis();
            t.add(Calendar.DATE, 1);
        }
        return 0;
    }

    static void schedule(Context c) {
        ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).cancel(alarm(c));
        SharedPreferences p = prefs(c);
        p.edit().putLong("wkNext", 0).putInt("wkTry", 0).apply();
        if (!on(c)) return;
        long n = next(System.currentTimeMillis(), p.getInt("wkH", 6), p.getInt("wkM", 30), p.getInt("wkW", 62));
        if (n > 0) { at(c, n); before(c, n); }
    }

    /** depois de reiniciar o celular: repõe a soneca pendente ou o próximo dia */
    static void resume(Context c) {
        long n = prefs(c).getLong("wkNext", 0);
        if (n > System.currentTimeMillis()) { at(c, n); if (prefs(c).getInt("wkTry", 0) == 0) before(c, n); } else if (on(c)) schedule(c);
    }

    static void set(Context c, boolean on, int h, int m, int days, String says) {
        prefs(c).edit().putBoolean("wkOn", on).putInt("wkH", Math.max(0, Math.min(23, h))).putInt("wkM", Math.max(0, Math.min(59, m))).putInt("wkW", days & 127).putString("wkSay", says).apply();
        schedule(c);
    }

    static void silence(Context c) { ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(NOTE); }
    static void up(Context c) { silence(c); schedule(c); }
    static void snooze(Context c) { silence(c); prefs(c).edit().putInt("wkTry", 0).apply(); at(c, System.currentTimeMillis() + SNOOZE); }
    static void test(Context c) { prefs(c).edit().putInt("wkTry", 0).apply(); at(c, System.currentTimeMillis() + 10000); }

    public void onReceive(Context c, Intent i) {
        if ("acordei".equals(i.getAction())) { up(c); return; }
        if ("leve".equals(i.getAction())) { Body.resume(c); Body.listen(prefs(c).getLong("wkNext", 0)); return; }
        if ("soneca".equals(i.getAction())) { snooze(c); return; }
        int n = prefs(c).getInt("wkTry", 0) + 1;
        if (n >= TRIES) schedule(c); // última chamada: o próximo toque é o do próximo dia
        else { at(c, System.currentTimeMillis() + SNOOZE); prefs(c).edit().putInt("wkTry", n).apply(); }
        ring(c);
    }

    private void ring(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        android.net.Uri sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
        if (sound == null) sound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
        AudioAttributes audio = new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build();
        long[] pattern = {0, 800, 600};
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("despertador", "Despertador do Zeca", NotificationManager.IMPORTANCE_HIGH);
            ch.setSound(sound, audio);
            ch.enableVibration(true);
            ch.setVibrationPattern(pattern);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            nm.createNotificationChannel(ch);
            b = new Notification.Builder(c, "despertador").setTimeoutAfter(120000);
        } else b = new Notification.Builder(c).setSound(sound, audio).setVibrate(pattern).setPriority(Notification.PRIORITY_MAX);
        PendingIntent screen = PendingIntent.getActivity(c, 112, new Intent(c, WakeUp.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), 0x04000000);
        PendingIntent up = PendingIntent.getBroadcast(c, 113, new Intent(c, Wake.class).setAction("acordei"), 0x04000000);
        PendingIntent later = PendingIntent.getBroadcast(c, 114, new Intent(c, Wake.class).setAction("soneca"), 0x04000000);
        b.setLargeIcon(Look.face(c, "nt_cafe")).setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setContentTitle("⏰ Hora de acordar!").setContentText("Toque para ver quem está pulando")
            .setCategory(Notification.CATEGORY_ALARM).setVisibility(Notification.VISIBILITY_PUBLIC).setOngoing(true).setContentIntent(screen).setFullScreenIntent(screen, true)
            .addAction(new Notification.Action.Builder(null, "Soneca 5 min", later).build());
        b.addAction(new Notification.Action.Builder(null, mission(c) ? "🐾 Fazer a missão" : "☀️ Acordei", mission(c) ? screen : up).build());
        Notification n = b.build();
        n.flags |= Notification.FLAG_INSISTENT;
        nm.notify(NOTE, n);
    }
}
