"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadGifShape = loadGifShape;
const engine_1 = require("@tsparticles/engine");
const ErrorMessages_js_1 = require("./ErrorMessages.js");
const GifDrawer_js_1 = require("./GifDrawer.js");
async function loadGifShape(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        (0, engine_1.addErrorMessages)(ErrorMessages_js_1.ErrorMessages);
    }
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["gif", "gifs"], container => Promise.resolve(new GifDrawer_js_1.GifDrawer(container)));
    });
}
