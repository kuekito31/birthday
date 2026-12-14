"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfectionPlugin = void 0;
const Infection_js_1 = require("./Options/Classes/Infection.js");
class InfectionPlugin {
    id = "infection";
    async getPlugin(container) {
        const { InfectionPluginInstance } = await import("./InfectionPluginInstance.js");
        return new InfectionPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let infectionOptions = options.infection;
        if (infectionOptions?.load === undefined) {
            options.infection = infectionOptions = new Infection_js_1.Infection();
        }
        infectionOptions.load(source?.infection);
    }
    needsPlugin(options) {
        return options?.infection?.enable ?? false;
    }
}
exports.InfectionPlugin = InfectionPlugin;
