package app.dieta;
import android.graphics.drawable.Icon;
import android.service.quicksettings.*;

/** Botão do painel rápido: soma 250 ml de água. */
public class TileWater extends TileService {
    private void draw() {
        Tile t = getQsTile();
        if (t == null) return;
        int ml = Widget.waterToday(this);
        t.setIcon(Icon.createWithResource(this, R.drawable.at_agua));
        t.setLabel(ml > 0 ? "Água: " + ml + " ml" : "Água +250 ml");
        t.setState(ml > 0 ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        t.updateTile();
    }
    public void onStartListening() { draw(); }
    public void onClick() { Widget.drink(this, 250); draw(); }
}
