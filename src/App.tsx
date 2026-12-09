import { useMemo, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageUploader from './components/ImageUploader';
import ColorSwatch from './components/ColorSwatch';
import SurfacePicker from './components/SurfacePicker';
import ColoredRoomPreview from './components/ColoredRoomPreview';
import { paintColors } from './data/paintColors';
import { DEFAULT_SURFACE_IDS, surfaces } from './data/surfaces';
import { uploadImage } from './utils/cloudinaryUtils';
import { isCloudinaryConfigured } from './config/cloudinary';
import { UploadedImage } from './types';

export default function App() {
  const [selectedColorId, setSelectedColorId] = useState<string | null>(null);
  const [surfaceIds, setSurfaceIds] = useState<string[]>(DEFAULT_SURFACE_IDS);
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const selectedColor = paintColors.find((color) => color.id === selectedColorId) ?? null;
  const prompts = useMemo(
    () => surfaces.filter((s) => surfaceIds.includes(s.id)).map((s) => s.prompt),
    [surfaceIds],
  );

  // Clicking the selected swatch again returns to the original photo.
  const handleColorSelect = (colorId: string) => {
    setSelectedColorId((current) => (current === colorId ? null : colorId));
  };

  const handleSurfaceToggle = (id: string) => {
    setSurfaceIds((current) =>
      current.includes(id) ? current.filter((s) => s !== id) : [...current, id],
    );
  };

  const handleImageUpload = async (file: File) => {
    setUploadError(null);
    setIsUploading(true);
    try {
      setImage(await uploadImage(file));
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flex min-h-svh flex-col">
      <Header />

      <main className="flex-1 bg-gray-50 py-6 sm:py-10">
        {!isCloudinaryConfigured && (
          <div className="mx-auto mb-6 max-w-7xl px-4 sm:px-6">
            <p role="alert" className="rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Cloudinary isn’t configured. Copy <code>.env.example</code> to <code>.env.local</code>, set{' '}
              <code>VITE_CLOUDINARY_CLOUD_NAME</code>, then restart <code>npm run dev</code>.
            </p>
          </div>
        )}

        {/*
          Mobile/tablet order: upload → preview → colors → surfaces (preview stays next to the controls).
          Desktop (lg): controls on the left, sticky preview on the right.
        */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <section className="min-w-0 lg:col-start-1 lg:row-start-1">
            <h2 className="mb-3 text-xl font-bold text-gray-800 sm:mb-4 sm:text-2xl">Upload your room</h2>
            <ImageUploader onImageUpload={handleImageUpload} isLoading={isUploading} compact={image !== null} />
            {uploadError && (
              <div role="alert" className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="flex-1">{uploadError}</span>
                <button type="button" onClick={() => setUploadError(null)} aria-label="Dismiss" className="cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </section>

          <section className="min-w-0 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-start">
            <h2 className="mb-3 text-xl font-bold text-gray-800 sm:mb-4 sm:text-2xl">Preview</h2>
            <ColoredRoomPreview
              image={image}
              selectedColor={selectedColor}
              prompts={prompts}
              onAddToCart={() => console.log('Added to cart', selectedColor?.id)}
            />
          </section>

          <section className="min-w-0 lg:col-start-1">
            <h2 className="mb-3 text-xl font-bold text-gray-800 sm:mb-4 sm:text-2xl">Select a paint color</h2>
            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 xl:grid-cols-4">
              {paintColors.map((color) => (
                <ColorSwatch
                  key={color.id}
                  color={color}
                  isSelected={color.id === selectedColorId}
                  onClick={handleColorSelect}
                />
              ))}
            </div>
          </section>

          <section className="min-w-0 lg:col-start-1">
            <h2 className="mb-3 text-xl font-bold text-gray-800 sm:mb-4 sm:text-2xl">Surfaces to paint</h2>
            <SurfacePicker surfaces={surfaces} selectedIds={surfaceIds} onToggle={handleSurfaceToggle} />
            <p className="mt-2 text-xs text-gray-500">Each new color and surface combination is generated once by Cloudinary AI, then cached.</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
