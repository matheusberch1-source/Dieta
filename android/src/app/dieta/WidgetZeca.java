package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** Widget pequeno: o Zeca respirando, o foguinho e a frase do dia. */
public class WidgetZeca extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        SharedPreferences s = Widget.prefs(c);
        boolean current = Widget.today().equals(s.getString("wd", ""));
        String say = current ? s.getString("frase", "") : "";
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_zeca);
        Look.frames(c, v, "zp_", new int[]{R.id.zp0, R.id.zp1, R.id.zp2, R.id.zp3, R.id.zp4, R.id.zp5});
        v.setTextViewText(R.id.zwFire, "🔥 " + s.getInt("mkDays", 0));
        v.setTextViewText(R.id.zwSay, say.isEmpty() ? "Bom dia! O que vamos comer hoje?" : say);
        v.setOnClickPendingIntent(R.id.zwAll, PendingIntent.getActivity(c, 0, new Intent(c, Main.class), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }

    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { draw(c, m, ids); }
}
