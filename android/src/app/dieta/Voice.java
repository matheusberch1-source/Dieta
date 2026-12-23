package app.dieta;
import android.content.Context;
import android.media.AudioManager;
import android.os.Bundle;
import android.speech.tts.*;
import java.util.*;

/** Fala em português, abaixando a música enquanto isso. */
class Voice {
    private static TextToSpeech tts;
    private static boolean ready;
    private static float pitch = 1;
    static synchronized void pitch(float p) { pitch = 1 + (p - 1) * .6f; if (ready) tts.setPitch(pitch); }
    private static final List<String> waiting = new ArrayList<String>();

    static synchronized void hush() { waiting.clear(); if (ready) tts.stop(); }
    /** no despertador a voz sai pelo volume do alarme */
    static synchronized void alarm(Context c, String text) { pitch(c.getSharedPreferences("app", 0).getFloat("voz", 1)); say(c, ALARM + text); }
    private static final String ALARM = "\u0001";

    static synchronized void say(Context c, String text) {
        final Context app = c.getApplicationContext();
        if (ready) { speak(app, text); return; }
        waiting.add(text);
        if (tts != null) return;
        tts = new TextToSpeech(app, new TextToSpeech.OnInitListener() { public void onInit(int status) { started(app, status); }});
    }

    private static synchronized void started(final Context app, int status) {
        if (status != TextToSpeech.SUCCESS || tts == null) { tts = null; waiting.clear(); return; }
        tts.setLanguage(new Locale("pt", "BR"));
        final AudioManager am = (AudioManager) app.getSystemService(Context.AUDIO_SERVICE);
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            public void onStart(String id) {}
            public void onDone(String id) { am.abandonAudioFocus(null); }
            public void onError(String id) { am.abandonAudioFocus(null); }
        });
        ready = true;
        tts.setPitch(pitch);
        for (String t : waiting) speak(app, t);
        waiting.clear();
    }

    private static void speak(Context app, String text) {
        if (text.startsWith(ALARM)) {
            Bundle b = new Bundle();
            b.putInt(TextToSpeech.Engine.KEY_PARAM_STREAM, AudioManager.STREAM_ALARM);
            tts.speak(text.substring(1), TextToSpeech.QUEUE_FLUSH, b, "acorda");
            return;
        }
        ((AudioManager) app.getSystemService(Context.AUDIO_SERVICE)).requestAudioFocus(null, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
        tts.speak(text, TextToSpeech.QUEUE_ADD, new Bundle(), "dieta");
    }
}
