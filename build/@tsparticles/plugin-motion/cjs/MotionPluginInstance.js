"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionPluginInstance = void 0;
const engine_1 = require("@tsparticles/engine");
const defaultFactor = 1, defaultReduce = 1, disableReduce = 0, identity = 1;
class MotionPluginInstance {
    #container;
    constructor(container) {
        this.#container = container;
    }
    async init() {
        const container = this.#container, options = container.actualOptions.motion;
        if (!(options && (options.disable || options.reduce.value))) {
            container.retina.reduceFactor = 1;
            return;
        }
        const mediaQuery = (0, engine_1.safeMatchMedia)("(prefers-reduced-motion: reduce)");
        if (!mediaQuery) {
            container.retina.reduceFactor = defaultFactor;
            return;
        }
        this.#handleMotionChange(mediaQuery);
        const handleChange = () => {
            void (async () => {
                this.#handleMotionChange(mediaQuery);
                try {
                    await container.refresh();
                }
                catch {
                }
            })();
        };
        mediaQuery.addEventListener("change", handleChange);
        await Promise.resolve();
    }
    #handleMotionChange(mediaQuery) {
        const container = this.#container, motion = container.actualOptions.motion;
        if (!motion) {
            return;
        }
        if (mediaQuery.matches) {
            if (motion.disable) {
                container.retina.reduceFactor = disableReduce;
            }
            else {
                container.retina.reduceFactor = motion.reduce.value ? identity / motion.reduce.factor : defaultFactor;
            }
        }
        else {
            container.retina.reduceFactor = defaultReduce;
        }
    }
}
exports.MotionPluginInstance = MotionPluginInstance;
