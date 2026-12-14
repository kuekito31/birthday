import { ErrorCodes } from "./ErrorCodes.js";
const ErrorMessages = {
    [ErrorCodes.gifNotSupported]: "not a supported GIF file",
    [ErrorCodes.gifFrameSizeTooLarge]: "GIF frame size is to large",
    [ErrorCodes.gifFrameParseError]: 'error while parsing frame {0} "{1}"',
    [ErrorCodes.gifOffscreenCanvasUnsupported]: "could not create offscreen canvas context",
};
export { ErrorMessages };
