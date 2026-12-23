package app.dieta;
import android.content.Context;
import android.speech.*;
import java.util.List;

/** Consulta e baixa o português do reconhecedor do celular (Android 13 ou mais novo). */
class Ear33 {
    private static boolean pt(List<String> l) { for (String s : l) if (s.toLowerCase().startsWith("pt")) return true; return false; }
    static void check(Context c, final Ear.Out out) {
        try {
            final SpeechRecognizer r = SpeechRecognizer.createOnDeviceSpeechRecognizer(c);
            r.checkRecognitionSupport(Ear.ask(true), c.getMainExecutor(), new RecognitionSupportCallback() {
                public void onSupportResult(RecognitionSupport s) {
                    r.destroy();
                    out.now(pt(s.getInstalledOnDeviceLanguages()) ? "pronto" : pt(s.getPendingOnDeviceLanguages()) ? "baixando" : pt(s.getSupportedOnDeviceLanguages()) ? "baixar" : "nao", "");
                }
                public void onError(int e) { r.destroy(); out.now("talvez", ""); }
            });
        } catch (RuntimeException e) { out.now("nao", ""); }
    }
    static boolean fetch(Context c) {
        try {
            final SpeechRecognizer r = SpeechRecognizer.createOnDeviceSpeechRecognizer(c);
            r.triggerModelDownload(Ear.ask(true));
            new android.os.Handler(c.getMainLooper()).postDelayed(new Runnable() { public void run() { r.destroy(); }}, 60000);
            return true;
        } catch (RuntimeException e) { return false; }
    }
}
