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

public class Main extends Activity {
    private static final String PAGE = "file:///android_asset/app.html";
    private static final String SOURCE = "https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/app.html";
    private WebView web;

    // uma cópia por versão do APK: instalar um APK novo descarta a atualização antiga
    private File saved() { return new File(getFilesDir(), "app-3.html"); }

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
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface public void update() { new Thread(new Runnable() { public void run() { download(); } }).start(); }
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
        open();
    }
    protected void onActivityResult(int req, int res, Intent data) {
        if (req != 1 || res != RESULT_OK || data == null) return;
        ArrayList<String> r = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
        if (r != null && !r.isEmpty()) web.evaluateJavascript("onSpeech(" + JSONObject.quote(r.get(0)) + ")", null);
    }
}
