"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportVideoPlugin = loadExportVideoPlugin;
const ExportVideoPlugin_js_1 = require("./ExportVideoPlugin.js");
async function loadExportVideoPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ExportVideoPlugin_js_1.ExportVideoPlugin());
    });
}
