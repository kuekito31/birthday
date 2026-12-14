export const polygonPathName = "polygonPathGenerator";
export async function loadPolygonPath(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(async (e) => {
        const { ensureBaseMoverLoaded } = await import("@tsparticles/plugin-move/lazy");
        ensureBaseMoverLoaded(e);
        e.pluginManager.addPathGenerator?.(polygonPathName, async (container) => {
            const { PolygonPathGenerator } = await import("./PolygonPathGenerator.js");
            return new PolygonPathGenerator(container);
        });
    });
}
