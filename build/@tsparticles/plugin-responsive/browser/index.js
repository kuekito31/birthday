import { ResponsivePlugin } from "./ResponsivePlugin.js";
export async function loadResponsivePlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ResponsivePlugin());
    });
}
