export async function loadResponsivePlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ResponsivePlugin } = await import("./ResponsivePlugin.js");
        e.pluginManager.addPlugin(new ResponsivePlugin());
    });
}
