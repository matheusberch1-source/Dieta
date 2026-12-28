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

/** Lê passos, sono, peso, treinos, batimentos e gasto do Health Connect. Só pode ser usada no Android 14 ou mais novo. */
class Health {
    static final String[] PERMISSIONS = {"android.permission.health.READ_STEPS", "android.permission.health.READ_SLEEP", "android.permission.health.READ_WEIGHT",
        "android.permission.health.READ_EXERCISE", "android.permission.health.READ_HEART_RATE", "android.permission.health.READ_RESTING_HEART_RATE", "android.permission.health.READ_ACTIVE_CALORIES_BURNED"};
    interface Done { void result(String json); }

    static boolean any(Activity a) {
        for (String p : PERMISSIONS) if (a.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED) return true;
        return false;
    }

    static boolean all(Activity a) {
        for (String p : PERMISSIONS) if (a.checkSelfPermission(p) != PackageManager.PERMISSION_GRANTED) return false;
        return true;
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
                Set<String> de = new TreeSet<String>();
                int erros = 0, lidos = 0;
                if (has(c, 0)) try { lidos++; out.put("steps", steps(m, pool, zone, today)); } catch (Exception e) { erros++; }
                if (has(c, 1)) try {
                    lidos++;
                    // noites com mais de um registro (dois aparelhos) contam só o maior
                    Map<String, Double> nights = new TreeMap<String, Double>();
                    for (SleepSessionRecord r : records(m, pool, SleepSessionRecord.class, today.minusDays(14), zone)) {
                        String day = r.getEndTime().atZone(zone).toLocalDate().toString();
                        double h = Duration.between(r.getStartTime(), r.getEndTime()).toMinutes() / 60.0;
                        de.add(r.getMetadata().getDataOrigin().getPackageName());
                        Double old = nights.get(day);
                        if (old == null || h > old) nights.put(day, h);
                    }
                    out.put("sleep", new JSONObject(nights));
                } catch (Exception e) { erros++; }
                if (has(c, 2)) try {
                    lidos++;
                    JSONArray list = new JSONArray();
                    for (WeightRecord r : records(m, pool, WeightRecord.class, today.minusDays(29), zone))
                        list.put(new JSONObject().put("d", r.getTime().atZone(zone).toLocalDate().toString()).put("kg", r.getWeight().getInGrams() / 1000));
                    out.put("weight", list);
                } catch (Exception e) { erros++; }
                if (has(c, 3)) try {
                    lidos++;
                    JSONArray list = new JSONArray();
                    for (ExerciseSessionRecord r : records(m, pool, ExerciseSessionRecord.class, today.minusDays(6), zone)) {
                        String origem = r.getMetadata().getDataOrigin().getPackageName();
                        de.add(origem);
                        list.put(new JSONObject().put("d", r.getStartTime().atZone(zone).toLocalDate().toString()).put("t", r.getStartTime().toEpochMilli())
                            .put("m", Duration.between(r.getStartTime(), r.getEndTime()).toMinutes()).put("n", esporte(r.getExerciseType())));
                    }
                    out.put("treinos", list);
                } catch (Exception e) { erros++; }
                if (has(c, 5)) try {
                    lidos++;
                    JSONObject o = new JSONObject();
                    for (RestingHeartRateRecord r : records(m, pool, RestingHeartRateRecord.class, today.minusDays(6), zone)) o.put(r.getTime().atZone(zone).toLocalDate().toString(), r.getBeatsPerMinute());
                    out.put("repouso", o);
                } catch (Exception e) { erros++; }
                if (has(c, 4)) try {
                    lidos++;
                    Instant ini = Instant.now().minus(Duration.ofHours(6));
                    ReadRecordsRequestUsingFilters<HeartRateRecord> q = new ReadRecordsRequestUsingFilters.Builder<HeartRateRecord>(HeartRateRecord.class)
                        .setTimeRangeFilter(new TimeInstantRangeFilter.Builder().setStartTime(ini).setEndTime(Instant.now()).build()).setAscending(false).setPageSize(20).build();
                    Wait<ReadRecordsResponse<HeartRateRecord>> w = new Wait<ReadRecordsResponse<HeartRateRecord>>();
                    m.readRecords(q, pool, w);
                    long quando = 0, bpm = 0;
                    for (HeartRateRecord r : w.get().getRecords()) for (HeartRateRecord.HeartRateSample a : r.getSamples())
                        if (a.getTime().toEpochMilli() > quando) { quando = a.getTime().toEpochMilli(); bpm = a.getBeatsPerMinute(); }
                    if (bpm > 0) out.put("bpm", new JSONObject().put("t", quando).put("v", bpm));
                } catch (Exception e) { erros++; }
                if (has(c, 6)) try {
                    lidos++;
                    JSONObject o = new JSONObject();
                    for (int n = 0; n < 7; n++) {
                        LocalDate d = today.minusDays(n);
                        AggregateRecordsRequest<android.health.connect.datatypes.units.Energy> q = new AggregateRecordsRequest.Builder<android.health.connect.datatypes.units.Energy>(new TimeInstantRangeFilter.Builder()
                            .setStartTime(d.atStartOfDay(zone).toInstant()).setEndTime(d.plusDays(1).atStartOfDay(zone).toInstant()).build()).addAggregationType(ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL).build();
                        Wait<AggregateRecordsResponse<android.health.connect.datatypes.units.Energy>> w = new Wait<AggregateRecordsResponse<android.health.connect.datatypes.units.Energy>>();
                        m.aggregate(q, pool, w);
                        android.health.connect.datatypes.units.Energy e = w.get().get(ActiveCaloriesBurnedRecord.ACTIVE_CALORIES_TOTAL);
                        if (e != null) o.put(d.toString(), Math.round(e.getInCalories() / 1000));
                    }
                    out.put("gasto", o);
                } catch (Exception e) { erros++; }
                out.put("de", new JSONArray(de));
                if (lidos > 0 && erros == lidos) throw new Exception("nada lido");
            } catch (Throwable e) {
                out = new JSONObject();
                try { out.put("error", asked ? "Não consegui ler o Health Connect." : ""); } catch (JSONException x) { /* impossível */ }
            }
            pool.shutdown();
            done.result(out.toString());
        }}.start();
    }

    private static String esporte(int t) {
        switch (t) {
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_STRENGTH_TRAINING: case ExerciseSessionType.EXERCISE_SESSION_TYPE_WEIGHTLIFTING: return "Musculação";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_RUNNING: return "Corrida";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_RUNNING_TREADMILL: return "Esteira";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_WALKING: return "Caminhada";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_HIKING: return "Trilha";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_BIKING: case ExerciseSessionType.EXERCISE_SESSION_TYPE_BIKING_STATIONARY: return "Bicicleta";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_SWIMMING_POOL: case ExerciseSessionType.EXERCISE_SESSION_TYPE_SWIMMING_OPEN_WATER: return "Natação";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_SOCCER: return "Futebol";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_VOLLEYBALL: return "Vôlei";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_BASKETBALL: return "Basquete";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_TENNIS: return "Tênis";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_DANCING: return "Dança";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_YOGA: return "Ioga";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_PILATES: return "Pilates";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_MARTIAL_ARTS: case ExerciseSessionType.EXERCISE_SESSION_TYPE_BOXING: return "Luta";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_HIGH_INTENSITY_INTERVAL_TRAINING: return "Treino intenso";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_ELLIPTICAL: return "Elíptico";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_ROWING_MACHINE: case ExerciseSessionType.EXERCISE_SESSION_TYPE_ROWING: return "Remo";
            case ExerciseSessionType.EXERCISE_SESSION_TYPE_STRETCHING: return "Alongamento";
            default: return "Exercício";
        }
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
