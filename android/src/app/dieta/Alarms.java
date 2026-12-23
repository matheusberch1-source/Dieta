package app.dieta;
import android.app.*;
import android.content.*;
import java.util.Calendar;

/** Lembretes: água a cada 2 h e as quatro refeições. */
public class Alarms extends BroadcastReceiver {
    static final int[][] TIMES = {{8,0},{10,0},{12,0},{14,0},{16,0},{18,0},{20,0},{22,0}};

    static boolean on(Context c) { return c.getSharedPreferences("app", 0).getBoolean("reminders", false); }

    static void set(Context c, boolean on) {
        c.getSharedPreferences("app", 0).edit().putBoolean("reminders", on).apply();
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        for (int[] t : TIMES) {
            PendingIntent p = PendingIntent.getBroadcast(c, t[0], new Intent(c, Alarms.class).putExtra("h", t[0]), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
            am.cancel(p);
            if (!on) continue;
            Calendar when = Calendar.getInstance();
            when.set(Calendar.HOUR_OF_DAY, t[0]);
            when.set(Calendar.MINUTE, t[1]);
            when.set(Calendar.SECOND, 0);
            if (when.getTimeInMillis() <= System.currentTimeMillis()) when.add(Calendar.DATE, 1);
            am.setInexactRepeating(AlarmManager.RTC_WAKEUP, when.getTimeInMillis(), AlarmManager.INTERVAL_DAY, p);
        }
    }

    public void onReceive(Context c, Intent i) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())) { if (on(c)) set(c, true); Creatina.resume(c); return; }
        int h = i.getIntExtra("h", -1);
        if (h < 0) return;
        String text = h == 8 ? "Registre o café da manhã" : h == 12 ? "Registre o almoço" : h == 16 ? "Registre o lanche" : h == 20 ? "Registre o jantar" : "Hora de beber água 💧";
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        Notification.Builder b = new Notification.Builder(c)
            .setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(android.graphics.BitmapFactory.decodeResource(c.getResources(), Widget.icon(c))).setContentTitle("Dieta").setContentText(text).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Main.class), 0x04000000));
        if (android.os.Build.VERSION.SDK_INT >= 26) try {
            // o android.jar usado na compilação é anterior aos canais de notificação
            Class<?> ch = Class.forName("android.app.NotificationChannel");
            Object channel = ch.getConstructor(String.class, CharSequence.class, int.class).newInstance("lembretes", "Lembretes", 3);
            NotificationManager.class.getMethod("createNotificationChannel", ch).invoke(nm, channel);
            Notification.Builder.class.getMethod("setChannelId", String.class).invoke(b, "lembretes");
        } catch (Exception e) { return; }
        nm.notify(1, b.build());
    }
}
