"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGIFLoopAmount = getGIFLoopAmount;
exports.decodeGIF = decodeGIF;
exports.drawGif = drawGif;
const engine_1 = require("@tsparticles/engine");
const Constants_js_1 = require("./Constants.js");
const ByteStream_js_1 = require("./ByteStream.js");
const DisposalMethod_js_1 = require("./Enums/DisposalMethod.js");
const ErrorCodes_js_1 = require("../ErrorCodes.js");
const GIFDataHeaders_js_1 = require("./Types/GIFDataHeaders.js");
const defaultFrame = 0, initialTime = 0, firstIndex = 0, defaultLoopCount = 0;
function getGifDataHeader(byte) {
    return (0, engine_1.isEnumValue)(GIFDataHeaders_js_1.GIFDataHeaders, byte) ? byte : undefined;
}
function parseColorTable(byteStream, count) {
    const colors = [];
    for (let i = 0; i < count; i++) {
        colors.push({
            r: byteStream.data[byteStream.pos],
            g: byteStream.data[byteStream.pos + 1],
            b: byteStream.data[byteStream.pos + 2],
        });
        byteStream.pos += 3;
    }
    return colors;
}
function parseExtensionBlock(byteStream, gif, getFrameIndex, getTransparencyIndex) {
    switch (getGifDataHeader(byteStream.nextByte())) {
        case GIFDataHeaders_js_1.GIFDataHeaders.GraphicsControlExtension: {
            const frame = gif.frames[getFrameIndex(false)];
            byteStream.pos++;
            const packedByte = byteStream.nextByte();
            frame.GCreserved = (packedByte & 0xe0) >>> 5;
            frame.disposalMethod = (0, engine_1.toEnumValue)(DisposalMethod_js_1.DisposalMethod, (packedByte & 0x1c) >>> 2, DisposalMethod_js_1.DisposalMethod.Replace);
            frame.userInputDelayFlag = (packedByte & 2) === 2;
            const transparencyFlag = (packedByte & 1) === 1;
            frame.delayTime = byteStream.nextTwoBytes() * 0xa;
            const transparencyIndex = byteStream.nextByte();
            if (transparencyFlag) {
                getTransparencyIndex(transparencyIndex);
            }
            byteStream.pos++;
            break;
        }
        case GIFDataHeaders_js_1.GIFDataHeaders.ApplicationExtension: {
            byteStream.pos++;
            const applicationExtension = {
                identifier: byteStream.getString(8),
                authenticationCode: byteStream.getString(3),
                data: byteStream.readSubBlocksBin(),
            };
            gif.applicationExtensions.push(applicationExtension);
            break;
        }
        case GIFDataHeaders_js_1.GIFDataHeaders.CommentExtension: {
            gif.comments.push([getFrameIndex(false), byteStream.readSubBlocks()]);
            break;
        }
        case GIFDataHeaders_js_1.GIFDataHeaders.PlainTextExtension: {
            if (gif.globalColorTable.length === 0) {
                throw new EvalError("plain text extension without global color table");
            }
            byteStream.pos++;
            gif.frames[getFrameIndex(false)].plainTextData = {
                left: byteStream.nextTwoBytes(),
                top: byteStream.nextTwoBytes(),
                width: byteStream.nextTwoBytes(),
                height: byteStream.nextTwoBytes(),
                charSize: {
                    width: byteStream.nextTwoBytes(),
                    height: byteStream.nextTwoBytes(),
                },
                foregroundColor: byteStream.nextByte(),
                backgroundColor: byteStream.nextByte(),
                text: byteStream.readSubBlocks(),
            };
            break;
        }
        default:
            byteStream.skipSubBlocks();
            break;
    }
}
function readBits(imageData, pos, len) {
    const bytePos = pos >>> 3, bitPos = pos & 7;
    return (((imageData[bytePos] + (imageData[bytePos + 1] << 8) + (imageData[bytePos + 2] << 16)) &
        (((1 << len) - 1) << bitPos)) >>>
        bitPos);
}
async function parseImageBlock(byteStream, gif, avgAlpha, getFrameIndex, getTransparencyIndex, canvasSettings, progressCallback) {
    const frame = gif.frames[getFrameIndex(true)];
    frame.left = byteStream.nextTwoBytes();
    frame.top = byteStream.nextTwoBytes();
    frame.width = byteStream.nextTwoBytes();
    frame.height = byteStream.nextTwoBytes();
    const packedByte = byteStream.nextByte(), localColorTableFlag = (packedByte & 0x80) === 0x80, interlacedFlag = (packedByte & 0x40) === 0x40;
    frame.sortFlag = (packedByte & 0x20) === 0x20;
    frame.reserved = (packedByte & 0x18) >>> 3;
    const localColorCount = 1 << ((packedByte & 7) + 1);
    if (localColorTableFlag) {
        frame.localColorTable = parseColorTable(byteStream, localColorCount);
    }
    const getColor = (index) => {
        const { r, g, b } = (localColorTableFlag ? frame.localColorTable : gif.globalColorTable)[index];
        if (index !== getTransparencyIndex(null)) {
            return { r, g, b, a: 255 };
        }
        return { r, g, b, a: avgAlpha ? Math.trunc((r + g + b) / 3) : 0 };
    }, image = (() => {
        try {
            return new ImageData(frame.width, frame.height, canvasSettings);
        }
        catch (error) {
            if (error instanceof DOMException && error.name === "IndexSizeError") {
                return null;
            }
            throw error;
        }
    })();
    if (image === null) {
        throw new EvalError("GIF frame size is to large");
    }
    const minCodeSize = byteStream.nextByte(), imageData = byteStream.readSubBlocksBin(), clearCode = 1 << minCodeSize;
    if (interlacedFlag) {
        for (let code = 0, size = minCodeSize + 1, pos = 0, dic = [[0]], pass = 0; pass < 4; pass++) {
            if (Constants_js_1.InterlaceOffsets[pass] < frame.height) {
                let pixelPos = 0, lineIndex = 0, exit = false;
                while (!exit) {
                    const last = code;
                    code = readBits(imageData, pos, size);
                    pos += size + 1;
                    if (code === clearCode) {
                        size = minCodeSize + 1;
                        dic.length = clearCode + 2;
                        for (let i = 0; i < dic.length; i++) {
                            dic[i] = i < clearCode ? [i] : [];
                        }
                    }
                    else {
                        if (code >= dic.length) {
                            dic.push(dic[last].concat(dic[last][0]));
                        }
                        else if (last !== clearCode) {
                            dic.push(dic[last].concat(dic[code][0]));
                        }
                        for (const item of dic[code]) {
                            const { r, g, b, a } = getColor(item);
                            image.data.set([r, g, b, a], Constants_js_1.InterlaceOffsets[pass] * frame.width +
                                Constants_js_1.InterlaceSteps[pass] * lineIndex +
                                (pixelPos % (frame.width * 4)));
                            pixelPos += 4;
                        }
                        if (dic.length === 1 << size && size < 0xc) {
                            size++;
                        }
                    }
                    if (pixelPos === frame.width * 4 * (lineIndex + 1)) {
                        lineIndex++;
                        if (Constants_js_1.InterlaceOffsets[pass] + Constants_js_1.InterlaceSteps[pass] * lineIndex >= frame.height) {
                            exit = true;
                        }
                    }
                }
            }
            progressCallback?.(byteStream.pos / (byteStream.data.length - 1), getFrameIndex(false) + 1, image, { x: frame.left, y: frame.top }, { width: gif.width, height: gif.height });
        }
        frame.image = image;
        frame.bitmap = await createImageBitmap(image);
    }
    else {
        let code = 0, size = minCodeSize + 1, pos = 0, pixelPos = -4;
        const dic = [[0]];
        for (;;) {
            const last = code;
            code = readBits(imageData, pos, size);
            pos += size;
            if (code === clearCode) {
                size = minCodeSize + 1;
                dic.length = clearCode + 2;
                for (let i = 0; i < dic.length; i++) {
                    dic[i] = i < clearCode ? [i] : [];
                }
            }
            else {
                if (code === clearCode + 1) {
                    break;
                }
                if (code >= dic.length) {
                    dic.push(dic[last].concat(dic[last][0]));
                }
                else if (last !== clearCode) {
                    dic.push(dic[last].concat(dic[code][0]));
                }
                for (const item of dic[code]) {
                    const { r, g, b, a } = getColor(item);
                    pixelPos += 4;
                    image.data.set([r, g, b, a], pixelPos);
                }
                if (dic.length >= 1 << size && size < 0xc) {
                    size++;
                }
            }
        }
        frame.image = image;
        frame.bitmap = await createImageBitmap(image);
        progressCallback?.((byteStream.pos + 1) / byteStream.data.length, getFrameIndex(false) + 1, frame.image, { x: frame.left, y: frame.top }, { width: gif.width, height: gif.height });
    }
}
async function parseBlock(byteStream, gif, avgAlpha, getFrameIndex, getTransparencyIndex, canvasSettings, progressCallback) {
    switch (getGifDataHeader(byteStream.nextByte())) {
        case GIFDataHeaders_js_1.GIFDataHeaders.EndOfFile:
            return true;
        case GIFDataHeaders_js_1.GIFDataHeaders.Image:
            await parseImageBlock(byteStream, gif, avgAlpha, getFrameIndex, getTransparencyIndex, canvasSettings, progressCallback);
            break;
        case GIFDataHeaders_js_1.GIFDataHeaders.Extension:
            parseExtensionBlock(byteStream, gif, getFrameIndex, getTransparencyIndex);
            break;
        default:
            throw new EvalError("undefined block found");
    }
    return false;
}
function getGIFLoopAmount(gif) {
    for (const extension of gif.applicationExtensions) {
        if (extension.identifier + extension.authenticationCode !== "NETSCAPE2.0") {
            continue;
        }
        return extension.data[1] + (extension.data[2] << 8);
    }
    return Number.NaN;
}
async function decodeGIF(gifURL, canvasSettings, progressCallback, avgAlpha) {
    avgAlpha ??= false;
    const res = await fetch(gifURL);
    if (!res.ok && res.status === 404) {
        throw new EvalError("file not found");
    }
    const buffer = await res.arrayBuffer(), gif = {
        width: 0,
        height: 0,
        totalTime: 0,
        colorRes: 0,
        pixelAspectRatio: 0,
        frames: [],
        sortFlag: false,
        globalColorTable: [],
        backgroundImage: new ImageData(1, 1, canvasSettings),
        comments: [],
        applicationExtensions: [],
    }, byteStream = new ByteStream_js_1.ByteStream(new Uint8ClampedArray(buffer));
    if (byteStream.getString(6) !== "GIF89a") {
        throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.gifNotSupported));
    }
    gif.width = byteStream.nextTwoBytes();
    gif.height = byteStream.nextTwoBytes();
    const packedByte = byteStream.nextByte(), globalColorTableFlag = (packedByte & 0x80) === 0x80;
    gif.colorRes = (packedByte & 0x70) >>> 4;
    gif.sortFlag = (packedByte & 8) === 8;
    const globalColorCount = 1 << ((packedByte & 7) + 1), backgroundColorIndex = byteStream.nextByte();
    gif.pixelAspectRatio = byteStream.nextByte();
    if (gif.pixelAspectRatio !== 0) {
        gif.pixelAspectRatio = (gif.pixelAspectRatio + 0xf) / 0x40;
    }
    if (globalColorTableFlag) {
        gif.globalColorTable = parseColorTable(byteStream, globalColorCount);
    }
    const backgroundImage = (() => {
        try {
            return new ImageData(gif.width, gif.height, canvasSettings);
        }
        catch (error) {
            if (error instanceof DOMException && error.name === "IndexSizeError") {
                return null;
            }
            throw error;
        }
    })();
    if (backgroundImage === null) {
        throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.gifFrameSizeTooLarge));
    }
    const { r, g, b } = gif.globalColorTable[backgroundColorIndex];
    backgroundImage.data.set(globalColorTableFlag ? [r, g, b, 255] : [0, 0, 0, 0]);
    for (let i = 4; i < backgroundImage.data.length; i *= 2) {
        backgroundImage.data.copyWithin(i, 0, i);
    }
    gif.backgroundImage = backgroundImage;
    let frameIndex = -1, incrementFrameIndex = true, transparencyIndex = -1;
    const getframeIndex = (increment) => {
        if (increment) {
            incrementFrameIndex = true;
        }
        return frameIndex;
    }, getTransparencyIndex = (newValue) => {
        if (newValue !== null && newValue !== undefined) {
            transparencyIndex = newValue;
        }
        return transparencyIndex;
    };
    try {
        do {
            if (incrementFrameIndex) {
                gif.frames.push({
                    left: 0,
                    top: 0,
                    width: 0,
                    height: 0,
                    disposalMethod: DisposalMethod_js_1.DisposalMethod.Replace,
                    image: new ImageData(1, 1, canvasSettings),
                    plainTextData: null,
                    userInputDelayFlag: false,
                    delayTime: 0,
                    sortFlag: false,
                    localColorTable: [],
                    reserved: 0,
                    GCreserved: 0,
                });
                frameIndex++;
                transparencyIndex = -1;
                incrementFrameIndex = false;
            }
        } while (!(await parseBlock(byteStream, gif, avgAlpha, getframeIndex, getTransparencyIndex, canvasSettings, progressCallback)));
        gif.frames.length--;
        for (const frame of gif.frames) {
            if (frame.userInputDelayFlag && frame.delayTime === 0) {
                gif.totalTime = Infinity;
                break;
            }
            gif.totalTime += frame.delayTime;
        }
        return gif;
    }
    catch (error) {
        if (error instanceof EvalError) {
            throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.gifFrameParseError, frameIndex.toString(), error.message), {
                cause: error,
            });
        }
        throw error;
    }
}
function getCompositingContext(particle, gifData, canvasSettings) {
    const width = gifData.width, height = gifData.height, canvas = particle.gifCanvas, context = particle.gifCanvasContext;
    if (canvas && context && canvas.width === width && canvas.height === height) {
        return context;
    }
    const newCanvas = new OffscreenCanvas(width, height), newContext = newCanvas.getContext("2d", canvasSettings);
    if (!newContext) {
        throw new Error((0, engine_1.getErrorMessage)(ErrorCodes_js_1.ErrorCodes.gifOffscreenCanvasUnsupported));
    }
    newContext.imageSmoothingQuality = "low";
    newContext.imageSmoothingEnabled = false;
    particle.gifCanvas = newCanvas;
    particle.gifCanvasContext = newContext;
    delete particle.gifCanvasFrame;
    delete particle.gifPreviousCanvas;
    return newContext;
}
function disposeFrame(gifData, frame, context, previousCanvas) {
    switch (frame.disposalMethod) {
        case DisposalMethod_js_1.DisposalMethod.Combine:
            return;
        case DisposalMethod_js_1.DisposalMethod.RestorePrevious:
            if (previousCanvas) {
                context.putImageData(previousCanvas, engine_1.originPoint.x, engine_1.originPoint.y);
            }
            else {
                context.clearRect(engine_1.originPoint.x, engine_1.originPoint.y, gifData.width, gifData.height);
            }
            return;
        case DisposalMethod_js_1.DisposalMethod.RestoreBackground:
            context.clearRect(engine_1.originPoint.x, engine_1.originPoint.y, gifData.width, gifData.height);
            if (!gifData.globalColorTable.length) {
                const firstFrame = gifData.frames[firstIndex];
                context.putImageData(firstFrame.image, engine_1.originPoint.x + firstFrame.left, engine_1.originPoint.y + firstFrame.top);
            }
            else {
                context.putImageData(gifData.backgroundImage, engine_1.originPoint.x, engine_1.originPoint.y);
            }
            return;
        case DisposalMethod_js_1.DisposalMethod.UndefinedA:
        case DisposalMethod_js_1.DisposalMethod.UndefinedB:
        case DisposalMethod_js_1.DisposalMethod.UndefinedC:
        case DisposalMethod_js_1.DisposalMethod.UndefinedD:
        case DisposalMethod_js_1.DisposalMethod.Replace:
            context.clearRect(engine_1.originPoint.x, engine_1.originPoint.y, gifData.width, gifData.height);
    }
}
function drawGif(data, canvasSettings) {
    const { context, radius, particle, delta } = data, gifData = particle.gifData;
    if (!gifData) {
        return;
    }
    const offscreenContext = getCompositingContext(particle, gifData, canvasSettings), offscreenCanvas = particle.gifCanvas, width = gifData.width, height = gifData.height, pos = { x: -width * engine_1.half, y: -height * engine_1.half };
    let frameIndex = particle.gifFrame ?? defaultFrame;
    const frame = gifData.frames[frameIndex];
    particle.gifTime ??= initialTime;
    if (!frame.bitmap) {
        return;
    }
    if (particle.gifCanvasFrame !== frameIndex) {
        const previousFrameIndex = particle.gifCanvasFrame;
        if (previousFrameIndex === undefined) {
            offscreenContext.clearRect(engine_1.originPoint.x, engine_1.originPoint.y, width, height);
        }
        else {
            disposeFrame(gifData, gifData.frames[previousFrameIndex], offscreenContext, particle.gifPreviousCanvas);
        }
        if (frame.disposalMethod === DisposalMethod_js_1.DisposalMethod.RestorePrevious) {
            particle.gifPreviousCanvas = offscreenContext.getImageData(engine_1.originPoint.x, engine_1.originPoint.y, width, height);
        }
        else {
            delete particle.gifPreviousCanvas;
        }
        offscreenContext.drawImage(frame.bitmap, frame.left, frame.top);
        particle.gifCanvasFrame = frameIndex;
    }
    context.scale(radius / width, radius / height);
    context.drawImage(offscreenCanvas, pos.x, pos.y);
    context.scale(width / radius, height / radius);
    particle.gifTime += delta.value;
    if (particle.gifTime > frame.delayTime) {
        particle.gifTime -= frame.delayTime;
        if (++frameIndex >= gifData.frames.length) {
            if (particle.gifLoopCount === undefined || --particle.gifLoopCount <= defaultLoopCount) {
                return;
            }
            frameIndex = firstIndex;
            delete particle.gifCanvasFrame;
            delete particle.gifPreviousCanvas;
        }
        particle.gifFrame = frameIndex;
    }
}
