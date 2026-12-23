package app.dieta.avisos;
import android.app.Notification;
import android.content.*;
import android.os.Bundle;
import android.service.notification.*;
import java.util.*;

/** Olha só os avisos dos apps de banco da lista e só os que têm valor em reais. Não guarda nada e não tem internet. */
public class Ouve extends NotificationListenerService {
    static final Set<String> BANCOS = new HashSet<String>(Arrays.asList(
        "com.nu.production", "com.itau", "com.itau.iti", "com.itau.empresas", "com.bradesco", "br.com.bradesco.next", "com.bradesco.cartoes", "br.com.bb.android", "br.com.intermedium", "com.santander.app", "br.com.santander.way",
        "br.com.gabba.Caixa", "br.gov.caixa.tem", "com.c6bank.app", "com.mercadopago.wallet", "com.picpay", "br.com.uol.ps.myaccount", "br.com.xp.carteira", "com.btg.pactual.banking", "com.btg.pactual.digital.mobile", "br.com.neon",
        "br.com.original.bank", "br.com.sicredi.app", "br.com.sicoobnet", "com.sicoob.app", "com.google.android.apps.walletnfcrel", "com.samsung.android.spay", "br.com.will.app", "br.com.digio.uber", "br.com.bancopan.cartoes", "br.com.banco.pan", "com.wise.android.app", "com.transferwise.android", "com.c6bank.carbon", "br.com.safra.safrapay", "com.bancosafra.safranet", "com.recargapay.recargapay"));

    static void send(Context c, Intent i) { c.sendBroadcast(i.setAction("app.dieta.GASTO").setClassName("app.dieta", "app.dieta.Heard")); }

    public void onListenerConnected() { send(this, new Intent().putExtra("on", true)); }
    public void onListenerDisconnected() { send(this, new Intent().putExtra("on", false)); }

    public void onNotificationPosted(StatusBarNotification n) {
        if (n == null || !BANCOS.contains(n.getPackageName())) return;
        Notification x = n.getNotification();
        if (x == null || x.extras == null || (x.flags & Notification.FLAG_GROUP_SUMMARY) != 0) return;
        Bundle b = x.extras;
        CharSequence title = b.getCharSequence(Notification.EXTRA_TITLE), text = b.getCharSequence(Notification.EXTRA_BIG_TEXT);
        if (text == null) text = b.getCharSequence(Notification.EXTRA_TEXT);
        String t = title == null ? "" : title.toString(), s = text == null ? "" : text.toString();
        if (!(t + s).contains("R$")) return;
        send(this, new Intent().putExtra("app", n.getPackageName()).putExtra("title", cut(t)).putExtra("text", cut(s)).putExtra("at", n.getPostTime()));
    }
    private static String cut(String s) { return s.length() > 600 ? s.substring(0, 600) : s; }
}
