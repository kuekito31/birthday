export async function loadSpiralShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { SpiralDrawer } = await import("./SpiralDrawer.js");
        e.pluginManager.addShape(["spiral"], () => Promise.resolve(new SpiralDrawer()));
    });
}
