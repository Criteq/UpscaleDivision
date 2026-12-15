# Upscale Division

Static build of the Upscale Division website (automotive and apparel).

All pages are pre-rendered HTML in `page/index.html` folders, with assets in `assets/` and `__l5e/`. No build step: serve the folder from any static host (Vercel, Netlify, GitHub Pages).

Preview locally:

```bash
npx serve .
```

## 3D model (C6 GTX page)

The interactive viewer uses Google's [`<model-viewer>`](https://modelviewer.dev), bundled in `vendor/`.

- Model: `models/c6-gtx.glb` (Draco-compressed; decoder in `vendor/draco/`)
- Loader and viewer styles: `model-viewer-loader.js` (loads the viewer only on pages that show a model)

To replace the model, export a GLB, compress it, and overwrite `models/c6-gtx.glb`:

```bash
npx @gltf-transform/cli draco input.glb models/c6-gtx.glb
```
