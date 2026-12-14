"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorMessages = void 0;
const ErrorCodes_js_1 = require("./ErrorCodes.js");
const ErrorMessages = {
    [ErrorCodes_js_1.ErrorCodes.gifNotSupported]: "not a supported GIF file",
    [ErrorCodes_js_1.ErrorCodes.gifFrameSizeTooLarge]: "GIF frame size is to large",
    [ErrorCodes_js_1.ErrorCodes.gifFrameParseError]: 'error while parsing frame {0} "{1}"',
    [ErrorCodes_js_1.ErrorCodes.gifOffscreenCanvasUnsupported]: "could not create offscreen canvas context",
};
exports.ErrorMessages = ErrorMessages;
