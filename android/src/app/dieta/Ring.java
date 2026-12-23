package app.dieta;
import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.*;

/** Tela cheia do lembrete, como a de uma ligação. */
public class Ring extends Activity {
    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(true); setTurnScreenOn(true); }
        else getWindow().addFlags(0x00080000 | 0x00200000);
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setPadding(48, 48, 48, 48);
        box.setBackgroundColor(0xFF0b1511);
        TextView title = new TextView(this);
        title.setText("💊\nHora da creatina");
        title.setTextSize(34);
        title.setTextColor(0xFFe8f4ec);
        title.setGravity(Gravity.CENTER);
        title.setPadding(0, 0, 0, 96);
        box.addView(title);
        Button yes = new Button(this);
        yes.setText("✅ Já tomei");
        yes.setTextSize(24);
        yes.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { Creatina.took(Ring.this, true); finish(); } });
        box.addView(yes, -1, 220);
        Button later = new Button(this);
        later.setText("Lembrar em 10 min");
        later.setOnClickListener(new View.OnClickListener() { public void onClick(View v) { Creatina.cancelNotification(Ring.this); finish(); } });
        box.addView(later, -1, 160);
        setContentView(box);
    }
}
