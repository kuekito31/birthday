export async function loadFilterEffect(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addEffect("filter", async () => {
            const { FilterDrawer } = await import("./FilterDrawer.js");
            return new FilterDrawer();
        });
    });
}
