package app.dieta;
import android.app.*;
import android.content.*;
import android.graphics.Bitmap;
import android.widget.RemoteViews;
import java.util.Calendar;

/** O Caramelo dos widgets: qual cara, qual fundo e a hora de trocar. */
public class Humor extends BroadcastReceiver {
    static final int[] FUNDO = {R.drawable.wf_bem, R.drawable.wf_espera, R.drawable.wf_triste, R.drawable.wf_noite};
    private static final int[] PET = {R.drawable.hw_bem, R.drawable.hw_espera, R.drawable.hw_triste, R.drawable.hw_noite};
    private static final String[] NOME = {"hw_bem", "hw_espera", "hw_triste", "hw_noite"};

    static int hora() { return Calendar.getInstance().get(Calendar.HOUR_OF_DAY); }
    static Fome fome(Context c) {
        SharedPreferences s = Widget.prefs(c);
        return Fome.de(System.currentTimeMillis(), hora(), s.getLong("comeu", 0), s.getLong("jejIni", 0), s.getInt("jejH", 0));
    }
    static int cor(int cara) { return cara >= Fome.TRISTE ? 0xffffffff : 0xff2b1a1f; }
    static void pet(Context c, RemoteViews v, int id, int cara) {
        Bitmap b = Look.get(c, NOME[cara]);
        if (b != null) v.setImageViewBitmap(id, b); else v.setImageViewResource(id, PET[cara]);
    }
    static void veste(Context c, RemoteViews v, int all, int pet, int cara) { v.setInt(all, "setBackgroundResource", FUNDO[cara]); pet(c, v, pet, cara); }

    /** widget quadrado: título, número e ele; bom = fundo de quando está tudo bem */
    static void quadrado(Context c, RemoteViews v, int cara, int bom, int corBom, String titulo, String numero, Intent abre, int codigo) {
        v.setInt(R.id.wfAll, "setBackgroundResource", cara == Fome.BEM ? bom : FUNDO[cara]);
        v.setViewVisibility(R.id.wfCeu, cara >= Fome.TRISTE ? 0 : 8);
        if (cara >= Fome.TRISTE) v.setImageViewResource(R.id.wfCeu, cara == Fome.NOITE ? R.drawable.wf_estrelas : R.drawable.wf_gotas);
        int k = cara == Fome.BEM ? corBom : cor(cara);
        v.setTextColor(R.id.wfTit, k); v.setTextColor(R.id.wfNum, k);
        v.setTextViewText(R.id.wfTit, titulo); v.setTextViewText(R.id.wfNum, numero);
        pet(c, v, R.id.wfPet, cara);
        v.setContentDescription(R.id.wfAll, titulo + " " + numero + ". Abrir o Zeca");
        v.setOnClickPendingIntent(R.id.wfAll, PendingIntent.getActivity(c, codigo, abre, 0x04000000));
    }

    /** marca a próxima troca de cara. Não acorda o celular: se a tela estiver apagada, troca assim que ela acender */
    static void marca(Context c) {
        SharedPreferences s = Widget.prefs(c);
        Calendar t = Calendar.getInstance();
        long now = System.currentTimeMillis(), m = Fome.muda(now, t.get(Calendar.HOUR_OF_DAY) * 60 + t.get(Calendar.MINUTE), s.getLong("comeu", 0), s.getLong("jejIni", 0), s.getInt("jejH", 0));
        ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).setWindow(AlarmManager.RTC, now + m * 60000 + 3000, 60000,
            PendingIntent.getBroadcast(c, 77, new Intent(c, Humor.class), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT));
    }
    public void onReceive(Context c, Intent i) { Widget.refresh(c); }
}
