"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadResponsivePlugin = loadResponsivePlugin;
const ResponsivePlugin_js_1 = require("./ResponsivePlugin.js");
async function loadResponsivePlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ResponsivePlugin_js_1.ResponsivePlugin());
    });
}
