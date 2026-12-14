"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoissonDiscPlugin = void 0;
const Poisson_js_1 = require("./Options/Classes/Poisson.js");
class PoissonDiscPlugin {
    id = "poisson";
    async getPlugin(container) {
        const { PoissonDiscPluginInstance } = await import("./PoissonDiscPluginInstance.js");
        return new PoissonDiscPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let poissonOptions = options.poisson;
        if (poissonOptions?.load === undefined) {
            options.poisson = poissonOptions = new Poisson_js_1.Poisson();
        }
        poissonOptions.load(source?.poisson);
    }
    needsPlugin(options) {
        return options?.poisson?.enable ?? false;
    }
}
exports.PoissonDiscPlugin = PoissonDiscPlugin;
