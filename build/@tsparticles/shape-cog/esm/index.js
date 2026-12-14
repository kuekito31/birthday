import { CogDrawer } from "./CogDrawer.js";
export async function loadCogShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["cog"], () => Promise.resolve(new CogDrawer()));
    });
}
