"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMatrixShape = loadMatrixShape;
const MatrixDrawer_js_1 = require("./MatrixDrawer.js");
async function loadMatrixShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["matrix"], () => Promise.resolve(new MatrixDrawer_js_1.MatrixDrawer()));
    });
}
