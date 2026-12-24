package app.dieta;
import android.app.*;
import android.content.*;
import android.location.*;
import android.os.*;
import java.util.Locale;
import org.json.*;

/** Grava a corrida pelo GPS, mesmo com a tela apagada. */
public class RunService extends Service implements LocationListener, android.hardware.SensorEventListener {
    private static boolean on, paused;
    private static Cadence cad; // null = o celular não conta passos ou falta a permissão
    private static long activeMs, since, kmStart;
    private static double meters;
    private static int accuracy = -1;
    private static long movedAt;
    private static final long STILL = 8000; // parado há 8 s: o tempo não conta
    private static Track track = new Track();
    private static JSONArray points = new JSONArray(), splits = new JSONArray();
    // subidas e descidas: pelo barômetro quando existe, senão pela altitude do GPS
    private static Climb climb = new Climb(6); private static double altitude = Double.NaN; private static boolean air;
    private PowerManager.WakeLock lock;
    // plano guiado: cada trecho tem segundos e o que falar
    private static JSONArray plan = new JSONArray(), nextPlan = new JSONArray();
    private static int phase = -1, ticks, warned = -1;
    // ida e volta por distância: avisa na metade e no fim
    private static double back, nextBack;
    private static int backSaid;
    static synchronized void back(double m) { nextBack = Math.max(0, m); }
    // ritmo leve: segundos por km; mais rápido que isso, a voz pede para segurar
    private static int easy, nextEasy;
    private static final Leve calm = new Leve();
    static synchronized void easy(int s) { nextEasy = Math.max(0, s); }
    /** o que a pessoa quer ouvir a cada km */
    static String saying(android.content.Context c) { return c.getSharedPreferences("app", 0).getString("runSay", "distancia,ritmo,tempo"); }
    private static long[] ghost = new long[0]; // tempo do seu melhor em cada km
    private final Handler clock = new Handler(Looper.getMainLooper());
    private final Runnable tick = new Runnable() { public void run() { guide(); rhythm(); hold(); if (++ticks % 5 == 0) live(); if (ticks % 15 == 0) new Thread(new Runnable() { public void run() { if (on) keep(getApplicationContext()); }}).start(); clock.postDelayed(this, 1000); }};

    // ---------- a corrida fica guardada a cada 15 s: se o celular fechar o app ou desligar, dá para continuar ----------
    private static final Object DISK = new Object();
    private static final int OFFER = 16;
    private static boolean again, ended;
    private static android.util.AtomicFile file(android.content.Context c) { return new android.util.AtomicFile(new java.io.File(c.getFilesDir(), "corrida.json")); }
    static synchronized void again() { again = true; }

    private static synchronized String snapshot() {
        try {
            return new JSONObject().put("ms", elapsed()).put("m", meters).put("points", points).put("splits", splits).put("kmStart", kmStart).put("sobe", climb.up).put("desce", climb.down)
                .put("plan", plan).put("leve", easy).put("back", back).put("backSaid", backSaid).put("passos", cad == null ? 0 : cad.total).put("fim", System.currentTimeMillis()).toString();
        } catch (JSONException e) { return ""; }
    }
    private static void keep(android.content.Context c) {
        synchronized (DISK) {
            if (ended) return; // já terminou: não volta a guardar
            String s = snapshot();
            if (s.isEmpty()) return;
            android.util.AtomicFile f = file(c);
            java.io.FileOutputStream o = null;
            try { o = f.startWrite(); o.write(s.getBytes("UTF-8")); f.finishWrite(o); } catch (java.io.IOException e) { if (o != null) f.failWrite(o); }
        }
    }
    static void forget(android.content.Context c) {
        synchronized (DISK) { ended = true; file(c).delete(); }
        ((NotificationManager) c.getSystemService(NOTIFICATION_SERVICE)).cancel(OFFER);
    }
    private static JSONObject kept(android.content.Context c) {
        synchronized (DISK) {
            try {
                JSONObject o = new JSONObject(new String(file(c).readFully(), "UTF-8"));
                long d = System.currentTimeMillis() - o.optLong("fim");
                if (d < 12 * 3600000L && o.optDouble("m") >= 50) return o;
                file(c).delete();
            } catch (Exception e) { /* nada guardado */ }
            return null;
        }
    }
    static String saved(android.content.Context c) { if (on) return ""; JSONObject o = kept(c); return o == null ? "" : o.toString(); }

