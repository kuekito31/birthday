import { ThemesPlugin } from "./ThemesPlugin.js";
export async function loadThemesPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ThemesPlugin());
    });
}
