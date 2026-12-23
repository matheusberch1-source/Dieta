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
    static int pause; // descanso, quando a página não estiver aberta para mandar
    static boolean training;
    private static int left, total;
    private static JSONArray queue; // séries que faltam: [exercício, série e carga, descanso]
    private static int at;

    private static String of(int i, int f) { JSONArray q = queue == null ? null : queue.optJSONArray(i); return q == null ? "" : q.optString(f); }
    /** série marcada fora do app: anda na fila */
    static void done() {
        left = Math.max(0, left - 1);
        if (queue == null) return;
        at++;
        JSONArray q = queue.optJSONArray(at);
        if (q == null) { title = "Tudo feito! 💪"; text = "Abra o app para finalizar"; return; }
        title = q.optString(0); text = q.optString(1); pause = q.optInt(2, pause);
    }
    private static PendingIntent tap(Context c, int code, String action, int foi) { return PendingIntent.getBroadcast(c, code, new Intent(c, Rest.class).setAction(action).putExtra("foi", foi), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT); }
    private static void act(Notification.Builder b, String label, PendingIntent p) { b.addAction(new Notification.Action.Builder(null, label, p).build()); }

    /** base em tempo do relógio interno; contagem regressiva quando down */
    static Notification build(Context c, String title, String text, long base, boolean down, boolean run) { return build(c, title, text, base, down, run, false); }
    static Notification build(Context c, String title, String text, long base, boolean down, boolean run, boolean set) {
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
            .setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        // com imagens próprias, uma cópia só: o Android usa a mesma nas duas alturas e o aviso fica leve
        if (set && queue != null) answers(c, b);
        else if (set) act(b, "✅ Série feita", tap(c, 71, "serie", 0));
        if (down) { act(b, "Pular descanso", tap(c, 72, "pula", 0)); act(b, "+30 s", tap(c, 76, "mais", 0)); }
        if (training && queue != null) b.setCustomBigContentView(big(c, title, text, base, down, run));
        else if (!mine) b.setCustomBigContentView(v);
        return b.build();
    }

    /** aberto, ou na tela travada: exercício, carga, quanto já foi e o que vem depois. Uma imagem parada só, para ficar leve. */
    private static RemoteViews big(Context c, String title, String text, long base, boolean down, boolean run) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.zeca_grande);
        android.graphics.Bitmap pet = Look.get(c, "nt_treino");
        if (pet != null) v.setImageViewBitmap(R.id.gzPet, pet);
        v.setTextViewText(R.id.gzTitle, title);
        v.setTextViewText(R.id.gzText, text);
        v.setChronometerCountDown(R.id.gzClock, down);
        v.setChronometer(R.id.gzClock, base, null, run);
        v.setProgressBar(R.id.gzBar, Math.max(1, total), Math.max(0, total - left), false);
        String next = of(at + 1, 0);
        v.setTextViewText(R.id.gzNext, (total - left) + " de " + total + " séries" + (down || next.isEmpty() ? "" : " · depois: " + (next.equals(of(at, 0)) ? "" : next + ", ") + of(at + 1, 1).replace("Série", "série")));
        return v;
    }

    private static NotificationManager nm(Context c) { return (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE); }

    /** série atual; vazio encerra */
    static void workout(Context c, String json) {
        try {
            JSONObject o = new JSONObject(json);
            title = o.optString("t"); text = o.optString("x"); start = o.optLong("s", System.currentTimeMillis());
            Calma.mark(c, "treinoAt", true);
            training = true; pause = o.optInt("r"); left = o.optInt("n", 1); queue = o.optJSONArray("l"); at = 0; total = Math.max(left, o.optInt("q", left));
            int wait = Rest.left(); // descansando: a contagem continua na frente
            if (wait > 0 && left > 0) rest(c, wait); else work(c);
            Widget.refresh(c);
        } catch (JSONException e) { training = false; Calma.mark(c, "treinoAt", false); nm(c).cancel(WORKOUT); Widget.refresh(c); }
    }

    /** exercício e série de agora */
    static String now(boolean set) { return set ? text : title; }
    static boolean sets() { return training && queue != null && left > 0; }
    /** os mesmos botões no aviso de fim do descanso, que é o que chega no relógio */
    static void answers(Context c, Notification.Builder b) { act(b, "✅ Feita", tap(c, 73, "serie", 2)); act(b, "😌 Fácil", tap(c, 74, "serie", 1)); act(b, "🥵 Difícil", tap(c, 75, "serie", 3)); }

    static void work(Context c) {
        if (training) nm(c).notify(WORKOUT, build(c, title, text, SystemClock.elapsedRealtime() - (System.currentTimeMillis() - start), false, true, left > 0));
    }

    static void rest(Context c, int seconds) {
        nm(c).notify(WORKOUT, build(c, queue == null ? "Descansando" : "Descanso · depois " + title, queue == null ? "Depois: " + title + " · " + text : text, SystemClock.elapsedRealtime() + seconds * 1000L, true, true, false));
    }
}
