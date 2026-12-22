package com.apologeticstrainer.app;

import android.graphics.Color;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Colors the strips behind the status and navigation bars. Phones with an older web view cannot draw the page there,
 * so without this the strips keep the phone's own theme when the learner has chosen the other one in the app.
 */
@CapacitorPlugin(name = "BarColor")
public class BarColorPlugin extends Plugin {

    @PluginMethod
    public void set(PluginCall call) {
        int color = Color.parseColor(call.getString("color", "#FFFFFF"));
        getActivity().runOnUiThread(() -> {
            getActivity().getWindow().getDecorView().setBackgroundColor(color);
            call.resolve();
        });
    }
}
