"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMatrixShape = loadMatrixShape;
async function loadMatrixShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { MatrixDrawer } = await import("./MatrixDrawer.js");
        e.pluginManager.addShape(["matrix"], () => Promise.resolve(new MatrixDrawer()));
    });
}
