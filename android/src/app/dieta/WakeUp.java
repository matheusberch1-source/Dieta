package app.dieta;
import android.app.Activity;
import android.content.*;
import android.graphics.*;
import android.graphics.drawable.GradientDrawable;
import android.media.*;
import android.os.*;
import android.view.*;
import android.widget.*;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;

/** Tela do despertador: o Zeca pulando, a voz dele e dois botões grandes. */
public class WakeUp extends Activity implements android.hardware.SensorEventListener {
    private static final int GOAL = 20;
    private boolean mission, walking;
    private Button up;
    private int steps;
    // sem o contador de passos do celular, conta pelo balanço
    private double calm = 9.8;
    private long lastShake;

    private void walk() {
        if (walking) return;
        walking = true;
        steps = 0;
        android.hardware.SensorManager sm = (android.hardware.SensorManager) getSystemService(SENSOR_SERVICE);
        android.hardware.Sensor s = Body.allowed(this) ? sm.getDefaultSensor(android.hardware.Sensor.TYPE_STEP_DETECTOR) : null;
        if (s == null) s = sm.getDefaultSensor(android.hardware.Sensor.TYPE_ACCELEROMETER);
        if (s == null || !sm.registerListener(this, s, android.hardware.SensorManager.SENSOR_DELAY_GAME)) { awake(); return; }
        h.removeCallbacks(giveUp);
        h.postDelayed(giveUp, 180000);
        left();
    }
    private void left() { up.setText("🐾 Faltam " + Math.max(0, GOAL - steps) + " passos"); }
    public void onAccuracyChanged(android.hardware.Sensor s, int a) {}
    public void onSensorChanged(android.hardware.SensorEvent e) {
        if (ended) return;
        if (e.sensor.getType() == android.hardware.Sensor.TYPE_STEP_DETECTOR) steps++;
        else {
            double g = Math.sqrt(e.values[0] * e.values[0] + e.values[1] * e.values[1] + e.values[2] * e.values[2]);
            calm = calm * .9 + g * .1;
            long now = SystemClock.uptimeMillis();
            if (g - calm < 1.6 || now - lastShake < 330) return;
            lastShake = now;
            steps++;
        }
        if (steps >= GOAL) awake(); else left();
    }
    private void awake() {
        if (ended) return;
        ended = true;
        Wake.up(this);
        startActivity(new Intent(this, Tela.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        finish();
    }
    private final Runnable rescue = new Runnable() { public void run() { awake(); }}; // segurou 5 s: para sem andar
    private static final int[] FALLBACK = {R.drawable.zeca_0, R.drawable.zeca_1, R.drawable.zeca_2, R.drawable.zeca_3, R.drawable.zeca_4, R.drawable.zeca_5, R.drawable.zeca_6, R.drawable.zeca_7};
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Bitmap[] frames = new Bitmap[8];
    private ImageView pet;
    private TextView clock, say;
    private MediaPlayer player;
    private String[] says = {"Bom dia! Hora de acordar!"};
    private int spoken;
    private boolean ended;

    private final Runnable jump = new Runnable() { public void run() {
        double t = SystemClock.uptimeMillis() % 760 / 760.0;
        pet.setImageBitmap(frames[(int) (t * 8) % 8]);
        pet.setTranslationY((float) (-Math.abs(Math.sin(t * Math.PI)) * 90 * getResources().getDisplayMetrics().density));
        h.postDelayed(this, 33);
    }};
    private final Runnable talk = new Runnable() { public void run() {
        String t = says[spoken++ % says.length];
        say.setText(t);
        clock.setText(new SimpleDateFormat("HH:mm", Locale.US).format(new Date()));
        volume(.18f);
        chatter();
        h.postDelayed(new Runnable() { public void run() { volume(.8f); }}, 3500);
        h.postDelayed(this, 9000);
    }};
    /** ele chama com som de macaco, e a frase aparece escrita */
    private MediaPlayer voice;
    private void chatter() {
        try {
            if (voice == null) {
                voice = new MediaPlayer();
                voice.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
                android.content.res.AssetFileDescriptor f = getResources().openRawResourceFd(R.raw.macaco);
                voice.setDataSource(f.getFileDescriptor(), f.getStartOffset(), f.getLength());
                f.close();
                voice.prepare();
            }
            voice.seekTo(0);
            voice.start();
        } catch (Exception e) { voice = null; } // o toque do despertador continua
    }
    private final Runnable giveUp = new Runnable() { public void run() { finish(); }}; // toca de novo em 5 min

    private void volume(float v) { try { if (player != null) player.setVolume(v, v); } catch (IllegalStateException e) { /* já parou */ } }

    private Button button(String text, int color, int ink) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextSize(22);
        b.setTextColor(ink);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable g = new GradientDrawable();
        g.setColor(color);
        g.setCornerRadius(60);
        b.setBackground(g);
        return b;
    }

    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(true); setTurnScreenOn(true); }
        else getWindow().addFlags(0x00080000 | 0x00200000);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setStatusBarColor(0xFFFFB347);
        getWindow().setNavigationBarColor(0xFFFFE9A8);
        float d = getResources().getDisplayMetrics().density;
        for (int i = 0; i < 8; i++) {
            frames[i] = Look.get(this, "pulo_" + i);
            if (frames[i] == null) { for (int j = 0; j < 8; j++) frames[j] = BitmapFactory.decodeResource(getResources(), FALLBACK[j]); break; }
        }
        try {
            JSONArray a = new JSONArray(Wake.prefs(this).getString("wkSay", "[]"));
            if (a.length() > 0) { says = new String[a.length()]; for (int i = 0; i < says.length; i++) says[i] = a.optString(i); spoken = new Random().nextInt(says.length); }
        } catch (JSONException e) { /* usa a frase padrão */ }
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER_HORIZONTAL);
        int pad = (int) (24 * d);
        box.setPadding(pad, pad * 2, pad, pad * 2);
        box.setBackground(new GradientDrawable(GradientDrawable.Orientation.TOP_BOTTOM, new int[]{0xFFFFB347, 0xFFFFE9A8}));
        clock = new TextView(this);
        clock.setTextSize(72);
        clock.setTypeface(Typeface.DEFAULT_BOLD);
        clock.setTextColor(0xFF2D2200);
        clock.setGravity(Gravity.CENTER);
        box.addView(clock, -1, -2);
        say = new TextView(this);
        say.setTextSize(22);
        say.setTextColor(0xFF2D2200);
        say.setGravity(Gravity.CENTER);
        say.setMinLines(2);
        box.addView(say, -1, -2);
        FrameLayout stage = new FrameLayout(this);
        pet = new ImageView(this);
        pet.setContentDescription("Macaco pulando");
        stage.addView(pet, new FrameLayout.LayoutParams((int) (280 * d), (int) (280 * d), Gravity.CENTER_HORIZONTAL | Gravity.BOTTOM));
        box.addView(stage, new LinearLayout.LayoutParams(-1, 0, 1));
        mission = Wake.mission(this);
        up = button(mission ? "🐾 Levantar e andar 20 passos" : "☀️ Acordei!", 0xFF2D831D, 0xFFFFFFFF);
        Button later = button("Soneca de 5 min", 0xFFFFFFFF, 0xFF2D2200);
        up.setOnClickListener(new View.OnClickListener() { public void onClick(View v) {
            if (mission) walk(); else awake();
        }});
        if (mission) up.setOnTouchListener(new View.OnTouchListener() { public boolean onTouch(View v, MotionEvent e) {
            if (e.getAction() == MotionEvent.ACTION_DOWN) h.postDelayed(rescue, 5000);
            else if (e.getAction() == MotionEvent.ACTION_UP || e.getAction() == MotionEvent.ACTION_CANCEL) h.removeCallbacks(rescue);
            return false;
        }});
        later.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { ended = true; Wake.snooze(WakeUp.this); finish(); }});
        LinearLayout.LayoutParams l1 = new LinearLayout.LayoutParams(-1, (int) (76 * d)), l2 = new LinearLayout.LayoutParams(-1, (int) (60 * d));
        l1.topMargin = pad;
        l2.topMargin = pad / 2;
        box.addView(up, l1);
        box.addView(later, l2);
        setContentView(box);
        start();
    }

    /** a tela assume o som: a notificação para e o toque segue aqui, mais baixo enquanto ele fala */
    private void start() {
        try {
            android.net.Uri u = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (u == null) u = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            player = new MediaPlayer();
            player.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
            player.setDataSource(this, u);
            player.setLooping(true);
            player.prepare();
            player.start();
            Wake.silence(this);
        } catch (Exception e) { if (player != null) player.release(); player = null; } // sem o toque aqui, a notificação continua tocando
        ((Vibrator) getSystemService(VIBRATOR_SERVICE)).vibrate(new long[]{0, 500, 900}, 0);
        h.post(jump);
        h.postDelayed(talk, 700);
        h.postDelayed(giveUp, 120000);
    }

    // só os botões fecham
    public void onBackPressed() {}

    protected void onDestroy() {
        super.onDestroy();
        ((android.hardware.SensorManager) getSystemService(SENSOR_SERVICE)).unregisterListener(this);
        h.removeCallbacksAndMessages(null);
        if (player != null) { player.release(); player = null; }
        ((Vibrator) getSystemService(VIBRATOR_SERVICE)).cancel();
        if (voice != null) { voice.release(); voice = null; }
        if (!ended) Wake.silence(this);
    }
}
