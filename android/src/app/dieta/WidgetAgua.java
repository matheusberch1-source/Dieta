package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import org.json.*;

/** Widget quadrado da água: quanto já foi, o botão de mais um copo e o Caramelo com sede quando está atrasado. */
public class WidgetAgua extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        int meta = 2500;
        try { meta = Math.max(1, new JSONObject(Widget.prefs(c).getString("wDia", "{}")).optInt("gw", 2500)); } catch (JSONException e) { /* fica a meta comum */ }
        int ml = Widget.waterToday(c), cara = Fome.agua(Humor.hora(), ml, meta);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_agua);
        Humor.quadrado(c, v, cara, R.drawable.wf_agua, 0xff2b1a1f, ml >= meta ? "Meta de água batida!" : cara == Fome.TRISTE ? "Que sede! Só bebi" : "Bebi hoje", Body.pt(ml) + " ml", new Intent(c, Tela.class), 0);
        v.setOnClickPendingIntent(R.id.wfMais, PendingIntent.getBroadcast(c, 300, new Intent(c, Widget.class).setAction("agua"), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
