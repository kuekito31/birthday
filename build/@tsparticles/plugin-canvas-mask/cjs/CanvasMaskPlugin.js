"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanvasMaskPlugin = void 0;
const CanvasMask_js_1 = require("./Options/Classes/CanvasMask.js");
class CanvasMaskPlugin {
    id = "canvas-mask";
    async getPlugin(container) {
        const { CanvasMaskPluginInstance } = await import("./CanvasMaskPluginInstance.js");
        return new CanvasMaskPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let canvasMaskOptions = options.canvasMask;
        if (canvasMaskOptions?.load === undefined) {
            options.canvasMask = canvasMaskOptions = new CanvasMask_js_1.CanvasMask();
        }
        canvasMaskOptions.load(source?.canvasMask);
    }
    needsPlugin(options) {
        return options?.canvasMask?.enable ?? false;
    }
}
exports.CanvasMaskPlugin = CanvasMaskPlugin;
