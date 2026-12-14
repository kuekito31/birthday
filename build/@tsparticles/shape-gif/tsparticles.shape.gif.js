(function(g){g.__tsParticlesInternals=g.__tsParticlesInternals||{};g.__tsParticlesInternals.bundles=g.__tsParticlesInternals.bundles||{};g.__tsParticlesInternals.effects=g.__tsParticlesInternals.effects||{};g.__tsParticlesInternals.engine=g.__tsParticlesInternals.engine||{};g.__tsParticlesInternals.interactions=g.__tsParticlesInternals.interactions||{};g.__tsParticlesInternals.palettes=g.__tsParticlesInternals.palettes||{};g.__tsParticlesInternals.paths=g.__tsParticlesInternals.paths||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins=g.__tsParticlesInternals.plugins||{};g.__tsParticlesInternals.plugins.emittersShapes=g.__tsParticlesInternals.plugins.emittersShapes||{};g.__tsParticlesInternals.presets=g.__tsParticlesInternals.presets||{};g.__tsParticlesInternals.shapes=g.__tsParticlesInternals.shapes||{};g.__tsParticlesInternals.updaters=g.__tsParticlesInternals.updaters||{};g.__tsParticlesInternals.utils=g.__tsParticlesInternals.utils||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas=g.__tsParticlesInternals.canvas||{};g.__tsParticlesInternals.canvas.utils=g.__tsParticlesInternals.canvas.utils||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path=g.__tsParticlesInternals.path||{};g.__tsParticlesInternals.path.utils=g.__tsParticlesInternals.path.utils||{};var __tsProxyFactory=typeof Proxy!=="undefined"?function(obj){return new Proxy(obj,{get:function(target,key){if(!(key in target)){target[key]={};}return target[key];}});}:function(obj){return obj;};g.__tsParticlesInternals.bundles=__tsProxyFactory(g.__tsParticlesInternals.bundles);g.__tsParticlesInternals.effects=__tsProxyFactory(g.__tsParticlesInternals.effects);g.__tsParticlesInternals.interactions=__tsProxyFactory(g.__tsParticlesInternals.interactions);g.__tsParticlesInternals.palettes=__tsProxyFactory(g.__tsParticlesInternals.palettes);g.__tsParticlesInternals.paths=__tsProxyFactory(g.__tsParticlesInternals.paths);g.__tsParticlesInternals.plugins=__tsProxyFactory(g.__tsParticlesInternals.plugins);g.__tsParticlesInternals.plugins.emittersShapes=__tsProxyFactory(g.__tsParticlesInternals.plugins.emittersShapes);g.__tsParticlesInternals.presets=__tsProxyFactory(g.__tsParticlesInternals.presets);g.__tsParticlesInternals.shapes=__tsProxyFactory(g.__tsParticlesInternals.shapes);g.__tsParticlesInternals.updaters=__tsProxyFactory(g.__tsParticlesInternals.updaters);g.__tsParticlesInternals.utils=__tsProxyFactory(g.__tsParticlesInternals.utils);g.__tsParticlesInternals.canvas=__tsProxyFactory(g.__tsParticlesInternals.canvas);g.__tsParticlesInternals.path=__tsProxyFactory(g.__tsParticlesInternals.path);})(typeof globalThis!=="undefined"?globalThis:typeof window!=="undefined"?window:this);
(function (g) {
/* Shape v4.6.0 */
g.__tsParticlesInternals = g.__tsParticlesInternals || {};
g.__tsParticlesInternals.shapes = g.__tsParticlesInternals.shapes || {};
(function (exports, engine) {
    'use strict';

    const ErrorCodes = {
        gifNotSupported: "TSP-2101",
        gifFrameSizeTooLarge: "TSP-2102",
        gifFrameParseError: "TSP-2103",
        gifOffscreenCanvasUnsupported: "TSP-2104",
    };

    const ErrorMessages = {
        [ErrorCodes.gifNotSupported]: "not a supported GIF file",
        [ErrorCodes.gifFrameSizeTooLarge]: "GIF frame size is to large",
        [ErrorCodes.gifFrameParseError]: 'error while parsing frame {0} "{1}"',
        [ErrorCodes.gifOffscreenCanvasUnsupported]: "could not create offscreen canvas context",
    };

    const InterlaceOffsets = [0, 4, 2, 1];
    const InterlaceSteps = [8, 8, 4, 2];

    class ByteStream {
        data;
        pos;
        constructor(bytes) {
            this.pos = 0;
            this.data = new Uint8ClampedArray(bytes);
        }
        getString(count) {
            const slice = this.data.slice(this.pos, this.pos + count);
            this.pos += slice.length;
            return slice.reduce((acc, curr) => acc + String.fromCharCode(curr), "");
        }
        nextByte() {
            return this.data[this.pos++];
        }
        nextTwoBytes() {
            const increment = 2, previous = 1, shift = 8;
            this.pos += increment;
            return this.data[this.pos - increment] + (this.data[this.pos - previous] << shift);
        }
        readSubBlocks() {
            let blockString = "", size;
            const emptySize = 0;
            do {
                size = this.data[this.pos++];
                for (let count = size; --count >= engine.minCount; blockString += String.fromCharCode(this.data[this.pos++])) {
                }
            } while (size !== emptySize);
            return blockString;
        }
        readSubBlocksBin() {
            let size = this.data[this.pos], len = 0;
            const emptySize = 0, increment = 1;
            for (let offset = 0; size !== emptySize; offset += size + increment, size = this.data[this.pos + offset]) {
                len += size;
            }
            const blockData = new Uint8Array(len);
            size = this.data[this.pos++];
            for (let i = 0; size !== emptySize; size = this.data[this.pos++]) {
                for (let count = size; --count >= emptySize; blockData[i++] = this.data[this.pos++]) {
                }
            }
            return blockData;
        }
        skipSubBlocks() {
            for (const increment = 1, noData = 0; this.data[this.pos] !== noData; this.pos += this.data[this.pos] + increment) {
            }
            this.pos++;
        }
    }

    var DisposalMethod;
    (function (DisposalMethod) {
        DisposalMethod[DisposalMethod["Replace"] = 0] = "Replace";
        DisposalMethod[DisposalMethod["Combine"] = 1] = "Combine";
        DisposalMethod[DisposalMethod["RestoreBackground"] = 2] = "RestoreBackground";
        DisposalMethod[DisposalMethod["RestorePrevious"] = 3] = "RestorePrevious";
        DisposalMethod[DisposalMethod["UndefinedA"] = 4] = "UndefinedA";
        DisposalMethod[DisposalMethod["UndefinedB"] = 5] = "UndefinedB";
        DisposalMethod[DisposalMethod["UndefinedC"] = 6] = "UndefinedC";
        DisposalMethod[DisposalMethod["UndefinedD"] = 7] = "UndefinedD";
    })(DisposalMethod || (DisposalMethod = {}));

    var GIFDataHeaders;
    (function (GIFDataHeaders) {
        GIFDataHeaders[GIFDataHeaders["Extension"] = 33] = "Extension";
        GIFDataHeaders[GIFDataHeaders["ApplicationExtension"] = 255] = "ApplicationExtension";
        GIFDataHeaders[GIFDataHeaders["GraphicsControlExtension"] = 249] = "GraphicsControlExtension";
        GIFDataHeaders[GIFDataHeaders["PlainTextExtension"] = 1] = "PlainTextExtension";
        GIFDataHeaders[GIFDataHeaders["CommentExtension"] = 254] = "CommentExtension";
        GIFDataHeaders[GIFDataHeaders["Image"] = 44] = "Image";
        GIFDataHeaders[GIFDataHeaders["EndOfFile"] = 59] = "EndOfFile";
    })(GIFDataHeaders || (GIFDataHeaders = {}));

    const defaultFrame = 0, initialTime = 0, firstIndex = 0, defaultLoopCount = 0;
    function getGifDataHeader(byte) {
        return engine.isEnumValue(GIFDataHeaders, byte) ? byte : undefined;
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
            case GIFDataHeaders.GraphicsControlExtension: {
                const frame = gif.frames[getFrameIndex(false)];
                byteStream.pos++;
                const packedByte = byteStream.nextByte();
                frame.GCreserved = (packedByte & 0xe0) >>> 5;
                frame.disposalMethod = engine.toEnumValue(DisposalMethod, (packedByte & 0x1c) >>> 2, DisposalMethod.Replace);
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
            case GIFDataHeaders.ApplicationExtension: {
                byteStream.pos++;
                const applicationExtension = {
                    identifier: byteStream.getString(8),
                    authenticationCode: byteStream.getString(3),
                    data: byteStream.readSubBlocksBin(),
                };
                gif.applicationExtensions.push(applicationExtension);
                break;
            }
            case GIFDataHeaders.CommentExtension: {
                gif.comments.push([getFrameIndex(false), byteStream.readSubBlocks()]);
                break;
            }
            case GIFDataHeaders.PlainTextExtension: {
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
                if (InterlaceOffsets[pass] < frame.height) {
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
                                image.data.set([r, g, b, a], InterlaceOffsets[pass] * frame.width +
                                    InterlaceSteps[pass] * lineIndex +
                                    (pixelPos % (frame.width * 4)));
                                pixelPos += 4;
                            }
                            if (dic.length === 1 << size && size < 0xc) {
                                size++;
                            }
                        }
                        if (pixelPos === frame.width * 4 * (lineIndex + 1)) {
                            lineIndex++;
                            if (InterlaceOffsets[pass] + InterlaceSteps[pass] * lineIndex >= frame.height) {
                                exit = true;
                            }
                        }
                    }
                }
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
        }
    }
    async function parseBlock(byteStream, gif, avgAlpha, getFrameIndex, getTransparencyIndex, canvasSettings, progressCallback) {
        switch (getGifDataHeader(byteStream.nextByte())) {
            case GIFDataHeaders.EndOfFile:
                return true;
            case GIFDataHeaders.Image:
                await parseImageBlock(byteStream, gif, avgAlpha, getFrameIndex, getTransparencyIndex, canvasSettings);
                break;
            case GIFDataHeaders.Extension:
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
        }, byteStream = new ByteStream(new Uint8ClampedArray(buffer));
        if (byteStream.getString(6) !== "GIF89a") {
            throw new Error(engine.getErrorMessage(ErrorCodes.gifNotSupported));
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
            throw new Error(engine.getErrorMessage(ErrorCodes.gifFrameSizeTooLarge));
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
                        disposalMethod: DisposalMethod.Replace,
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
                throw new Error(engine.getErrorMessage(ErrorCodes.gifFrameParseError, frameIndex.toString(), error.message), {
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
            throw new Error(engine.getErrorMessage(ErrorCodes.gifOffscreenCanvasUnsupported));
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
            case DisposalMethod.Combine:
                return;
            case DisposalMethod.RestorePrevious:
                if (previousCanvas) {
                    context.putImageData(previousCanvas, engine.originPoint.x, engine.originPoint.y);
                }
                else {
                    context.clearRect(engine.originPoint.x, engine.originPoint.y, gifData.width, gifData.height);
                }
                return;
            case DisposalMethod.RestoreBackground:
                context.clearRect(engine.originPoint.x, engine.originPoint.y, gifData.width, gifData.height);
                if (!gifData.globalColorTable.length) {
                    const firstFrame = gifData.frames[firstIndex];
                    context.putImageData(firstFrame.image, engine.originPoint.x + firstFrame.left, engine.originPoint.y + firstFrame.top);
                }
                else {
                    context.putImageData(gifData.backgroundImage, engine.originPoint.x, engine.originPoint.y);
                }
                return;
            case DisposalMethod.UndefinedA:
            case DisposalMethod.UndefinedB:
            case DisposalMethod.UndefinedC:
            case DisposalMethod.UndefinedD:
            case DisposalMethod.Replace:
                context.clearRect(engine.originPoint.x, engine.originPoint.y, gifData.width, gifData.height);
        }
    }
    function drawGif(data, canvasSettings) {
        const { context, radius, particle, delta } = data, gifData = particle.gifData;
        if (!gifData) {
            return;
        }
        const offscreenContext = getCompositingContext(particle, gifData, canvasSettings), offscreenCanvas = particle.gifCanvas, width = gifData.width, height = gifData.height, pos = { x: -width * engine.half, y: -height * engine.half };
        let frameIndex = particle.gifFrame ?? defaultFrame;
        const frame = gifData.frames[frameIndex];
        particle.gifTime ??= initialTime;
        if (!frame.bitmap) {
            return;
        }
        if (particle.gifCanvasFrame !== frameIndex) {
            const previousFrameIndex = particle.gifCanvasFrame;
            if (previousFrameIndex === undefined) {
                offscreenContext.clearRect(engine.originPoint.x, engine.originPoint.y, width, height);
            }
            else {
                disposeFrame(gifData, gifData.frames[previousFrameIndex], offscreenContext, particle.gifPreviousCanvas);
            }
            if (frame.disposalMethod === DisposalMethod.RestorePrevious) {
                particle.gifPreviousCanvas = offscreenContext.getImageData(engine.originPoint.x, engine.originPoint.y, width, height);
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

    const gifShape = "gif", gifsShape = "gifs";
    class GifDrawer {
        #container;
        #failedGifs;
        #gifCache;
        #loadingGifs;
        constructor(container) {
            this.#container = container;
            this.#gifCache = new Map();
            this.#failedGifs = new Set();
            this.#loadingGifs = new Set();
        }
        destroy() {
            this.#gifCache.clear();
            this.#failedGifs.clear();
            this.#loadingGifs.clear();
        }
        draw(data) {
            const { context, opacity } = data;
            if (!data.particle.gifData) {
                return;
            }
            context.globalAlpha = opacity;
            drawGif(data, this.#container.canvas.render.settings);
            context.globalAlpha = 1;
        }
        loadShape(particle) {
            const shapeData = particle.shapeData;
            if (!shapeData?.src) {
                return;
            }
            const src = shapeData.src;
            if (this.#gifCache.has(src) || this.#loadingGifs.has(src)) {
                return;
            }
            this.#loadingGifs.add(src);
            this.#failedGifs.delete(src);
            void decodeGIF(src, { colorSpace: "srgb" })
                .then(gifData => {
                this.#gifCache.set(src, gifData);
                this.#resumeWaitingParticles(src, gifData);
            })
                .catch((error) => {
                this.#failedGifs.add(src);
                engine.getLogger().error(`Error decoding GIF "${src}"`, error);
            })
                .finally(() => {
                this.#loadingGifs.delete(src);
            });
        }
        particleDestroy(particle) {
            delete particle.gifCanvas;
            delete particle.gifCanvasContext;
            delete particle.gifCanvasFrame;
            delete particle.gifPreviousCanvas;
            delete particle.gifData;
            delete particle.gifFrame;
            delete particle.gifLoopCount;
            delete particle.gifTime;
        }
        particleInit(container, particle) {
            const shapeData = particle.shapeData;
            if (!shapeData?.src) {
                return;
            }
            const src = shapeData.src, gifData = this.#gifCache.get(src);
            if (!gifData) {
                if (this.#failedGifs.has(src) || container.destroyed || particle.destroyed) {
                    return;
                }
                setTimeout(() => {
                    const currentShapeData = particle.shapeData;
                    if (container.destroyed ||
                        particle.destroyed ||
                        (particle.shape !== gifShape && particle.shape !== gifsShape) ||
                        currentShapeData?.src !== src) {
                        return;
                    }
                    this.particleInit(container, particle);
                });
                return;
            }
            this.#applyGifData(particle, shapeData, gifData);
        }
        #applyGifData(particle, shapeData, gifData) {
            particle.gifData = gifData;
            particle.gifFrame = 0;
            particle.gifTime = 0;
            delete particle.gifCanvasFrame;
            delete particle.gifPreviousCanvas;
            particle.gifLoopCount = getGIFLoopAmount(gifData);
            if (particle.gifLoopCount === 0) {
                particle.gifLoopCount = Number.POSITIVE_INFINITY;
            }
            if (shapeData.loopCount !== undefined) {
                particle.gifLoopCount = shapeData.loopCount;
            }
        }
        #resumeWaitingParticles(src, gifData) {
            const container = this.#container;
            if (container.destroyed) {
                return;
            }
            const waitingParticles = container.particles.filter(particle => {
                const shape = particle.shape;
                return (!particle.gifData &&
                    (shape === gifShape || shape === gifsShape) &&
                    particle.shapeData?.src === src);
            });
            for (const particle of waitingParticles) {
                const waitingParticle = particle, shapeData = waitingParticle.shapeData;
                if (!shapeData || waitingParticle.destroyed) {
                    continue;
                }
                this.#applyGifData(waitingParticle, shapeData, gifData);
            }
        }
    }

    async function loadGifShape(engine$1) {
        engine$1.checkVersion("4.6.0");
        if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
            engine.addErrorMessages(ErrorMessages);
        }
        await engine$1.pluginManager.register(e => {
            e.pluginManager.addShape(["gif", "gifs"], container => Promise.resolve(new GifDrawer(container)));
        });
    }

    const globalObject = globalThis;
    globalObject.__tsParticlesInternals = globalObject.__tsParticlesInternals ?? {};
    globalObject.loadGifShape = loadGifShape;

    exports.loadGifShape = loadGifShape;

})(g.__tsParticlesInternals.shapes.gif = g.__tsParticlesInternals.shapes.gif || {}, g.__tsParticlesInternals.engine);
})(typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : self);

Object.assign(globalThis.window || globalThis, { loadGifShape: (globalThis.__tsParticlesInternals.shapes.gif || {}).loadGifShape });
