"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadFullCardsShape = loadFullCardsShape;
const CardDrawer_js_1 = require("./CardDrawer.js");
async function loadFullCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["card"], container => Promise.resolve(new CardDrawer_js_1.CardDrawer(container)));
    });
}
