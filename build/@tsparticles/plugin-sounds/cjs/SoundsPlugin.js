"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoundsPlugin = void 0;
const constants_js_1 = require("./constants.js");
const Sounds_js_1 = require("./Options/Classes/Sounds.js");
const utils_js_1 = require("./utils.js");
const generalFirstClickHandler = () => {
    removeEventListener(constants_js_1.mouseDownEvent, generalFirstClickHandler);
    removeEventListener(constants_js_1.touchStartEvent, generalFirstClickHandler);
    (0, utils_js_1.unmuteWindow)();
};
class SoundsPlugin {
    id = "sounds";
    #engine;
    constructor(engine) {
        this.#engine = engine;
        const listenerOptions = {
            capture: true,
            once: true,
        };
        addEventListener(constants_js_1.mouseDownEvent, generalFirstClickHandler, listenerOptions);
        addEventListener(constants_js_1.touchStartEvent, generalFirstClickHandler, listenerOptions);
    }
    async getPlugin(container) {
        const { SoundsPluginInstance } = await import("./SoundsPluginInstance.js");
        return new SoundsPluginInstance(container, this.#engine);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin(options) && !this.needsPlugin(source)) {
            return;
        }
        let soundsOptions = options.sounds;
        if (soundsOptions?.load === undefined) {
            options.sounds = soundsOptions = new Sounds_js_1.Sounds();
        }
        soundsOptions.load(source?.sounds);
    }
    needsPlugin(options) {
        return options?.sounds?.enable ?? false;
    }
}
exports.SoundsPlugin = SoundsPlugin;
