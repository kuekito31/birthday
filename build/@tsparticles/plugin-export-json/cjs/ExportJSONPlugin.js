"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportJSONPlugin = void 0;
class ExportJSONPlugin {
    id = "export-json";
    async getPlugin(container) {
        const { ExportJSONPluginInstance } = await import("./ExportJSONPluginInstance.js");
        return new ExportJSONPluginInstance(container);
    }
    loadOptions() {
    }
    needsPlugin() {
        return true;
    }
}
exports.ExportJSONPlugin = ExportJSONPlugin;
