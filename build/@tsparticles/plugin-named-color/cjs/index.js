"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadNamedColorPlugin = loadNamedColorPlugin;
const NamedColorManager_js_1 = require("./NamedColorManager.js");
async function loadNamedColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("named", new NamedColorManager_js_1.NamedColorManager());
    });
}
