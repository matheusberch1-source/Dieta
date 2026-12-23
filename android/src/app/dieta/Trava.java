package app.dieta;
import android.app.Activity;
import android.content.DialogInterface;
import android.hardware.biometrics.BiometricPrompt;
import android.os.CancellationSignal;

/** Digital ou senha numa folha por cima do app: o Zeca amarelo continua à vista (Android 11+). */
class Trava {
    static final int OK = 0, SAIU = 1, OUTRO = 2;
    interface Out { void done(int r); }

    /** devolve o cancelador, ou null quando o celular não deixa mostrar */
    static CancellationSignal ask(Activity a, final Out out) {
        try {
            CancellationSignal stop = new CancellationSignal();
            new BiometricPrompt.Builder(a).setTitle("Zeca").setSubtitle("Confirme que é você")
                .setAllowedAuthenticators(255 | 32768) // digital ou rosto, ou a senha do celular
                .setConfirmationRequired(false).build()
                .authenticate(stop, a.getMainExecutor(), new BiometricPrompt.AuthenticationCallback() {
                    private boolean told;
                    private void tell(int r) { if (!told) { told = true; out.done(r); } }
                    public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { tell(OK); }
                    public void onAuthenticationError(int code, CharSequence t) { tell(code == 5 || code == 10 || code == 3 ? SAIU : OUTRO); }
                });
            return stop;
        } catch (RuntimeException e) { return null; }
    }
}
