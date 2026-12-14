import { ErrorCodes } from "./ErrorCodes.js";
const ErrorMessages = {
    [ErrorCodes.polygonNotFound]: "No polygon found, you need to specify SVG url in config.",
    [ErrorCodes.polygonDownloadError]: "Error occurred during polygon mask download",
    [ErrorCodes.polygonDataNotLoaded]: "No polygon data loaded.",
};
export { ErrorMessages };
