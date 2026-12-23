package app.dieta;
import android.app.*;
import android.content.*;
import android.os.*;
import android.widget.RemoteViews;
import org.json.*;

/** O Zeca animado na notificação e na tela bloqueada, durante o treino e a corrida. */
public class Zeca {
    private static final int WORKOUT = 8;
    private static String title = "", text = "";
    private static long start;
    static boolean training;

    /** base em tempo do relógio interno; contagem regressiva quando down */
    static Notification build(Context c, String title, String text, long base, boolean down, boolean run) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.zeca);
        boolean mine = Look.frames(c, v, "zeca_", new int[]{R.id.z0, R.id.z1, R.id.z2, R.id.z3, R.id.z4, R.id.z5, R.id.z6, R.id.z7, R.id.z8, R.id.z9});
        v.setTextViewText(R.id.zTitle, title);
        v.setTextViewText(R.id.zText, text);
        v.setChronometerCountDown(R.id.zClock, down);
        v.setChronometer(R.id.zClock, base, null, run);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("zeca", "Zeca ao vivo (treino e corrida)", NotificationManager.IMPORTANCE_LOW);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).createNotificationChannel(ch);
            b = new Notification.Builder(c, "zeca");
        } else b = new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setContentTitle(title).setContentText(text)
            .setOngoing(true).setOnlyAlertOnce(true).setVisibility(Notification.VISIBILITY_PUBLIC).setCategory(Notification.CATEGORY_PROGRESS)
            .setStyle(new Notification.DecoratedCustomViewStyle()).setCustomContentView(v)
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Main.class), 0x04000000));
        // com imagens próprias, uma cópia só: o Android usa a mesma nas duas alturas e o aviso fica leve
        if (!mine) b.setCustomBigContentView(v);
        return b.build();
    }

    private static NotificationManager nm(Context c) { return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); }

    /** série atual; vazio encerra */
    static void workout(Context c, String json) {
        try {
            JSONObject o = new JSONObject(json);
            title = o.optString("t"); text = o.optString("x"); start = o.optLong("s", System.currentTimeMillis());
            training = true;
            work(c);
        } catch (JSONException e) { training = false; nm(c).cancel(WORKOUT); }
    }

    static void work(Context c) {
        if (training) nm(c).notify(WORKOUT, build(c, title, text, SystemClock.elapsedRealtime() - (System.currentTimeMillis() - start), false, true));
    }

    static void rest(Context c, int seconds) {
        nm(c).notify(WORKOUT, build(c, "Descansando", "Depois: " + title + " · " + text, SystemClock.elapsedRealtime() + seconds * 1000L, true, true));
    }
}
