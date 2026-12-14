"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionPlugin = void 0;
const Motion_js_1 = require("./Options/Classes/Motion.js");
class MotionPlugin {
    id = "motion";
    async getPlugin(container) {
        const { MotionPluginInstance } = await import("./MotionPluginInstance.js");
        return new MotionPluginInstance(container);
    }
    loadOptions(_container, options, source) {
        if (!this.needsPlugin()) {
            return;
        }
        let motionOptions = options.motion;
        if (!motionOptions?.load) {
            options.motion = motionOptions = new Motion_js_1.Motion();
        }
        motionOptions.load(source?.motion);
    }
    needsPlugin() {
        return true;
    }
}
exports.MotionPlugin = MotionPlugin;
