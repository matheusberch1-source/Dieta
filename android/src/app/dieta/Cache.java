package app.dieta;
import android.content.Context;
import android.webkit.WebResourceResponse;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

/** Guarda no celular as fotos dos exercícios e os blocos do mapa já vistos. */
class Cache {
    static final String PHOTOS = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
    static final String TILES = "https://tile.openstreetmap.org/";

    static WebResourceResponse get(Context c, String url) {
        boolean photo = url.startsWith(PHOTOS);
        if (!photo && !url.startsWith(TILES)) return null;
        try {
            StringBuilder name = new StringBuilder();
            for (byte b : MessageDigest.getInstance("SHA-1").digest(url.getBytes("UTF-8"))) name.append(String.format("%02x", b));
            File dir = new File(c.getFilesDir(), photo ? "fotos" : "mapa"), file = new File(dir, name.toString());
            if (!file.exists()) {
                dir.mkdirs();
                HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
                h.setRequestProperty("User-Agent", "DietaApp/8 (Android)"); // exigido pelo OpenStreetMap
                h.setConnectTimeout(10000);
                h.setReadTimeout(15000);
                if (h.getResponseCode() != 200) return null;
                File tmp = new File(dir, name + ".tmp");
                InputStream in = h.getInputStream();
                OutputStream out = new FileOutputStream(tmp);
                byte[] buf = new byte[8192];
                for (int n; (n = in.read(buf)) > 0; ) out.write(buf, 0, n);
                in.close();
                out.close();
                if (!tmp.renameTo(file)) return null;
            }
            return new WebResourceResponse(photo ? "image/jpeg" : "image/png", null, new FileInputStream(file));
        } catch (Exception e) { return null; }
    }
}
