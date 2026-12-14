import { type HdrMode } from "@tsparticles/engine";
import type { ICardData } from "./ICardData.js";
export declare function drawRoundedCard(ctx: OffscreenCanvasRenderingContext2D, radius: number, cardData: ICardData, hdr: boolean, flipped: boolean, canvasSettings?: CanvasRenderingContext2DSettings, peakNits?: number, mode?: HdrMode): void;
