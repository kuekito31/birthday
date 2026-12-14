import { deepExtend, isNull, loadProperty, } from "@tsparticles/engine";
import { ThemeDefault } from "./ThemeDefault.js";
const preserveElementReference = (source, destination) => {
    if (typeof source !== "object" || source === null || typeof destination !== "object" || destination === null) {
        return;
    }
    const element = source.element;
    if (element !== undefined && typeof element !== "string") {
        destination.element = element;
    }
};
export class Theme {
    default = new ThemeDefault();
    name = "";
    options;
    load(data) {
        if (isNull(data)) {
            return;
        }
        loadProperty(this, "name", data.name);
        this.default.load(data.default);
        if (data.options !== undefined) {
            const options = deepExtend({}, data.options), sourceBackgroundMask = data.options["backgroundMask"], copiedBackgroundMask = options["backgroundMask"];
            preserveElementReference(data.options.background, options.background);
            preserveElementReference(sourceBackgroundMask?.cover, copiedBackgroundMask?.cover);
            this.options = options;
        }
    }
}
