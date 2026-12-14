import { addErrorMessages } from "@tsparticles/engine/lazy";
import { ErrorMessages } from "./ErrorMessages.js";
export async function loadGifShape(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(async (e) => {
        const { GifDrawer } = await import("./GifDrawer.js");
        e.pluginManager.addShape(["gif", "gifs"], container => Promise.resolve(new GifDrawer(container)));
    });
}
