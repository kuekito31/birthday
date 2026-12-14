"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zigZagPathName = void 0;
exports.loadZigZagPath = loadZigZagPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const ZigZagPathGenerator_js_1 = require("./ZigZagPathGenerator.js");
exports.zigZagPathName = "zigZagPathGenerator";
async function loadZigZagPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.zigZagPathName, container => {
            return Promise.resolve(new ZigZagPathGenerator_js_1.ZigZagPathGenerator(container));
        });
    });
}
