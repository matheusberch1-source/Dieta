package app.dieta;
import android.content.Context;
import android.hardware.*;
import android.os.*;

/** Inclinação do celular para o Zeca balançar o contador de repetições e os passos por minuto na esteira, só enquanto a tela pede. */
class Moves implements SensorEventListener {
    interface Out { void js(String code); }
    private final SensorManager sm; private final Context c; private final Out out;
    private Cadence cad; private PowerManager.WakeLock walk; private final Handler h = new Handler(Looper.getMainLooper());
    private boolean tilt, reps; private float x, y, sentX = 99, sentY; private long sentAt;
    private Reps counter; private int goal; private PowerManager.WakeLock lock;
    Moves(Context c, Out out) { this.c = c; this.out = out; sm = (SensorManager) c.getSystemService(Context.SENSOR_SERVICE); }

    void tilt(boolean on) { if (tilt == on) return; tilt = on; listen(); }
    void reps(boolean on, int goal) {
        reps = on; this.goal = goal; counter = on ? new Reps() : null;
        if (lock != null && lock.isHeld()) lock.release();
        lock = null;
        if (on) { lock = ((PowerManager) c.getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "dieta:repeticoes"); lock.acquire(4 * 60000L); }
        listen();
    }
    /** esteira: passos por minuto, um aviso por segundo para a página, mesmo com a tela apagada */
    void cadence(boolean on) {
        if (on == (cad != null)) return;
        h.removeCallbacks(beat);
        if (walk != null && walk.isHeld()) walk.release();
        walk = null; cad = null;
        if (on && Body.allowed(c) && sm.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR) != null) {
            cad = new Cadence();
            walk = ((PowerManager) c.getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "dieta:esteira"); walk.acquire(3 * 3600000L);
            h.postDelayed(beat, 1000);
        }
        listen();
    }
    private final Runnable beat = new Runnable() { public void run() {
        if (cad == null) return;
        out.js("self.onCadence&&onCadence(" + cad.now(SystemClock.elapsedRealtime()) + ")");
        h.postDelayed(this, 1000);
    }};
    private void listen() {
        sm.unregisterListener(this);
        if (cad != null) sm.registerListener(this, sm.getDefaultSensor(Sensor.TYPE_STEP_DETECTOR), SensorManager.SENSOR_DELAY_FASTEST);
        Sensor a = sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
        if (a != null && (tilt || reps)) sm.registerListener(this, a, reps ? 20000 : 60000);
    }
    /** ao sair da tela a inclinação para; a contagem segue com o celular no bolso */
    void pause() { if (tilt) { tilt = false; listen(); } }
    void end() { tilt = false; cadence(false); reps(false, 0); }

    public void onAccuracyChanged(Sensor s, int a) {}
    public void onSensorChanged(SensorEvent e) {
        if (e.sensor.getType() == Sensor.TYPE_STEP_DETECTOR) { if (cad != null) cad.step(Cadence.when(e.timestamp, SystemClock.elapsedRealtime())); return; }
        if (reps && counter.add(e.timestamp / 1000000L, e.values[0], e.values[1], e.values[2])) {
            ((Vibrator) c.getSystemService(Context.VIBRATOR_SERVICE)).vibrate(counter.count == goal ? 700 : 35);
            out.js("self.onRep&&onRep(" + counter.count + ")");
        }
        if (!tilt) return;
        x += .25f * (e.values[0] - x); y += .25f * (e.values[1] - y);
        long now = SystemClock.uptimeMillis();
        if (now - sentAt < 80 || Math.abs(x - sentX) < .25f && Math.abs(y - sentY) < .25f) return;
        sentX = x; sentY = y; sentAt = now;
        out.js("self.onTilt&&onTilt(" + Math.round(x * 100) / 100.0 + "," + Math.round(y * 100) / 100.0 + ")");
    }
}
