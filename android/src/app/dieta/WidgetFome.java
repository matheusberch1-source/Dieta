package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.graphics.Bitmap;
import android.widget.RemoteViews;
import java.util.Calendar;

/** Widget quadrado: o Caramelo no humor do momento e há quanto tempo a pessoa não come. */
public class WidgetFome extends AppWidgetProvider {
    private static final int[] FUNDO = {R.drawable.wf_bem, R.drawable.wf_espera, R.drawable.wf_triste, R.drawable.wf_noite}, PET = {R.drawable.hw_bem, R.drawable.hw_espera, R.drawable.hw_triste, R.drawable.hw_noite};
    private static final String[] NOME = {"hw_bem", "hw_espera", "hw_triste", "hw_noite"};

    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        Fome f = Fome.de(System.currentTimeMillis(), Calendar.getInstance().get(Calendar.HOUR_OF_DAY), s.getLong("comeu", 0), s.getLong("jejIni", 0), s.getInt("jejH", 0));
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_fome);
        v.setInt(R.id.wfAll, "setBackgroundResource", FUNDO[f.cara]);
        v.setViewVisibility(R.id.wfCeu, f.cara >= Fome.TRISTE ? 0 : 8);
        if (f.cara >= Fome.TRISTE) v.setImageViewResource(R.id.wfCeu, f.cara == Fome.NOITE ? R.drawable.wf_estrelas : R.drawable.wf_gotas);
        int cor = f.cara >= Fome.TRISTE ? 0xffffffff : 0xff2b1a1f;
        v.setTextColor(R.id.wfTit, cor); v.setTextColor(R.id.wfNum, cor);
        v.setTextViewText(R.id.wfTit, f.titulo); v.setTextViewText(R.id.wfNum, f.numero);
        Bitmap b = Look.get(c, NOME[f.cara]);
        if (b != null) v.setImageViewBitmap(R.id.wfPet, b); else v.setImageViewResource(R.id.wfPet, PET[f.cara]);
        v.setContentDescription(R.id.wfAll, f.titulo + " " + f.numero + ". Abrir o Zeca");
        v.setOnClickPendingIntent(R.id.wfAll, PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }

    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { draw(c, m, ids); }
}
