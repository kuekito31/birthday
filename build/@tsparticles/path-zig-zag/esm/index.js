import { ensureBaseMoverLoaded } from "@tsparticles/plugin-move";
import { ZigZagPathGenerator } from "./ZigZagPathGenerator.js";
export const zigZagPathName = "zigZagPathGenerator";
export async function loadZigZagPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(zigZagPathName, container => {
            return Promise.resolve(new ZigZagPathGenerator(container));
        });
    });
}
