import { RoundedPolygonDrawer } from "./RoundedPolygonDrawer.js";
export async function loadRoundedPolygonShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["rounded-polygon"], () => Promise.resolve(new RoundedPolygonDrawer()));
    });
}
