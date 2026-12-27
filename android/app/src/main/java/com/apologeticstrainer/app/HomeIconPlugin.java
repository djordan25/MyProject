package com.apologeticstrainer.app;

import android.content.ComponentName;
import android.content.pm.PackageManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Arrays;

/**
 * Changes the app's icon on the home screen, which a Supporter may choose. Android has no setting for this: each icon
 * is a second name for the app (an activity-alias in AndroidManifest.xml), and exactly one of them is switched on.
 */
@CapacitorPlugin(name = "HomeIcon")
public class HomeIconPlugin extends Plugin {

    /** The same names as in AndroidManifest.xml and in src/lib/support.ts. */
    private static final String[] NAMES = { "IconDefault", "IconPaper", "IconNight", "IconGold" };

    @PluginMethod
    public void set(PluginCall call) {
        String wanted = call.getString("name", NAMES[0]);
        if (!Arrays.asList(NAMES).contains(wanted)) {
            call.reject("No such icon");
            return;
        }
        PackageManager pm = getContext().getPackageManager();
        String classes = MainActivity.class.getPackage().getName();
        // The wanted one is switched on before the others go off, so that the app is never without an icon.
        setEnabled(pm, classes + "." + wanted, true);
        for (String name : NAMES) {
            if (!name.equals(wanted)) setEnabled(pm, classes + "." + name, false);
        }
        call.resolve();
    }

    private void setEnabled(PackageManager pm, String className, boolean on) {
        pm.setComponentEnabledSetting(
            new ComponentName(getContext().getPackageName(), className),
            on ? PackageManager.COMPONENT_ENABLED_STATE_ENABLED : PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
            PackageManager.DONT_KILL_APP
        );
    }
}
