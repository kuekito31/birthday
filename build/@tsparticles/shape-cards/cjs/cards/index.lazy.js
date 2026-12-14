"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadFullCardsShape = loadFullCardsShape;
async function loadFullCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["card"], async (container) => {
            const { CardDrawer } = await import("./CardDrawer.js");
            return new CardDrawer(container);
        });
    });
}
