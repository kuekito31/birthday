import { ShadowDrawer } from "./ShadowDrawer.js";
export async function loadShadowEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("shadow", container => {
            return Promise.resolve(new ShadowDrawer(e.pluginManager, container));
        });
    });
}
