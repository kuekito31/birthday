"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportJSONPlugin = loadExportJSONPlugin;
async function loadExportJSONPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ExportJSONPlugin } = await import("./ExportJSONPlugin.js");
        e.pluginManager.addPlugin(new ExportJSONPlugin());
    });
}
