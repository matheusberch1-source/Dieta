package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** Widget pequeno: o Caramelo no humor do momento, o foguinho e a frase do dia. */
public class WidgetZeca extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        boolean current = Widget.today().equals(s.getString("wd", ""));
        String say = current ? s.getString("frase", "") : "";
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_zeca);
        Fome f = Humor.fome(c);
        Humor.veste(c, v, R.id.zwAll, R.id.zwPet, f.cara);
        if (f.cara == Fome.NOITE && s.getLong("jejIni", 0) == 0) say = "Zzz… até amanhã!";
        else if (f.cara == Fome.TRISTE) say = f.titulo + " " + f.numero;
        v.setTextViewText(R.id.zwFire, "🔥 " + s.getInt("mkDays", 0));
        v.setTextViewText(R.id.zwSay, say.isEmpty() ? "Bom dia! O que vamos comer hoje?" : say);
        v.setOnClickPendingIntent(R.id.zwAll, PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }

    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
