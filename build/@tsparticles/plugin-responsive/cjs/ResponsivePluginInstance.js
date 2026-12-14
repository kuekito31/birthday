"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponsivePluginInstance = void 0;
class ResponsivePluginInstance {
    #container;
    constructor(container) {
        this.#container = container;
    }
    updateActualOptions() {
        const container = this.#container;
        container.actualOptions.responsive = [];
        const newMaxWidth = container.actualOptions.setResponsive?.(container.canvas.size.width, container.retina.pixelRatio, container.options);
        if (container.responsiveMaxWidth === newMaxWidth) {
            return false;
        }
        container.responsiveMaxWidth = newMaxWidth;
        return true;
    }
}
exports.ResponsivePluginInstance = ResponsivePluginInstance;
