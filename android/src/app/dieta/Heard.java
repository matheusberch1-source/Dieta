package app.dieta;
import android.content.*;

/** Recebe os avisos de banco do app ajudante "Zeca Avisos". Só quem tem a mesma assinatura consegue mandar. */
public class Heard extends BroadcastReceiver {
    public void onReceive(final Context c, final Intent i) {
        if (!"app.dieta.GASTO".equals(i.getAction())) return;
        final String app = i.getStringExtra("app"), title = i.getStringExtra("title"), text = i.getStringExtra("text");
        final long at = i.getLongExtra("at", System.currentTimeMillis());
        if (app == null || text == null) { c.getSharedPreferences("app", 0).edit().putBoolean("ajudante", i.getBooleanExtra("on", false)).apply(); return; }
        final PendingResult r = goAsync();
        new Thread(new Runnable() { public void run() { try { Money.hear(c.getApplicationContext(), app, title == null ? "" : title, text, at); } finally { r.finish(); } }}).start();
    }
}