    /** o celular reiniciou ou fechou o app no meio: avisa, e a pessoa decide */
    static void offer(android.content.Context c) {
        JSONObject o = on ? null : kept(c);
        if (o == null) return;
        String km = String.format(new Locale("pt", "BR"), "%.2f km", o.optDouble("m") / 1000);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, Alarms.channel(c, false)) : new Notification.Builder(c);
        ((NotificationManager) c.getSystemService(NOTIFICATION_SERVICE)).notify(OFFER, b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(Look.face(c, "nt_passos")).setAutoCancel(true)
            .setContentTitle("Sua corrida está guardada").setContentText(km + ". Toque para continuar ou salvar.").setContentIntent(PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000)).build());
    }

    static synchronized void plan(String json) {
        try { nextPlan = new JSONArray(json); } catch (JSONException e) { nextPlan = new JSONArray(); }
    }
    static synchronized void ghost(String json) {
        try {
            JSONArray a = new JSONArray(json);
            ghost = new long[a.length()];
            for (int i = 0; i < ghost.length; i++) ghost[i] = a.optLong(i);
        } catch (JSONException e) { ghost = new long[0]; }
    }

    private Notification note() {
        String km, detail; long ms; boolean going;
        synchronized (RunService.class) {
            ms = elapsed();
            going = on && !paused && !auto();
            km = String.format(new Locale("pt", "BR"), "%.2f km", meters / 1000);
            long pace = meters > 50 ? (long) (ms / meters) : 0; // segundos por km
            detail = !going && on ? "Pausado" : pace == 0 ? "Vamos lá!" : String.format(Locale.US, "Ritmo %d:%02d /km", pace / 60, pace % 60);
            int beat = cad == null || !going ? 0 : cad.now(SystemClock.elapsedRealtime());
            if (beat > 0) detail += " · " + beat + " passos/min";
            int done = splits.length();
            if (done > 0 && done <= ghost.length) {
                long mine = 0;
                for (int i = 0; i < done; i++) mine += splits.optLong(i);
                long d = Math.abs(mine - ghost[done - 1]) / 1000;
                detail += " · 👻 " + d + (mine <= ghost[done - 1] ? " s na frente" : " s atrás");
            }
        }
        return Zeca.build(this, km, detail, SystemClock.elapsedRealtime() - ms, false, going);
    }

    private void live() { if (on) ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(2, note()); }

    static boolean voiceOn(android.content.Context c) { return c.getSharedPreferences("app", 0).getBoolean("runVoice", true); }

    /** trecho atual: {índice, segundos que faltam} */
    private static int[] where() {
        long s = elapsed() / 1000;
        for (int i = 0; i < plan.length(); i++) {
            int size = plan.optJSONArray(i).optInt(0);
            if (s < size) return new int[]{i, (int) (size - s)};
            s -= size;
        }
        return new int[]{plan.length(), 0};
    }

    private static String spoken(long seconds) {
        long m = seconds / 60, s = seconds % 60;
        String a = m == 0 ? "" : m + (m == 1 ? " minuto" : " minutos"), b = s == 0 ? "" : s + " segundos";
        return a.isEmpty() ? b : b.isEmpty() ? a : a + " e " + b;
    }

    /** diferença para o seu melhor neste km */
    private static String versus(int km) {
        if (km > ghost.length) return "";
        long mine = 0;
        for (int i = 0; i < km; i++) mine += splits.optLong(i);
        long d = (mine - ghost[km - 1]) / 1000;
        return d == 0 ? " Empatado com o seu melhor." : " Você está " + spoken(Math.abs(d)) + (d < 0 ? " na frente" : " atrás") + " do seu melhor.";
    }

    /** o ritmo dos passos caiu: avisa na voz */
    private void rhythm() {
        int n;
        synchronized (RunService.class) {
            if (cad == null || !on || paused || auto()) return;
            long now = SystemClock.elapsedRealtime();
            if (!cad.tick(now)) return;
            n = cad.now(now);
        }
        if (voiceOn(this)) Voice.say(this, "Seus passos caíram para " + n + " por minuto. Passo mais curto e rápido.");
    }

    /** correndo leve: avisa quando passa do ritmo */
    private void hold() {
        synchronized (RunService.class) {
            if (easy <= 0 || !on || paused || auto() || !calm.fast(elapsed(), meters, easy)) return;
        }
        Voice.say(this, "Está rápido para um dia leve. Segure um pouco.");
    }

    private void guide() {
        String text;
        synchronized (RunService.class) {
            if (!on || paused || plan.length() == 0) return;
            int[] w = where();
            int now = w[0];
            JSONArray p = plan.optJSONArray(now);
            if (now == phase) { // trecho longo acabando: dá tempo de se preparar
                if (p == null || p.optInt(0) <= 20 || w[1] > 5 || warned == now || now + 1 >= plan.length()) return;
                warned = now;
                text = "Prepara.";
            } else {
                phase = now;
                text = p == null ? "Treino concluído. Parabéns!" : p.optString(1) + " por " + spoken(p.optInt(0));
            }
        }
        Voice.say(this, text); // o plano sempre fala: é ele que manda correr e andar
    }

    private static synchronized long elapsed() { if (!on || paused) return activeMs;
        long now = SystemClock.elapsedRealtime(), end = movedAt > 0 && now - movedAt > STILL ? movedAt + STILL : now;
        return activeMs + Math.max(0, end - since);
    }

    private static boolean auto() { return on && !paused && movedAt > 0 && SystemClock.elapsedRealtime() - movedAt > STILL; }

    static synchronized String state() {
        try {
            JSONObject o = new JSONObject();
            if (on && plan.length() > 0) {
                int[] w = where();
                o.put("fase", w[0] < plan.length() ? plan.optJSONArray(w[0]).optString(1) : "Concluído").put("falta", w[1]);
            }
            if (cad != null) o.put("passos", cad.total).put("cad", paused ? 0 : cad.now(SystemClock.elapsedRealtime())).put("cadm", cad.mean());
            return o.put("on", on).put("paused", paused).put("auto", auto()).put("ms", elapsed()).put("m", meters)
                .put("acc", accuracy).put("points", points).put("splits", splits).put("sobe", Math.round(climb.up)).put("desce", Math.round(climb.down)).toString();
        } catch (JSONException e) { return "null"; }
    }

    static boolean running() { return on; }

    static synchronized void pause(boolean p) {
        if (!on || p == paused) return;
        if (p) activeMs = elapsed(); else since = SystemClock.elapsedRealtime();
        paused = p;
        movedAt = 0;
        climb.cut();
        track.cut(); // não conta o deslocamento feito durante a pausa
    }

    public IBinder onBind(Intent i) { return null; }

    public int onStartCommand(Intent i, int flags, int id) {
        if (i == null) { offer(this); stopSelf(); return START_NOT_STICKY; } // o Android fechou no meio e chamou de volta
        if (on) return START_STICKY;
        boolean more;
        synchronized (RunService.class) { more = again; again = false; }
        JSONObject old = more ? kept(this) : null;
        synchronized (DISK) { ended = false; }
        ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).cancel(OFFER);
        try {
            startForeground(2, Zeca.build(this, "0,00 km", "Procurando o GPS…", SystemClock.elapsedRealtime(), false, true));
            ((LocationManager) getSystemService(LOCATION_SERVICE)).requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000, 0, this);
        } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
        lock = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "dieta:corrida");
        lock.acquire(6 * 60 * 60 * 1000L);
        synchronized (RunService.class) {
            on = true; paused = false; activeMs = 0; kmStart = 0; meters = 0; accuracy = -1; track = new Track(); movedAt = 0;
            since = SystemClock.elapsedRealtime();
            points = new JSONArray(); splits = new JSONArray();
            plan = nextPlan; nextPlan = new JSONArray(); phase = -1; warned = -1;
            back = nextBack; nextBack = 0; backSaid = 0; easy = nextEasy; nextEasy = 0; calm.clear();
            if (old != null) { // continua a que estava guardada; o caminho no meio não conta
                activeMs = old.optLong("ms"); meters = old.optDouble("m"); kmStart = old.optLong("kmStart"); movedAt = since;
                if (old.optJSONArray("points") != null) points = old.optJSONArray("points");
                if (old.optJSONArray("splits") != null) splits = old.optJSONArray("splits");
                if (old.optJSONArray("plan") != null) plan = old.optJSONArray("plan");
                easy = old.optInt("leve"); back = old.optDouble("back", 0); backSaid = old.optInt("backSaid");
                if (plan.length() > 0) phase = where()[0];
            }
        }
        android.hardware.SensorManager sm = (android.hardware.SensorManager) getSystemService(SENSOR_SERVICE);
        android.hardware.Sensor p = sm.getDefaultSensor(android.hardware.Sensor.TYPE_PRESSURE);
        synchronized (RunService.class) { air = p != null; climb = new Climb(air ? 2 : 6); altitude = Double.NaN; if (old != null) { climb.up = old.optDouble("sobe", 0); climb.down = old.optDouble("desce", 0); } }
        if (p != null) sm.registerListener(this, p, 1000000);
        android.hardware.Sensor foot = Body.allowed(this) ? sm.getDefaultSensor(android.hardware.Sensor.TYPE_STEP_DETECTOR) : null;
        synchronized (RunService.class) { cad = foot == null ? null : new Cadence(); if (cad != null && old != null) cad.total = old.optInt("passos"); }
        if (foot != null) sm.registerListener(this, foot, android.hardware.SensorManager.SENSOR_DELAY_FASTEST);
        clock.post(tick);
        return START_STICKY;
    }

    public void onAccuracyChanged(android.hardware.Sensor s, int a) {}
    public void onSensorChanged(android.hardware.SensorEvent e) {
        if (e.sensor.getType() == android.hardware.Sensor.TYPE_STEP_DETECTOR) {
            synchronized (RunService.class) { if (cad != null && !paused) cad.step(Cadence.when(e.timestamp, SystemClock.elapsedRealtime())); }
            return;
        }
        synchronized (RunService.class) { if (!paused) altitude = climb.add(android.hardware.SensorManager.getAltitude(1013.25f, e.values[0]), .15); }
    }

    public void onLocationChanged(Location l) {
        synchronized (RunService.class) {
            accuracy = Math.round(l.getAccuracy());
            if (paused) return;
            double d = track.add(l.getLatitude(), l.getLongitude(), l.getAccuracy(), l.getElapsedRealtimeNanos() / 1000000, l.hasSpeed() ? l.getSpeed() : -1);
            if (d < 0 || d == 0 && points.length() > 0) return; // leitura ruim ou parado
            if (d > 0) {
                if (auto()) { // voltou a se mexer: fecha o trecho parado sem contar
                    activeMs = elapsed();
                    since = SystemClock.elapsedRealtime();
                }
                movedAt = SystemClock.elapsedRealtime();
                meters += d;
                int part = back <= 0 ? 0 : meters >= back ? 2 : meters >= back / 2 ? 1 : 0;
                if (part > backSaid) {
                    backSaid = part;
                    Voice.say(this, part == 1 ? "Metade do caminho. Hora de voltar." : "Você completou a distância. Parabéns!");
                }
                if ((int) (meters / 1000) > splits.length()) {
                    long lap = elapsed() - kmStart;
                    splits.put(lap);
                    kmStart = elapsed();
                    int km = splits.length();
                    String say = saying(this), text = (say.contains("distancia") ? km + (km == 1 ? " quilômetro. " : " quilômetros. ") : "") + (say.contains("ritmo") ? "Último em " + spoken(lap / 1000) + ". " : "") + (say.contains("tempo") ? "Tempo total, " + spoken(elapsed() / 1000) + "." : "") + versus(km);
                    if (voiceOn(this) && !text.trim().isEmpty()) Voice.say(this, text);
                }
            }
            if (!air && l.hasAltitude()) altitude = climb.add(l.getAltitude(), .12);
            try { points.put(new JSONArray().put(Math.round(track.lat * 1e5) / 1e5).put(Math.round(track.lon * 1e5) / 1e5).put(elapsed() / 1000).put(Double.isNaN(altitude) ? 0 : Math.round(altitude))); }
            catch (JSONException e) { /* ponto ignorado */ }
        }
    }

    public void onStatusChanged(String p, int s, Bundle e) {}
    public void onProviderEnabled(String p) {}
    public void onProviderDisabled(String p) {}

    public void onDestroy() {
        clock.removeCallbacks(tick);
        if (on) keep(this); // fechada sem a pessoa finalizar
        ((android.hardware.SensorManager) getSystemService(SENSOR_SERVICE)).unregisterListener(this);
        ((LocationManager) getSystemService(LOCATION_SERVICE)).removeUpdates(this);
        if (lock != null && lock.isHeld()) lock.release();
        synchronized (RunService.class) { on = false; }
    }
}
