package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import java.util.Calendar;
import org.json.*;

/** Widget grande: comida, água, passos e treino do dia num lugar só, com o Zeca. */
public class WidgetDay extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        boolean now = Widget.today().equals(s.getString("wd", ""));
        JSONObject o;
        try { o = new JSONObject(s.getString("wDia", "{}")); } catch (JSONException e) { o = new JSONObject(); }
        int k = now ? o.optInt("k") : 0, p = now ? o.optInt("p") : 0, gk = Math.max(1, o.optInt("gk", 2000)), gp = Math.max(1, o.optInt("gp", 120)), gw = Math.max(1, o.optInt("gw", 2500)),
            w = Widget.waterToday(c), n = Math.max(Body.today(c), now ? s.getInt("wPassos", 0) : 0), gn = Math.max(1, s.getInt("passosMeta", 8000));
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_dia);
        int cara = Humor.fome(c).cara;
        Humor.veste(c, v, R.id.gdAll, R.id.gdPet, cara);
        v.setTextColor(R.id.gdFire, Humor.cor(cara));
        v.setTextViewText(R.id.gdFire, "🔥 " + s.getInt("mkDays", 0));
        v.setTextViewText(R.id.gdTrain, Widget.now(c, ""));
        line(v, R.id.gdK, R.id.gdKb, k, gk, " kcal");
        line(v, R.id.gdP, R.id.gdPb, p, gp, " g proteína");
        line(v, R.id.gdW, R.id.gdWb, w, gw, " ml");
        line(v, R.id.gdN, R.id.gdNb, n, gn, " passos");
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000);
        v.setOnClickPendingIntent(R.id.gdAll, open);
        v.setOnClickPendingIntent(R.id.gdWater, PendingIntent.getBroadcast(c, 300, new Intent(c, Widget.class).setAction("agua"), 0x04000000));
        v.setOnClickPendingIntent(R.id.gdEscreve, PendingIntent.getActivity(c, 305, new Intent(c, Tela.class).setAction("escrever"), 0x04000000));
        v.setOnClickPendingIntent(R.id.gdFoto, PendingIntent.getActivity(c, 304, new Intent(c, Tela.class).setAction("foto"), 0x04000000));
        for (int id : ids) { // menor, mostra menos linhas em vez de cortar
            int n4 = Vez.linhas(m.getAppWidgetOptions(id).getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT));
            show(v, R.id.gdW, R.id.gdWb, n4 > 2); show(v, R.id.gdN, R.id.gdNb, n4 > 3);
            m.updateAppWidget(id, v);
        }
    }
    private static void line(RemoteViews v, int text, int bar, int x, int goal, String unit) {
        v.setTextViewText(text, Body.pt(x) + " / " + Body.pt(goal) + unit);
        v.setProgressBar(bar, goal, Math.min(goal, x), false);
    }
    private static void show(RemoteViews v, int text, int bar, boolean yes) { v.setViewVisibility(text, yes ? 0 : 8); v.setViewVisibility(bar, yes ? 0 : 8); }
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, android.os.Bundle b) { draw(c, m, new int[]{id}); }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
