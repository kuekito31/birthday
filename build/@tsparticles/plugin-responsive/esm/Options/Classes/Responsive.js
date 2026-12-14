import { deepExtend, isNull, } from "@tsparticles/engine";
import { ResponsiveMode } from "../../ResponsiveMode.js";
const preserveElementReference = (source, destination) => {
    if (typeof source !== "object" || source === null || typeof destination !== "object" || destination === null) {
        return;
    }
    const element = source.element;
    if (element !== undefined && typeof element !== "string") {
        destination.element = element;
    }
};
export class Responsive {
    maxWidth = Infinity;
    mode = ResponsiveMode.canvas;
    options = {};
    load(data) {
        if (isNull(data)) {
            return;
        }
        if (!isNull(data.maxWidth)) {
            this.maxWidth = data.maxWidth;
        }
        if (!isNull(data.mode)) {
            if (data.mode === ResponsiveMode.screen) {
                this.mode = ResponsiveMode.screen;
            }
            else {
                this.mode = ResponsiveMode.canvas;
            }
        }
        if (!isNull(data.options)) {
            const options = deepExtend({}, data.options), sourceBackgroundMask = data.options["backgroundMask"], copiedBackgroundMask = options["backgroundMask"];
            preserveElementReference(data.options.background, options.background);
            preserveElementReference(sourceBackgroundMask?.cover, copiedBackgroundMask?.cover);
            this.options = options;
        }
    }
}
