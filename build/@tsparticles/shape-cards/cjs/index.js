"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCardsShape = loadCardsShape;
const suits_js_1 = require("./suits.js");
const index_js_1 = require("./cards/index.js");
async function loadCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await Promise.all([
        (0, index_js_1.loadFullCardsShape)(engine),
        (0, suits_js_1.loadCardSuitsShape)(engine),
    ]);
}
