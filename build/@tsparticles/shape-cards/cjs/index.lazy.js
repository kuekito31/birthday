"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCardsShape = loadCardsShape;
async function loadCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const [{ loadFullCardsShape }, { loadCardSuitsShape }] = await Promise.all([
            import("./cards/index.lazy.js"),
            import("./suits.lazy.js"),
        ]);
        await Promise.all([
            loadFullCardsShape(e),
            loadCardSuitsShape(e),
        ]);
    });
}
