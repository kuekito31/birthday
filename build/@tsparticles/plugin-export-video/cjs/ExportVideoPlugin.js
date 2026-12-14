"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportVideoPlugin = void 0;
class ExportVideoPlugin {
    id = "export-video";
    async getPlugin(container) {
        const { ExportVideoPluginInstance } = await import("./ExportVideoPluginInstance.js");
        return new ExportVideoPluginInstance(container);
    }
    loadOptions() {
    }
    needsPlugin() {
        return true;
    }
}
exports.ExportVideoPlugin = ExportVideoPlugin;
