package app.dieta;
import com.sun.net.httpserver.*;
import java.net.InetSocketAddress;
import java.util.*;

/** Banco de mentira neste computador: confere que o app só lê, e o que ele entende dos avisos. */
class BankTest {
    static int bad;
    static void ok(boolean c, String t) { System.out.println((c ? "ok    " : "FALHA ") + t); if (!c) bad++; }
    static void spend(String title, String text, String want) {
        Spend s = Spend.read(title, text);
        String got = s == null ? "-" : (s.out ? "-" : "+") + String.format(Locale.US, "%.2f", s.value) + "|" + s.place;
        ok(got.equals(want), "aviso: " + title + " " + text + (got.equals(want) ? "" : "  veio " + got + ", esperado " + want));
    }
    public static void main(String[] a) throws Exception {
        final List<String> calls = Collections.synchronizedList(new ArrayList<String>());
        final int[] logins = {0};
        final boolean[] expire = {false};
        HttpServer s = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        s.createContext("/", new HttpHandler() { public void handle(HttpExchange x) throws java.io.IOException {
            String p = x.getRequestURI().toString(), body = new String(x.getRequestBody().readAllBytes(), "UTF-8"), out; int st = 200;
            calls.add(x.getRequestMethod() + " " + p);
            if (p.equals("/auth")) { logins[0]++; if (body.contains("segredo-certo")) out = "{\"apiKey\":\"chave" + logins[0] + "\"}"; else { st = 403; out = "{}"; } }
            else if (expire[0] && !("chave" + logins[0]).equals(x.getRequestHeaders().getFirst("X-API-KEY")) || expire[0] && logins[0] == 1) { st = 401; out = "{}"; }
            else if (p.startsWith("/bills")) { x.getResponseHeaders().add("Location", "http://127.0.0.1:1/roubo"); st = 302; out = ""; }
            else out = "{\"results\":[\"ação\"]}";
            byte[] b = out.getBytes("UTF-8"); x.sendResponseHeaders(st, b.length == 0 ? -1 : b.length); x.getResponseBody().write(b); x.close();
        }});
        s.start();
        String host = "http://127.0.0.1:" + s.getAddress().getPort(), id = "12345678-1234-1234-1234-123456789abc";
        Bank b = new Bank(host, id, "segredo-certo");
        ok(b.get("/accounts?itemId=" + id + "&page=1").body.contains("ação") && logins[0] == 1, "entra uma vez e lê com acento");
        b.get("/v2/transactions?accountId=" + id + "&dateFrom=2026-01-01"); ok(logins[0] == 1, "usa a mesma entrada nas próximas leituras");
        ok(b.get("/accounts/" + id + "/balance").status == 200 && calls.get(calls.size() - 1).startsWith("GET "), "saldo na hora, só consulta");
        int n = calls.size();
        for (String p : new String[]{"/payments", "/items", "/accounts/../payments", "//evil.com/accounts", "/connect_token", "/items/" + id + "/delete", "/accounts/" + id + "/payments", "/accounts/" + id + "/balance/x", "/accounts?x=1#a", "/transfers?x=1", "http://a.b/accounts", "/accounts?a=b\r\nX: y"}) b.get(p);
        ok(calls.size() == n, "qualquer endereço fora da lista nem sai do celular");
        ok(b.get("/bills?accountId=" + id).status == 302, "não segue desvio para outro site");
        expire[0] = true; ok(b.get("/investments?itemId=" + id).status == 200 && logins[0] == 2, "entrada vencida: entra de novo sozinho");
        for (String c : calls) if (!c.startsWith("GET ") && !c.equals("POST /auth")) ok(false, "só leitura: " + c);
        ok(new Bank(host, id, "errado-errado").enter() == 403, "chave errada é recusada");
        s.stop(0); ok(new Bank(host, id, "segredo-certo").enter() == 0, "sem internet responde 0");
        ok(Bank.valid(id, "abcDEF-1234567") && !Bank.valid("x", "abcDEF-1234567") && !Bank.valid(id, "a\"b,\"c\":\"dddddd"), "só aceita chave com cara de chave");

        spend("Compra no crédito aprovada", "Compra de R$ 25,90 APROVADA em PADARIA DO ZE para o cartão com final 1234.", "-25.90|PADARIA DO ZE");
        spend("Compra aprovada", "R$ 1.234,56 em MAGAZINE LUIZA, no cartão final 9876 às 14:32.", "-1234.56|MAGAZINE LUIZA");
        spend("Itaú Cartões", "Compra aprovada no cartão final 4321: R$ 48,00 em IFOOD *HAMBURGUERIA dia 23/12 às 20:10. Limite disponível R$ 900,00", "-48.00|IFOOD *HAMBURGUERIA");
        spend("Compra no débito", "Você fez uma compra de R$ 12,50 em POSTO SHELL.", "-12.50|POSTO SHELL");
        spend("Transferência recebida", "Você recebeu uma transferência de R$ 300,00 de JOAO DA SILVA.", "+300.00|JOAO DA SILVA");
        spend("Pix enviado", "Você enviou um Pix de R$ 60,00 para Maria Souza.", "-60.00|Maria Souza");
        spend("Pix recebido!", "R$ 15,00 de Ana Lima caiu na sua conta.", "+15.00|Ana Lima");
        spend("Compra recusada", "Sua compra de R$ 99,00 em LOJA X foi recusada.", "-");
        spend("Sua fatura fechou", "O valor da fatura é R$ 800,00 e vence dia 10.", "-");
        spend("Empréstimo na hora", "Você tem até R$ 5.000,00 pré-aprovado. Simule!", "-");
        spend("Oferta", "Ganhe R$ 20,00 de cashback na próxima compra", "-");
        spend("Google Pay", "R$ 8,00 com Nubank", "-");
        spend("SUPERMERCADO BOM", "Pagamento de R$ 87,35 com Visa final 1111", "-87.35|");
        ok(Spend.key("PADARIA DO ZÉ 0123 SP").equals("padaria do ze") && Spend.key("IFOOD *HAMBURGUERIA").equals("ifood hamburgueria"), "chave do lugar");
        System.out.println(bad == 0 ? "TUDO CERTO" : bad + " ruim"); System.exit(bad == 0 ? 0 : 1);
    }
}
