package app.dieta;
import android.content.Context;
import android.graphics.*;
import android.util.DisplayMetrics;
import android.view.*;

/**
 * A abertura: tela amarela com o Zeca parado no meio, igual à que o Android mostra antes (a passagem de uma para a outra não aparece).
 * É uma foto só, desenhada uma vez: nada se mexe enquanto o app carrega, então nada engasga. Quando a página está pronta, ela some de leve.
 */
class Abre extends View {
    static final int BANANA = 0xFFFFD23F;
    private static final int LADO = 288; // dp, o tamanho que o Android usa na tela dele
    private final float d;
    private final Bitmap zeca;
    private final Paint img = new Paint(Paint.FILTER_BITMAP_FLAG), txt = new Paint(1);
    private final RectF box = new RectF();
    private final int[] onde = new int[2];
    private final DisplayMetrics tela = new DisplayMetrics();
    private boolean sai, convite;
    private Runnable fim;

    Abre(Context c) {
        super(c);
        d = getResources().getDisplayMetrics().density;
        setBackgroundColor(BANANA);
        setClickable(true);
        setContentDescription("Zeca");
        zeca = BitmapFactory.decodeResource(getResources(), R.drawable.abre_zeca);
        txt.setTextAlign(Paint.Align.CENTER);
        txt.setTypeface(Typeface.create("sans-serif-medium", 0));
        txt.setColor(0xFF2D2200);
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
        animate().alpha(0).setDuration(180).withLayer().withEndAction(new Runnable() { public void run() { acaba(); }});
    }
    private void acaba() { if (fim == null) return; Runnable f = fim; fim = null; setVisibility(GONE); f.run(); }

    protected void onDraw(Canvas c) {
        // no meio da tela inteira, e não só do pedaço entre as barras, para casar com a tela do Android
        getLocationOnScreen(onde);
        getDisplay().getRealMetrics(tela);
        float cx = tela.widthPixels / 2f - onde[0], cy = tela.heightPixels / 2f - onde[1], m = LADO * d / 2;
        box.set(cx - m, cy - m, cx + m, cy + m);
        c.drawBitmap(zeca, null, box, img);
        if (!convite) return;
        txt.setTextSize(Math.min(20 * d * getResources().getConfiguration().fontScale, getWidth() * .09f));
        c.drawText("Toque para entrar", cx, cy + m * .78f + 40 * d, txt);
    }
}
