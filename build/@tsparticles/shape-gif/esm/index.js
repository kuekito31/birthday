import { addErrorMessages } from "@tsparticles/engine";
import { ErrorMessages } from "./ErrorMessages.js";
import { GifDrawer } from "./GifDrawer.js";
export async function loadGifShape(engine) {
    engine.checkVersion("4.6.0");
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
        addErrorMessages(ErrorMessages);
    }
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["gif", "gifs"], container => Promise.resolve(new GifDrawer(container)));
    });
}
