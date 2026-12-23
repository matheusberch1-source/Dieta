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

    // uma cópia por versão do APK: instalar um APK novo descarta as atualizações antigas
    private File saved() { return new File(getFilesDir(), "app-18.html"); }
    private File previous() { return new File(getFilesDir(), "app-18.anterior.html"); }
    private volatile boolean booted;
    // trava: digital, rosto ou senha do próprio celular
    private static final long LOCK_AFTER = 5 * 60 * 1000;
    private boolean locked, askingLock, lockCancelled;
    private long leftAt;
    private Intent held;                 // o que chegou enquanto estava trancado
    private volatile String startAt = ""; // atalho do ícone: treino ou corrida
    private String heard; // fala recebida antes de a página ficar pronta

    private static byte[] bytes(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
        in.close();
        return out.toByteArray();
    }

    private void open() {
        booted = false;
        if (saved().exists()) {
            try {
                web.loadDataWithBaseURL(PAGE, new String(bytes(new FileInputStream(saved())), "UTF-8"), "text/html", "UTF-8", null);
                // se a versão baixada não abrir, volta sozinho para a anterior
                web.postDelayed(new Runnable() { public void run() {
                    if (!booted && saved().exists()) { rollbackNow(); Toast.makeText(Main.this, "A atualização falhou. Voltei para a anterior.", Toast.LENGTH_LONG).show(); }
                }}, 40000);
                return;
            } catch (IOException e) { saved().delete(); }
        }
        web.loadUrl(PAGE);
    }

    private void rollbackNow() {
        saved().delete();
        if (previous().exists()) previous().renameTo(saved());
        web.removeCallbacks(null);
        open();
    }

    private byte[] fetch(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url + "?t=" + System.currentTimeMillis()).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        if (c.getResponseCode() != 200) throw new IOException("erro " + c.getResponseCode());
        return bytes(c.getInputStream());
    }

    private void download() {
        String error = null;
        try {
            byte[] html = fetch(SOURCE);
            byte[] sig = fetch(SOURCE + ".sig");
            if (!Safe.verify(html, sig)) error = "Assinatura não confere. Nada foi instalado; tente de novo em alguns minutos.";
            else {
                File tmp = new File(getFilesDir(), "tmp.html");
                FileOutputStream f = new FileOutputStream(tmp);
                f.write(html);
                f.close();
                boolean same = saved().exists() && java.util.Arrays.equals(bytes(new FileInputStream(saved())), html);
                if (!same) {
                    if (saved().exists()) saved().renameTo(previous());
                    else {
                        // guarda a versão que veio no APK para poder voltar
                        FileOutputStream out = new FileOutputStream(previous());
                        out.write(bytes(getAssets().open("app.html")));
                        out.close();
                    }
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

    private String backupState(String error) {
        android.content.SharedPreferences p = getSharedPreferences("app", 0);
        try {
            return new JSONObject().put("on", p.getString("bkUri", null) != null).put("last", p.getString("bkLast", ""))
                .put("error", p.getString("bkError", "")).toString();
        } catch (org.json.JSONException e) { return "{}"; }
    }

    private void writeBackup(String json) {
        android.content.SharedPreferences p = getSharedPreferences("app", 0);
        String uri = p.getString("bkUri", null);
        if (uri == null || json.length() < 3) return; // nunca troca um backup por um vazio
        try {
            OutputStream out = getContentResolver().openOutputStream(Uri.parse(uri), "wt");
            out.write(json.getBytes("UTF-8"));
            out.close();
            p.edit().putString("bkLast", new java.text.SimpleDateFormat("dd/MM HH:mm", java.util.Locale.US).format(new java.util.Date())).putString("bkError", "").apply();
        } catch (Exception e) { p.edit().putString("bkError", "Não consegui gravar. Escolha o arquivo de novo.").apply(); }
    }

    public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            // a ponte com o Android só vale para a página do app
            public boolean shouldOverrideUrlLoading(WebView v, String url) { return true; }
            public WebResourceResponse shouldInterceptRequest(WebView v, String url) { return Cache.get(Main.this, url); }
        });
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
            @JavascriptInterface public void booted() {
                booted = true;
                runOnUiThread(new Runnable() { public void run() { if (heard != null) { String t = heard; heard = null; speech(t); } }});
            }
            @JavascriptInterface public void panel(final String json) { runOnUiThread(new Runnable() { public void run() { Widget.panel(Main.this, json); }}); }
            @JavascriptInterface public String start() { String s = startAt; startAt = ""; return s; }
            @JavascriptInterface public String lockState() { return !keyguard().isDeviceSecure() ? "sem" : lockOn() ? "on" : "off"; }
            @JavascriptInterface public void lockSet(boolean on) {
                getSharedPreferences("app", 0).edit().putBoolean("lock", on).commit();
                runOnUiThread(new Runnable() { public void run() { hideRecents(); }});
            }
            @JavascriptInterface public void bars(final String color) {
                runOnUiThread(new Runnable() { public void run() {
                    try { int k = android.graphics.Color.parseColor(color); getWindow().setStatusBarColor(k); getWindow().setNavigationBarColor(k); web.setBackgroundColor(k); }
                    catch (IllegalArgumentException e) { /* cor inválida */ }
                }});
            }
            @JavascriptInterface public void voice(double r) { float v = (float) Math.max(.5, Math.min(2, r)); Parrot.rate = v; Voice.pitch(v); getSharedPreferences("app", 0).edit().putFloat("voz", v).apply(); }
            @JavascriptInterface public void parrot(final boolean yes) {
                runOnUiThread(new Runnable() { public void run() {
                    if (!yes) { parrot.stop(); return; }
                    if (ask("android.permission.RECORD_AUDIO", 15)) startParrot();
                }});
            }
            @JavascriptInterface public void hush() { Voice.hush(); }
            @JavascriptInterface public void look(String name, String png) { Look.put(Main.this, name, png); }
            @JavascriptInterface public boolean lookDone() {
                if (!Look.done(Main.this)) return false;
                runOnUiThread(new Runnable() { public void run() { Widget.refresh(Main.this); }});
                return true;
            }
            @JavascriptInterface public String stickers(String name, String tray, String json) {
                try { Stickers.save(Main.this, name, tray, json); }
                catch (Exception e) { return "Não consegui salvar as figurinhas."; }
                runOnUiThread(new Runnable() { public void run() { addStickers(); }});
                return "";
            }
            @JavascriptInterface public String wake() { return Wake.state(Main.this); }
            @JavascriptInterface public void wakeSet(final boolean on, final int h, final int m, final int days, final String says) {
                runOnUiThread(new Runnable() { public void run() { Wake.set(Main.this, on, h, m, days, says); if (on) askAlarmPermissions(); }});
            }
            @JavascriptInterface public void wakeTest() {
                runOnUiThread(new Runnable() { public void run() { askAlarmPermissions(); Wake.test(Main.this); }});
            }
            @JavascriptInterface public String pending() { return Alarms.pending(Main.this); }
            @JavascriptInterface public void slots(final String json) { runOnUiThread(new Runnable() { public void run() { Alarms.slots(Main.this, json); }}); }
            @JavascriptInterface public void slotsDone(String day, String ids) { Alarms.done(Main.this, day, ids); }
            @JavascriptInterface public void notifyAsk() {
                runOnUiThread(new Runnable() { public void run() { if (android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10); }});
            }
            @JavascriptInterface public void workout(final String json) {
                runOnUiThread(new Runnable() { public void run() {
                    if (!json.isEmpty() && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Zeca.workout(Main.this, json);
                }});
            }
            @JavascriptInterface public void ghost(String json) { RunService.ghost(json); }
            @JavascriptInterface public void shareImage(final String png) { new Thread(new Runnable() { public void run() { share(png); }}).start(); }
            @JavascriptInterface public boolean canRollback() { return previous().exists(); }
            @JavascriptInterface public void rollback() { runOnUiThread(new Runnable() { public void run() { rollbackNow(); }}); }
            @JavascriptInterface public boolean secretSet(String v) { return Safe.put(Main.this, v); }
            @JavascriptInterface public String secretGet() { return Safe.get(Main.this); }
            @JavascriptInterface public String backupState() { return Main.this.backupState(""); }
            @JavascriptInterface public void backupWrite(String json) { writeBackup(json); }
            @JavascriptInterface public void backupChoose() {
                runOnUiThread(new Runnable() { public void run() {
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, "cyberchomp-backup.json");
                    try { startActivityForResult(i, 4); } catch (Exception e) { Toast.makeText(Main.this, "Não há app de arquivos.", Toast.LENGTH_LONG).show(); }
                }});
            }
            @JavascriptInterface public void mascot(final String mood, final int days) {
                runOnUiThread(new Runnable() { public void run() { Widget.mascot(Main.this, mood, days); }});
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
            @JavascriptInterface public void runPlan(String json) { RunService.plan(json); }
            @JavascriptInterface public boolean runVoiceOn() { return RunService.voiceOn(Main.this); }
            @JavascriptInterface public void runVoice(boolean on) { getSharedPreferences("app", 0).edit().putBoolean("runVoice", on).commit(); }
            @JavascriptInterface public void rest(final int seconds) {
                runOnUiThread(new Runnable() { public void run() {
                    if (seconds > 0 && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Rest.start(Main.this, seconds);
                }});
            }
            @JavascriptInterface public void say(String text) { Voice.say(Main.this, text); }
            @JavascriptInterface public void listen(final String prompt) { runOnUiThread(new Runnable() { public void run() { Main.this.listen(prompt); }}); }
            @JavascriptInterface public String healthState() {
                return android.os.Build.VERSION.SDK_INT < 34 ? "velho" : Health.any(Main.this) ? "ligado" : "desligado";
            }
            @JavascriptInterface public void healthSync(final boolean asked) {
                if (android.os.Build.VERSION.SDK_INT < 34) return;
                runOnUiThread(new Runnable() { public void run() {
                    if (Health.any(Main.this)) readHealth(asked);
                    else if (asked) requestPermissions(Health.PERMISSIONS, 14);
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
                runOnUiThread(new Runnable() { public void run() { Main.this.listen("O que você comeu?"); }});
            }
        }, "Android");
        setContentView(web);
        Creatina.resume(this);
        Wake.resume(this);
        locked = lockOn() && keyguard().isDeviceSecure();
        if (locked) web.setVisibility(android.view.View.INVISIBLE);
        hideRecents();
        if (state == null) receive(getIntent());
        open();
    }

    private final Parrot parrot = new Parrot();
    private boolean front;
    private void startParrot() {
        if (!front) { parrotSays("parado", "null"); return; }
        parrot.start(new Parrot.Say() { public void now(String state, String env) { parrotSays(state, env); }});
    }
    private void parrotSays(final String state, final String env) {
        runOnUiThread(new Runnable() { public void run() { web.evaluateJavascript("self.onParrot&&onParrot('" + state + "'," + env + ")", null); }});
    }
    protected void onPause() { super.onPause(); front = false; parrot.stop(); }

    // o botão voltar fecha primeiro o que estiver aberto dentro do app
    public void onBackPressed() {
        if (!booted || locked) { moveTaskToBack(true); return; }
        web.evaluateJavascript("!!(self.onBack&&onBack())", new ValueCallback<String>() { public void onReceiveValue(String v) {
            if (!"true".equals(v)) moveTaskToBack(true);
        }});
    }

    private android.app.KeyguardManager keyguard() { return (android.app.KeyguardManager) getSystemService(KEYGUARD_SERVICE); }
    private boolean lockOn() { return getSharedPreferences("app", 0).getBoolean("lock", false); }
    private void hideRecents() { if (android.os.Build.VERSION.SDK_INT >= 33) setRecentsScreenshotEnabled(!lockOn()); }

    protected void onStop() { super.onStop(); if (!locked) leftAt = android.os.SystemClock.elapsedRealtime(); }

    protected void onStart() {
        super.onStart();
        if (!locked && leftAt > 0 && lockOn() && keyguard().isDeviceSecure() && android.os.SystemClock.elapsedRealtime() - leftAt > LOCK_AFTER) {
            locked = true;
            web.setVisibility(android.view.View.INVISIBLE);
        }
    }

    protected void onResume() {
        super.onResume();
        front = true;
        if (lockCancelled) { lockCancelled = false; return; }
        if (!locked || askingLock) return;
        Intent i = keyguard().createConfirmDeviceCredentialIntent("Cyberchomp", "Confirme que é você");
        if (i == null) { unlock(); return; } // o bloqueio do celular foi removido
        askingLock = true;
        startActivityForResult(i, 6);
    }

    private void unlock() {
        locked = false;
        web.setVisibility(android.view.View.VISIBLE);
        if (held != null) { Intent i = held; held = null; receive(i); }
    }
    protected void onNewIntent(Intent i) { super.onNewIntent(i); receive(i); }

    // imagem recebida pelo "Compartilhar": reduz e entrega para a página buscar
    private void receive(Intent i) {
        if (locked) { held = i; return; }
        String a = i == null || i.getAction() == null ? "" : i.getAction();
        // botões do widget e atalhos do ícone; reabrir pelos recentes não repete
        if (a.equals("voz") || a.equals("foto") || a.equals("treino") || a.equals("corrida")) {
            if ((i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
            if (a.equals("voz")) listen("O que você comeu?");
            else if (a.equals("foto")) {
                try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 5); }
                catch (Exception e) { Toast.makeText(this, "Não há app de fotos.", Toast.LENGTH_LONG).show(); }
            } else {
                startAt = a;
                if (booted) web.evaluateJavascript("self.takeStart&&takeStart()", null);
            }
            return;
        }
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        photo((Uri) i.getParcelableExtra(Intent.EXTRA_STREAM));
    }

    private void photo(Uri uri) {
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

    private void speech(String text) {
        if (!booted) { heard = text; return; }
        web.evaluateJavascript("onSpeech(" + JSONObject.quote(text) + ")", null);
    }

    /** salva a imagem em Imagens/Cyberchomp e abre o compartilhar */
    private void share(String png) {
        String error = null;
        if (android.os.Build.VERSION.SDK_INT < 29) error = "Compartilhar precisa do Android 10 ou mais novo.";
        else try {
            android.content.ContentValues v = new android.content.ContentValues();
            v.put("_display_name", "cyberchomp-" + System.currentTimeMillis() + ".png");
            v.put("mime_type", "image/png");
            v.put("relative_path", "Pictures/Cyberchomp");
            Uri uri = getContentResolver().insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            OutputStream out = getContentResolver().openOutputStream(uri);
            out.write(Base64.decode(png, Base64.DEFAULT));
            out.close();
            startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), "Compartilhar"));
        } catch (Exception e) { error = "Não consegui salvar a imagem."; }
        final String msg = error;
        if (msg != null) runOnUiThread(new Runnable() { public void run() { Toast.makeText(Main.this, msg, Toast.LENGTH_LONG).show(); }});
    }

    private void listen(String prompt) {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "pt-BR");
        i.putExtra(RecognizerIntent.EXTRA_PROMPT, prompt);
        try { startActivityForResult(i, 1); }
        catch (Exception e) { Toast.makeText(this, "Voz indisponível. Use o microfone do teclado.", Toast.LENGTH_LONG).show(); }
    }

    /** o WhatsApp mostra o pacote e pede a confirmação da pessoa */
    private void addStickers() {
        Intent i = new Intent("com.whatsapp.intent.action.ENABLE_STICKER_PACK").putExtra("sticker_pack_id", Stickers.PACK)
            .putExtra("sticker_pack_authority", Stickers.AUTHORITY).putExtra("sticker_pack_name", getSharedPreferences("app", 0).getString("figN", "Zeca"));
        try { startActivityForResult(i, 7); }
        catch (android.content.ActivityNotFoundException e) { Toast.makeText(this, "Não achei o WhatsApp neste celular.", Toast.LENGTH_LONG).show(); }
    }

    private void readHealth(boolean asked) {
        Health.read(this, asked, new Health.Done() { public void result(final String json) {
            runOnUiThread(new Runnable() { public void run() { web.evaluateJavascript("self.onHealth&&onHealth(" + json + ")", null); }});
        }});
    }

    private boolean ask(String permission, int code) {
        if (checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED) return true;
        requestPermissions(new String[]{permission}, code);
        return false;
    }

    public void onRequestPermissionsResult(int code, String[] p, int[] r) {
        if (code == 14) {
            if (Health.any(this)) readHealth(true);
            else Toast.makeText(this, "Sem permissão. Libere em Configurações → Health Connect → Permissões de apps → Cyberchomp.", Toast.LENGTH_LONG).show();
            return;
        }
        if (code == 15) {
            if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) web.postDelayed(new Runnable() { public void run() { startParrot(); }}, 300);
            else parrotSays("negado", "null");
            return;
        }
        if (r.length == 0 || r[0] != PackageManager.PERMISSION_GRANTED) return;
        if (code == 11) readSteps();
        if (code == 13) startRun();
    }

    private void askAlarmPermissions() {
        if (android.os.Build.VERSION.SDK_INT >= 33 && !ask("android.permission.POST_NOTIFICATIONS", 10)) return;
        if (android.os.Build.VERSION.SDK_INT >= 34) try {
            android.app.NotificationManager nm = (android.app.NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (!(Boolean) nm.getClass().getMethod("canUseFullScreenIntent").invoke(nm)) {
                Toast.makeText(this, "Ative para o lembrete tocar em tela cheia", Toast.LENGTH_LONG).show();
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
        if (req == 6) {
            askingLock = false;
            if (res == RESULT_OK) unlock(); else { lockCancelled = true; moveTaskToBack(true); }
            return;
        }
        if (req == 7) {
            String why = data == null ? null : data.getStringExtra("validation_error");
            if (why != null) Toast.makeText(this, "O WhatsApp recusou o pacote: " + why, Toast.LENGTH_LONG).show();
            return;
        }
        if (req == 5) { if (res == RESULT_OK && data != null) photo(data.getData()); return; }
        if (req == 4) {
            if (res != RESULT_OK || data == null || data.getData() == null) return;
            Uri uri = data.getData();
            getContentResolver().takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            getSharedPreferences("app", 0).edit().putString("bkUri", uri.toString()).putString("bkLast", "").apply();
            web.evaluateJavascript("self.onBackupChosen&&onBackupChosen()", null);
            return;
        }
        if (req == 3) { if (picker != null) picker.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data)); picker = null; return; }
        if (req != 1 || res != RESULT_OK || data == null) return;
        ArrayList<String> r = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        if (r != null && !r.isEmpty()) speech(r.get(0));
    }
}
