import { OklabColorManager } from "./OklabColorManager.js";
export async function loadOklabColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("oklab", new OklabColorManager());
    });
}
