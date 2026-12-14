import { addErrorMessages } from "@tsparticles/engine";
import { ErrorMessages } from "./ErrorMessages.js";
import { PolygonMaskPlugin } from "./PolygonMaskPlugin.js";
export async function loadPolygonMaskPlugin(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new PolygonMaskPlugin(e.pluginManager));
    });
}
export * from "./Enums/PolygonMaskInlineArrangement.js";
export * from "./Enums/PolygonMaskMoveType.js";
export * from "./Enums/PolygonMaskType.js";
