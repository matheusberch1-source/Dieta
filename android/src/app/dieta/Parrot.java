package app.dieta;
import android.media.*;

/** O Zeca repete o que ouve, mais fino e mais rápido. O som fica só na memória e é descartado depois de tocar. */
class Parrot {
    interface Say { void now(String state, String env); }
    private static final int HZ = 16000, FRAME = HZ / 50; // 20 ms
    static volatile float rate = 1.5f;
    private volatile boolean on;
    private Thread thread;

    synchronized void start(final Say say) {
        stop();
        on = true;
        thread = new Thread(new Runnable() { public void run() { loop(Thread.currentThread(), say); }});
        thread.start();
    }
    synchronized void stop() { on = false; thread = null; }
    private synchronized boolean alive(Thread t) { return on && thread == t; }

    private void loop(Thread me, Say say) {
        AudioRecord mic = null;
        short[] voice = new short[HZ * 8], frame = new short[FRAME];
        try {
            int min = AudioRecord.getMinBufferSize(HZ, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            mic = new AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, HZ, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, FRAME * 20));
            if (mic.getState() != AudioRecord.STATE_INITIALIZED) throw new IllegalStateException();
            while (alive(me)) {
                mic.startRecording();
                say.now("ouvindo", "null");
                int size = record(me, mic, voice, frame);
                mic.stop();
                if (size > 0 && alive(me)) play(me, voice, size, say);
                java.util.Arrays.fill(voice, (short) 0);
            }
        } catch (RuntimeException e) { say.now("erro", "null"); }
        finally {
            java.util.Arrays.fill(voice, (short) 0);
            if (mic != null) mic.release();
        }
        synchronized (this) { if (thread == me) on = false; }
        say.now("parado", "null");
    }

    /** espera alguém falar e guarda até 0,6 s de silêncio (no máximo 8 s) */
    private int record(Thread me, AudioRecord mic, short[] voice, short[] frame) {
        double floor = 0; int size = 0, loud = 0, quiet = 0, seen = 0; boolean talking = false;
        final int before = FRAME * 12;
        while (alive(me)) {
            int n = mic.read(frame, 0, FRAME);
            if (n < 0) throw new IllegalStateException();
            if (n == 0) continue;
            double sum = 0; for (int i = 0; i < n; i++) sum += (double) frame[i] * frame[i];
            double level = Math.sqrt(sum / n);
            if (seen++ < 8) continue; // o começo pega o fim do som anterior
            if (floor == 0) floor = level;
            double limit = Math.max(350, floor * 2.6);
            if (!talking) {
                if (size + n > before) { int cut = size + n - before; System.arraycopy(voice, cut, voice, 0, size - cut); size -= cut; }
                System.arraycopy(frame, 0, voice, size, n); size += n;
                loud = level > limit ? loud + 1 : 0;
                if (loud == 0) floor = floor * .95 + level * .05;
                if (loud >= 4) { talking = true; quiet = 0; }
            } else {
                if (size + n > voice.length) return size;
                System.arraycopy(frame, 0, voice, size, n); size += n;
                quiet = level > limit * .7 ? 0 : quiet + 1;
                if (quiet >= 30) return size - FRAME * 20;
            }
        }
        return 0;
    }

    private void play(Thread me, short[] voice, int size, Say say) {
        int peak = 1; for (int i = 0; i < size; i++) peak = Math.max(peak, Math.abs((int) voice[i]));
        double gain = Math.min(8, 26000.0 / peak);
        for (int i = 0; i < size; i++) voice[i] = (short) Math.max(-32768, Math.min(32767, voice[i] * gain));
        int hz = Math.round(HZ * rate), step = hz / 20;
        StringBuilder env = new StringBuilder("[");
        for (int at = 0; at < size; at += step) {
            double sum = 0; int end = Math.min(size, at + step); for (int i = at; i < end; i++) sum += (double) voice[i] * voice[i];
            if (at > 0) env.append(',');
            env.append(Math.min(100, Math.round(Math.sqrt(sum / (end - at)) / 85)) / 100.0);
        }
        AudioTrack out = new AudioTrack(AudioManager.STREAM_MUSIC, hz, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT, size * 2, AudioTrack.MODE_STATIC);
        try {
            out.write(voice, 0, size);
            say.now("falando", env.append(']').toString());
            out.play();
            long end = android.os.SystemClock.elapsedRealtime() + size * 1000L / hz + 180;
            while (alive(me) && android.os.SystemClock.elapsedRealtime() < end) android.os.SystemClock.sleep(30);
        } finally { out.release(); }
    }
}
