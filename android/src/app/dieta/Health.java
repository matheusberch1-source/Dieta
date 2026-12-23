package app.dieta;
import android.app.Activity;
import android.content.Context;
import android.content.pm.PackageManager;
import android.health.connect.*;
import android.health.connect.datatypes.*;
import android.os.OutcomeReceiver;
import java.time.*;
import java.util.*;
import java.util.concurrent.*;
import org.json.*;

/** Lê passos, sono e peso do Health Connect. Só pode ser usada no Android 14 ou mais novo. */
class Health {
    static final String[] PERMISSIONS = {"android.permission.health.READ_STEPS", "android.permission.health.READ_SLEEP", "android.permission.health.READ_WEIGHT"};
    interface Done { void result(String json); }

    static boolean any(Activity a) {
        for (String p : PERMISSIONS) if (a.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED) return true;
        return false;
    }

    private static boolean has(Context c, int n) { return c.checkSelfPermission(PERMISSIONS[n]) == PackageManager.PERMISSION_GRANTED; }

    static void read(final Context c, final boolean asked, final Done done) {
        final ExecutorService pool = Executors.newSingleThreadExecutor();
        new Thread() { public void run() {
            JSONObject out = new JSONObject();
            try {
                out.put("asked", asked);
                HealthConnectManager m = (HealthConnectManager) c.getSystemService("healthconnect");
                ZoneId zone = ZoneId.systemDefault();
                LocalDate today = LocalDate.now(zone);
                if (has(c, 0)) out.put("steps", steps(m, pool, zone, today));
                if (has(c, 1)) {
                    // noites com mais de um registro (dois aparelhos) contam só o maior
                    Map<String, Double> nights = new TreeMap<String, Double>();
                    for (SleepSessionRecord r : records(m, pool, SleepSessionRecord.class, today.minusDays(14), zone)) {
                        String day = r.getEndTime().atZone(zone).toLocalDate().toString();
                        double h = Duration.between(r.getStartTime(), r.getEndTime()).toMinutes() / 60.0;
                        Double old = nights.get(day);
                        if (old == null || h > old) nights.put(day, h);
                    }
                    out.put("sleep", new JSONObject(nights));
                }
                if (has(c, 2)) {
                    JSONArray list = new JSONArray();
                    for (WeightRecord r : records(m, pool, WeightRecord.class, today.minusDays(29), zone))
                        list.put(new JSONObject().put("d", r.getTime().atZone(zone).toLocalDate().toString()).put("kg", r.getWeight().getInGrams() / 1000));
                    out.put("weight", list);
                }
            } catch (Throwable e) {
                out = new JSONObject();
                try { out.put("error", asked ? "Não consegui ler o Health Connect." : ""); } catch (JSONException x) { /* impossível */ }
            }
            pool.shutdown();
            done.result(out.toString());
        }}.start();
    }

    private static JSONObject steps(HealthConnectManager m, Executor ex, ZoneId zone, LocalDate today) throws Exception {
        JSONObject out = new JSONObject();
        for (int n = 0; n < 7; n++) {
            LocalDate d = today.minusDays(n);
            Instant from = d.atStartOfDay(zone).toInstant(), to = d.plusDays(1).atStartOfDay(zone).toInstant();
            AggregateRecordsRequest<Long> q = new AggregateRecordsRequest.Builder<Long>(new TimeInstantRangeFilter.Builder().setStartTime(from).setEndTime(to).build())
                .addAggregationType(StepsRecord.STEPS_COUNT_TOTAL).build();
            Wait<AggregateRecordsResponse<Long>> w = new Wait<AggregateRecordsResponse<Long>>();
            m.aggregate(q, ex, w);
            Long v = w.get().get(StepsRecord.STEPS_COUNT_TOTAL);
            if (v != null) out.put(d.toString(), v.longValue());
        }
        return out;
    }

    private static <T extends android.health.connect.datatypes.Record> List<T> records(HealthConnectManager m, Executor ex, Class<T> type, LocalDate from, ZoneId zone) throws Exception {
        ReadRecordsRequestUsingFilters<T> q = new ReadRecordsRequestUsingFilters.Builder<T>(type)
            .setTimeRangeFilter(new TimeInstantRangeFilter.Builder().setStartTime(from.atStartOfDay(zone).toInstant()).setEndTime(Instant.now()).build()).build();
        Wait<ReadRecordsResponse<T>> w = new Wait<ReadRecordsResponse<T>>();
        m.readRecords(q, ex, w);
        return w.get().getRecords();
    }

    /** espera a resposta do sistema por até 15 s */
    private static class Wait<T> implements OutcomeReceiver<T, HealthConnectException> {
        private final CountDownLatch latch = new CountDownLatch(1);
        private volatile T value;
        private volatile Exception error;
        public void onResult(T v) { value = v; latch.countDown(); }
        public void onError(HealthConnectException e) { error = e; latch.countDown(); }
        T get() throws Exception {
            if (!latch.await(15, TimeUnit.SECONDS)) throw new TimeoutException();
            if (error != null) throw error;
            return value;
        }
    }
}
