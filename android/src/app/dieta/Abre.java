package app.dieta;
import android.content.Context;
import android.graphics.*;
import android.util.DisplayMetrics;
import android.view.*;

/**
 * A abertura: tela verde-esmeralda com o Zeca brilhando no meio, casando perfeitamente com a splash do Android 12+.
 * Desenho leve e direto em Canvas nativo para transição instantânea sem engasgos.
 */
class Abre extends View {
    static final int BANANA = 0xFF0D2818;
    private static final int LADO = 288; // dp, o tamanho que o Android usa na tela dele
    private final float d;
    private final Bitmap zeca;
    private final Paint img = new Paint(Paint.FILTER_BITMAP_FLAG), txt = new Paint(1), title = new Paint(1), sub = new Paint(1), glow = new Paint(1);
    private final RectF box = new RectF();
    private final int[] onde = new int[2];
    private final DisplayMetrics tela = new DisplayMetrics();
    private boolean sai, convite;
    private Runnable fim;
    private float lastCx = -1, lastCy = -1;

    Abre(Context c) {
        super(c);
        d = getResources().getDisplayMetrics().density;
        setBackgroundColor(BANANA);
        setClickable(true);
        setContentDescription("Zeca");
        zeca = BitmapFactory.decodeResource(getResources(), R.drawable.abre_zeca);
        title.setTextAlign(Paint.Align.CENTER);
        title.setTypeface(Typeface.create("sans-serif-black", Typeface.BOLD));
        title.setColor(0xFFFFFFFF);
        title.setLetterSpacing(0.14f);
        sub.setTextAlign(Paint.Align.CENTER);
        sub.setTypeface(Typeface.create("sans-serif-medium", Typeface.NORMAL));
        sub.setColor(0xCC9CF56A);
        sub.setLetterSpacing(0.12f);
        txt.setTextAlign(Paint.Align.CENTER);
        txt.setTypeface(Typeface.create("sans-serif-medium", Typeface.BOLD));
        txt.setColor(0xFFFFFFFF);
    }

    /** cor das barras do sistema */
    int tom() { return BANANA; }
    /** a folha da digital foi fechada: convida a tocar */
    void hint(boolean on) {
        if (sai) return;
        convite = on;
        setContentDescription(on ? "Toque para entrar" : "Zeca");
        invalidate();
    }
    boolean leaving() { return sai; }

    /** sai de cena e avisa uma vez só */
    void leave(Runnable done) {
        if (sai) return;
        sai = true; fim = done;
        setClickable(false);
        if (!isAttachedToWindow() || getWidth() == 0 || getWindowVisibility() != VISIBLE) { acaba(); return; }
        postDelayed(new Runnable() { public void run() { acaba(); }}, 700); // aconteça o que acontecer, a porta abre
        animate().alpha(0).setDuration(220).withLayer().withEndAction(new Runnable() { public void run() { acaba(); }});
    }
    private void acaba() { if (fim == null) return; Runnable f = fim; fim = null; setVisibility(GONE); f.run(); }

    protected void onDraw(Canvas c) {
        // no meio da tela inteira, e não só do pedaço entre as barras, para casar com a tela do Android
        getLocationOnScreen(onde);
        getDisplay().getRealMetrics(tela);
        float cx = tela.widthPixels / 2f - onde[0], cy = tela.heightPixels / 2f - onde[1], m = LADO * d / 2;
        if (cx != lastCx || cy != lastCy) {
            lastCx = cx; lastCy = cy;
            glow.setShader(new RadialGradient(cx, cy, m * 1.45f,
                new int[]{0x4458CC02, 0x1858CC02, 0x000D2818},
                new float[]{0f, 0.55f, 1f}, Shader.TileMode.CLAMP));
        }
        c.drawCircle(cx, cy, m * 1.45f, glow);
        box.set(cx - m, cy - m, cx + m, cy + m);
        c.drawBitmap(zeca, null, box, img);
        title.setTextSize(34 * d);
        c.drawText("ZECA", cx, cy + m * .76f + 36 * d, title);
        sub.setTextSize(12 * d);
        c.drawText("DIETA · TREINO · EVOLUÇÃO", cx, cy + m * .76f + 60 * d, sub);
        if (!convite) return;
        txt.setTextSize(Math.min(18 * d * getResources().getConfiguration().fontScale, getWidth() * .08f));
        c.drawText("Toque para entrar", cx, cy + m * .76f + 104 * d, txt);
    }
}
