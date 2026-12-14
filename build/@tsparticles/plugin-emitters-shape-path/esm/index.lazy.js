import { addErrorMessages } from "@tsparticles/engine/lazy";
import { ErrorMessages } from "./ErrorMessages.js";
export async function loadEmittersShapePath(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const { ensureEmittersPluginLoaded } = await import("@tsparticles/plugin-emitters/lazy");
        ensureEmittersPluginLoaded(e);
        const { EmittersPathShapeGenerator } = await import("./EmittersPathShapeGenerator.js");
        e.pluginManager.addEmitterShapeGenerator?.("path", new EmittersPathShapeGenerator());
    });
}
