import { HeartDrawer } from "./HeartDrawer.js";
export async function loadHeartShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["heart"], () => Promise.resolve(new HeartDrawer()));
    });
}
