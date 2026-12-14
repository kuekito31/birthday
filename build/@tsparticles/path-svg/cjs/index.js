"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.svgPathName = void 0;
exports.loadSVGPath = loadSVGPath;
const plugin_move_1 = require("@tsparticles/plugin-move");
const SVGPathGenerator_js_1 = require("./SVGPathGenerator.js");
exports.svgPathName = "svgPathGenerator";
async function loadSVGPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register((e) => {
        (0, plugin_move_1.ensureBaseMoverLoaded)(e);
        e.pluginManager.addPathGenerator?.(exports.svgPathName, container => {
            return Promise.resolve(new SVGPathGenerator_js_1.SVGPathGenerator(container));
        });
    });
}
