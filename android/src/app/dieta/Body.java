package app.dieta;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.hardware.*;
import android.os.*;
import android.util.AtomicFile;
import java.io.*;
import java.util.*;
import org.json.*;

/** Conta passos o dia todo e percebe a noite de sono, com um aviso discreto. Nada sai do celular. */
public class Body extends Service implements SensorEventListener {
    static final int NOTE = 14, MORNING = 15;
    private static Body live;
    private static boolean loaded;
    private static Steps steps = new Steps(TimeZone.getDefault());
    private static final List<long[]> uses = new ArrayList<long[]>();     // {começo, fim} de cada uso do celular ou movimento
    private static JSONObject nights = new JSONObject();
    private static long onSince, savedAt, shownAt; private static boolean unlocked; private static int shown = -1;
    private PowerManager.WakeLock lock; private Stir stir;
    private final Handler h = new Handler(Looper.getMainLooper());

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }
    static boolean on(Context c) { return prefs(c).getBoolean("corpoOn", false); }
    static boolean allowed(Context c) { return Build.VERSION.SDK_INT < 29 || c.checkSelfPermission("android.permission.ACTIVITY_RECOGNITION") == PackageManager.PERMISSION_GRANTED; }
    static boolean sensor(Context c) { return ((SensorManager) c.getSystemService(SENSOR_SERVICE)).getDefaultSensor(Sensor.TYPE_STEP_COUNTER) != null; }

    /** liga se a pessoa quis e a permissão existe; o Android pode negar em segundo plano, e aí tenta na próxima chance */
    static void resume(Context c) {
        if (!on(c) || !allowed(c) || live != null) return;
        Intent i = new Intent(c, Body.class);
        try { if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i); } catch (RuntimeException e) { /* tenta depois */ }
    }
    static void set(Context c, boolean yes) {
        prefs(c).edit().putBoolean("corpoOn", yes).apply();
        if (yes) resume(c); else c.stopService(new Intent(c, Body.class));
    }

    private static AtomicFile file(Context c) { return new AtomicFile(new File(c.getFilesDir(), "corpo.json")); }

    static synchronized void load(Context c) {
        if (loaded) return;
        loaded = true;
        try {
            JSONObject o = new JSONObject(new String(file(c).readFully(), "UTF-8"));
            steps.last = o.optLong("last", -1); steps.lastAt = o.optLong("lastAt");
            JSONObject d = o.optJSONObject("dias");
            if (d != null) for (Iterator<String> k = d.keys(); k.hasNext(); ) { String day = k.next(); JSONArray a = d.optJSONArray(day); int[] v = new int[24]; for (int i = 0; i < 24; i++) v[i] = a.optInt(i); steps.hours.put(day, v); }
            pairs(o.optJSONArray("andou"), steps.walks); pairs(o.optJSONArray("usos"), uses);
            if (o.optJSONObject("noites") != null) nights = o.optJSONObject("noites");
        } catch (Exception e) { /* primeira vez */ }
    }
    private static void pairs(JSONArray a, List<long[]> to) {
        if (a != null) for (int i = 0; i < a.length(); i++) { JSONArray q = a.optJSONArray(i); long[] v = new long[q.length()]; for (int j = 0; j < v.length; j++) v[j] = q.optLong(j); to.add(v); }
    }
    private static JSONArray list(List<long[]> l) { JSONArray a = new JSONArray(); for (long[] v : l) { JSONArray q = new JSONArray(); for (long x : v) q.put(x); a.put(q); } return a; }
    private static JSONObject days() throws JSONException {
        JSONObject d = new JSONObject();
        for (Map.Entry<String, int[]> e : steps.hours.entrySet()) { JSONArray a = new JSONArray(); for (int v : e.getValue()) a.put(v); d.put(e.getKey(), a); }
        return d;
    }

    static synchronized void save(Context c) {
        if (!loaded) return;
        AtomicFile f = file(c); FileOutputStream out = null;
        try {
            byte[] b = new JSONObject().put("last", steps.last).put("lastAt", steps.lastAt).put("dias", days()).put("andou", list(steps.walks)).put("usos", list(uses)).put("noites", nights).toString().getBytes("UTF-8");
            out = f.startWrite(); out.write(b); f.finishWrite(out); savedAt = SystemClock.elapsedRealtime();
        } catch (Exception e) { if (out != null) f.failWrite(out); }
    }

    private static void use(long from, long to) {
        uses.add(new long[]{from, Math.max(from, to)});
        long old = System.currentTimeMillis() - 3 * 86400000L;
        while (uses.size() > 0 && (uses.get(0)[1] < old || uses.size() > 1500)) uses.remove(0);
    }

    /** última vez que o celular foi usado ou se mexeu com a pessoa; 0 = não sei */
    static synchronized long lastUse() {
        if (onSince > 0 && unlocked) return System.currentTimeMillis();
        long t = 0;
        for (long[] u : uses) t = Math.max(t, u[1]);
        return t;
    }

    /** a noite que terminou hoje, se já deu para saber */
    static synchronized Night tonight() {
        Calendar n = Calendar.getInstance();
        n.set(Calendar.HOUR_OF_DAY, 13); n.set(Calendar.MINUTE, 0); n.set(Calendar.SECOND, 0); n.set(Calendar.MILLISECOND, 0);
        long now = System.currentTimeMillis();
        List<long[]> u = new ArrayList<long[]>(uses);
        if (onSince > 0 && (unlocked || now - onSince > 20000)) u.add(new long[]{onSince, now});
        Collections.sort(u, new Comparator<long[]>() { public int compare(long[] a, long[] b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; }});
        Night g = Night.find(u, n.getTimeInMillis(), now);
        if (g != null) try {
            nights.put(steps.day(now), new JSONObject().put("de", g.from).put("ate", g.to).put("acordado", g.awake).put("vezes", g.peeks).put("pegou", list(g.up)));
            while (nights.length() > 21) { String first = null; for (Iterator<String> k = nights.keys(); k.hasNext(); ) { String q = k.next(); if (first == null || q.compareTo(first) < 0) first = q; } nights.remove(first); }
        } catch (JSONException e) { /* impossível */ }
        return g;
    }

    /** tudo que a página mostra */
    static synchronized String state(Context c) {
        load(c);
        if (live != null) live.ask();
        tonight();
        try {
            PowerManager pm = (PowerManager) c.getSystemService(POWER_SERVICE);
            return new JSONObject().put("on", on(c)).put("vivo", live != null).put("pode", allowed(c)).put("sensor", sensor(c)).put("livre", pm.isIgnoringBatteryOptimizations(c.getPackageName()))
                .put("hoje", steps.today(System.currentTimeMillis())).put("dias", days()).put("andou", list(steps.walks)).put("noites", nights).toString();
        } catch (JSONException e) { return "{}"; }
    }
    static synchronized int today(Context c) { load(c); return steps.today(System.currentTimeMillis()); }

    // ---------- serviço ----------
    private final BroadcastReceiver screen = new BroadcastReceiver() { public void onReceive(Context c, Intent i) {
        long now = System.currentTimeMillis(); String a = i.getAction();
        synchronized (Body.class) {
            if (Intent.ACTION_SCREEN_ON.equals(a)) { onSince = now; unlocked = false; }
            else if (Intent.ACTION_USER_PRESENT.equals(a)) { unlocked = true; if (onSince == 0) onSince = now; }
            else if (onSince > 0) { if (unlocked || now - onSince > 20000) use(onSince, now); onSince = 0; unlocked = false; save(c); }
        }
        ask();
        if (Intent.ACTION_USER_PRESENT.equals(a)) h.postDelayed(new Runnable() { public void run() { morning(); }}, 25000);
        show(true);
    }};

    private Sensor counter; private SensorManager sm;
    private void ask() { if (sm != null) sm.flush(this); }

    public IBinder onBind(Intent i) { return null; }
    public void onCreate() {
        super.onCreate();
        load(this);
        live = this;
        sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        try { if (Build.VERSION.SDK_INT >= 34) startForeground(NOTE, note(), 256 /* health */); else startForeground(NOTE, note()); }
        catch (RuntimeException e) { live = null; stopSelf(); return; }
        IntentFilter f = new IntentFilter(Intent.ACTION_SCREEN_ON); f.addAction(Intent.ACTION_SCREEN_OFF); f.addAction(Intent.ACTION_USER_PRESENT);
        registerReceiver(screen, f);
        if (((PowerManager) getSystemService(POWER_SERVICE)).isInteractive()) { onSince = System.currentTimeMillis(); unlocked = true; }
        counter = sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        if (counter != null) sm.registerListener(this, counter, SensorManager.SENSOR_DELAY_NORMAL, 30000000);
    }
    public int onStartCommand(Intent i, int flags, int id) { return live == null ? START_NOT_STICKY : START_STICKY; }
    public void onDestroy() {
        super.onDestroy();
        if (live != this) return;
        live = null;
        sm.unregisterListener(this); dark();
        h.removeCallbacksAndMessages(null);
        try { unregisterReceiver(screen); } catch (IllegalArgumentException e) { /* não chegou a registrar */ }
        synchronized (Body.class) { if (onSince > 0) use(onSince, System.currentTimeMillis()); onSince = 0; }
        save(this);
    }

    public void onAccuracyChanged(Sensor s, int a) {}
    public void onSensorChanged(SensorEvent e) {
        long at = System.currentTimeMillis() - (SystemClock.elapsedRealtimeNanos() - e.timestamp) / 1000000L;
        if (e.sensor.getType() == Sensor.TYPE_ACCELEROMETER) {
            if (stir != null && stir.add(at, e.values[0], e.values[1], e.values[2])) { dark(); Wake.early(this); }
            return;
        }
        int n;
        synchronized (Body.class) {
            if (RunService.running()) steps.drop();
            long was = steps.lastAt;
            n = steps.add((long) e.values[0], at, System.currentTimeMillis() - SystemClock.elapsedRealtime());
            if (n >= 15 && onSince == 0) use(Math.max(was, at - Math.max(60000L, n * 600L)), at);
        }
        if (SystemClock.elapsedRealtime() - savedAt > 120000) save(this);
        show(false);
    }

    private static NotificationManager nm(Context c) { return (NotificationManager) c.getSystemService(NOTIFICATION_SERVICE); }
    static String pt(int n) { return String.format(new Locale("pt", "BR"), "%,d", n); }
    private Notification note() {
        int n = today(this), goal = prefs(this).getInt("passosMeta", 0), hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        boolean night = (hour >= 22 || hour < 6) && onSince == 0;
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("passos", "Passos e sono (sempre ligado)", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false);
            nm(this).createNotificationChannel(ch);
            b = new Notification.Builder(this, "passos");
        } else b = new Notification.Builder(this).setPriority(Notification.PRIORITY_LOW);
        b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setOngoing(true).setOnlyAlertOnce(true).setShowWhen(false).setVisibility(Notification.VISIBILITY_PUBLIC)
            .setContentTitle(night ? "Shh… cuidando do seu sono" : pt(n) + " passos hoje").setContentText(night ? pt(n) + " passos hoje" : goal > n ? "Faltam " + pt(goal - n) + " para a meta" : goal > 0 ? "Meta de passos batida! 🎉" : "Contando com você")
            .setLargeIcon(Look.face(this, night ? "nt_dormir" : "nt_passos")).setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, Tela.class), 0x04000000));
        if (goal > 0 && !night) b.setProgress(goal, Math.min(goal, n), false);
        return b.build();
    }
    private void show(boolean force) {
        int n = today(this); long now = SystemClock.elapsedRealtime();
        if (!force && (Math.abs(n - shown) < 20 || now - shownAt < 20000)) return;
        if (force && n == shown && now - shownAt < 60000) return;
        shown = n; shownAt = now;
        nm(this).notify(NOTE, note());
        Widget.refresh(this);
    }

    /** de manhã, uma vez: quanto dormiu */
    private void morning() {
        int hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
        if (hour < 4 || hour >= 13 || Widget.today().equals(prefs(this).getString("manha", ""))) return;
        Night g = tonight();
        if (g == null || System.currentTimeMillis() - g.to > 3 * 3600000L) return;
        prefs(this).edit().putString("manha", Widget.today()).apply();
        Widget.refresh(this);
        if (Tela.showing()) return;
        String t = "Você dormiu " + hours(mine(this, g)) + (g.peeks > 0 ? ", com " + g.peeks + (g.peeks == 1 ? " acordada" : " acordadas") : "");
        if (Alarms.morning(this, "😴 " + t)) return; // resumo completo: sono, treino, tempo e dinheiro
        t += ". Toque para conferir.";
        Notification.Builder b;
        if (Build.VERSION.SDK_INT >= 26) { b = new Notification.Builder(this, Alarms.channel(this, true)); } else b = new Notification.Builder(this);
        nm(this).notify(MORNING, b.setSmallIcon(R.drawable.ic_notif).setColor(0xFFFFD23F).setLargeIcon(Look.face(this, "nt_cafe")).setContentTitle("Bom dia! ☀️").setContentText(t).setStyle(new Notification.BigTextStyle().bigText(t)).setAutoCancel(true)
            .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, Tela.class), 0x04000000)).build());
    }
    /** o que a pessoa costuma corrigir na noite, em minutos; a página já desconta do lado dela */
    static long mine(Context c, Night g) { return Math.max(0, g.sleep() + (prefs(c).getInt("sonoAte", 0) - prefs(c).getInt("sonoDe", 0)) * 60000L); }
    static String hours(long ms) { long m = Math.round(ms / 60000.0); return m / 60 + "h" + (m % 60 < 10 ? "0" : "") + m % 60; }

    // ---------- despertador na hora leve: só escuta o balanço nos minutos antes do horário ----------
    static void listen(long until) { if (live != null) live.dawn(until); }
    private void dawn(long until) {
        Sensor a = sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
        long ms = until - System.currentTimeMillis();
        if (a == null || ms <= 0) return;
        dark();
        lock = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "dieta:horaleve");
        lock.acquire(ms + 5000);
        stir = new Stir();
        sm.registerListener(this, a, 100000);
        h.postDelayed(stop, ms);
    }
    private final Runnable stop = new Runnable() { public void run() { dark(); }};
    private void dark() {
        h.removeCallbacks(stop);
        if (stir != null) sm.unregisterListener(this, sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER));
        stir = null;
        if (lock != null && lock.isHeld()) lock.release();
        lock = null;
    }
}
