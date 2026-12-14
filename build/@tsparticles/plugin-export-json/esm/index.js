import { ExportJSONPlugin } from "./ExportJSONPlugin.js";
export async function loadExportJSONPlugin(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addPlugin(new ExportJSONPlugin());
    });
}
