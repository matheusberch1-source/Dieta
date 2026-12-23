package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.*;
import org.json.*;

public class Widget extends AppWidgetProvider {
    static String today() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }
    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }

    static void refresh(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        draw(c, m, m.getAppWidgetIds(new ComponentName(c, Widget.class)));
        WidgetZeca.draw(c, m, m.getAppWidgetIds(new ComponentName(c, WidgetZeca.class)));
        WidgetDay.draw(c, m, m.getAppWidgetIds(new ComponentName(c, WidgetDay.class)));
        WidgetBody.draw(c, m, m.getAppWidgetIds(new ComponentName(c, WidgetBody.class)));
    }

    static void save(Context c, String a, String b) {
        prefs(c).edit().putString("w1", a).putString("w2", b).putInt("ml", -1).putString("wd", today()).apply();
        refresh(c);
    }

    static void panel(Context c, String json) {
        try {
            JSONObject o = new JSONObject(json);
            prefs(c).edit().putString("w1", o.optString("l")).putString("w2", o.optString("p")).putInt("ml", o.optInt("ml")).putString("frase", o.optString("f")).putString("wPose", o.optString("pose")).putInt("wPassos", o.optInt("passos")).putString("wSono", o.optString("sono")).putInt("passosMeta", o.optInt("meta", 8000)).putString("wDia", o.optString("dia", "{}")).putString("wd", today()).apply();
            refresh(c);
        } catch (JSONException e) { /* mantém o que estava */ }
    }

    static void mascot(Context c, String mood, int days) {
        prefs(c).edit().putString("mk", mood).putInt("mkDays", days).putString("mkDate", today()).apply();
        refresh(c);
    }

    private static JSONObject water(Context c) {
        try { return new JSONObject(prefs(c).getString("water", "{}")); } catch (JSONException e) { return new JSONObject(); }
    }

    /** água somada pelo botão, por dia, até o app abrir e registrar */
    private static synchronized void addWater(Context c, int ml) {
        JSONObject w = water(c);
        try { w.put(today(), w.optInt(today()) + ml); } catch (JSONException e) { return; }
        prefs(c).edit().putString("water", w.toString()).apply();
    }

    static void drink(Context c, int ml) { addWater(c, ml); refresh(c); Tela.js("self.takePending&&takePending()"); }
    static int waterToday(Context c) { SharedPreferences s = prefs(c); return (today().equals(s.getString("wd", "")) ? Math.max(0, s.getInt("ml", 0)) : 0) + water(c).optInt(today()); }

    static synchronized JSONObject takeWater(Context c) {
        JSONObject w = water(c);
        prefs(c).edit().remove("water").apply();
        return w;
    }

    /** macaco de hoje: se o dia virou, ele volta a esperar */
    static int icon(Context c) {
        SharedPreferences s = prefs(c);
        String mood = s.getString("mk", "dorme");
        if (mood.equals("feliz") && !today().equals(s.getString("mkDate", ""))) mood = "espera";
        return mood.equals("feliz") ? R.drawable.mk_feliz : mood.equals("espera") ? R.drawable.mk_espera : R.drawable.mk_dorme;
    }

    static void draw(Context c, AppWidgetManager m, int[] ids) {
        SharedPreferences s = prefs(c);
        boolean current = today().equals(s.getString("wd", ""));
        int saved = s.getInt("ml", -1), ml = (current ? Math.max(0, saved) : 0) + water(c).optInt(today());
        String line = current ? s.getString("w2", "") : "";
        if (saved >= 0 || ml > 0) line += (line.isEmpty() ? "" : " · ") + ml + " ml";
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        v.setImageViewBitmap(R.id.monkey, Look.mood(c));
        v.setTextViewText(R.id.streak, "🔥 " + s.getInt("mkDays", 0));
        v.setTextViewText(R.id.line1, current ? s.getString("w1", "") : "Toque para registrar");
        v.setTextViewText(R.id.line2, line.isEmpty() ? "Nada hoje" : line);
        v.setTextViewText(R.id.wPill, Creatina.taken(c) ? "💊 ✓" : "💊");
        v.setContentDescription(R.id.wPill, Creatina.taken(c) ? "Creatina tomada" : "Já tomei a creatina");
        v.setOnClickPendingIntent(R.id.info, PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        v.setOnClickPendingIntent(R.id.wWater, PendingIntent.getBroadcast(c, 300, new Intent(c, Widget.class).setAction("agua"), 0x04000000));
        v.setOnClickPendingIntent(R.id.wVoice, PendingIntent.getActivity(c, 301, new Intent(c, Tela.class).setAction("voz"), 0x04000000));
        v.setOnClickPendingIntent(R.id.wPill, PendingIntent.getBroadcast(c, 302, new Intent(c, Creatina.class).setAction("took"), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }

    public void onReceive(Context c, Intent i) {
        if ("agua".equals(i.getAction())) { drink(c, 250); return; }
        super.onReceive(c, i);
    }

    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { draw(c, m, ids); }
}
