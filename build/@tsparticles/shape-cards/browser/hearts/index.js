import { HeartDrawer } from "./HeartDrawer.js";
export async function loadHeartsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["heart", "hearts"], () => Promise.resolve(new HeartDrawer()));
    });
}
