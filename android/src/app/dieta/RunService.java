package app.dieta;
import android.app.*;
import android.content.*;
import android.location.*;
import android.os.*;
import java.util.Locale;
import org.json.*;

/** Grava a corrida pelo GPS, mesmo com a tela apagada. */
public class RunService extends Service implements LocationListener {
    private static boolean on, paused;
    private static long activeMs, since, kmStart;
    private static double meters;
    private static int accuracy = -1;
    private static long movedAt;
    private static final long STILL = 8000; // parado há 8 s: o tempo não conta
    private static Location last;
    private static JSONArray points = new JSONArray(), splits = new JSONArray();
    private PowerManager.WakeLock lock;

    private static synchronized long elapsed() { if (!on || paused) return activeMs;
        long now = SystemClock.elapsedRealtime(), end = movedAt > 0 && now - movedAt > STILL ? movedAt + STILL : now;
        return activeMs + Math.max(0, end - since);
    }

    private static boolean auto() { return on && !paused && movedAt > 0 && SystemClock.elapsedRealtime() - movedAt > STILL; }

    static synchronized String state() {
        try {
            return new JSONObject().put("on", on).put("paused", paused).put("auto", auto()).put("ms", elapsed()).put("m", meters)
                .put("acc", accuracy).put("points", points).put("splits", splits).toString();
        } catch (JSONException e) { return "null"; }
    }

    static synchronized void pause(boolean p) {
        if (!on || p == paused) return;
        if (p) activeMs = elapsed(); else since = SystemClock.elapsedRealtime();
        paused = p;
        movedAt = 0;
        last = null; // não conta o deslocamento feito durante a pausa
    }

    public IBinder onBind(Intent i) { return null; }

    public int onStartCommand(Intent i, int flags, int id) {
        if (on) return START_NOT_STICKY;
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel("corrida", "Corrida", NotificationManager.IMPORTANCE_LOW));
            b = new Notification.Builder(this, "corrida");
        } else b = new Notification.Builder(this);
        Notification n = b.setSmallIcon(R.drawable.icon).setContentTitle("Corrida em andamento").setContentText("Toque para ver").setOngoing(true)
            .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, Main.class), 0x04000000)).build();
        try {
            startForeground(2, n);
            ((LocationManager) getSystemService(LOCATION_SERVICE)).requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000, 0, this);
        } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
        lock = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "dieta:corrida");
        lock.acquire(6 * 60 * 60 * 1000L);
        synchronized (RunService.class) {
            on = true; paused = false; activeMs = 0; kmStart = 0; meters = 0; accuracy = -1; last = null; movedAt = 0;
            since = SystemClock.elapsedRealtime();
            points = new JSONArray(); splits = new JSONArray();
        }
        return START_NOT_STICKY;
    }

    public void onLocationChanged(Location l) {
        synchronized (RunService.class) {
            accuracy = Math.round(l.getAccuracy());
            if (paused || l.getAccuracy() > 25) return;
            if (last != null) {
                float d = last.distanceTo(l);
                double seconds = (l.getElapsedRealtimeNanos() - last.getElapsedRealtimeNanos()) / 1e9;
                if (d < 4) return;                                  // tremida do GPS parado
                if (seconds > 0 && d / seconds > 12) return;        // salto impossível correndo
                if (auto()) { // voltou a se mexer: fecha o trecho parado sem contar
                    activeMs = elapsed();
                    since = SystemClock.elapsedRealtime();
                }
                movedAt = SystemClock.elapsedRealtime();
                meters += d;
                if ((int) (meters / 1000) > splits.length()) { splits.put(elapsed() - kmStart); kmStart = elapsed(); }
            }
            last = l;
            try { points.put(new JSONArray().put(Double.parseDouble(String.format(Locale.US, "%.5f", l.getLatitude()))).put(Double.parseDouble(String.format(Locale.US, "%.5f", l.getLongitude())))); }
            catch (JSONException e) { /* ponto ignorado */ }
        }
    }

    public void onStatusChanged(String p, int s, Bundle e) {}
    public void onProviderEnabled(String p) {}
    public void onProviderDisabled(String p) {}

    public void onDestroy() {
        ((LocationManager) getSystemService(LOCATION_SERVICE)).removeUpdates(this);
        if (lock != null && lock.isHeld()) lock.release();
        synchronized (RunService.class) { on = false; }
    }
}
