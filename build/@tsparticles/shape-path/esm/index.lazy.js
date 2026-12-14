export async function loadPathShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { PathDrawer } = await import("./PathDrawer.js");
        e.pluginManager.addShape(["path"], () => Promise.resolve(new PathDrawer()));
    });
}
