"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCardSuitsShape = loadCardSuitsShape;
const index_js_1 = require("./clubs/index.js");
const index_js_2 = require("./diamonds/index.js");
const index_js_3 = require("./hearts/index.js");
const index_js_4 = require("./spades/index.js");
async function loadCardSuitsShape(engine) {
    engine.checkVersion("4.6.0");
    await Promise.all([
        (0, index_js_1.loadClubsSuitShape)(engine),
        (0, index_js_2.loadDiamondsSuitShape)(engine),
        (0, index_js_3.loadHeartsSuitShape)(engine),
        (0, index_js_4.loadSpadesSuitShape)(engine),
    ]);
}
