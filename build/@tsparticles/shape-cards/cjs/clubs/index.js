"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadClubsSuitShape = loadClubsSuitShape;
const ClubDrawer_js_1 = require("./ClubDrawer.js");
async function loadClubsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["club", "clubs"], () => Promise.resolve(new ClubDrawer_js_1.ClubDrawer()));
    });
}
