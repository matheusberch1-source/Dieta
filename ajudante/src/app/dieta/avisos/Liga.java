package app.dieta.avisos;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.widget.*;

/** Uma tela só: liga a leitura dos avisos de banco e diz o que é lido. */
public class Liga extends Activity {
    private LinearLayout box;
    protected void onResume() { super.onResume(); draw(); }

    private boolean on() {
        String s = Settings.Secure.getString(getContentResolver(), "enabled_notification_listeners");
        return s != null && s.contains("app.dieta.avisos/");
    }
    private int dp(int n) { return (int) (n * getResources().getDisplayMetrics().density); }
    private void text(String t, int size, boolean bold) {
        TextView v = new TextView(this);
        v.setText(t); v.setTextSize(size); v.setTextColor(0xFF2D2200); v.setGravity(Gravity.CENTER); v.setPadding(0, 0, 0, dp(14));
        if (bold) v.setTypeface(android.graphics.Typeface.DEFAULT_BOLD);
        box.addView(v, -1, -2);
    }
    private void button(String t, final Intent... go) {
        Button b = new Button(this);
        b.setText(t); b.setAllCaps(false); b.setTextSize(17);
        b.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { for (Intent i : go) if (i != null) try { startActivity(i); return; } catch (Exception e) { /* tenta a próxima tela */ } }});
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(-1, dp(56));
        p.bottomMargin = dp(10);
        box.addView(b, p);
    }
    private void draw() {
        boolean on = on();
        Ouve.send(this, new Intent().putExtra("on", on));
        box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL); box.setGravity(Gravity.CENTER); box.setPadding(dp(24), dp(24), dp(24), dp(24));
        ImageView pet = new ImageView(this);
        pet.setImageResource(R.drawable.icon);
        box.addView(pet, dp(120), dp(120));
        text(on ? "Tudo certo!" : "Anotar na hora da compra", 26, true);
        text(on ? "Quando o banco avisar uma compra, o Zeca já anota." : "O Zeca lê só os avisos dos apps de banco que mostram um valor em reais. Mensagens e outros apps ficam de fora. Este app não tem internet e não guarda nada.", 17, false);
        if (!on) {
            Intent detail = Build.VERSION.SDK_INT >= 30 ? new Intent("android.settings.NOTIFICATION_LISTENER_DETAIL_SETTINGS").putExtra("android.provider.extra.NOTIFICATION_LISTENER_COMPONENT_NAME", new ComponentName(this, Ouve.class).flattenToString()) : null;
            button("Permitir a leitura", detail, new Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS"));
            if (Build.VERSION.SDK_INT >= 33) {
                text("Se aparecer “Configuração restrita”, toque abaixo, abra o menu ⋮ no alto e escolha “Permitir configurações restritas”. Depois volte aqui.", 15, false);
                button("Abrir informações do app", new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
            }
        } else button("Desligar", new Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS"));
        button("Voltar para o Zeca", getPackageManager().getLaunchIntentForPackage("app.dieta"));
        ScrollView all = new ScrollView(this);
        all.setFillViewport(true); all.setBackgroundColor(0xFFFFD23F); all.addView(box);
        setContentView(all);
    }
}
