import { InfinityDrawer } from "./InfinityDrawer.js";
export async function loadInfinityShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["infinity"], () => Promise.resolve(new InfinityDrawer()));
    });
}
