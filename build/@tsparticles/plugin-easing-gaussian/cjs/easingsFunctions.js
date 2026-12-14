"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map(), gaussian = (t) => Math.exp(-4 * (1 - t) * (1 - t));
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-gaussian", value => gaussian(value));
easingsFunctions.set("ease-out-gaussian", value => gaussian(value));
easingsFunctions.set("ease-in-out-gaussian", value => gaussian(value));
