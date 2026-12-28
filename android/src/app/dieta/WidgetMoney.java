package app.dieta;
import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import org.json.JSONObject;

/** Widget do dinheiro: quanto dá para gastar hoje e quanto já foi. O olho esconde os valores. */
public class WidgetMoney extends AppWidgetProvider {
    static void refresh(Context c) { AppWidgetManager m = AppWidgetManager.getInstance(c); draw(c, m, m.getAppWidgetIds(new ComponentName(c, WidgetMoney.class))); }
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        JSONObject t = Money.table(c);
        boolean day = Widget.today().equals(t.optString("dia")), month = Widget.today().startsWith(t.optString("mes", "-")), hide = c.getSharedPreferences("app", 0).getBoolean("escondeDin", false), left = day && t.has("resta");
        double r = t.optDouble("resta", 0), spent = day ? t.optDouble("hoje", 0) : 0;
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_dinheiro);
        Humor.veste(c, v, R.id.wdAll, R.id.wdPet, left && r < 0 && Humor.hora() < 22 && Humor.hora() >= 6 ? Fome.TRISTE : Humor.fome(c).cara);
        v.setTextViewText(R.id.wdBig, hide ? "R$ ••••" : Money.money(left ? Math.abs(r) : spent));
        v.setTextColor(R.id.wdBig, left && r < 0 && !hide ? 0xFFC8321E : 0xFF2B1A1F);
        v.setTextViewText(R.id.wdSub, left ? (r < 0 ? "acima do que dava para hoje" : "dá para gastar hoje") : "gasto hoje");
        v.setTextViewText(R.id.wdRow, hide ? "Hoje •••• · mês ••••" : (left ? "Hoje " + Money.money(spent) + " · " : "") + "mês " + Money.money(month ? t.optDouble("noMes", 0) : 0));
        v.setTextViewText(R.id.wdEye, hide ? "🙈" : "👁️");
        v.setContentDescription(R.id.wdEye, hide ? "Mostrar valores" : "Esconder valores");
        v.setOnClickPendingIntent(R.id.wdAll, PendingIntent.getActivity(c, 881, new Intent(c, Tela.class).setAction("fin"), 0x04000000));
        v.setOnClickPendingIntent(R.id.wdEye, PendingIntent.getBroadcast(c, 882, new Intent(c, WidgetMoney.class).setAction("olho"), 0x04000000));
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onReceive(Context c, Intent i) {
        if ("olho".equals(i.getAction())) { SharedPreferences p = c.getSharedPreferences("app", 0); p.edit().putBoolean("escondeDin", !p.getBoolean("escondeDin", false)).commit(); refresh(c); return; }
        super.onReceive(c, i);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { draw(c, m, ids); }
}
