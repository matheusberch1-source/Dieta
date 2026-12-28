package app.dieta;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.*;

/** Widget quadrado do foguinho: dias seguidos. Sem registro no dia, ele vai ficando preocupado. */
public class WidgetFogo extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        long comeu = s.getLong("comeu", 0);
        boolean hoje = comeu > 0 && Widget.today().equals(new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date(comeu)));
        int cara = Fome.fogo(Humor.hora(), hoje), dias = s.getInt("mkDays", 0);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_fogo);
        Humor.quadrado(c, v, cara, R.drawable.wf_fogo, 0xff2b1a1f, hoje || cara == Fome.NOITE ? "Foguinho aceso" : cara == Fome.TRISTE ? "Não deixa apagar!" : "Registre hoje", "🔥 " + dias + (dias == 1 ? " dia" : " dias"), new Intent(c, Tela.class), 0);
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
