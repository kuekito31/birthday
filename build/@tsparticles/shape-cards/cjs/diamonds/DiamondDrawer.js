"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiamondDrawer = void 0;
const path_utils_1 = require("@tsparticles/path-utils");
const paths_js_1 = require("../paths.js");
class DiamondDrawer {
    draw(data) {
        const { context, radius } = data;
        (0, path_utils_1.drawPath)(context, radius, paths_js_1.paths.diamonds);
    }
}
exports.DiamondDrawer = DiamondDrawer;
