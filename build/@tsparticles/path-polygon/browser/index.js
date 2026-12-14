import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { PolygonPathGenerator } from "./PolygonPathGenerator.js";
export const polygonPathName = "polygonPathGenerator";
export async function loadPolygonPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(polygonPathName, container => {
            return Promise.resolve(new PolygonPathGenerator(container));
        });
    });
}
