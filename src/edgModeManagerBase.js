/**
 * @file
 * Handle screen light mode and set class in the 'html' element of the page.
 *
 * The value set in the local storage overrides the user's device
 * preferred theme.
 */
const storageName = "edg.selected.mode";
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");
const currentMode = localStorage.getItem(storageName);
let themeIsDark = false;

if (currentMode != null) {
    themeIsDark = currentMode === "dark";
    cleanStorage(currentMode);
    if (currentMode === "dark") {
        darkThemeInBody();
    } else {
        lightThemeInBody();
    }
} else if (prefersDarkScheme.matches) {
    themeIsDark = true;
    darkThemeInBody();
} else {
    lightThemeInBody();
}

function darkThemeInBody() {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
}

function lightThemeInBody() {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
}
function cleanStorage(currentTheme) {
    if (prefersDarkScheme.matches) {
        if (currentTheme === "dark") {
            localStorage.removeItem(storageName);
        }
    } else if (currentTheme === "light") {
        localStorage.removeItem(storageName);
    }
}
