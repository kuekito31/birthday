"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrailPlugin = void 0;
const Trail_js_1 = require("./Options/Classes/Trail.js");
class TrailPlugin {
    id = "trail";
    #pluginManager;
    constructor(pluginManager) {
        this.#pluginManager = pluginManager;
    }
    async getPlugin(container) {
        const { TrailPluginInstance } = await import("./TrailPluginInstance.js");
        return new TrailPluginInstance(this.#pluginManager, container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin()) {
            return;
        }
        let trailOptions = options.trail;
        if (!trailOptions?.load) {
            options.trail = trailOptions = new Trail_js_1.Trail();
        }
        trailOptions.load(source?.trail);
    }
    needsPlugin() {
        return true;
    }
}
exports.TrailPlugin = TrailPlugin;
