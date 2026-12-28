package app.dieta;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;
import java.util.Calendar;
import org.json.*;

/** Widget quadrado do treino: o de hoje, e a festa quando ele foi feito. */
public class WidgetTreino extends AppWidgetProvider {
    static void draw(Context c, AppWidgetManager m, int[] ids) {
        if (ids.length == 0) return;
        SharedPreferences s = Widget.prefs(c);
        JSONObject o;
        try { o = new JSONObject(s.getString("wDia", "{}")); } catch (JSONException e) { o = new JSONObject(); }
        JSONArray sem = o.optJSONArray("sem");
        String treino = sem == null ? "" : sem.optString(Calendar.getInstance().get(Calendar.DAY_OF_WEEK) - 1);
        boolean feito = Widget.today().equals(s.getString("wd", "")) && o.optBoolean("feito"), tem = !treino.isEmpty();
        int cara = Fome.treino(Humor.hora(), tem, feito);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_treino);
        Humor.quadrado(c, v, cara, R.drawable.wf_treino, 0xffffffff, feito ? "Treino de hoje" : tem ? cara == Fome.TRISTE ? "Ainda dá tempo!" : "Treino de hoje" : "Hoje é dia de", feito ? "Feito! 💪" : tem ? treino : "Descanso", new Intent(c, Tela.class), 0);
        for (int id : ids) m.updateAppWidget(id, v);
    }
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) { Widget.refresh(c); }
}
