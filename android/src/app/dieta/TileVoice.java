package app.dieta;
import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import android.service.quicksettings.TileService;

/** Botão do painel rápido: escrever o que comeu (o nome da classe ficou, para o botão de quem já usa não sumir). */
public class TileVoice extends TileService {
    public void onClick() {
        final Runnable go = new Runnable() { public void run() {
            Intent i = new Intent(TileVoice.this, Tela.class).setAction("escrever").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            try {
                if (Build.VERSION.SDK_INT >= 34) TileService.class.getMethod("startActivityAndCollapse", PendingIntent.class).invoke(TileVoice.this, PendingIntent.getActivity(TileVoice.this, 303, i, 0x04000000));
                else startActivityAndCollapse(i);
            } catch (Exception e) { /* o sistema recusou */ }
        }};
        if (isLocked()) unlockAndRun(go); else go.run();
    }
}
