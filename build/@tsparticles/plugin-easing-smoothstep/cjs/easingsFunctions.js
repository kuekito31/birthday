"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.easingsFunctions = void 0;
const easingsFunctions = new Map(), smoothstep = (t) => t * t * (3 - 2 * t);
exports.easingsFunctions = easingsFunctions;
easingsFunctions.set("ease-in-smoothstep", value => smoothstep(value));
easingsFunctions.set("ease-out-smoothstep", value => smoothstep(value));
easingsFunctions.set("ease-in-out-smoothstep", value => smoothstep(value));
