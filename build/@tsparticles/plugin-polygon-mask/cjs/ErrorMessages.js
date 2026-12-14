"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorMessages = void 0;
const ErrorCodes_js_1 = require("./ErrorCodes.js");
const ErrorMessages = {
    [ErrorCodes_js_1.ErrorCodes.polygonNotFound]: "No polygon found, you need to specify SVG url in config.",
    [ErrorCodes_js_1.ErrorCodes.polygonDownloadError]: "Error occurred during polygon mask download",
    [ErrorCodes_js_1.ErrorCodes.polygonDataNotLoaded]: "No polygon data loaded.",
};
exports.ErrorMessages = ErrorMessages;
