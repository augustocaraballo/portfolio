// Lets content:check load visuals/registry.ts once it imports image files.
// Next knows how to import a .png; plain Node (and tsx) would try to run it
// as JavaScript. For .png, .jpg, .jpeg and .svg this hook returns a module
// with { src, width, height } instead. The script never reads the sizes, so
// they are 0; the build does not use this hook and gets the real ones.
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

const imageFile = /\.(png|jpe?g|svg)$/i;

registerHooks({
  load(url, context, nextLoad) {
    if (!imageFile.test(url)) return nextLoad(url, context);
    const asset = { src: fileURLToPath(url), width: 0, height: 0 };
    return {
      format: "module",
      shortCircuit: true,
      source: `export default ${JSON.stringify(asset)};`,
    };
  },
});
