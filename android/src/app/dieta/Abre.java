package app.dieta;
import android.animation.*;
import android.content.Context;
import android.graphics.*;
import android.view.*;
import android.view.animation.*;
import android.widget.*;

/** A tela amarela de abertura: o Zeca acena até o app estar pronto e destravado; aí dá um salto e o amarelo se fecha em volta dele. */
class Abre extends FrameLayout {
    static final int BANANA = 0xFFFFD23F;
    private final float d;
    private final ImageView pet;
    private final TextView name;
    private final Bitmap[] wave = new Bitmap[8];
    private final Bitmap jump, land;
    private final long from = android.os.SystemClock.uptimeMillis();
    private boolean leaving;

    Abre(Context c) {
        super(c);
        d = getResources().getDisplayMetrics().density;
        setBackgroundColor(BANANA);
        setClickable(true);
        setClipChildren(false);
        boolean mine = true;
        for (int i = 0; i < 8; i++) mine &= (wave[i] = Look.get(c, "ola_" + i)) != null;
        if (!mine) for (int i = 0; i < 8; i++) wave[i] = res(new int[]{R.drawable.ola_0, R.drawable.ola_1, R.drawable.ola_2, R.drawable.ola_3, R.drawable.ola_4, R.drawable.ola_5, R.drawable.ola_6, R.drawable.ola_7}[i]);
        Bitmap a = Look.get(c, "abre_0"), b = Look.get(c, "abre_1");
        // sem o quadro novo com a roupa dele, vale o aceno com a roupa certa
        jump = a != null ? a : mine ? wave[4] : res(R.drawable.abre_0);
        land = b != null ? b : mine ? wave[4] : res(R.drawable.abre_1);
        LinearLayout box = new LinearLayout(c);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setClipChildren(false);
        addView(box, -1, -1);
        pet = new ImageView(c);
        pet.setImageBitmap(wave[0]);
        box.addView(pet, (int) (220 * d), (int) (220 * d));
        name = new TextView(c);
        name.setText("Zeca");
        name.setTextSize(44);
        name.setTypeface(Typeface.create("sans-serif-black", 0));
        name.setTextColor(0xFF2D2200);
        name.setGravity(Gravity.CENTER);
        box.addView(name, -1, -2);
        pet.setScaleX(.6f); pet.setScaleY(.6f);
        pet.animate().scaleX(1).scaleY(1).setDuration(420).setInterpolator(new OvershootInterpolator(2)).start();
    }
    private Bitmap res(int id) { return BitmapFactory.decodeResource(getResources(), id); }

    // só acena com a tela à vista
    private final Runnable tick = new Runnable() { public void run() {
        if (leaving || getWindowVisibility() != VISIBLE) return;
        pet.setImageBitmap(wave[(int) ((android.os.SystemClock.uptimeMillis() - from) / 110) % 8]);
        postDelayed(this, 55);
    }};
    protected void onWindowVisibilityChanged(int v) {
        super.onWindowVisibilityChanged(v);
        removeCallbacks(tick);
        if (v == VISIBLE && !leaving) post(tick);
    }

    /** espera a digital: o nome dá lugar ao convite */
    void hint(boolean on) { if (leaving) return; name.setText(on ? "Toque para entrar" : "Zeca"); name.setTextSize(on ? 24 : 44); }
    boolean leaving() { return leaving; }

