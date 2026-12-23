package app.dieta;
import android.content.*;
import android.content.res.AssetFileDescriptor;
import android.database.*;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.util.Base64;
import java.io.*;
import java.util.List;
import org.json.*;

/** Pacote de figurinhas para o WhatsApp. Contrato do exemplo oficial WhatsApp/stickers (licença BSD). Só o WhatsApp pode ler. */
public class Stickers extends ContentProvider {
    static final String AUTHORITY = "app.dieta.figurinhas", PACK = "zeca";

    private static File dir(Context c) { File d = new File(c.getFilesDir(), "figurinhas"); d.mkdirs(); return d; }
    private static SharedPreferences prefs(Context c) { return c.getSharedPreferences("app", 0); }

    private static void write(File f, String b64) throws IOException {
        FileOutputStream o = new FileOutputStream(f);
        o.write(Base64.decode(b64, Base64.DEFAULT));
        o.close();
    }

    static void save(Context c, String name, String tray, String json) throws IOException, JSONException {
        JSONArray in = new JSONArray(json), list = new JSONArray();
        if (in.length() < 3 || in.length() > 30) throw new IOException("quantidade");
        int version = prefs(c).getInt("figV", 0) + 1;
        File[] old = dir(c).listFiles();
        write(new File(dir(c), "capa" + version + ".png"), tray);
        for (int i = 0; i < in.length(); i++) {
            JSONObject s = in.getJSONObject(i);
            String file = "f" + version + "_" + i + ".webp";
            write(new File(dir(c), file), s.getString("w"));
            list.put(new JSONObject().put("f", file).put("e", s.getString("e")).put("t", s.optString("t")));
        }
        prefs(c).edit().putInt("figV", version).putString("figN", name).putString("figs", list.toString()).commit();
        if (old != null) for (File f : old) f.delete();
        c.getContentResolver().notifyChange(Uri.parse("content://" + AUTHORITY + "/metadata"), null);
    }

    private JSONArray list() {
        try { return new JSONArray(prefs(getContext()).getString("figs", "[]")); } catch (JSONException e) { return new JSONArray(); }
    }

    public boolean onCreate() { return true; }

    public Cursor query(Uri uri, String[] p, String s, String[] a, String o) {
        List<String> path = uri.getPathSegments();
        String kind = path.isEmpty() ? "" : path.get(0);
        boolean mine = path.size() < 2 || PACK.equals(path.get(1));
        int version = prefs(getContext()).getInt("figV", 0);
        MatrixCursor c;
        if (kind.equals("metadata")) {
            c = new MatrixCursor(new String[]{"sticker_pack_identifier", "sticker_pack_name", "sticker_pack_publisher", "sticker_pack_icon", "android_play_store_link", "ios_app_download_link",
                "sticker_pack_publisher_email", "sticker_pack_publisher_website", "sticker_pack_privacy_policy_website", "sticker_pack_license_agreement_website", "image_data_version", "whatsapp_will_not_cache_stickers", "animated_sticker_pack"});
            if (mine && version > 0) c.addRow(new Object[]{PACK, prefs(getContext()).getString("figN", "Zeca"), "Cyberchomp", "capa" + version + ".png", "", "", "", "", "", "", String.valueOf(version), 0, 0});
        } else if (kind.equals("stickers") && path.size() == 2) {
            c = new MatrixCursor(new String[]{"sticker_file_name", "sticker_emoji", "sticker_accessibility_text"});
            JSONArray l = list();
            if (mine) for (int i = 0; i < l.length(); i++) { JSONObject f = l.optJSONObject(i); c.addRow(new Object[]{f.optString("f"), f.optString("e"), f.optString("t")}); }
        } else throw new IllegalArgumentException("endereço desconhecido");
        c.setNotificationUri(getContext().getContentResolver(), uri);
        return c;
    }

    public AssetFileDescriptor openAssetFile(Uri uri, String mode) throws FileNotFoundException {
        List<String> path = uri.getPathSegments();
        // só nomes que nós mesmos criamos: nada de sair da pasta
        if (path.size() != 3 || !"stickers_asset".equals(path.get(0)) || !PACK.equals(path.get(1)) || !path.get(2).matches("(capa\\d+\\.png|f\\d+_\\d+\\.webp)")) throw new FileNotFoundException();
        return new AssetFileDescriptor(ParcelFileDescriptor.open(new File(dir(getContext()), path.get(2)), ParcelFileDescriptor.MODE_READ_ONLY), 0, AssetFileDescriptor.UNKNOWN_LENGTH);
    }

    public String getType(Uri uri) {
        List<String> p = uri.getPathSegments();
        if (p.isEmpty()) return null;
        if (p.get(0).equals("metadata")) return (p.size() > 1 ? "vnd.android.cursor.item/vnd." : "vnd.android.cursor.dir/vnd.") + AUTHORITY + ".metadata";
        if (p.get(0).equals("stickers")) return "vnd.android.cursor.dir/vnd." + AUTHORITY + ".stickers";
        return uri.getLastPathSegment().endsWith(".png") ? "image/png" : "image/webp";
    }
    public Uri insert(Uri u, ContentValues v) { throw new UnsupportedOperationException(); }
    public int delete(Uri u, String s, String[] a) { throw new UnsupportedOperationException(); }
    public int update(Uri u, ContentValues v, String s, String[] a) { throw new UnsupportedOperationException(); }
}
