"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadNamedColorPlugin = loadNamedColorPlugin;
async function loadNamedColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { NamedColorManager } = await import("./NamedColorManager.js");
        e.pluginManager.addColorManager("named", new NamedColorManager());
    });
}
