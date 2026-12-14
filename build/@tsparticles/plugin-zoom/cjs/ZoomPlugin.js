"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoomPlugin = void 0;
const Zoom_js_1 = require("./Options/Classes/Zoom.js");
class ZoomPlugin {
    id = "zoom";
    async getPlugin(container) {
        const { ZoomPluginInstance } = await import("./ZoomPluginInstance.js");
        return new ZoomPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin()) {
            return;
        }
        let zoomOptions = options.zoom;
        if (!zoomOptions) {
            zoomOptions = new Zoom_js_1.Zoom();
            options.zoom = zoomOptions;
        }
        zoomOptions.load(source?.zoom);
    }
    needsPlugin() {
        return true;
    }
}
exports.ZoomPlugin = ZoomPlugin;
