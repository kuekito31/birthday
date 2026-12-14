import { ensureEmittersPluginLoaded } from "@tsparticles/plugin-emitters";
import { EmittersCanvasShapeGenerator } from "./EmittersCanvasShapeGenerator.js";
export async function loadEmittersShapeCanvas(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        ensureEmittersPluginLoaded(e);
        e.pluginManager.addEmitterShapeGenerator?.("canvas", new EmittersCanvasShapeGenerator());
    });
}
