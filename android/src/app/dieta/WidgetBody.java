package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

/** Widget dos passos de hoje e do sono da última noite. */
public class WidgetBody extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        boolean current = Widget.today().equals(s.getString("wd", ""));
        int n = Math.max(Body.today(c), current ? s.getInt("wPassos", 0) : 0), goal = Math.max(1, s.getInt("passosMeta", 8000));
        String sleep = current ? s.getString("wSono", "") : "";
        Night g = sleep.isEmpty() && Body.on(c) ? Body.tonight() : null;
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_corpo);
        Humor.veste(c, v, R.id.wcAll, R.id.wcPet, n >= goal && Humor.hora() < 22 ? Fome.BEM : Humor.fome(c).cara);
        v.setTextViewText(R.id.wcSteps, Body.pt(n));
        v.setTextViewText(R.id.wcGoal, n >= goal ? "meta batida! 🎉" : "de " + Body.pt(goal) + " passos");
        v.setProgressBar(R.id.wcBar, goal, Math.min(goal, n), false);
        v.setTextViewText(R.id.wcSleep, "😴 " + (!sleep.isEmpty() ? sleep : g != null ? Body.hours(Body.mine(c, g)) : "sem noite ainda"));
        v.setOnClickPendingIntent(R.id.wcAll, PendingIntent.getActivity(c, 0, new Intent(c, Tela.class), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
