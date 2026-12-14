"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cannon = void 0;
exports.loadExternalCannonInteraction = loadExternalCannonInteraction;
var Cannon_js_1 = require("./Options/Classes/Cannon.js");
Object.defineProperty(exports, "Cannon", { enumerable: true, get: function () { return Cannon_js_1.Cannon; } });
async function loadExternalCannonInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureInteractivityPluginLoaded } = await import("@tsparticles/plugin-interactivity/lazy");
        ensureInteractivityPluginLoaded(e);
        e.pluginManager.addInteractor?.("externalCannon", async (container) => {
            const { Cannoner } = await import("./Cannoner.js");
            return new Cannoner(container);
        });
    });
}
