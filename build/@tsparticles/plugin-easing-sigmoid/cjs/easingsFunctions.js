"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map(), sigmoid = (t) => 1 / (1 + Math.exp(-10 * (t - 0.5)));
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-sigmoid", value => sigmoid(value));
easingsFunctions.set("ease-out-sigmoid", value => sigmoid(value));
easingsFunctions.set("ease-in-out-sigmoid", value => sigmoid(value));
