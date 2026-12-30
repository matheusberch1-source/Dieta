package app.dieta;
import android.app.Activity;
import android.content.ClipData;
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

public class Tela extends Activity {
    private static final String PAGE = "file:///android_asset/app.html";
    private static final String SOURCE = "https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/app.html";
    private WebView web;
    private ValueCallback<Uri[]> picker;
    private volatile String shared = "";
    private volatile Uri[] picked = {}; // últimas imagens escolhidas, para o Android abrir as que a página não abre

    // a página baixada pelo botão Atualizar. Instalar um APK igual ou mais novo que ela descarta a cópia (ver sobra)
    private File saved() { return new File(getFilesDir(), "app-24.html"); }
    private File previous() { return new File(getFilesDir(), "app-24.anterior.html"); }
    private volatile boolean booted;
    private int opening; // qual abertura está valendo
    // trava: digital, rosto ou senha do próprio celular
    private static final long LOCK_AFTER = 5 * 60 * 1000;
    private boolean locked, askingLock, lockCancelled;
    private long leftAt;
    private Intent held;                 // o que chegou enquanto estava trancado
    private volatile String startAt = ""; // atalho do ícone: treino ou corrida
    private String heard; // fala recebida antes de a página ficar pronta

    private static byte[] bytes(InputStream in) throws IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream(Math.max(8192, in.available()));
        byte[] buf = new byte[65536];
        for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
        in.close();
        return out.toByteArray();
    }

    /** a página guardada é da mesma versão do APK ou mais velha? Então vale a que veio nele */
    private boolean sobra(String html) {
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("VERSAO=(\\d{1,6})\\b").matcher(html);
        try { return !m.find() || Integer.parseInt(m.group(1)) <= getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; }
        catch (Exception e) { return false; }
    }

    private void open() {
        booted = false;
        if (saved().exists()) {
            final int turn = ++opening;
            // lê fora da linha que desenha: a abertura não engasga
            new Thread(new Runnable() { public void run() {
                String page = null;
                try { page = new String(bytes(new FileInputStream(saved())), "UTF-8"); } catch (IOException e) { saved().delete(); }
                if (page != null && sobra(page)) { saved().delete(); previous().delete(); page = null; }
                final String html = page;
                runOnUiThread(new Runnable() { public void run() {
                    if (turn != opening || isDestroyed()) return;
                    if (html == null) web.loadUrl(PAGE); else web.loadDataWithBaseURL(PAGE, html, "text/html", "UTF-8", null);
                }});
            }}).start();
                // se a versão baixada não abrir, volta sozinho para a anterior
                web.postDelayed(new Runnable() { public void run() {
                    if (!booted && saved().exists()) { rollbackNow(); Toast.makeText(Tela.this, "A atualização falhou. Voltei para a anterior.", Toast.LENGTH_LONG).show(); }
                }}, 40000);
                return;
        }
        opening++;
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
            Toast.makeText(Tela.this, "App atualizado", Toast.LENGTH_SHORT).show();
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
        moves = new Moves(this, new Moves.Out() { public void js(String code) { web.evaluateJavascript(code, null); }});
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            // a ponte com o Android só vale para a página do app
            public boolean shouldOverrideUrlLoading(WebView v, String url) { return true; }
            public WebResourceResponse shouldInterceptRequest(WebView v, String url) { return Cache.get(Tela.this, url); }
        });
        web.setWebChromeClient(new WebChromeClient() {
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (picker != null) picker.onReceiveValue(null);
                picker = callback; picked = new Uri[0];
                if (params.isCaptureEnabled() && camera()) return true;
                try {
                    Intent pick = params.createIntent();
                    if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) pick.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    startActivityForResult(pick, 3);
                }
                catch (Exception e) { picker = null; return false; }
                return true;
            }
        });
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void update() { new Thread(new Runnable() { public void run() { download(); } }).start(); }
            /** HEIC e fotos enormes: abre a imagem recém-escolhida deste tamanho e devolve em JPEG menor */
            @JavascriptInterface public String imagem(double size) {
                Uri[] all = picked;
                for (Uri u : all) if (all.length == 1 || length(u) == (long) size) { String j = jpeg(u); return j == null ? "" : j; }
                return "";
            }
            @JavascriptInterface public String shared() { String s = shared; shared = ""; return s; }
            @JavascriptInterface public boolean remindersOn() { return Alarms.on(Tela.this); }
            @JavascriptInterface public void reminders(final boolean on) {
                runOnUiThread(new Runnable() { public void run() {
                    if (on && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Alarms.set(Tela.this, on);
                }});
            }
            @JavascriptInterface public void widget(final String a, final String b) {
                runOnUiThread(new Runnable() { public void run() { Widget.save(Tela.this, a, b); }});
            }
            // passos e sono sempre ligados
            @JavascriptInterface public String body() { return Body.state(Tela.this); }
            @JavascriptInterface public void bodySet(final boolean on) {
                runOnUiThread(new Runnable() { public void run() {
                    if (!on) { Body.set(Tela.this, false); return; }
                    getSharedPreferences("app", 0).edit().putBoolean("corpoOn", true).apply();
                    java.util.List<String> need = new ArrayList<String>();
                    if (!Body.allowed(Tela.this)) need.add("android.permission.ACTIVITY_RECOGNITION");
                    if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) need.add("android.permission.POST_NOTIFICATIONS");
                    if (need.isEmpty()) bodyReady(); else requestPermissions(need.toArray(new String[0]), 11);
                }});
            }
            @JavascriptInterface public void bodyFree() {
                runOnUiThread(new Runnable() { public void run() {
                    try { startActivity(new Intent("android.settings.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS", Uri.parse("package:" + getPackageName()))); }
                    catch (Exception e) { Toast.makeText(Tela.this, "Libere em Configurações → Bateria → Zeca.", Toast.LENGTH_LONG).show(); }
                }});
            }
            @JavascriptInterface public void tilt(final boolean on) { runOnUiThread(new Runnable() { public void run() { moves.tilt(on && front); }}); }
            @JavascriptInterface public void reps(final boolean on, final int goal) { runOnUiThread(new Runnable() { public void run() { moves.reps(on, goal); }}); }
            @JavascriptInterface public void cadence(final boolean on) { runOnUiThread(new Runnable() { public void run() { moves.cadence(on); }}); }
            @JavascriptInterface public void sonoAj(int from, int to) { getSharedPreferences("app", 0).edit().putInt("sonoDe", Math.max(-90, Math.min(90, from))).putInt("sonoAte", Math.max(-90, Math.min(90, to))).apply(); }
            /** o que foi escrito direto nos avisos: [hora, qual aviso, texto] */
            @JavascriptInterface public String said() { return Alarms.said(Tela.this); }
            @JavascriptInterface public void textZoom(final int z) { runOnUiThread(new Runnable() { public void run() { web.getSettings().setTextZoom(Math.max(100, Math.min(130, z))); }}); }
            @JavascriptInterface public String avisos() { return Alarms.log(Tela.this); }
            @JavascriptInterface public String sets() {
                android.content.SharedPreferences p = getSharedPreferences("app", 0);
                String s = "{\"n\":" + p.getInt("series", 0) + ",\"e\":\"" + p.getString("seriesE", "") + "\",\"at\":" + p.getLong("seriesAt", 0) + "}";
                p.edit().remove("series").remove("seriesE").apply();
                return s;
            }
            @JavascriptInterface public void wakeLight(final boolean on) { runOnUiThread(new Runnable() { public void run() { Wake.light(Tela.this, on); }}); }
            @JavascriptInterface public void wakeMission(final boolean on) { getSharedPreferences("app", 0).edit().putBoolean("wkMissao", on).apply(); if (on) runOnUiThread(new Runnable() { public void run() { if (android.os.Build.VERSION.SDK_INT >= 29) ask("android.permission.ACTIVITY_RECOGNITION", 10); }}); }
            @JavascriptInterface public String icon() { return getSharedPreferences("app", 0).getString("icone", "Main"); }
            @JavascriptInterface public void iconSet(String name) { if (java.util.Arrays.asList(ICONS).contains(name)) getSharedPreferences("app", 0).edit().putString("icone", name).apply(); }
            @JavascriptInterface public String where() { return lastPlace(); }
            @JavascriptInterface public void whereAsk() { runOnUiThread(new Runnable() { public void run() { if (ask("android.permission.ACCESS_COARSE_LOCATION", 16)) js("self.onWhere&&onWhere()"); }}); }
            @JavascriptInterface public void saveFile(final String name, final String text) { new Thread(new Runnable() { public void run() { keep(name, text); }}).start(); }
            @JavascriptInterface public void booted() {
                booted = true;
                runOnUiThread(new Runnable() { public void run() { opened(); if (waitVoice != null) { String p = waitVoice; waitVoice = null; Tela.this.listen(p); } }});
                runOnUiThread(new Runnable() { public void run() { if (heard != null) { String t = heard; heard = null; speech(t); } }});
            }
            @JavascriptInterface public void panel(final String json) { runOnUiThread(new Runnable() { public void run() { Widget.panel(Tela.this, json); }}); }
            /** abre o teclado para o campo que a página focou */
            @JavascriptInterface public void teclado() { runOnUiThread(new Runnable() { public void run() {
                web.requestFocus(); ((android.view.inputmethod.InputMethodManager) getSystemService(INPUT_METHOD_SERVICE)).showSoftInput(web, 0);
            }}); }
            @JavascriptInterface public String start() { String s = startAt; startAt = ""; return s; }
            @JavascriptInterface public String lockState() { return !keyguard().isDeviceSecure() ? "sem" : lockOn() ? "on" : "off"; }
            @JavascriptInterface public void lockSet(boolean on) {
                getSharedPreferences("app", 0).edit().putBoolean("lock", on).commit();
                runOnUiThread(new Runnable() { public void run() { hideRecents(); }});
            }
            /** a cor de cada barra do celular, para o cenário subir até o alto da tela */
            @JavascriptInterface public void barras(final String top, final String base) { runOnUiThread(new Runnable() { public void run() {
                try { barTop = android.graphics.Color.parseColor(top); barColor = String.format("#%06x", android.graphics.Color.parseColor(base) & 0xffffff); } catch (IllegalArgumentException e) { return; }
                Tela.this.bars();
            }}); }
            @JavascriptInterface public void bars(final String color) { runOnUiThread(new Runnable() { public void run() { barColor = color; try { web.setBackgroundColor(android.graphics.Color.parseColor(color)); } catch (IllegalArgumentException e) { return; } Tela.this.bars(); }}); }
            @JavascriptInterface public void ouveTem() { runOnUiThread(new Runnable() { public void run() { Ear.check(Tela.this, new Ear.Out() { public void now(String s, String t) { js("self.onOuveTem&&onOuveTem('" + s + "')"); }}); }}); }
            @JavascriptInterface public void ouveBaixa() { runOnUiThread(new Runnable() { public void run() { if (!Ear.fetch(Tela.this)) js("self.onOuveTem&&onOuveTem('nao')"); }}); }
            @JavascriptInterface public void ouvePara(final boolean usa) { runOnUiThread(new Runnable() { public void run() { if (usa) ear.finish(); else ear.stop(); }}); }
            @JavascriptInterface public void ouveAjustes() { runOnUiThread(new Runnable() { public void run() {
                try { startActivity(new Intent(android.provider.Settings.ACTION_VOICE_INPUT_SETTINGS)); }
                catch (Exception e) { Toast.makeText(Tela.this, "Abra as Configurações do celular e procure por “voz”.", Toast.LENGTH_LONG).show(); }
            }}); }
            @JavascriptInterface public void voice(double r) { float v = (float) Math.max(.5, Math.min(2, r)); Parrot.rate = v; Voice.pitch(v); getSharedPreferences("app", 0).edit().putFloat("voz", v).apply(); }
            @JavascriptInterface public void parrot(final boolean yes) {
                runOnUiThread(new Runnable() { public void run() {
                    if (!yes) { parrot.stop(); return; }
                    if (ask("android.permission.RECORD_AUDIO", 15)) startParrot();
                }});
            }
            @JavascriptInterface public void hush() { Voice.hush(); }
            @JavascriptInterface public void look(String name, String png) { Look.put(Tela.this, name, png); }
            @JavascriptInterface public boolean lookDone() {
                if (!Look.done(Tela.this)) return false;
                runOnUiThread(new Runnable() { public void run() { Widget.refresh(Tela.this); }});
                return true;
            }
            @JavascriptInterface public String stickers(String name, String tray, String json) {
                try { Stickers.save(Tela.this, name, tray, json); }
                catch (Exception e) { return "Não consegui salvar as figurinhas."; }
                runOnUiThread(new Runnable() { public void run() { addStickers(); }});
                return "";
            }
            @JavascriptInterface public String wake() { return Wake.state(Tela.this); }
            @JavascriptInterface public void wakeSet(final boolean on, final int h, final int m, final int days, final String says) {
                runOnUiThread(new Runnable() { public void run() { Wake.set(Tela.this, on, h, m, days, says); if (on) askAlarmPermissions(); }});
            }
            @JavascriptInterface public void wakeTest() {
                runOnUiThread(new Runnable() { public void run() { askAlarmPermissions(); Wake.test(Tela.this); }});
            }
            @JavascriptInterface public String pending() { return Alarms.pending(Tela.this); }
            @JavascriptInterface public void slots(final String json) { runOnUiThread(new Runnable() { public void run() { Alarms.slots(Tela.this, json); }}); }
            @JavascriptInterface public void slotsDone(String day, String ids) { Alarms.done(Tela.this, day, ids); }
            @JavascriptInterface public void notifyAsk() {
                runOnUiThread(new Runnable() { public void run() { if (android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10); }});
            }
            @JavascriptInterface public void workout(final String json) {
                runOnUiThread(new Runnable() { public void run() {
                    if (!json.isEmpty() && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Zeca.workout(Tela.this, json);
                }});
            }
            @JavascriptInterface public void ghost(String json) { RunService.ghost(json); }
            @JavascriptInterface public void shareImage(final String png) { new Thread(new Runnable() { public void run() { share(png); }}).start(); }
            @JavascriptInterface public boolean canRollback() { return previous().exists(); }
            @JavascriptInterface public void rollback() { runOnUiThread(new Runnable() { public void run() { rollbackNow(); }}); }
            @JavascriptInterface public boolean secretSet(String v) { return Safe.put(Tela.this, v); }
            @JavascriptInterface public String secretGet() { return Safe.get(Tela.this); }
            // dinheiro: a página pede leitura e nunca vê a chave dos bancos
            @JavascriptInterface public boolean bankOn() { return Money.on(Tela.this); }
            @JavascriptInterface public void bankLogin(String id, String secret) { Money.login(getApplicationContext(), id, secret); }
            @JavascriptInterface public void bankGet(int n, String path) { Money.ask(getApplicationContext(), n, path); }
            @JavascriptInterface public String bankTake(int n) { return Money.take(n); }
            @JavascriptInterface public void bankClear(boolean all) { Money.clear(Tela.this, all); }
            @JavascriptInterface public String moneyKept() { return Money.kept(Tela.this); }
            @JavascriptInterface public void moneyKeep(String json) { Money.keep(getApplicationContext(), json); }
            @JavascriptInterface public void moneyTable(String json) { Money.table(getApplicationContext(), json); }
            @JavascriptInterface public String heard() { return Money.heard(Tela.this); }
            @JavascriptInterface public void heardDone(String until) { try { Money.heardDone(Tela.this, Long.parseLong(until)); } catch (NumberFormatException e) { /* nada a apagar */ } }
            @JavascriptInterface public boolean moneyHide(boolean set, boolean yes) {
                android.content.SharedPreferences p = getSharedPreferences("app", 0);
                if (set) { p.edit().putBoolean("escondeDin", yes).commit(); WidgetMoney.refresh(Tela.this); }
                return p.getBoolean("escondeDin", false);
            }
            /** "" sem o ajudante, "parado" sem a permissão, "on" ouvindo */
            @JavascriptInterface public String helper() {
                if (getPackageManager().getLaunchIntentForPackage("app.dieta.avisos") == null) return "";
                return getSharedPreferences("app", 0).getBoolean("ajudante", false) ? "on" : "parado";
            }
            @JavascriptInterface public void helperOpen() { runOnUiThread(new Runnable() { public void run() { Intent i = getPackageManager().getLaunchIntentForPackage("app.dieta.avisos"); if (i != null) startActivity(i); }}); }
            /** só as páginas do serviço dos bancos abrem no navegador */
            @JavascriptInterface public void site(String url) { if (url.matches("https://(meu|passport)\\.pluggy\\.ai(/[\\w/-]*)?|https://aistudio\\.google\\.com/apikey")) try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception e) { /* sem navegador */ } }
            @JavascriptInterface public String backupState() { return Tela.this.backupState(""); }
            @JavascriptInterface public void backupWrite(String json) { writeBackup(json); }
            @JavascriptInterface public void backupChoose() {
                runOnUiThread(new Runnable() { public void run() {
                    Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, "zeca-backup.json");
                    try { startActivityForResult(i, 4); } catch (Exception e) { Toast.makeText(Tela.this, "Não há app de arquivos.", Toast.LENGTH_LONG).show(); }
                }});
            }
            @JavascriptInterface public void mascot(final String mood, final int days) {
                runOnUiThread(new Runnable() { public void run() { Widget.mascot(Tela.this, mood, days); }});
            }
            @JavascriptInterface public String creatine() { return Creatina.state(Tela.this); }
            @JavascriptInterface public void creatineSet(final boolean on, final int h, final int m) {
                runOnUiThread(new Runnable() { public void run() { Creatina.set(Tela.this, on, h, m); if (on) askAlarmPermissions(); }});
            }
            @JavascriptInterface public void creatineTook(boolean yes) { Creatina.took(Tela.this, yes); }
            @JavascriptInterface public void creatineTest() {
                runOnUiThread(new Runnable() { public void run() { askAlarmPermissions(); Creatina.test(Tela.this); }});
            }
            @JavascriptInterface public String runState() { return RunService.state(); }
            @JavascriptInterface public void runStart() {
                runOnUiThread(new Runnable() { public void run() {
                    if (ask("android.permission.ACCESS_FINE_LOCATION", 13)) startRun();
                }});
            }
            @JavascriptInterface public void runPlan(String json) { RunService.plan(json); }
            @JavascriptInterface public void runEasy(int s) { RunService.easy(s); }
            @JavascriptInterface public String runSaying() { return RunService.saying(Tela.this); }
            @JavascriptInterface public void runSay(String s) { getSharedPreferences("app", 0).edit().putString("runSay", s).commit(); }
            @JavascriptInterface public void runBack(double m) { RunService.back(m); }
            @JavascriptInterface public boolean runVoiceOn() { return RunService.voiceOn(Tela.this); }
            @JavascriptInterface public void runVoice(boolean on) { getSharedPreferences("app", 0).edit().putBoolean("runVoice", on).commit(); }
            @JavascriptInterface public void rest(final int seconds) {
                runOnUiThread(new Runnable() { public void run() {
                    if (seconds > 0 && android.os.Build.VERSION.SDK_INT >= 33) ask("android.permission.POST_NOTIFICATIONS", 10);
                    Rest.start(Tela.this, seconds);
                }});
            }
            @JavascriptInterface public void say(String text) { Voice.say(Tela.this, text); }
            @JavascriptInterface public void listen(final String prompt) { runOnUiThread(new Runnable() { public void run() { Tela.this.listen(prompt); }}); }
            @JavascriptInterface public String healthState() {
                return android.os.Build.VERSION.SDK_INT < 34 ? "velho" : Health.any(Tela.this) ? "ligado" : "desligado";
            }
            @JavascriptInterface public void healthSync(final boolean asked) {
                if (android.os.Build.VERSION.SDK_INT < 34) return;
                runOnUiThread(new Runnable() { public void run() {
                    if (Health.any(Tela.this)) readHealth(asked);
                    else if (asked) requestPermissions(Health.PERMISSIONS, 14);
                }});
            }
            /** falta liberar algum dado do relógio? */
            @JavascriptInterface public boolean healthAll() { return android.os.Build.VERSION.SDK_INT >= 34 && Health.all(Tela.this); }
            @JavascriptInterface public void healthAsk() { if (android.os.Build.VERSION.SDK_INT >= 34) runOnUiThread(new Runnable() { public void run() { requestPermissions(Health.PERMISSIONS, 14); }}); }
            /** abre a tela do Android onde se liberam os dados */
            @JavascriptInterface public void healthOpen() { runOnUiThread(new Runnable() { public void run() { openHealth(); }}); }
            /** o texto copiado, só quando a pessoa toca em Colar */
            @JavascriptInterface public String clip() { return clipText(); }
            @JavascriptInterface public void runPause(boolean p) { RunService.pause(p); }
            @JavascriptInterface public String runSaved() { return RunService.saved(Tela.this); }
            @JavascriptInterface public void runForget() { RunService.forget(Tela.this); }
            @JavascriptInterface public void runResume() {
                runOnUiThread(new Runnable() { public void run() { RunService.again(); if (ask("android.permission.ACCESS_FINE_LOCATION", 13)) startRun(); }});
            }
            /** na esteira os lembretes também esperam */
            @JavascriptInterface public void calma(boolean on) { Calma.mark(Tela.this, "esteiraAt", on); }
            @JavascriptInterface public void runStop() { RunService.forget(Tela.this); stopService(new Intent(Tela.this, RunService.class)); }
            @JavascriptInterface public void keepOn(final boolean on) {
                runOnUiThread(new Runnable() { public void run() {
                    if (on) getWindow().addFlags(128); else getWindow().clearFlags(128);
                }});
            }
            @JavascriptInterface public void speak() {
                runOnUiThread(new Runnable() { public void run() { Tela.this.listen("Pode falar"); }});
            }
        }, "Android");
        now = this;
        liso();
        all = new android.widget.FrameLayout(this);
        all.addView(web);
        setContentView(all);
        Creatina.resume(this);
        Body.resume(this);
        Wake.resume(this);
        locked = lockOn() && keyguard().isDeviceSecure();
        if (locked) web.setVisibility(android.view.View.INVISIBLE);
        if (state == null || locked) hello();
        hideRecents();
        if (state == null) receive(getIntent());
        for (String old : new String[]{"app-21.html", "app-21.anterior.html"}) new File(getFilesDir(), old).delete(); // cópias da página de um APK antigo
        open();
    }

    // ---------- abertura: o Zeca parado no amarelo até a página abrir e a digital destravar ----------
    private android.widget.FrameLayout all;
    private Abre cover;
    private boolean party, oldLock;
    private String barColor;
    private Integer barTop;
    private void hello() {
        if (cover != null && !cover.leaving()) return;
        if (cover != null) all.removeView(cover);
        all.addView(cover = new Abre(this));
        cover.setOnClickListener(new android.view.View.OnClickListener() { public void onClick(android.view.View v) { askLock(); }});
        paint(cover.tom());
        late();
    }
    /** nunca segura a tela: destravado e sem resposta da página, sai assim mesmo */
    private void late() { final Abre c = cover; web.postDelayed(new Runnable() { public void run() { if (cover == c) opened(); }}, 9000); }
    private void opened() {
        final Abre c = cover;
        if (c == null || locked || c.leaving()) return;
        boolean p = party;
        party = false;
        c.leave(new Runnable() { public void run() {
            all.post(new Runnable() { public void run() { all.removeView(c); }});
            if (cover == c) { cover = null; bars(); }
        }});
        if (p) js("self.onAbriu&&onAbriu()");
    }
    private void bars() {
        if (barColor == null || cover != null) return;
        try { int k = android.graphics.Color.parseColor(barColor); web.setBackgroundColor(k); getWindow().setBackgroundDrawable(new android.graphics.drawable.ColorDrawable(k)); paint(barTop == null ? k : barTop, k); }
        catch (IllegalArgumentException e) { /* cor inválida */ }
    }
    private void paint(int k) { paint(k, k); }
    private void paint(int top, int base) {
        getWindow().setStatusBarColor(top); getWindow().setNavigationBarColor(base);
        // ícones escuros na barra clara e claros na escura, cada barra por si
        if (android.os.Build.VERSION.SDK_INT >= 26) getWindow().getDecorView().setSystemUiVisibility((android.graphics.Color.luminance(top) > .4f ? 0x2000 : 0) | (android.graphics.Color.luminance(base) > .4f ? 0x10 : 0));
    }

    /** pede ao celular os quadros por segundo mais altos que a tela dele tem (90, 120, 144, 180…), na mesma resolução */
    private void liso() {
        try {
            android.view.Display t = getWindowManager().getDefaultDisplay();
            android.view.Display.Mode a = t.getMode(), m = a;
            for (android.view.Display.Mode q : t.getSupportedModes())
                if (q.getPhysicalWidth() == a.getPhysicalWidth() && q.getPhysicalHeight() == a.getPhysicalHeight() && q.getRefreshRate() > m.getRefreshRate() + .5f) m = q;
            android.view.WindowManager.LayoutParams l = getWindow().getAttributes();
            l.preferredDisplayModeId = m.getModeId();
            l.preferredRefreshRate = m.getRefreshRate();
            getWindow().setAttributes(l);
            // Android 15 em diante: cada parte da tela diz o ritmo que quer (-4 = alto)
            if (android.os.Build.VERSION.SDK_INT >= 35) android.view.View.class.getMethod("setRequestedFrameRate", float.class).invoke(web, -4f);
        } catch (Exception e) { /* fica no ritmo que o celular escolher */ }
    }

    // ---------- avisos e botões de fora falando com a página aberta ----------
    private static Tela now;
    static boolean showing() { return now != null && now.front; }
    static boolean js(final String code) {
        final Tela t = now;
        if (t == null || !t.booted) return false;
        t.runOnUiThread(new Runnable() { public void run() { t.web.evaluateJavascript(code, null); }});
        return true;
    }
    private Moves moves;
    private void bodyReady() { Body.set(this, true); js("self.onBody&&onBody()"); }

    protected void onDestroy() { moves.end(); if (now == this) now = null; super.onDestroy(); }

    // ---------- ícone conforme o humor: troca só depois que o app sai da tela ----------
    private static final String[] ICONS = {"Main", "IconeFome", "IconeDorme"};
    private void swapIcon() {
        String want = getSharedPreferences("app", 0).getString("icone", "Main");
        PackageManager pm = getPackageManager();
        android.content.ComponentName w = new android.content.ComponentName(this, "app.dieta." + want);
        int s = pm.getComponentEnabledSetting(w);
        if (s == PackageManager.COMPONENT_ENABLED_STATE_ENABLED || s == 0 && want.equals("Main")) return;
        pm.setComponentEnabledSetting(w, PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
        for (String n : ICONS) if (!n.equals(want)) pm.setComponentEnabledSetting(new android.content.ComponentName(this, "app.dieta." + n), PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
    }

    /** lugar aproximado (cerca de 10 km), só para o tempo que está fazendo */
    private String lastPlace() {
        if (checkSelfPermission("android.permission.ACCESS_COARSE_LOCATION") != PackageManager.PERMISSION_GRANTED) return "";
        android.location.LocationManager lm = (android.location.LocationManager) getSystemService(LOCATION_SERVICE);
        android.location.Location best = null;
        try { for (String p : lm.getProviders(true)) { android.location.Location l = lm.getLastKnownLocation(p); if (l != null && (best == null || l.getTime() > best.getTime())) best = l; } }
        catch (SecurityException e) { return ""; }
        return best == null ? "" : String.format(java.util.Locale.US, "%.1f,%.1f", best.getLatitude(), best.getLongitude());
    }

    /** backup em um toque: grava em Downloads/Zeca e oferece mandar para o Drive ou outro lugar */
    private void keep(String name, String text) {
        String error = null;
        if (!name.matches("[a-z0-9-]{3,60}\\.json")) return;
        if (android.os.Build.VERSION.SDK_INT < 29) error = "Precisa do Android 10 ou mais novo.";
        else try {
            android.content.ContentValues v = new android.content.ContentValues();
            v.put("_display_name", name); v.put("mime_type", "application/json"); v.put("relative_path", "Download/Zeca");
            Uri uri = getContentResolver().insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
            OutputStream out = getContentResolver().openOutputStream(uri);
            out.write(text.getBytes("UTF-8"));
            out.close();
            startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("application/json").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), "Já salvei em Downloads. Guardar também em:"));
        } catch (Exception e) { error = "Não consegui salvar o backup."; }
        js("self.onSaved&&onSaved(" + (error == null ? "''" : JSONObject.quote(error)) + ")");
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
    private void stopEar() { ear.stop(); js("self.onOuve&&onOuve('fecha','')"); }
    protected void onPause() { super.onPause(); front = false; parrot.stop(); stopEar(); moves.pause(); }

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

    protected void onStop() { super.onStop(); if (!isChangingConfigurations()) swapIcon(); if (!locked) leftAt = goneAt = android.os.SystemClock.elapsedRealtime(); }

    /** o app ficou parado lá atrás: volta pela tela principal */
    private long goneAt;
    protected void onStart() {
        super.onStart();
        if (goneAt > 0 && android.os.SystemClock.elapsedRealtime() - goneAt > 5 * 60000) js("self.voltaInicio&&voltaInicio()");
        if (!locked && leftAt > 0 && lockOn() && keyguard().isDeviceSecure() && android.os.SystemClock.elapsedRealtime() - leftAt > LOCK_AFTER) {
            locked = true;
            web.setVisibility(android.view.View.INVISIBLE);
            hello();
        }
    }

    protected void onResume() {
        super.onResume();
        front = true;
        if (lockCancelled) { lockCancelled = false; return; }
        askLock();
    }
    private void askLock() {
        if (!locked || askingLock) return;
        if (android.os.Build.VERSION.SDK_INT >= 30 && !oldLock) {
            askingLock = true;
            if (cover != null) cover.hint(false);
            if (Trava.ask(this, new Trava.Out() { public void done(int r) {
                askingLock = false;
                if (r == Trava.OK) { unlock(); return; }
                if (r == Trava.OUTRO) { oldLock = true; if (front) askLock(); return; } // digital bloqueada ou sem leitor: tela de senha do celular
                if (cover != null) cover.hint(true); // fechou a folha: fica na abertura, um toque pede de novo
            }}) != null) return;
            askingLock = false; oldLock = true;
        }
        Intent i = keyguard().createConfirmDeviceCredentialIntent("Zeca", "Confirme que é você");
        if (i == null) { unlock(); return; } // o bloqueio do celular foi removido
        askingLock = true;
        startActivityForResult(i, 6);
    }

    private void unlock() {
        locked = false;
        web.setVisibility(android.view.View.VISIBLE);
        party = true;
        if (booted) opened(); else if (cover != null) late();
        if (held != null) { Intent i = held; held = null; receive(i); }
    }
    protected void onNewIntent(Intent i) { super.onNewIntent(i); if (Intent.ACTION_MAIN.equals(i.getAction()) && i.hasCategory(Intent.CATEGORY_LAUNCHER)) js("self.voltaInicio&&voltaInicio(1)"); receive(i); }

    // imagem recebida pelo "Compartilhar": reduz e entrega para a página buscar
    private void receive(Intent i) {
        if (i != null && i.hasExtra("aviso") && (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) Alarms.answered(this, i.getStringExtra("aviso"), i.getLongExtra("mostrou", 0));
        if (locked) { held = i; return; }
        String a = i == null || i.getAction() == null ? "" : i.getAction();
        // botões do widget e atalhos do ícone; reabrir pelos recentes não repete
        if (a.equals("voz") || a.equals("escrever") || a.equals("foto") || a.equals("treino") || a.equals("corrida") || a.equals("fin")) {
            if ((i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
            if (a.equals("voz")) a = "escrever"; // widget ou atalho antigo: comida não é mais por áudio
            if (a.equals("foto")) {
                try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), 5); }
                catch (Exception e) { Toast.makeText(this, "Não há app de fotos.", Toast.LENGTH_LONG).show(); }
            } else {
                startAt = a;
                if (booted) web.evaluateJavascript("self.takeStart&&takeStart()", null);
            }
            return;
        }
        if (i != null && Intent.ACTION_SEND_MULTIPLE.equals(i.getAction())) {
            ArrayList<Uri> all = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            StringBuilder b = new StringBuilder();
            if (all != null) for (int n = 0; n < Math.min(6, all.size()); n++) { String j = jpeg(all.get(n)); if (j != null) b.append(j).append('\n'); }
            if (b.length() > 0) share_(b.toString());
            return;
        }
        if (i == null || !Intent.ACTION_SEND.equals(i.getAction())) return;
        photo((Uri) i.getParcelableExtra(Intent.EXTRA_STREAM));
    }

    /** uma ou várias imagens escolhidas na galeria */
    private Uri shotUri;
    /** abre a câmera do celular; a foto fica na galeria, na pasta Zeca */
    private boolean camera() {
        if (android.os.Build.VERSION.SDK_INT < 29) return false;
        try {
            android.content.ContentValues v = new android.content.ContentValues();
            v.put("_display_name", "comida-" + System.currentTimeMillis() + ".jpg"); v.put("mime_type", "image/jpeg"); v.put("relative_path", "Pictures/Zeca");
            shotUri = getContentResolver().insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            getSharedPreferences("app", 0).edit().putString("fotoIda", String.valueOf(shotUri)).commit(); // o Android pode fechar o app com a câmera aberta
            startActivityForResult(new Intent(android.provider.MediaStore.ACTION_IMAGE_CAPTURE).putExtra(android.provider.MediaStore.EXTRA_OUTPUT, shotUri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION), 16);
            return true;
        } catch (Exception e) {
            if (shotUri != null) try { getContentResolver().delete(shotUri, null, null); } catch (Exception x) { /* nada */ }
            shotUri = null; return false;
        }
    }

    private static Uri[] chosen(int res, Intent data) {
        ClipData c = data == null ? null : data.getClipData();
        // uma foto só também pode vir na lista, sem endereço direto: antes ela sumia sem aviso
        if (res != RESULT_OK || c == null || c.getItemCount() < 1 || c.getItemCount() == 1 && data.getData() != null) return WebChromeClient.FileChooserParams.parseResult(res, data);
        Uri[] all = new Uri[c.getItemCount()];
        for (int n = 0; n < all.length; n++) all[n] = c.getItemAt(n).getUri();
        return all;
    }

    private void photo(Uri uri) { String j = jpeg(uri); if (j != null) share_(j); }
    private void share_(String s) { shared = s; if (web.getUrl() != null) web.evaluateJavascript("self.checkShared&&checkShared()", null); }

    private long length(Uri u) {
        try { android.content.res.AssetFileDescriptor f = getContentResolver().openAssetFileDescriptor(u, "r"); long n = f.getLength(); f.close(); return n; }
        catch (Exception e) { return -1; }
    }

    /** foto tirada de lado: a orientação fica anotada no arquivo */
    private Bitmap upright(Uri uri, Bitmap b) {
        try {
            InputStream in = getContentResolver().openInputStream(uri);
            int o = new android.media.ExifInterface(in).getAttributeInt("Orientation", 1), turn = o == 6 ? 90 : o == 3 ? 180 : o == 8 ? 270 : 0;
            in.close();
            if (turn == 0) return b;
            android.graphics.Matrix m = new android.graphics.Matrix(); m.postRotate(turn);
            return Bitmap.createBitmap(b, 0, 0, b.getWidth(), b.getHeight(), m, true);
        } catch (Exception e) { return b; }
    }

    private String jpeg(Uri uri) {
        // só conteúdo de outros apps, nunca um caminho de arquivo (poderia apontar para dados do próprio app)
        if (uri == null || !"content".equals(uri.getScheme())) return null;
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
            upright(uri, b).compress(Bitmap.CompressFormat.JPEG, 85, out);
            return Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) {
            runOnUiThread(new Runnable() { public void run() { Toast.makeText(Tela.this, "Não consegui abrir a imagem", Toast.LENGTH_LONG).show(); } });
            return null;
        }
    }

    private void speech(String text) {
        if (!booted) { heard = text; return; }
        web.evaluateJavascript("onSpeech(" + JSONObject.quote(text) + ")", null);
    }

    /** salva a imagem em Imagens/Zeca e abre o compartilhar */
    private void share(String png) {
        String error = null;
        if (android.os.Build.VERSION.SDK_INT < 29) error = "Compartilhar precisa do Android 10 ou mais novo.";
        else try {
            android.content.ContentValues v = new android.content.ContentValues();
            v.put("_display_name", "zeca-" + System.currentTimeMillis() + ".png");
            v.put("mime_type", "image/png");
            v.put("relative_path", "Pictures/Zeca");
            Uri uri = getContentResolver().insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            OutputStream out = getContentResolver().openOutputStream(uri);
            out.write(Base64.decode(png, Base64.DEFAULT));
            out.close();
            startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), "Compartilhar"));
        } catch (Exception e) { error = "Não consegui salvar a imagem."; }
        final String msg = error;
        if (msg != null) runOnUiThread(new Runnable() { public void run() { Toast.makeText(Tela.this, msg, Toast.LENGTH_LONG).show(); }});
    }

    // ---------- fala: com internet, a do Google; sem internet, a que fica no celular ----------
    private final Ear ear = new Ear();
    private String prompt = "", waitVoice;
    private boolean offlineAsk;
    private void listen(String p) {
        prompt = p;
        parrot.stop();
        if (Ear.net(this) || !Ear.here(this)) { listenBox(!Ear.net(this)); return; }
        if (!booted) { waitVoice = p; return; }
        if (ask("android.permission.RECORD_AUDIO", 17)) hearHere();
    }
    private void hearHere() {
        js("self.onOuve&&onOuve('abre'," + JSONObject.quote(prompt) + ")");
        ear.start(this, new Ear.Out() { public void now(String s, String t) {
            if (s.equals("semlingua")) { js("self.onOuve&&onOuve('fecha','')"); listenBox(true); return; }
            js("self.onOuve&&onOuve('" + s + "'," + JSONObject.quote(t) + ")");
        }});
    }
    private void listenBox(boolean offline) {
        offlineAsk = offline;
        try { startActivityForResult(Ear.ask(offline).putExtra(RecognizerIntent.EXTRA_PROMPT, prompt), 1); }
        catch (Exception e) { noVoice(); }
    }
    /** não deu para ouvir: a página abre o campo de escrever, com o microfone do teclado */
    private void noVoice() {
        if (!js("self.onSemVoz&&onSemVoz(" + JSONObject.quote(prompt) + ")")) Toast.makeText(this, "Voz indisponível. Use o microfone do teclado.", Toast.LENGTH_LONG).show();
    }

    /** o WhatsApp mostra o pacote e pede a confirmação da pessoa */
    private void addStickers() {
        Intent i = new Intent("com.whatsapp.intent.action.ENABLE_STICKER_PACK").putExtra("sticker_pack_id", Stickers.PACK)
            .putExtra("sticker_pack_authority", Stickers.AUTHORITY).putExtra("sticker_pack_name", getSharedPreferences("app", 0).getString("figN", "Zeca"));
        try { startActivityForResult(i, 7); }
        catch (android.content.ActivityNotFoundException e) { Toast.makeText(this, "Não achei o WhatsApp neste celular.", Toast.LENGTH_LONG).show(); }
    }

    private void openHealth() {
        Intent[] l = {new Intent("android.health.connect.action.MANAGE_HEALTH_PERMISSIONS").putExtra(Intent.EXTRA_PACKAGE_NAME, getPackageName()), new Intent("android.health.connect.action.HEALTH_HOME_SETTINGS"), new Intent(android.provider.Settings.ACTION_SETTINGS)};
        for (Intent i : l) try { startActivity(i); return; } catch (Exception e) { /* tenta a próxima */ }
    }

    private String clipText() {
        final String[] r = {""};
        final java.util.concurrent.CountDownLatch l = new java.util.concurrent.CountDownLatch(1);
        runOnUiThread(new Runnable() { public void run() {
            try {
                android.content.ClipData d = ((android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE)).getPrimaryClip();
                CharSequence t = d == null || d.getItemCount() == 0 ? null : d.getItemAt(0).getText();
                if (t != null && t.length() < 400) r[0] = t.toString();
            } catch (Exception e) { /* nada copiado */ }
            l.countDown();
        }});
        try { l.await(2, java.util.concurrent.TimeUnit.SECONDS); } catch (InterruptedException e) { /* vazio */ }
        return r[0];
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
            web.evaluateJavascript("self.onHealthAsk&&onHealthAsk(" + Health.any(this) + ")", null);
            return;
        }
        if (code == 15) {
            if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) web.postDelayed(new Runnable() { public void run() { startParrot(); }}, 300);
            else parrotSays("negado", "null");
            return;
        }
        if (code == 17) {
            if (r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED) web.postDelayed(new Runnable() { public void run() { hearHere(); }}, 300); else noVoice();
            return;
        }
        if (code == 11) {
            if (Body.allowed(this)) bodyReady();
            else { Body.set(this, false); js("self.onBody&&onBody()"); Toast.makeText(this, "Sem a permissão de atividade física não consigo contar passos.", Toast.LENGTH_LONG).show(); }
            return;
        }
        if (code == 16) { js("self.onWhere&&onWhere()"); return; }
        if (r.length == 0 || r[0] != PackageManager.PERMISSION_GRANTED) return;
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
        if (req == 16) {
            Uri u = shotUri; shotUri = null;
            String ida = getSharedPreferences("app", 0).getString("fotoIda", ""); getSharedPreferences("app", 0).edit().remove("fotoIda").apply();
            if (u == null && ida.startsWith("content:")) u = Uri.parse(ida);
            if (res != RESULT_OK && u != null) { try { getContentResolver().delete(u, null, null); } catch (Exception e) { /* já saiu */ } u = null; }
            if (u != null) picked = new Uri[]{u};
            if (picker != null) picker.onReceiveValue(u == null ? null : new Uri[]{u}); else if (u != null) photo(u);
            picker = null; return;
        }
        if (req == 3) {
            Uri[] all = chosen(res, data);
            if (all != null) picked = all; else if (res == RESULT_OK) Toast.makeText(this, "A galeria não entregou a foto. Tente por outro app de fotos.", Toast.LENGTH_LONG).show();
            if (picker != null) picker.onReceiveValue(all); else if (all != null && all.length > 0) photo(all[0]);
            picker = null; return;
        }
        if (req != 1) return;
        if (res != RESULT_OK || data == null) { if (offlineAsk) noVoice(); return; }
        ArrayList<String> r = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        if (r != null && !r.isEmpty()) speech(r.get(0));
    }
}
