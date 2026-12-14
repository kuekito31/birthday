export async function loadHsvColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { HsvColorManager } = await import("./HsvColorManager.js");
        e.pluginManager.addColorManager("hsv", new HsvColorManager());
    });
}