    /** sai de cena: com festa (acabou de destravar) ele salta antes; done roda uma vez só */
    void leave(boolean party, final Runnable done) {
        if (leaving) return;
        leaving = true;
        setClickable(false);
        pet.animate().cancel();
        pet.setScaleX(1); pet.setScaleY(1);
        name.animate().alpha(0).setDuration(160).start();
        if (!party || !isAttachedToWindow() || getWidth() == 0) { close(done); return; }
        pet.setPivotX(pet.getWidth() / 2f); pet.setPivotY(pet.getHeight() * .8f);
        pet.setImageBitmap(land);
        // agacha, salta dando uma volta, cai e o amarelo se fecha
        pet.animate().scaleX(1.14f).scaleY(.8f).setDuration(150).setInterpolator(new DecelerateInterpolator()).withEndAction(new Runnable() { public void run() {
            pet.setImageBitmap(jump);
            pet.setPivotX(pet.getWidth() / 2f); pet.setPivotY(pet.getHeight() * .55f);
            pet.setScaleX(1); pet.setScaleY(1);
            performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP, HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING);
            burst();
            ValueAnimator v = ValueAnimator.ofFloat(0, 1);
            v.setDuration(620);
            v.setInterpolator(new LinearInterpolator());
            v.addUpdateListener(new ValueAnimator.AnimatorUpdateListener() { public void onAnimationUpdate(ValueAnimator a) {
                float t = (Float) a.getAnimatedValue(), turn = t < .12f ? 0 : t > .86f ? 1 : (t - .12f) / .74f;
                pet.setTranslationY(-4 * t * (1 - t) * 190 * d);
                pet.setRotation(360 * turn * turn * (3 - 2 * turn));
                float s = 1 + .22f * (float) Math.sin(Math.PI * t);
                pet.setScaleX(s); pet.setScaleY(s);
            }});
            v.addListener(new AnimatorListenerAdapter() { public void onAnimationEnd(Animator a) {
                pet.setRotation(0); pet.setTranslationY(0);
                pet.setImageBitmap(land);
                pet.setPivotY(pet.getHeight() * .8f);
                pet.setScaleX(1.18f); pet.setScaleY(.8f);
                pet.animate().scaleX(1).scaleY(1).setDuration(260).setInterpolator(new OvershootInterpolator(3)).start();
                postDelayed(new Runnable() { public void run() { close(done); }}, 150);
            }});
            v.start();
        }}).start();
    }

    /** bananas e brilhos que pulam junto */
    private void burst() {
        String[] e = {"🥥", "🍌", "🌴", "🎉", "🍌", "🌿", "🍌", "🥥"};
        int[] at = new int[2], me = new int[2];
        pet.getLocationInWindow(at); getLocationInWindow(me);
        float x = at[0] - me[0] + pet.getWidth() / 2f, y = at[1] - me[1] + pet.getHeight() * .55f;
        for (int i = 0; i < e.length; i++) {
            final TextView t = new TextView(getContext());
            t.setText(e[i]);
            t.setTextSize(i % 2 == 0 ? 30 : 22);
            t.setTextColor(0xFF2D2200);
            addView(t, 0, new LayoutParams(-2, -2));
            t.setX(x - 16 * d); t.setY(y - 16 * d); t.setScaleX(.2f); t.setScaleY(.2f);
            double k = -Math.PI * (.06 + .88 * i / (e.length - 1));
            final float dx = (float) Math.cos(k) * 165 * d, dy = (float) Math.sin(k) * 190 * d;
            t.animate().translationXBy(dx).translationYBy(dy).scaleX(1).scaleY(1).rotation(dx > 0 ? 70 : -70).setDuration(430).setInterpolator(new DecelerateInterpolator(1.6f)).withEndAction(new Runnable() { public void run() {
                t.animate().translationYBy(170 * d).alpha(0).setDuration(380).setInterpolator(new AccelerateInterpolator()).start();
            }}).start();
        }
    }

    private void close(final Runnable done) {
        if (!isAttachedToWindow() || getWidth() == 0) { done.run(); return; }
        int x = getWidth() / 2, y = pet.getTop() + (int) (pet.getHeight() * .55f);
        Animator a = ViewAnimationUtils.createCircularReveal(this, x, y, (float) Math.hypot(getWidth(), Math.max(y, getHeight() - y)), 0);
        a.setDuration(430);
        a.setInterpolator(new AccelerateDecelerateInterpolator());
        a.addListener(new AnimatorListenerAdapter() { public void onAnimationEnd(Animator x) { setVisibility(GONE); done.run(); }});
        a.start();
    }
}
