import { ClubDrawer } from "./ClubDrawer.js";
export async function loadClubsSuitShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["club", "clubs"], () => Promise.resolve(new ClubDrawer()));
    });
}
