"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadGifShape = loadGifShape;
const lazy_1 = require("@tsparticles/engine/lazy");
const ErrorMessages_js_1 = require("./ErrorMessages.js");
async function loadGifShape(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        (0, lazy_1.addErrorMessages)(ErrorMessages_js_1.ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const { GifDrawer } = await import("./GifDrawer.js");
        e.pluginManager.addShape(["gif", "gifs"], container => Promise.resolve(new GifDrawer(container)));
    });
}
