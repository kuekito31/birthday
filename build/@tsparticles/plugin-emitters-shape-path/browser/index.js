import { ensureEmittersPluginLoaded } from "@tsparticles/plugin-emitters";
import { addErrorMessages } from "@tsparticles/engine";
import { EmittersPathShapeGenerator } from "./EmittersPathShapeGenerator.js";
import { ErrorMessages } from "./ErrorMessages.js";
export async function loadEmittersShapePath(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register((e) => {
        ensureEmittersPluginLoaded(e);
        e.pluginManager.addEmitterShapeGenerator?.("path", new EmittersPathShapeGenerator());
    });
}
