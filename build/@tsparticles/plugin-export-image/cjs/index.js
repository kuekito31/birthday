"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadExportImagePlugin = loadExportImagePlugin;
const ExportImagePlugin_js_1 = require("./ExportImagePlugin.js");
async function loadExportImagePlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ExportImagePlugin_js_1.ExportImagePlugin());
    });
}
