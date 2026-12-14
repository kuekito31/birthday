import { MatrixDrawer } from "./MatrixDrawer.js";
export async function loadMatrixShape(engine) {
    engine.checkVersion("4.6.0");
    await engine.pluginManager.register(e => {
        e.pluginManager.addShape(["matrix"], () => Promise.resolve(new MatrixDrawer()));
    });
}
