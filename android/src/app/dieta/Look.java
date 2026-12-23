package app.dieta;
import android.content.Context;
import android.graphics.*;
import android.util.Base64;
import java.io.*;
import java.util.*;

/** O Zeca com o visual criado pela pessoa: a página manda os quadros, e o widget, os avisos e o despertador usam. */
class Look {
    private static final Map<String, Bitmap> cache = new HashMap<String, Bitmap>();
    private static File dir(Context c, String kind) { File d = new File(c.getFilesDir(), kind); d.mkdirs(); return d; }
    static boolean valid(String name) { return name != null && name.matches("[a-z]{2,6}_[a-z0-9]{1,8}"); }

    /** os quadros novos ficam separados até chegarem todos */
    static void put(Context c, String name, String png) {
        if (!valid(name) || png.length() > 900000) return;
        try {
            byte[] b = Base64.decode(png, Base64.DEFAULT);
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            BitmapFactory.decodeByteArray(b, 0, b.length, o);
            if (o.outWidth < 1 || o.outWidth > 400 || o.outHeight > 400) return;
            FileOutputStream f = new FileOutputStream(new File(dir(c, "visual_novo"), name + ".png"));
            f.write(b);
            f.close();
        } catch (Exception e) { /* fica com o visual anterior */ }
    }

    static synchronized boolean done(Context c) {
        File[] fresh = dir(c, "visual_novo").listFiles();
        if (fresh == null || fresh.length < 27) return false;
        boolean ok = true;
        for (File f : fresh) ok &= f.renameTo(new File(dir(c, "visual"), f.getName()));
        cache.clear();
        return ok;
    }

    static synchronized Bitmap get(Context c, String name) {
        Bitmap b = cache.get(name);
        if (b != null) return b;
        File f = new File(new File(c.getFilesDir(), "visual"), name + ".png");
        b = f.exists() ? BitmapFactory.decodeFile(f.getPath()) : null;
        if (b != null) cache.put(name, b);
        return b;
    }

    /** a cara dele para cada situação; sem ela, o humor de hoje */
    static Bitmap face(Context c, String name) { Bitmap b = get(c, name); return b != null ? b : mood(c); }

    /** ícone grande das notificações, conforme o humor de hoje */
    static Bitmap mood(Context c) {
        int id = Widget.icon(c);
        Bitmap b = get(c, id == R.drawable.mk_feliz ? "mk_feliz" : id == R.drawable.mk_espera ? "mk_espera" : "mk_dorme");
        return b != null ? b : BitmapFactory.decodeResource(c.getResources(), id);
    }

    /** 4 quadros num vai e volta de 6 */
    static boolean wave(Context c, android.widget.RemoteViews v, String prefix, int[] ids) {
        for (int i = 0; i < 4; i++) if (get(c, prefix + i) == null) return false;
        for (int i = 0; i < 6; i++) v.setImageViewBitmap(ids[i], get(c, prefix + (i < 4 ? i : 6 - i)));
        return true;
    }

    /** troca os quadros de um layout, só se todos existirem */
    static boolean frames(Context c, android.widget.RemoteViews v, String prefix, int[] ids) {
        for (int i = 0; i < ids.length; i++) if (get(c, prefix + i) == null) return false;
        for (int i = 0; i < ids.length; i++) v.setImageViewBitmap(ids[i], get(c, prefix + i));
        return true;
    }
}
