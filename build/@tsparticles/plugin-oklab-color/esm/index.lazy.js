export async function loadOklabColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { OklabColorManager } = await import("./OklabColorManager.js");
        e.pluginManager.addColorManager("oklab", new OklabColorManager());
    });
}
