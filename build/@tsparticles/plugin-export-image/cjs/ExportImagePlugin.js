"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportImagePlugin = void 0;
class ExportImagePlugin {
    id = "export-image";
    async getPlugin(container) {
        const { ExportImagePluginInstance } = await import("./ExportImagePluginInstance.js");
        return new ExportImagePluginInstance(container);
    }
    loadOptions() {
    }
    needsPlugin() {
        return true;
    }
}
exports.ExportImagePlugin = ExportImagePlugin;
