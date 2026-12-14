"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.polygonPathName = void 0;
exports.loadPolygonPath = loadPolygonPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const PolygonPathGenerator_js_1 = require("./PolygonPathGenerator.js");
exports.polygonPathName = "polygonPathGenerator";
async function loadPolygonPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.polygonPathName, container => {
            return Promise.resolve(new PolygonPathGenerator_js_1.PolygonPathGenerator(container));
        });
    });
}
