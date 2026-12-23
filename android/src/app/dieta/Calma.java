package app.dieta;
import android.app.*;
import android.content.*;
import java.util.Calendar;
import org.json.*;

/** Silêncio na hora certa: no treino, na corrida e dormindo, os lembretes esperam. Remédio com hora marcada toca sempre. */
class Calma {
    static final long ESPERA = 15 * 60000L, DESISTE = 3 * 3600000L;

    static void mark(Context c, String key, boolean on) { Alarms.prefs(c).edit().putLong(key, on ? System.currentTimeMillis() : 0).apply(); }
    private static boolean since(Context c, String key, long max) { long t = Alarms.prefs(c).getLong(key, 0), d = System.currentTimeMillis() - t; return t > 0 && d >= 0 && d < max; }

    /** treinando (mexeu no treino há pouco), correndo ou na esteira */
    static boolean moving(Context c) { return RunService.running() || since(c, "treinoAt", 40 * 60000L) || since(c, "esteiraAt", 2 * 3600000L); }

    /** de noite, sem usar o celular nem andar há mais de uma hora */
    static boolean asleep(Context c) { return asleep(c, Calendar.getInstance().get(Calendar.HOUR_OF_DAY)); }
    static boolean asleep(Context c, int h) {
        if (!Body.on(c) || h >= 9 && h < 21) return false;
        long last = Body.lastUse();
        return last > 0 && System.currentTimeMillis() - last > 3600000L;
    }

    /** true = este lembrete fica para depois (ou some, se já não faz sentido) */
    static boolean hold(Context c, JSONObject s, Intent i, int n) {
        String id = s.optString("id");
        boolean soft = id.matches("pausa|andar"), medicine = s.optBoolean("sempre") && !id.matches("pausa|andar|dormir|resumo");
        if (medicine || id.equals("manha")) return false;
        if (!moving(c) && (id.equals("dormir") || !asleep(c))) return false;
        if (soft || id.startsWith("treino")) return true;
        long now = System.currentTimeMillis(), first = i.getLongExtra("desde", now);
        String day = i.getStringExtra("dia");
        if (day != null && !day.equals(Widget.today()) || now - first > DESISTE) return true;
        PendingIntent p = PendingIntent.getBroadcast(c, 600 + n, new Intent(c, Alarms.class).setAction("depois").putExtra("n", n).putExtra("id", id).putExtra("desde", first).putExtra("dia", Widget.today()), 0x04000000 | PendingIntent.FLAG_UPDATE_CURRENT);
        ((AlarmManager) c.getSystemService(Context.ALARM_SERVICE)).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, now + ESPERA, p);
        return true;
    }
}
