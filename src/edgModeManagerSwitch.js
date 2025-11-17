/**
 * @file
 * Handle screen light mode switch by the footer logo.
 *
 * The value is set in the local storage and overrides the user's device
 * preferred theme.
 */
Drupal.behaviors.modeManager = {
    attach: function (context, settings) {
        once('modeManager', 'body').forEach(function (element) {
            // Listen for a click on the switching mode button:
            document.getElementById("logo-footer").onclick = function() {
                if (themeIsDark) {
                    themeIsDark = false;
                    lightThemeInBody();
                } else {
                    themeIsDark = true;
                    darkThemeInBody();
                }

                // Set storage item to keep choice.
                localStorage.setItem(storageName, themeIsDark ? "dark" : "light");
            };
        })
    }
}
