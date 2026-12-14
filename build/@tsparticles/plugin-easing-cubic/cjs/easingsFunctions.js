"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map();
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-cubic", value => value ** 3);
easingsFunctions.set("ease-out-cubic", value => 1 - (1 - value) ** 3);
easingsFunctions.set("ease-in-out-cubic", value => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2));
