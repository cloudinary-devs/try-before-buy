import { memo, useMemo, useState } from 'react';
import { AdvancedImage } from '@cloudinary/react';
import { CloudinaryImage } from '@cloudinary/url-gen';
import { Heart, RotateCcw, ShoppingCart } from 'lucide-react';
import { PaintColor, UploadedImage } from '../types';
import { buildRoomImage } from '../utils/cloudinaryUtils';
import { usePreloadedImage } from '../hooks/usePreloadedImage';

interface ColoredRoomPreviewProps {
  image: UploadedImage | null;
  selectedColor: PaintColor | null;
  /** `e_gen_recolor` prompts for the selected surfaces. */
  prompts: string[];
  onAddToCart: () => void;
}

/** Memoized so dragging the compare slider doesn't re-render the Cloudinary image layers. */
const RoomLayer = memo(function RoomLayer({ image, alt }: { image: CloudinaryImage; alt: string }) {
  return (
    <AdvancedImage
      cldImg={image}
      alt={alt}
      draggable={false}
      className="absolute inset-0 h-full w-full object-contain select-none"
    />
  );
});

export default function ColoredRoomPreview({ image, selectedColor, prompts, onAddToCart }: ColoredRoomPreviewProps) {
  const [comparePos, setComparePos] = useState(50);
  const [liked, setLiked] = useState(false);

  const publicId = image?.publicId ?? null;
  const hexCode = selectedColor?.hexCode ?? null;
  const promptKey = prompts.join(';');

  const original = useMemo(() => (publicId ? buildRoomImage(publicId) : null), [publicId]);
  const target = useMemo(() => {
    if (!publicId) return null;
    if (!hexCode || !promptKey) return buildRoomImage(publicId);
    return buildRoomImage(publicId, { prompts: promptKey.split(';'), hexCode });
  }, [publicId, hexCode, promptKey]);

  const main = usePreloadedImage(target);
  const before = usePreloadedImage(original);

  const isRecolored = Boolean(hexCode && promptKey);
  const canCompare = isRecolored && main.isCurrent && before.isCurrent;

  if (!image) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-gray-100 p-6 text-center">
        <p className="text-base text-gray-500 sm:text-lg">Upload a photo of your room to see a preview</p>
      </div>
    );
  }

  // Lock the frame to the displayed image's aspect ratio so nothing jumps while a new version loads.
  const width = main.loaded?.width ?? image.width;
  const height = main.loaded?.height ?? image.height;
  const ratio = width && height ? width / height : 4 / 3;

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md">
      <div
        className="relative mx-auto w-full bg-gray-100"
        style={{ aspectRatio: `${ratio}`, maxWidth: `calc(70svh * ${ratio})` }}
      >
        {main.loaded && <RoomLayer image={main.loaded.image} alt={isRecolored ? `Room painted ${selectedColor?.name}` : 'Your room'} />}

        {/* Before/after mask: the original photo, clipped to the left of the slider */}
        {canCompare && before.loaded && (
          <>
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
              aria-hidden="true"
            >
              <RoomLayer image={before.loaded.image} alt="" />
            </div>
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_4px_rgba(0,0,0,0.5)]"
              style={{ left: `${comparePos}%` }}
              aria-hidden="true"
            >
              <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold text-gray-700 shadow-md">
                ⇆
              </span>
            </div>
            <span className="pointer-events-none absolute bottom-3 left-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">Before</span>
            <span className="pointer-events-none absolute right-3 bottom-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">After</span>
            <input
              type="range"
              min={0}
              max={100}
              value={comparePos}
              onChange={(e) => setComparePos(Number(e.target.value))}
              aria-label="Compare original and repainted room"
              className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
            />
          </>
        )}

        {/* Non-blocking status: the previous image stays fully visible underneath */}
        {(main.isLoading || !main.loaded) && !main.hasError && (
          <div
            role="status"
            className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-gray-700 shadow-md backdrop-blur"
          >
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
            {isRecolored ? `Applying ${selectedColor?.name}…` : 'Loading photo…'}
          </div>
        )}
        {main.hasError && (
          <div role="alert" className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800 shadow-md">
            <span>Couldn’t recolor this photo. Try another color or surface.</span>
            <button type="button" onClick={main.retry} className="flex cursor-pointer items-center gap-1 font-semibold underline">
              <RotateCcw className="h-4 w-4" /> Retry
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 z-10 cursor-pointer rounded-full bg-white p-2 shadow-md hover:bg-gray-100"
        >
          <Heart className={`h-5 w-5 ${liked ? 'fill-rose-500 text-rose-500' : 'text-gray-600'}`} />
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-gray-800 sm:text-xl">{selectedColor ? selectedColor.name : 'Original color'}</h3>
            <p className="text-sm text-gray-600 sm:text-base">Premium Interior Wall Paint</p>
          </div>
          {selectedColor && <p className="shrink-0 text-xl font-bold text-indigo-600 sm:text-2xl">${selectedColor.price.toFixed(2)}</p>}
        </div>

        {canCompare && <p className="mb-4 text-sm text-gray-500">Drag across the photo to compare before and after.</p>}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onAddToCart}
            disabled={!selectedColor}
            className="flex flex-1 cursor-pointer items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </button>
          <button type="button" className="flex-1 cursor-pointer rounded-md border border-indigo-600 px-4 py-2.5 text-indigo-600 transition hover:bg-indigo-50">
            Save for Later
          </button>
        </div>
      </div>
    </div>
  );
}
