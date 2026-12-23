package app.dieta;
import android.app.Activity;
import android.content.Intent;
import android.hardware.Camera;
import android.os.Bundle;
import android.view.*;
import android.widget.Toast;
import com.google.zxing.*;
import com.google.zxing.common.HybridBinarizer;
import java.util.*;

/** Lê o código de barras com a câmera (biblioteca ZXing). */
@SuppressWarnings("deprecation")
public class Scan extends Activity implements SurfaceHolder.Callback, Camera.PreviewCallback {
    private Camera camera;
    private final MultiFormatReader reader = new MultiFormatReader();

    public void onCreate(Bundle state) {
        super.onCreate(state);
        Map<DecodeHintType, Object> hints = new HashMap<DecodeHintType, Object>();
        hints.put(DecodeHintType.POSSIBLE_FORMATS, Arrays.asList(BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E));
        hints.put(DecodeHintType.TRY_HARDER, Boolean.TRUE);
        reader.setHints(hints);
        SurfaceView view = new SurfaceView(this);
        view.getHolder().addCallback(this);
        setContentView(view);
        Toast.makeText(this, "Aponte para o código de barras", Toast.LENGTH_LONG).show();
    }

    public void surfaceCreated(SurfaceHolder h) {
        try {
            camera = Camera.open();
            Camera.Parameters p = camera.getParameters();
            if (p.getSupportedFocusModes().contains("continuous-picture")) p.setFocusMode("continuous-picture");
            camera.setParameters(p);
            camera.setDisplayOrientation(90);
            camera.setPreviewDisplay(h);
            camera.setPreviewCallback(this);
            camera.startPreview();
        } catch (Exception e) {
            Toast.makeText(this, "Não consegui abrir a câmera", Toast.LENGTH_LONG).show();
            finish();
        }
    }

    private String decode(byte[] data, int w, int h) {
        try {
            PlanarYUVLuminanceSource src = new PlanarYUVLuminanceSource(data, w, h, 0, 0, w, h, false);
            return reader.decodeWithState(new BinaryBitmap(new HybridBinarizer(src))).getText();
        } catch (NotFoundException e) { return null; }
        finally { reader.reset(); }
    }

    public void onPreviewFrame(byte[] data, Camera c) {
        if (camera == null) return;
        Camera.Size s = c.getParameters().getPreviewSize();
        // com o celular em pé o quadro vem deitado: gira antes de ler
        byte[] turned = new byte[s.width * s.height];
        for (int y = 0; y < s.height; y++)
            for (int x = 0; x < s.width; x++) turned[x * s.height + s.height - y - 1] = data[y * s.width + x];
        String code = decode(turned, s.height, s.width);
        if (code == null) code = decode(data, s.width, s.height);
        if (code == null) return;
        setResult(RESULT_OK, new Intent().putExtra("code", code));
        finish();
    }

    private void release() {
        if (camera == null) return;
        camera.setPreviewCallback(null);
        camera.stopPreview();
        camera.release();
        camera = null;
    }

    public void surfaceChanged(SurfaceHolder h, int f, int w, int he) {}
    public void surfaceDestroyed(SurfaceHolder h) { release(); }
    protected void onPause() { super.onPause(); release(); finish(); }
}
