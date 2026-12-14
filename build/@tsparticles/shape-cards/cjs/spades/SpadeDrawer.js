"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpadeDrawer = void 0;
const path_utils_1 = require("@tsparticles/path-utils");
const paths_js_1 = require("../paths.js");
class SpadeDrawer {
    draw(data) {
        const { context, radius } = data;
        (0, path_utils_1.drawPath)(context, radius, paths_js_1.paths.spades);
    }
}
exports.SpadeDrawer = SpadeDrawer;
