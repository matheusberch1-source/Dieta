package app.dieta;
import android.content.Context;
import android.graphics.*;
import android.os.SystemClock;
import android.view.*;

/**
 * A abertura: o Zeca espera dentro de um anel dourado em 3D que gira devagar. Na digital o anel acende e a câmera passa por dentro dele, com o app já do outro lado.
 * Tudo é desenhado a cada quadro da tela, pelo tempo que passou: nada de trocar figura por figura.
 */
class Abre extends View {
    static final int BANANA = 0xFFFFD23F, NOITE = 0xFF07110D;
    private static final int FATIAS = 11, PEDRAS = 12, VAGA = 30;
    private static final float LIGA = .34f, PASSA = .74f; // segundos: acender, atravessar
    private final float d;
    private final boolean noite, parado;
    private final int de; // cor da tela do sistema, de onde a abertura começa
    private final Bitmap[] wave = new Bitmap[8];
    private volatile Bitmap jump, land;
    private volatile boolean todas;
    private final Paint fill = new Paint(1), line = new Paint(1), img = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.ANTI_ALIAS_FLAG), txt = new Paint(1);
    private final Matrix m = new Matrix();
    private final float[] mv = new float[9];
    private final RectF box = new RectF();
    private final Shader[] fora = new Shader[FATIAS], dentro = new Shader[FATIAS];
    private Shader fundo, halo, funil, brilho, pedra, sombra;
    private float w, h, cx, cy, raio, r, diag;
    private float t, sai = -1, toque = 9, giro, gx, gy, alvoX, alvoY;
    private long last;
    private boolean festa, vibrou, convite;
    private Runnable fim;
    private String nome = "Zeca";

    Abre(Context c) { this(c, java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY)); }
    Abre(final Context c, int hora) {
        super(c);
        d = getResources().getDisplayMetrics().density;
        noite = hora < 6 || hora >= 18;
        de = getResources().getColor(R.color.abre, null);
        parado = android.provider.Settings.Global.getFloat(c.getContentResolver(), "animator_duration_scale", 1) == 0;
        setClickable(true);
        setContentDescription("Zeca");
        wave[0] = um(c, "ola_0", R.drawable.ola_0);
        // o resto das figuras chega enquanto o primeiro quadro já está na tela
        new Thread(new Runnable() { public void run() {
            int[] id = {R.drawable.ola_0, R.drawable.ola_1, R.drawable.ola_2, R.drawable.ola_3, R.drawable.ola_4, R.drawable.ola_5, R.drawable.ola_6, R.drawable.ola_7};
            Bitmap[] b = new Bitmap[8]; boolean mine = true;
            for (int i = 1; i < 8; i++) mine &= (b[i] = Look.get(c, "ola_" + i)) != null;
            for (int i = 1; i < 8; i++) wave[i] = mine ? b[i] : res(id[i]);
            Bitmap a = Look.get(c, "abre_0"), z = Look.get(c, "abre_1");
            jump = a != null ? a : mine ? wave[4] : res(R.drawable.abre_0);
            land = z != null ? z : mine ? wave[4] : res(R.drawable.abre_1);
            todas = true;
        }}).start();
        txt.setTextAlign(Paint.Align.CENTER);
        txt.setTypeface(Typeface.create("sans-serif-black", 0));
        line.setStyle(Paint.Style.STROKE);
    }
    private Bitmap um(Context c, String n, int id) { Bitmap b = Look.get(c, n); return b != null ? b : res(id); }
    private Bitmap res(int id) { return BitmapFactory.decodeResource(getResources(), id); }

    /** cor das barras do sistema */
    int tom() { return noite ? NOITE : BANANA; }
    /** espera a digital: o nome dá lugar ao convite */
    void hint(boolean on) {
        if (sai >= 0) return;
        convite = on; nome = on ? "Toque para entrar" : "Zeca";
        setContentDescription(nome); invalidate();
    }
    boolean leaving() { return sai >= 0; }

    /** sai de cena: com festa (acabou de destravar) o anel acende antes; done roda uma vez só */
    void leave(boolean party, Runnable done) {
        if (sai >= 0) return;
        sai = 0; festa = party && todas; fim = done;
        setClickable(false);
        if (parado || !isAttachedToWindow() || getWidth() == 0 || getWindowVisibility() != VISIBLE) { acaba(); return; }
        last = 0;
        postDelayed(new Runnable() { public void run() { acaba(); }}, 2600); // aconteça o que acontecer, a porta abre
        invalidate();
    }
    private void acaba() { if (fim == null) return; Runnable f = fim; fim = null; setVisibility(GONE); f.run(); }

    protected void onWindowVisibilityChanged(int v) { super.onWindowVisibilityChanged(v); last = 0; if (v == VISIBLE) invalidate(); }

    /** o dedo inclina o anel de leve */
    public boolean onTouchEvent(MotionEvent e) {
        int a = e.getActionMasked();
        if (a == MotionEvent.ACTION_DOWN) toque = 0;
        boolean solta = a == MotionEvent.ACTION_UP || a == MotionEvent.ACTION_CANCEL;
        alvoX = solta || h == 0 ? 0 : clamp((cy - e.getY()) / h * 40, -14, 14);
        alvoY = solta || w == 0 ? 0 : clamp((e.getX() - cx) / w * 40, -14, 14);
        return super.onTouchEvent(e);
    }

    private static float clamp(float v, float a, float b) { return v < a ? a : v > b ? b : v; }
    private static float suave(float u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
    private static int mix(int a, int b, float f) {
        f = clamp(f, 0, 1);
        return Color.argb((int) (Color.alpha(a) + (Color.alpha(b) - Color.alpha(a)) * f), (int) (Color.red(a) + (Color.red(b) - Color.red(a)) * f), (int) (Color.green(a) + (Color.green(b) - Color.green(a)) * f), (int) (Color.blue(a) + (Color.blue(b) - Color.blue(a)) * f));
    }
    private static int alfa(int c, float a) { return (c & 0xFFFFFF) | (int) (clamp(a, 0, 1) * 255) << 24; }

    /** ouro polido: do bronze escuro ao reflexo branco, com a faixa escura que o metal reflete */
    private int ouro(float b) {
        int[] c = {0xFF3B1D02, 0xFF7A430A, 0xFFB8740F, 0xFFE9A51E, 0xFFB67410, 0xFFF3B529, 0xFFFFDC68, 0xFFFFF9DC};
        float p = clamp(b, 0, 1) * (c.length - 1); int i = Math.min(c.length - 2, (int) p);
        return mix(c[i], c[i + 1], p - i);
    }

    protected void onSizeChanged(int nw, int nh, int ow, int oh) {
        w = nw; h = nh; cx = w / 2; cy = h * .42f; diag = (float) Math.hypot(w, h);
        raio = Math.min(w * .36f, Math.min(h * .24f, 170 * d)); r = raio * .125f;
        fundo = new RadialGradient(cx, cy, diag * .62f, noite ? new int[]{0xFF1D3A2C, 0xFF0D1F17, NOITE} : new int[]{0xFFFFF0A8, 0xFFFFDB5C, BANANA, 0xFFFFC21F}, noite ? new float[]{0, .45f, 1} : new float[]{0, .34f, .66f, 1}, Shader.TileMode.CLAMP);
        halo = new RadialGradient(0, 0, 1, noite ? new int[]{0x00FFC83D, 0x00FFC83D, 0x88FFC83D, 0x33FFB01F, 0x00FF9A00} : new int[]{0x00FFFFFF, 0x00FFFFFF, 0xDDFFFBE0, 0x66FFF3B0, 0x00FFE680}, new float[]{0, .5f, .6f, .74f, 1}, Shader.TileMode.CLAMP);
        funil = new RadialGradient(0, 0, 1, new int[]{0xFFFFF7CF, 0xFFFFD95E, 0xFF5E9A3E, 0xFF1C5A3A, 0xFF0C2C20, 0xFF061811}, new float[]{0, .12f, .34f, .56f, .82f, 1}, Shader.TileMode.CLAMP);
        brilho = new SweepGradient(0, 0, new int[]{0, 0, 0xEEFFFFFF, 0, 0, 0x99FFFFFF, 0, 0}, new float[]{0, .06f, .1f, .15f, .52f, .56f, .6f, 1});
        pedra = new RadialGradient(-.32f, -.36f, 1.35f, new int[]{0xFFFFFFFF, 0xFF9FF7C6, 0xFF1FA66A, 0xFF053D28}, new float[]{0, .2f, .55f, 1}, Shader.TileMode.CLAMP);
        sombra = new RadialGradient(0, 0, 1, new int[]{0x77000000, 0x33000000, 0}, new float[]{0, .55f, 1}, Shader.TileMode.CLAMP);
        // a luz vem do alto, à esquerda e da frente; cada fatia do anel tem a sua normal
        double claro = noite ? .42 : .3, lx = -.46, ly = -.66, lz = .6;
        int n = 25;
        for (int i = 0; i < FATIAS; i++) {
            double f = fi(i), cf = Math.cos(f), sf = Math.sin(f);
            int[] a = new int[n], b = new int[n];
            for (int k = 0; k < n; k++) {
                double q = 2 * Math.PI * k / (n - 1), c = Math.cos(q), s = Math.sin(q), p = (c * lx + s * ly) * cf * .8;
                a[k] = ouro((float) (claro + .52 * (p + sf * lz)));
                b[k] = ouro((float) (claro - .06 + .52 * (-p + sf * lz)));
            }
            fora[i] = new SweepGradient(0, 0, a, null); dentro[i] = new SweepGradient(0, 0, b, null);
        }
    }
    /** ângulo de cada fatia do tubo, do fundo (-65°) à frente (88°) */
    private static double fi(int i) { return Math.toRadians(-65 + 153.0 * i / (FATIAS - 1)); }

    protected void onDraw(Canvas c) {
        long now = SystemClock.uptimeMillis();
        float dt = last == 0 ? .016f : Math.min(.034f, (now - last) / 1000f); // um engasgo não vira pulo
        last = now;
        passo(dt);
        cena(c);
        if (sai >= 0 && sai > (festa ? LIGA : 0) + PASSA) { if (fim != null) post(new Runnable() { public void run() { acaba(); }}); }
        else if (!parado) postInvalidateOnAnimation();
    }
    /** anda o tempo */
    void passo(float dt) {
        t += dt; toque += dt;
        float solto = 1 - (float) Math.exp(-dt * 9);
        gx += (alvoX - gx) * solto; gy += (alvoY - gy) * solto;
        float a = acende();
        giro += dt * (16 + 520 * a * a);
        if (sai >= 0) {
            sai += dt;
            if (festa && !vibrou && sai > .16f) { vibrou = true; performHapticFeedback(HapticFeedbackConstants.LONG_PRESS, HapticFeedbackConstants.FLAG_IGNORE_GLOBAL_SETTING); }
        }
    }
    private float acende() { return sai < 0 ? 0 : festa ? suave(sai / LIGA) : 1; }
    private float passa() { return sai < 0 ? 0 : clamp((sai - (festa ? LIGA : 0)) / PASSA, 0, 1); }

    private void plano(Canvas c, float ax, float ay, float z, float k) {
        // giro em x e y, depois a perspectiva: quem está longe encolhe
        double x = Math.toRadians(ax), y = Math.toRadians(ay); float cx_ = (float) Math.cos(x), sx = (float) Math.sin(x), cy_ = (float) Math.cos(y), sy = (float) Math.sin(y), D = w * 1.55f;
        mv[0] = cy_; mv[1] = 0; mv[2] = sy * z;
        mv[3] = sx * sy; mv[4] = cx_; mv[5] = -sx * cy_ * z;
        mv[6] = -cx_ * sy / D; mv[7] = sx / D; mv[8] = 1 + cx_ * cy_ * z / D;
        m.setValues(mv);
        c.translate(cx, cy); c.scale(k, k); c.concat(m);
    }
    private void disco(Canvas c, Shader s, float x, float y, float rx, float ry, float a) {
        if (a <= 0) return;
        c.save(); c.translate(x, y); c.scale(rx, ry);
        fill.setShader(s); fill.setAlpha((int) (clamp(a, 0, 1) * 255)); c.drawCircle(0, 0, 1, fill);
        fill.setShader(null); fill.setAlpha(255); c.restore();
    }

    void cena(Canvas c) {
        if (w == 0) return;
        float liga = acende(), vai = passa(), entra = suave(t / .75f), mola = t > .9f ? 1 : 1 + (float) (Math.exp(-6.5 * t) * -Math.cos(9 * t)) * .32f;
        float pulso = toque < .5f ? (float) Math.sin(Math.PI * toque / .5f) * .05f : 0;
        float lisa = 1 - liga, zoom = (float) Math.exp(Math.pow(vai, 1.7) * Math.log(diag / (raio * .55f))), k = (mola + pulso + .06f * liga) * zoom;
        float ax = lisa * (gx + 17 * (float) Math.sin(t * .83f) + 52 * (1 - entra)), ay = lisa * (gy + 29 * (float) Math.sin(t * .74f + .9f) - 70 * (1 - entra));
        float vao = (raio - r * .7f) * k, some = suave(vai / .3f); // o buraco por onde o app aparece

        // fundo: depois que o anel acende, só o que fica fora dele
        fill.setAlpha(255); fill.setShader(fundo); line.setShader(fundo);
        if (vai <= 0) c.drawRect(0, 0, w, h, fill);
        else { float g = diag * 1.6f; line.setAlpha(255); line.setStrokeWidth(g); c.drawCircle(cx, cy, vao + g / 2, line); }
        fill.setShader(null); line.setShader(null);
        if (noite && t < .4f && de != tom()) { fill.setColor(alfa(de, 1 - suave(t / .4f))); c.drawRect(0, 0, w, h, fill); fill.setColor(0xFF000000); }

        // luz em volta
        float pisca = .82f + .18f * (float) Math.sin(t * 1.7f);
        if (vai < .75f) disco(c, halo, cx, cy, raio * 1.75f * k * (1 + .5f * liga), raio * 1.75f * k * (1 + .5f * liga), entra * (pisca + liga) * (1 - vai / .75f) * (noite ? .9f : .8f));
        poeira(c, entra * (1 - vai), false);
        // sombra do anel no fundo
        if (vai <= 0) { c.save(); c.translate(gy * -d * .6f - ay * d * .25f, 13 * d); plano(c, ax, ay, r, k); for (int i = 0; i < 4; i++) { line.setColor(alfa(noite ? 0xFF000000 : 0xFF8A4B00, (noite ? .13f : .085f) * entra * lisa)); line.setStrokeWidth(r * (2.1f + i * .55f)); c.drawCircle(0, 0, raio, line); } c.restore(); }

        // dentro do anel: um caminho de luz que vai para o fundo da mata
        if (some < 1) {
            c.save(); plano(c, ax, ay, r * .5f, k);
            disco(c, funil, 0, 0, raio - r * .45f, raio - r * .45f, 1 - some);
            c.restore();
            for (int i = 0; i < 6; i++) {
                float p = (i / 6f + t * (.07f + .5f * liga)) % 1, z = (1 - p) * raio * .95f;
                c.save(); plano(c, ax, ay, z, k);
                line.setStrokeWidth(r * (.18f + .2f * p)); line.setColor(alfa(mix(0xFFFFE07A, 0xFF7BE08C, p), (float) Math.sin(Math.PI * p) * .5f * (1 - some) * entra * entra));
                c.drawCircle(0, 0, (raio - r) * (.36f + .58f * p), line); c.restore();
            }
        }

        // o anel: fatias do tubo, do fundo para a frente, cada uma com a sua luz
        if (vai < .97f) {
            float vis = 1 - suave((vai - .55f) / .4f);
            for (int i = 0; i < FATIAS; i++) {
                double f = fi(i); float meia = (float) Math.cos(f) * r, z = -(float) Math.sin(f) * r;
                c.save(); plano(c, ax, ay, z, k);
                line.setStrokeWidth(meia + .6f); line.setAlpha((int) (255 * vis));
                line.setShader(fora[i]); c.drawCircle(0, 0, raio + meia / 2, line);
                line.setShader(dentro[i]); c.drawCircle(0, 0, raio - meia / 2, line);
                line.setShader(null); c.restore();
            }
            // reflexo que corre, frisos e pedras que giram com o anel
            c.save(); plano(c, ax, ay, -r, k);
            line.setAlpha((int) (255 * vis));
            c.save(); c.rotate(-t * 46 - giro * liga); line.setShader(brilho); line.setStrokeWidth(r * .5f); c.drawCircle(0, 0, raio - r * .12f, line); line.setShader(null); c.restore();
            for (int i = 0; i < PEDRAS; i++) {
                double q = Math.toRadians(giro + i * 360f / PEDRAS);
                float x = (float) Math.cos(q) * raio, y = (float) Math.sin(q) * raio, g = r * (i % 3 == 0 ? .5f : .26f);
                fill.setColor(alfa(0xFF4A2703, vis)); c.drawCircle(x, y + g * .12f, g * 1.28f, fill);
                fill.setColor(alfa(0xFFFFE28A, vis)); c.drawCircle(x, y, g * 1.12f, fill);
                fill.setColor(0xFF000000);
                disco(c, pedra, x, y, g, g, vis);
            }
            c.restore();
            // aceso
            if (liga > 0) {
                c.save(); plano(c, ax, ay, -r, k);
                line.setColor(alfa(0xFFFFF6CC, liga * .34f * vis)); line.setStrokeWidth(r * (1.1f + .9f * liga)); c.drawCircle(0, 0, raio, line);
                line.setColor(alfa(0xFFFFFFFF, liga * .9f * vis)); line.setStrokeWidth(r * .34f); c.drawCircle(0, 0, raio, line);
                c.restore();
                raios(c, liga * (1 - vai), k);
            }
        }

        // o Zeca: respira o tempo todo, acena de vez em quando; na digital pula para dentro
        Bitmap b = wave[0];
        float ciclo = t % 5.2f; int q = ciclo > .7f && ciclo < 2.46f && todas ? (int) ((ciclo - .7f) / .11f) % 8 : 0;
        if (wave[q] != null) b = wave[q];
        float ar = (float) Math.sin(t * 2.5f), z = raio * 2f * (mola + pulso), ex = 1 + .012f * ar, ey = 1 - .016f * ar, base = cy + raio * .9f * mola, x = cx + z * .055f + ay * d * .35f, vira = (float) Math.sin(t * 1.25f) * 1.6f, a = clamp(t / .18f, 0, 1);
        if (sai >= 0) {
            if (festa && vai <= 0) { float u = sai / LIGA; ex = 1 + .13f * (float) Math.sin(Math.PI * u); ey = 1 - .19f * (float) Math.sin(Math.PI * u); if (land != null) b = land; vira = 0; }
            else { float u = clamp(vai / .62f, 0, 1), e = 1 - u * .82f; if (festa && jump != null) b = jump; z *= e; base = base + (cy + z * .45f - base) * suave(u) - (float) Math.sin(Math.PI * u) * raio * .55f; vira = festa ? 360 * suave(u) : 0; a = 1 - suave((u - .55f) / .45f); }
        }
        if (vai < .2f) disco(c, sombra, x, cy + raio * .93f * mola, z * .3f, r * .5f, a * .8f * (1 - vai * 5));
        if (a > 0 && b != null) {
            c.save(); c.translate(x, base); c.rotate(vira, 0, -z * .42f); c.scale(ex, ey);
            box.set(-z / 2, -z * .93f, z / 2, z * .07f); img.setAlpha((int) (a * 255)); c.drawBitmap(b, null, box, img); c.restore();
        }
        poeira(c, entra * (1 - vai), true);

        // nome ou convite
        float ta = clamp((t - .25f) / .35f, 0, 1) * (1 - liga);
        if (ta > 0) {
            if (convite) ta *= .72f + .28f * (float) Math.sin(t * 3.4f);
            float sp = getResources().getConfiguration().fontScale * d;
            txt.setTextSize(Math.min(convite ? 25 * sp : 46 * sp, w * .12f)); txt.setColor(alfa(noite ? 0xFFFFE9A8 : 0xFF2D2200, ta));
            c.drawText(nome, cx, cy + raio + r * 2 + 62 * d + (1 - suave((t - .2f) / .5f)) * 18 * d, txt);
        }
    }

    /** pontinhos de luz em várias distâncias: os da frente passam mais depressa */
    private void poeira(Canvas c, float a, boolean frente) {
        if (a <= 0) return;
        for (int i = 0; i < VAGA; i++) {
            float f = (i * .618f) % 1, longe = .25f + .75f * ((i * .377f) % 1);
            if (longe > .72f != frente) continue;
            float u = (f + t * .035f * longe + 1) % 1, x = ((i * .7548f) % 1) * w + (float) Math.sin(t * .5f + i) * 14 * d + gy * longe * 2 * d, y = h * (1.05f - 1.1f * u), s = (1 + 2.6f * longe) * d, v = a * (float) Math.sin(Math.PI * u) * (.45f + .55f * (float) Math.sin(t * 1.9f + i * 2.1f) * .5f + .2f);
            int k = noite ? 0xFFFFD25A : 0xFFFFFFFF;
            fill.setColor(alfa(k, v * .22f)); c.drawCircle(x, y, s * 2.6f, fill);
            fill.setColor(alfa(k, v * .9f)); c.drawCircle(x, y, s * .8f, fill);
        }
        fill.setColor(0xFF000000);
    }
    /** faíscas que saem do anel quando ele acende */
    private void raios(Canvas c, float a, float k) {
        if (!festa || a <= 0) return;
        line.setStrokeCap(Paint.Cap.ROUND);
        for (int i = 0; i < 26; i++) {
            double q = i * 2.399963; float u = clamp((sai - .12f - (i % 5) * .02f) / .5f, 0, 1);
            if (u <= 0 || u >= 1) continue;
            float e = 1 - (1 - u) * (1 - u), a0 = raio * k + raio * 1.1f * e, a1 = a0 + raio * .3f * (1 - u) * ((i % 3 + 2) / 3f), co = (float) Math.cos(q), si = (float) Math.sin(q);
            line.setStrokeWidth((i % 3 + 1.6f) * d); line.setColor(alfa(i % 2 == 0 ? 0xFFFFF3BE : noite ? 0xFFFFB82E : 0xFFFFFFFF, (1 - u) * clamp(a * 1.4f, 0, 1)));
            c.drawLine(cx + co * a0, cy + si * a0, cx + co * a1, cy + si * a1, line);
        }
        line.setStrokeCap(Paint.Cap.BUTT);
    }
}
