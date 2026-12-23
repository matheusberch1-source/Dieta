package app.dieta;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.regex.*;

/**
 * Leitura dos bancos pelo Pluggy (Open Finance). Só lê: fora a entrada, todo pedido é GET,
 * e só os endereços da lista abaixo passam. Não existe aqui nada que mova dinheiro.
 */
class Bank {
    static final String ID = "[0-9a-fA-F-]{36}";
    private static final Pattern PATHS = Pattern.compile("/(items/" + ID + "|accounts|accounts/" + ID + "(?:/balance)?|v2/transactions|bills|investments)(\\?[\\w=&%.:+~-]{1,900})?");
    private static final Pattern CODE = Pattern.compile("[\\w.~+/=-]{8,200}");
    private static final Pattern KEY = Pattern.compile("\"apiKey\"\\s*:\\s*\"([^\"]+)\"");
    private static final long KEEP = 110 * 60 * 1000; // a entrada vale 2 h

    static class Reply { final int status; final String body; Reply(int s, String b) { status = s; body = b; } }

    private final String host, id, secret;
    private String key;
    private long until;

    Bank(String host, String id, String secret) { this.host = host; this.id = id; this.secret = secret; }

    static boolean valid(String id, String secret) { return id.matches(ID) && CODE.matcher(secret).matches(); }
    static boolean allowed(String path) { return path != null && PATHS.matcher(path).matches(); }

    /** 200 quando a chave foi aceita; 0 é falta de internet */
    synchronized int enter() {
        Reply r = send("POST", "/auth", null, "{\"clientId\":\"" + id + "\",\"clientSecret\":\"" + secret + "\"}");
        if (r.status != 200) return r.status;
        Matcher m = KEY.matcher(r.body);
        if (!m.find()) return 502;
        key = m.group(1);
        until = System.currentTimeMillis() + KEEP;
        return 200;
    }

    synchronized Reply get(String path) {
        if (!allowed(path)) return new Reply(400, "");
        boolean fresh = key == null || System.currentTimeMillis() > until;
        if (fresh) { int s = enter(); if (s != 200) return new Reply(s == 400 ? 401 : s, ""); }
        Reply r = send("GET", path, key, null);
        if ((r.status == 401 || r.status == 403) && !fresh && enter() == 200) r = send("GET", path, key, null);
        return r;
    }

    private Reply send(String method, String path, String key, String body) {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(host + path).openConnection();
            c.setInstanceFollowRedirects(false); // a chave nunca segue para outro endereço
            c.setConnectTimeout(15000);
            c.setReadTimeout(60000);
            c.setRequestMethod(method);
            c.setRequestProperty("Accept", "application/json");
            if (key != null) c.setRequestProperty("X-API-KEY", key);
            if (body != null) {
                c.setDoOutput(true);
                c.setRequestProperty("Content-Type", "application/json");
                OutputStream o = c.getOutputStream();
                o.write(body.getBytes("UTF-8"));
                o.close();
            }
            int s = c.getResponseCode();
            InputStream in = s < 400 ? c.getInputStream() : c.getErrorStream();
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            if (in != null) {
                byte[] buf = new byte[16384];
                for (int n; (n = in.read(buf)) > 0 && out.size() < 24000000; ) out.write(buf, 0, n);
                in.close();
            }
            return new Reply(s, out.toString("UTF-8"));
        } catch (IOException e) { return new Reply(0, ""); }
        finally { if (c != null) c.disconnect(); }
    }
}
