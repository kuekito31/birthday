"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadPathShape = loadPathShape;
const PathDrawer_js_1 = require("./PathDrawer.js");
async function loadPathShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["path"], () => Promise.resolve(new PathDrawer_js_1.PathDrawer()));
    });
}
