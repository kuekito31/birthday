"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportVideoPlugin = loadExportVideoPlugin;
async function loadExportVideoPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ExportVideoPlugin } = await import("./ExportVideoPlugin.js");
        e.pluginManager.addPlugin(new ExportVideoPlugin());
    });
}
