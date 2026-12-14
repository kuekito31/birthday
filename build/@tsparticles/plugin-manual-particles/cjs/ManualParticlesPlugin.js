"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualParticlesPlugin = void 0;
const ManualParticle_js_1 = require("./Options/Classes/ManualParticle.js");
class ManualParticlesPlugin {
    id = "manual-particles";
    async getPlugin(container) {
        const { ManualParticlesPluginInstance } = await import("./ManualParticlesPluginInstance.js");
        return new ManualParticlesPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        options.manualParticles ??= [];
        if (source?.manualParticles) {
            options.manualParticles = source.manualParticles.map(t => {
                const tmp = new ManualParticle_js_1.ManualParticle();
                tmp.load(t);
                return tmp;
            });
        }
    }
    needsPlugin(options) {
        return !!options?.manualParticles?.length;
    }
}
exports.ManualParticlesPlugin = ManualParticlesPlugin;
