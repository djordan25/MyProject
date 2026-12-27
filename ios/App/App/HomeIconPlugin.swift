import Capacitor
import UIKit

/// Changes the app's icon on the home screen, which a Supporter may choose. The names are the icon sets in
/// Assets.xcassets, listed in the project's "Alternate App Icon Sets" build setting, and the same as in src/lib/support.ts.
@objc(HomeIconPlugin)
public class HomeIconPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "HomeIconPlugin"
    public let jsName = "HomeIcon"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise)
    ]

    @objc func set(_ call: CAPPluginCall) {
        let name = call.getString("name") ?? "IconDefault"
        DispatchQueue.main.async {
            guard UIApplication.shared.supportsAlternateIcons else {
                call.reject("This device cannot change the icon")
                return
            }
            // nil is the app's own icon. The phone tells the person that the icon has changed.
            UIApplication.shared.setAlternateIconName(name == "IconDefault" ? nil : name) { error in
                if let error = error {
                    call.reject(error.localizedDescription)
                } else {
                    call.resolve()
                }
            }
        }
    }
}
