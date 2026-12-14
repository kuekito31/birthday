"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cannon = void 0;
exports.loadExternalCannonInteraction = loadExternalCannonInteraction;
const plugin_interactivity_1 = require("@tsparticles/plugin-interactivity");
var Cannon_js_1 = require("./Options/Classes/Cannon.js");
Object.defineProperty(exports, "Cannon", { enumerable: true, get: function () { return Cannon_js_1.Cannon; } });
const Cannoner_js_1 = require("./Cannoner.js");
async function loadExternalCannonInteraction(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_interactivity_1.ensureInteractivityPluginLoaded)(e);
        e.pluginManager.addInteractor?.("externalCannon", container => {
            return Promise.resolve(new Cannoner_js_1.Cannoner(container));
        });
    });
}
