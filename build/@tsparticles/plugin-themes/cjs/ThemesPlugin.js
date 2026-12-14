"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemesPlugin = void 0;
const engine_1 = require("@tsparticles/engine");
const Theme_js_1 = require("./Options/Classes/Theme.js");
const ThemeMode_js_1 = require("./ThemeMode.js");
class ThemesPlugin {
    id = "theme";
    async getPlugin(container) {
        const { ThemesPluginInstance } = await import("./ThemesPluginInstance.js");
        return new ThemesPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        const findDefaultTheme = (mode) => {
            if (!options.themes) {
                return;
            }
            return (options.themes.find(theme => theme.default.value && theme.default.mode === mode) ??
                options.themes.find(theme => theme.default.value && theme.default.mode === ThemeMode_js_1.ThemeMode.any));
        }, setTheme = (name) => {
            if (!options.themes) {
                return;
            }
            if (name) {
                const chosenTheme = options.themes.find(theme => theme.name === name);
                if (chosenTheme) {
                    options.load(chosenTheme.options);
                }
            }
            else {
                const mediaMatch = (0, engine_1.safeMatchMedia)("(prefers-color-scheme: dark)"), clientDarkMode = mediaMatch?.matches, defaultTheme = findDefaultTheme(clientDarkMode ? ThemeMode_js_1.ThemeMode.dark : ThemeMode_js_1.ThemeMode.light);
                if (defaultTheme) {
                    options.load(defaultTheme.options);
                }
            }
        };
        options.findDefaultTheme = findDefaultTheme;
        options.setTheme = setTheme;
        options.themes ??= [];
        if (source?.themes !== undefined) {
            for (const theme of source.themes) {
                if (!theme) {
                    continue;
                }
                const existingTheme = options.themes.find(t => t.name === theme.name);
                if (existingTheme) {
                    existingTheme.load(theme);
                }
                else {
                    const optTheme = new Theme_js_1.Theme();
                    optTheme.load(theme);
                    options.themes.push(optTheme);
                }
            }
        }
        options.defaultThemes.dark = findDefaultTheme(ThemeMode_js_1.ThemeMode.dark)?.name;
        options.defaultThemes.light = findDefaultTheme(ThemeMode_js_1.ThemeMode.light)?.name;
    }
    needsPlugin(options) {
        return !!options?.themes?.length;
    }
}
exports.ThemesPlugin = ThemesPlugin;
