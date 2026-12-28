package app.dieta;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** Widget quadrado: o Caramelo no humor do momento e há quanto tempo a pessoa não come. */
public class WidgetFome extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        Fome f = Humor.fome(c);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_fome);
        Humor.quadrado(c, v, f.cara, R.drawable.wf_bem, 0xff2b1a1f, f.titulo, f.numero, new Intent(c, Tela.class), 0);
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
