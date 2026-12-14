"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportJSONPlugin = loadExportJSONPlugin;
const ExportJSONPlugin_js_1 = require("./ExportJSONPlugin.js");
async function loadExportJSONPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ExportJSONPlugin_js_1.ExportJSONPlugin());
    });
}
