"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportImagePlugin = loadExportImagePlugin;
async function loadExportImagePlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ExportImagePlugin } = await import("./ExportImagePlugin.js");
        e.pluginManager.addPlugin(new ExportImagePlugin());
    });
}
