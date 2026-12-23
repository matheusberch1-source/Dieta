package app.dieta;
import android.content.*;
import android.net.*;
import android.os.*;
import android.speech.*;
import java.util.*;

/** Ouve sem internet, com o reconhecedor que fica dentro do próprio celular (Android 12 ou mais novo). Nenhum áudio é guardado. */
class Ear {
    interface Out { void now(String state, String text); }
    private SpeechRecognizer r;
    private long lastLevel;

    /** internet de verdade, não só wi-fi ligado */
    static boolean net(Context c) {
        ConnectivityManager m = (ConnectivityManager) c.getSystemService(Context.CONNECTIVITY_SERVICE);
        NetworkCapabilities n = m == null || m.getActiveNetwork() == null ? null : m.getNetworkCapabilities(m.getActiveNetwork());
        return n != null && n.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED);
    }
    static boolean here(Context c) {
        try { return Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(c); } catch (RuntimeException e) { return false; }
    }
    static Intent ask(boolean offline) {
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "pt-BR");
        if (offline) i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        return i;
    }

    void start(Context c, final Out out) {
        stop();
        final SpeechRecognizer me;
        try { me = r = SpeechRecognizer.createOnDeviceSpeechRecognizer(c); }
        catch (RuntimeException e) { out.now("semlingua", ""); return; }
        me.setRecognitionListener(new RecognitionListener() {
            private String part = "";
            private boolean end;
            private void say(String s, String t) {
                if (end || r != me) return;
                if (s.equals("fim") || s.equals("erro") || s.equals("semlingua")) { end = true; r = null; me.destroy(); }
                out.now(s, t);
            }
            private String best(Bundle b) { ArrayList<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION); return l == null || l.isEmpty() ? "" : l.get(0).trim(); }
            public void onReadyForSpeech(Bundle b) { say("ouvindo", ""); }
            public void onBeginningOfSpeech() { }
            public void onRmsChanged(float v) { long t = SystemClock.uptimeMillis(); if (t - lastLevel > 90) { lastLevel = t; say("som", String.valueOf(Math.max(0, Math.min(10, Math.round(v))))); } }
            public void onBufferReceived(byte[] b) { }
            public void onEndOfSpeech() { say("pensando", ""); }
            public void onPartialResults(Bundle b) { String s = best(b); if (!s.isEmpty()) say("parte", part = s); }
            public void onEvent(int t, Bundle b) { }
            public void onResults(Bundle b) { String s = best(b); if (s.isEmpty()) s = part; say(s.isEmpty() ? "erro" : "fim", s); }
            public void onError(int e) {
                // 12 e 13: o português ainda não está guardado no celular
                if (e == 12 || e == 13) say("semlingua", ""); else if (!part.isEmpty()) say("fim", part); else say("erro", String.valueOf(e));
            }
        });
        Intent i = ask(true);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        try { me.startListening(i); } catch (RuntimeException e) { r = null; me.destroy(); out.now("semlingua", ""); }
    }
    /** a pessoa tocou em "pronto": usa o que já ouviu */
    void finish() { if (r != null) r.stopListening(); }
    void stop() { SpeechRecognizer q = r; r = null; if (q != null) { q.cancel(); q.destroy(); } }

    /** o português está guardado? pronto, baixando, baixar, talvez (Android 12) ou nao */
    static void check(Context c, Out out) {
        if (!here(c)) out.now("nao", "");
        else if (Build.VERSION.SDK_INT < 33) out.now("talvez", "");
        else Ear33.check(c, out);
    }
    static boolean fetch(Context c) { return Build.VERSION.SDK_INT >= 33 && here(c) && Ear33.fetch(c); }
}
