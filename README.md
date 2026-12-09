# Try Before You Buy

Try Before You Buy is a React 19 + Vite paint visualizer that lets shoppers upload a photo of their room and preview paint colors on walls, ceilings, doors, and cabinets, using Cloudinary unsigned uploads (`upload_preset`), generative recolor (`e_gen_recolor`), `c_limit` resizing, and automatic format and quality (`f_auto`, `q_auto`).

## Cloudinary features used

- `upload_preset` (unsigned): uploads the visitor's room photo straight from the browser to the Upload API with no backend or API secret.
- `e_gen_recolor` (`generativeRecolor` in `@cloudinary/url-gen`): recolors specific detected objects (e.g. walls) without affecting the rest of the image. The app sends several surfaces in one transformation, e.g. `e_gen_recolor:prompt_(wall;ceiling);to-color_1e88e5;multiple_true`.
- `multiple_true` (`.detectMultiple()`): recolors every matching object in the photo, not just the most prominent one.
- `c_limit` (`limitFit`): caps the preview at 1200 px on its longest edge before recoloring, so generative AI runs on a smaller image and responds faster.
- `f_auto`: automatically serves WebP or AVIF based on the visitor's browser.
- `q_auto`: picks the lowest file size that keeps visual quality, for faster previews on mobile networks.
- `AdvancedImage` (`@cloudinary/react`): renders the original and recolored delivery URLs in the React UI.

## Use cases

- A home-improvement or paint retailer that wants customers to see a color in their own space before buying, to reduce returns and increase conversion.
- An interior-design, real-estate, or renovation app that needs quick "what would this room look like in…" mockups without manual photo editing.
- Any product configurator that needs to recolor one part of a photo (furniture, cars, apparel) while leaving the rest of the photo untouched.

## Features

- **Surface selection:** repaint walls, ceiling, doors, cabinets, or any combination in one generative transformation.
- **Before/after mask:** drag across the preview to reveal the original photo next to the repainted one.
- **Flicker-free swaps:** each new color is preloaded and decoded off-screen while the current preview stays visible. Stale requests are dropped, and transient failures are retried.
- **Responsive layout:** on phones and tablets the preview sits directly above a swipeable color strip. On desktop the controls sit on the left and a sticky preview on the right.

## Tech stack

| Tool | Version |
| --- | --- |
| Node.js | 24 LTS (minimum 22.12) |
| React | 19 |
| Vite | 8 |
| TypeScript | 6.0 |
| Tailwind CSS | 4 (via `@tailwindcss/vite`) |
| ESLint | 10 (flat config) |
| `@cloudinary/url-gen` / `@cloudinary/react` | 1.22 / 1.14 |

## Prerequisites

1. Node.js 22.12 or later (24 LTS recommended). If you use nvm, run `nvm use` in the project folder to pick up the version in `.nvmrc`.
2. A Cloudinary account. [Sign up for free](https://cloudinary.com/users/register_free) if you don't have one.
3. Generative AI transformations enabled on your product environment. Each new color and surface combination uses transformation credits the first time it is generated. Repeat requests are served from the CDN cache.

## Setup

1. Clone the repository and change into it:

   ```bash
   git clone <your-fork-url> try-before-buy
   cd try-before-buy
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Find your cloud name. In the Cloudinary Console, open **Settings > Product environments**. The cloud name is the value in the **Cloud name** column. It is also shown at the top of the Console dashboard.

4. Create an unsigned upload preset. In the Cloudinary Console, go to **Settings > Upload > Upload presets** and select **Add upload preset**. Set **Preset name** to `try-before-buy`, set **Signing mode** to **Unsigned**, then select **Save**. You can use a different name if you also set `VITE_CLOUDINARY_UPLOAD_PRESET` in the next step.

5. Create your environment file by copying the example:

   ```bash
   cp .env.example .env.local
   ```

   Then open `.env.local` and set the values described below.

## Environment variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_CLOUDINARY_CLOUD_NAME` | Yes | none | Your Cloudinary cloud name (step 3). |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | No | `try-before-buy` | Name of the **unsigned** upload preset (step 4). |

Both values are public: Vite builds them into the browser bundle. Never put your Cloudinary API key or API secret in this file. If the cloud name is missing, the app shows a warning banner instead of failing silently.

## Runtime commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server at http://localhost:5173. Restart it after editing `.env.local`. |
| `npm run build` | Type-checks the project (`tsc -b`) and builds production files into `dist/`. |
| `npm run preview` | Serves the production build locally to check it. |
| `npm run lint` | Runs ESLint, including the React Hooks and React Compiler rules. |
| `npm run typecheck` | Runs the TypeScript type checker only. |

## How to use the app

1. Run `npm run dev` and open http://localhost:5173.
2. Under **Upload your room**, drag in a photo or select **Upload image**. On a phone or tablet you can take a new photo instead.
3. Select a paint color. The preview shows "Applying <color>…" while Cloudinary generates the recolored image, which can take a few seconds the first time.
4. Under **Surfaces to paint**, turn walls, ceiling, doors, or cabinets on or off.
5. Drag across the preview to compare the original (left) and the repainted room (right).
6. Select the active color again to go back to the original photo.

## Project structure

```text
src/
  config/cloudinary.ts       Reads env vars and creates one shared Cloudinary instance
  utils/cloudinaryUtils.ts   Unsigned upload, and the c_limit + e_gen_recolor + f_auto/q_auto URL builder
  hooks/usePreloadedImage.ts Preload, decode, then swap logic that prevents preview flicker
  components/                Preview (with before/after mask), color swatches, surface picker, uploader
  data/                      Paint colors and the surfaces the visitor can repaint
```

## Troubleshooting

- **"Cloudinary isn't configured" banner:** `VITE_CLOUDINARY_CLOUD_NAME` is missing. Check `.env.local`, then restart `npm run dev`.
- **"Upload preset not found" or "Upload preset must be whitelisted for unsigned uploads":** the preset name doesn't match, or its signing mode is not **Unsigned**.
- **"Couldn't recolor this photo":** the generative transformation failed. The usual causes are that no matching surface was detected in the photo, that generative AI isn't available on your plan, or that you are out of transformation credits. Try a different photo or surface, or select **Retry**.
