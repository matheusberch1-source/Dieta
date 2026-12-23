package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.*;

public class Widget extends AppWidgetProvider {
    static String today() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }

    static void save(Context c, String a, String b) {
        c.getSharedPreferences("app", 0).edit().putString("w1", a).putString("w2", b).putString("wd", today()).apply();
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        draw(c, m, m.getAppWidgetIds(new ComponentName(c, Widget.class)));
    }

    static void mascot(Context c, String mood, int days) {
        c.getSharedPreferences("app", 0).edit().putString("mk", mood).putInt("mkDays", days).putString("mkDate", today()).apply();
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        draw(c, m, m.getAppWidgetIds(new ComponentName(c, Widget.class)));
    }

    /** macaco de hoje: se o dia virou, ele volta a esperar */
    static int icon(Context c) {
        SharedPreferences s = c.getSharedPreferences("app", 0);
        String mood = s.getString("mk", "dorme");
        if (mood.equals("feliz") && !today().equals(s.getString("mkDate", ""))) mood = "espera";
        return mood.equals("feliz") ? R.drawable.mk_feliz : mood.equals("espera") ? R.drawable.mk_espera : R.drawable.mk_dorme;
    }

    static void draw(Context c, AppWidgetManager m, int[] ids) {
        SharedPreferences s = c.getSharedPreferences("app", 0);
        boolean current = today().equals(s.getString("wd", ""));
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        v.setImageViewResource(R.id.monkey, icon(c));
        v.setTextViewText(R.id.streak, "🔥 " + s.getInt("mkDays", 0));
        v.setTextViewText(R.id.line1, current ? s.getString("w1", "") : "Toque para registrar");
        v.setTextViewText(R.id.line2, current ? s.getString("w2", "") : "Nada hoje");
        v.setOnClickPendingIntent(R.id.box, PendingIntent.getActivity(c, 0, new Intent(c, Main.class), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }

    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { draw(c, m, ids); }
}
