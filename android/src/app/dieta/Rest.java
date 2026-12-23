package app.dieta;
import android.app.*;
import android.content.*;
import android.os.Build;

/** Descanso entre séries: contagem na notificação e aviso no fim, mesmo com a tela apagada. */
public class Rest extends BroadcastReceiver {
    private static PendingIntent end(Context c) {
        return PendingIntent.getBroadcast(c, 70, new Intent(c, Rest.class), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static Notification.Builder build(Context c, String id, String name, int level) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(id, name, level);
            if (level >= 4) { ch.enableVibration(true); ch.setVibrationPattern(new long[]{0, 400, 150, 400}); }
            nm.createNotificationChannel(ch);
            b = new Notification.Builder(c, id);
        } else {
            b = new Notification.Builder(c);
            if (level >= 4) b.setDefaults(Notification.DEFAULT_ALL).setPriority(Notification.PRIORITY_HIGH);
        }
        return b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
    }

    /** quanto falta do descanso, em segundos */
    static int left() { return (int) Math.max(0, (endAt - System.currentTimeMillis()) / 1000); }
    private static long endAt;
    static void start(Context c, int seconds) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        am.cancel(end(c));
        nm.cancel(7);
        endAt = seconds <= 0 ? 0 : System.currentTimeMillis() + seconds * 1000L;
        if (seconds <= 0) return;
        long at = System.currentTimeMillis() + seconds * 1000L;
        if (Zeca.training) Zeca.rest(c, seconds);
        else nm.notify(7, build(c, "descanso", "Contagem do descanso", 2).setContentTitle("Descansando").setOngoing(true)
            .setWhen(at).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true).build());
        try { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, end(c)); }
        catch (SecurityException e) { am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, end(c)); }
    }

    public void onReceive(Context c, Intent i) {
        if ("serie".equals(i.getAction())) { // série marcada pela notificação: a página registra agora ou quando abrir
            android.content.SharedPreferences p = c.getSharedPreferences("app", 0);
            int e = Math.max(0, Math.min(3, i.getIntExtra("foi", 0)));
            p.edit().putInt("series", p.getInt("series", 0) + 1).putString("seriesE", p.getString("seriesE", "") + e).putLong("seriesAt", System.currentTimeMillis()).commit();
            int pause = Zeca.pause;
            Calma.mark(c, "treinoAt", true);
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(7);
            Zeca.done(); // já mostra a próxima, mesmo se a página estiver dormindo
            if (!Tela.js("self.takeSets&&takeSets()")) start(c, pause);
            return;
        }
        if ("mais".equals(i.getAction())) {
            long left = (endAt - System.currentTimeMillis()) / 1000;
            if (left > 0) { start(c, (int) left + 30); Tela.js("self.maisDescanso&&maisDescanso(30)"); }
            return;
        }
        if ("pula".equals(i.getAction())) { start(c, 0); Zeca.work(c); Tela.js("self.skipRest&&skipRest()"); return; }
        Zeca.work(c);
        Notification.Builder b = build(c, "descanso_fim", "Fim do descanso", 4).setContentTitle("Descanso acabou 💪").setContentText(Zeca.sets() ? Zeca.now(false) + " · " + Zeca.now(true) : "Próxima série!").setAutoCancel(true);
        if (Zeca.sets()) Zeca.answers(c, b); // no relógio, dá para marcar a série daqui
        if (Build.VERSION.SDK_INT >= 26) b.setTimeoutAfter(Zeca.sets() ? 180000 : 60000);
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(7, b.build());
    }
}
