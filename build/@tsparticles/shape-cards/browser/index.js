import { loadCardSuitsShape } from "./suits.js";
import { loadFullCardsShape } from "./cards/index.js";
export async function loadCardsShape(engine) {
    engine.checkVersion("4.6.0");
    await Promise.all([
        loadFullCardsShape(engine),
        loadCardSuitsShape(engine),
    ]);
}
