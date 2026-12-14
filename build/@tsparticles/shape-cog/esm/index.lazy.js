export async function loadCogShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { CogDrawer } = await import("./CogDrawer.js");
        e.pluginManager.addShape(["cog"], () => Promise.resolve(new CogDrawer()));
    });
}
