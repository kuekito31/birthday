"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map();
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-sine", value => 1 - Math.cos((value * Math.PI) / 2));
easingsFunctions.set("ease-out-sine", value => Math.sin((value * Math.PI) / 2));
easingsFunctions.set("ease-in-out-sine", value => -(Math.cos(Math.PI * value) - 1) / 2);
