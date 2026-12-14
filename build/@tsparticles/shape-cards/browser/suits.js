import { loadClubsSuitShape } from "./clubs/index.js";
import { loadDiamondsSuitShape } from "./diamonds/index.js";
import { loadHeartsSuitShape } from "./hearts/index.js";
import { loadSpadesSuitShape } from "./spades/index.js";
export async function loadCardSuitsShape(engine) {
    engine.checkVersion("4.6.0");
    await Promise.all([
        loadClubsSuitShape(engine),
        loadDiamondsSuitShape(engine),
        loadHeartsSuitShape(engine),
        loadSpadesSuitShape(engine),
    ]);
}
