"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map();
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-linear", value => value);
easingsFunctions.set("ease-out-linear", value => value);
easingsFunctions.set("ease-in-out-linear", value => value);
