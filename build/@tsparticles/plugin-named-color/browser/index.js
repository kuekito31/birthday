import { NamedColorManager } from "./NamedColorManager.js";
export async function loadNamedColorPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addColorManager("named", new NamedColorManager());
    });
}
