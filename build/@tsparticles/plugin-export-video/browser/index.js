import { ExportVideoPlugin } from "./ExportVideoPlugin.js";
export async function loadExportVideoPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ExportVideoPlugin());
    });
}
