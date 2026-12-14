"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadLabColorPlugin = loadLabColorPlugin;
const LabColorManager_js_1 = require("./LabColorManager.js");
async function loadLabColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("lab", new LabColorManager_js_1.LabColorManager());
    });
}
