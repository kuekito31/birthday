"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundMaskPlugin = void 0;
const BackgroundMask_js_1 = require("./Options/Classes/BackgroundMask.js");
class BackgroundMaskPlugin {
    id = "background-mask";
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
    }
    async getPlugin(container) {
        const { BackgroundMaskPluginInstance } = await import("./BackgroundMaskPluginInstance.js");
        return new BackgroundMaskPluginInstance(this.#pluginManager, container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let backgroundMaskOptions = options.backgroundMask;
        if (!backgroundMaskOptions?.load) {
            options.backgroundMask = backgroundMaskOptions = new BackgroundMask_js_1.BackgroundMask();
        }
        backgroundMaskOptions.load(source?.backgroundMask);
    }
    needsPlugin(options) {
        return !!options?.backgroundMask?.enable;
    }
}
exports.BackgroundMaskPlugin = BackgroundMaskPlugin;
