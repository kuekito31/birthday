"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadClubsSuitShape = loadClubsSuitShape;
async function loadClubsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["club", "clubs"], async () => {
            const { ClubDrawer } = await import("./ClubDrawer.js");
            return new ClubDrawer();
        });
    });
}
