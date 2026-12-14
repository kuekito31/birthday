"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSVGPaths = createSVGPaths;
const engine_1 = require("@tsparticles/engine");
function createSVGPaths(data) {
    const doc = (0, engine_1.safeDocument)();
    return data.map(d => {
        const element = doc.createElementNS("http://www.w3.org/2000/svg", "path");
        element.setAttribute("d", d);
        return {
            element,
            length: element.getTotalLength(),
        };
    });
}
