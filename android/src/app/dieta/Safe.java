package app.dieta;
import android.content.Context;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import java.security.*;
import java.security.spec.X509EncodedKeySpec;
import javax.crypto.*;
import javax.crypto.spec.GCMParameterSpec;

/** Segredo cifrado pelo Android Keystore e conferência da assinatura das atualizações. */
class Safe {
    // chave pública do mesmo certificado que assina o APK
    static final String PUBLIC_KEY = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxzEqUMtZcvx7s7gK+5cC83mcRZABPYfjERdzPOeu6WDSPwGPwjs/ohNFVbtP6CvOyWwzkDoGu64lSVdbvrq+GzKOeZHrS6m5cOHWEdwTU7yPfUsoWU9w3d+FiGllFSIz/MPi17dpHWAjMhqAZ6Nb9+TZyrCxBD5mNHiyuZLL9raGrT8Yu2X5xUhQS8S16UTjuXIQ/T9jK5SDtIV/odmwYsFtpJoFI97DMkxAOIM6tyuqo4wxDucxo/YjpsebiPrtm7Kw5fr+H5vRuRrqOzZN20kR8KdcayhStBEPTcYe8rEDKPVNeRXdU7g2PFDrJRBrmQAakJ73+AC1Jo8cPrTJCQIDAQAB";

    static boolean verify(byte[] data, byte[] signature) {
        try {
            Signature s = Signature.getInstance("SHA256withRSA");
            s.initVerify(KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(Base64.decode(PUBLIC_KEY, Base64.DEFAULT))));
            s.update(data);
            return s.verify(signature);
        } catch (Exception e) { return false; }
    }

    private static SecretKey key() throws Exception {
        KeyStore ks = KeyStore.getInstance("AndroidKeyStore");
        ks.load(null);
        if (!ks.containsAlias("dieta")) {
            KeyGenerator g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
            g.init(new KeyGenParameterSpec.Builder("dieta", KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
            g.generateKey();
        }
        return (SecretKey) ks.getKey("dieta", null);
    }

    /** o mesmo cofre para textos de qualquer tamanho: guarda num arquivo que só este celular abre */
    static synchronized boolean seal(Context c, String name, String value) {
        try {
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.ENCRYPT_MODE, key());
            byte[] iv = x.getIV(), body = x.doFinal(value.getBytes("UTF-8"));
            java.io.File tmp = new java.io.File(c.getFilesDir(), name + ".tmp");
            java.io.FileOutputStream f = new java.io.FileOutputStream(tmp);
            f.write(iv.length);
            f.write(iv);
            f.write(body);
            f.close();
            return tmp.renameTo(new java.io.File(c.getFilesDir(), name));
        } catch (Exception e) { return false; }
    }

    static synchronized String unseal(Context c, String name) {
        try {
            java.io.File f = new java.io.File(c.getFilesDir(), name);
            byte[] all = new byte[(int) f.length()];
            java.io.DataInputStream in = new java.io.DataInputStream(new java.io.FileInputStream(f));
            in.readFully(all);
            in.close();
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, all, 1, all[0]));
            return new String(x.doFinal(all, 1 + all[0], all.length - 1 - all[0]), "UTF-8");
        } catch (Exception e) { return ""; }
    }

    static boolean put(Context c, String value) {
        try {
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.ENCRYPT_MODE, key());
            String out = Base64.encodeToString(x.getIV(), Base64.NO_WRAP) + ":" + Base64.encodeToString(x.doFinal(value.getBytes("UTF-8")), Base64.NO_WRAP);
            return c.getSharedPreferences("app", 0).edit().putString("secret", out).commit();
        } catch (Exception e) { return false; }
    }

    static String get(Context c) {
        try {
            String[] p = c.getSharedPreferences("app", 0).getString("secret", "").split(":");
            if (p.length != 2) return "";
            Cipher x = Cipher.getInstance("AES/GCM/NoPadding");
            x.init(Cipher.DECRYPT_MODE, key(), new GCMParameterSpec(128, Base64.decode(p[0], Base64.NO_WRAP)));
            return new String(x.doFinal(Base64.decode(p[1], Base64.NO_WRAP)), "UTF-8");
        } catch (Exception e) { return ""; }
    }
}
