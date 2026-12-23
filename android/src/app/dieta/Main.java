package app.dieta;
import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.speech.RecognizerIntent;
import android.webkit.*;
import android.widget.Toast;
import org.json.JSONObject;
import java.util.ArrayList;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.util.Base64;
import android.content.pm.PackageManager;
import android.hardware.*;

public class Main extends Activity {
    private static final String PAGE = "file:///android_asset/app.html";
    private static final String SOURCE = "https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/app.html";
    private WebView web;
    private ValueCallback<Uri[]> picker;
    private volatile String shared = "";

    // uma cópia por versão do APK: instalar um APK novo descarta a atualização antiga
    private File saved() { return new File(getFilesDir(), "app-8.html"); }

    private static String text(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
        in.close();
        return out.toString("UTF-8");
    }

    private void open() {
        if (saved().exists()) {
            try { web.loadDataWithBaseURL(PAGE, text(new FileInputStream(saved())), "text/html", "UTF-8", null); return; }
            catch (IOException e) { saved().delete(); }
        }
        web.loadUrl(PAGE);
    }

    private void download() {
        String error = null;
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(SOURCE + "?t=" + System.currentTimeMillis()).openConnection();
            c.setConnectTimeout(15000);
            c.setReadTimeout(30000);
            if (c.getResponseCode() != 200) error = "Atualização não encontrada (erro " + c.getResponseCode() + ").";
            else {
                String html = text(c.getInputStream());
                if (!html.startsWith("<!DOCTYPE html>") || !html.trim().endsWith("</html>")) error = "Arquivo incompleto. Tente de novo.";
                else {
                    File tmp = new File(getFilesDir(), "tmp.html");
                    FileOutputStream f = new FileOutputStream(tmp);
                    f.write(html.getBytes("UTF-8"));
                    f.close();
                    if (!tmp.renameTo(saved())) error = "Não consegui salvar.";
                }
            }
        } catch (IOException e) { error = "Sem conexão. Tente de novo."; }
        final String msg = error;
        runOnUiThread(new Runnable() { public void run() {
            if (msg != null) { web.evaluateJavascript("onUpdateError(" + JSONObject.quote(msg) + ")", null); return; }
            open();
            Toast.makeText(Main.this, "App atualizado", Toast.LENGTH_SHORT).show();
        }});
    }
    public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.setWebChromeClient(new WebChromeClient() {
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (picker != null) picker.onReceiveValue(null);
                picker = callback;
                try { startActivityForResult(params.createIntent(), 3); }
                catch (Exception e) { picker = null; return false; }
                return true;
            }
        });
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void update() { new Thread(new Runnable() { public void run() { download(); } }).start(); }
            @JavascriptInterface public String shared() { String s = shared; shared = ""; return s; }
            @JavascriptInterface public boolean remindersOn() { return Alarms.on(Main.this); }
            @JavascriptInterface public void reminders(final boolean on) {
                runOnUiThread(new Runnable() { public void run() {
                    if (on && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Alarms.set(Main.this, on);
                }});
            }
            @JavascriptInterface public void widget(final String a, final String b) {
                runOnUiThread(new Runnable() { public void run() { Widget.save(Main.this, a, b); }});
            }
            @JavascriptInterface public void steps() {
                runOnUiThread(new Runnable() { public void run() {
                    if (android.os.Build.VERSION.SDK_INT >= 29 && !ask("android.permission.ACTIVITY_RECOGNITION", 11)) return;
                    readSteps();
                }});
            }
            @JavascriptInterface public String creatine() { return Creatina.state(Main.this); }
            @JavascriptInterface public void creatineSet(final boolean on, final int h, final int m) {
                runOnUiThread(new Runnable() { public void run() { Creatina.set(Main.this, on, h, m); if (on) askAlarmPermissions(); }});
            }
            @JavascriptInterface public void creatineTook(boolean yes) { Creatina.took(Main.this, yes); }
            @JavascriptInterface public void creatineTest() {
                runOnUiThread(new Runnable() { public void run() { askAlarmPermissions(); Creatina.test(Main.this); }});
            }
            @JavascriptInterface public String runState() { return RunService.state(); }
            @JavascriptInterface public void runStart() {
                runOnUiThread(new Runnable() { public void run() {
                    if (ask("android.permission.ACCESS_FINE_LOCATION", 13)) startRun();
                }});
            }
            @JavascriptInterface public void runPause(boolean p) { RunService.pause(p); }
            @JavascriptInterface public void runStop() { stopService(new Intent(Main.this, RunService.class)); }
            @JavascriptInterface public void keepOn(final boolean on) {
                runOnUiThread(new Runnable() { public void run() {
                    if (on) getWindow().addFlags(128); else getWindow().clearFlags(128);
                }});
            }
            @JavascriptInterface public void speak() {
                runOnUiThread(new Runnable() { public void run() {
                    Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "pt-BR");
                    i.putExtra(RecognizerIntent.EXTRA_PROMPT, "O que você comeu?");
                    try { startActivityForResult(i, 1); }
                    catch (Exception e) { Toast.makeText(Main.this, "Voz indisponível. Use o microfone do teclado.", Toast.LENGTH_LONG).show(); }
                }});
            }
        }, "Android");
        setContentView(web);
        Creatina.resume(this);
        if (state == null) receive(getIntent());
        open();
    }
    protected void onNewIntent(Intent i) { super.onNewIntent(i); receive(i); }

    // imagem recebida pelo "Compartilhar": reduz e entrega para a página buscar
    private void receive(Intent i) {
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        Uri uri = i.getParcelableExtra(Intent.EXTRA_STREAM);
        // só conteúdo de outros apps, nunca um caminho de arquivo (poderia apontar para dados do próprio app)
        if (uri == null || !"content".equals(uri.getScheme())) return;
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            InputStream in = getContentResolver().openInputStream(uri);
            BitmapFactory.decodeStream(in, null, o);
            in.close();
            o.inSampleSize = 1;
            while (Math.max(o.outWidth, o.outHeight) / o.inSampleSize > 2000) o.inSampleSize *= 2;
            o.inJustDecodeBounds = false;
            in = getContentResolver().openInputStream(uri);
            Bitmap b = BitmapFactory.decodeStream(in, null, o);
            in.close();
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            b.compress(Bitmap.CompressFormat.JPEG, 85, out);
            shared = Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
            if (web.getUrl() != null) web.evaluateJavascript("self.checkShared&&checkShared()", null);
        } catch (Exception e) { Toast.makeText(this, "Não consegui abrir a imagem", Toast.LENGTH_LONG).show(); }
    }

    private boolean ask(String permission, int code) {
        if (checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED) return true;
        requestPermissions(new String[]{permission}, code);
        return false;
    }

    public void onRequestPermissionsResult(int code, String[] p, int[] r) {
        if (r.length == 0 || r[0] != PackageManager.PERMISSION_GRANTED) return;
        if (code == 11) readSteps();
        if (code == 13) startRun();
    }

    private void askAlarmPermissions() {
        if (android.os.Build.VERSION.SDK_INT >= 33 && !ask("android.permission.POST_NOTIFICATIONS", 10)) return;
        if (android.os.Build.VERSION.SDK_INT >= 34) try {
            android.app.NotificationManager nm = (android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (!(Boolean) nm.getClass().getMethod("canUseFullScreenIntent").invoke(nm)) {
                Toast.makeText(this, "Ative para a creatina tocar em tela cheia", Toast.LENGTH_LONG).show();
                startActivity(new Intent("android.settings.MANAGE_APP_USE_FULL_SCREEN_INTENT", Uri.parse("package:" + getPackageName())));
            }
        } catch (Exception e) { /* sem a tela cheia, a notificação ainda toca */ }
    }

    private void startRun() {
        android.location.LocationManager lm = (android.location.LocationManager) getSystemService(LOCATION_SERVICE);
        if (!lm.isProviderEnabled(android.location.LocationManager.GPS_PROVIDER)) {
            Toast.makeText(this, "Ligue a localização do celular e tente de novo.", Toast.LENGTH_LONG).show();
            return;
        }
        startService(new Intent(this, RunService.class));
        if (android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
    }

    // o sensor conta desde que o celular ligou: guarda a primeira leitura do dia como zero
    private void readSteps() {
        final SensorManager sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        Sensor s = sm.getDefaultSensor(19);
        if (s == null) return;
        sm.registerListener(new SensorEventListener() {
            public void onSensorChanged(SensorEvent e) {
                sm.unregisterListener(this);
                int total = (int) e.values[0];
                android.content.SharedPreferences p = getSharedPreferences("app", 0);
                boolean sameDay = Widget.today().equals(p.getString("sd", ""));
                int base = p.getInt("sb", total), before = sameDay ? p.getInt("sn", 0) : 0;
                if (!sameDay) base = total;
                else if (total < base) base = total - before; // celular reiniciou
                int today = total - base;
                p.edit().putString("sd", Widget.today()).putInt("sb", base).putInt("sn", today).apply();
                web.evaluateJavascript("self.onSteps&&onSteps(" + today + ")", null);
            }
            public void onAccuracyChanged(Sensor x, int a) {}
        }, s, SensorManager.SENSOR_DELAY_NORMAL);
    }

    protected void onActivityResult(int req, int res, Intent data) {
        if (req == 3) { if (picker != null) picker.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data)); picker = null; return; }
        if (req != 1 || res != RESULT_OK || data == null) return;
        ArrayList<String> r = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        if (r != null && !r.isEmpty()) web.evaluateJavascript("onSpeech(" + JSONObject.quote(r.get(0)) + ")", null);
    }
}
