import { useRef, useState } from 'react';
import { Image as ImageIcon, Upload } from 'lucide-react';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  isLoading: boolean;
  /** Show a compact "replace photo" bar once a photo is uploaded (saves space on phones). */
  compact?: boolean;
}

export default function ImageUploader({ onImageUpload, isLoading, compact = false }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && !isLoading) onImageUpload(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImageUpload(file);
    e.target.value = ''; // allow re-selecting the same file
  };

  const openPicker = () => inputRef.current?.click();

  const spinner = (
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
  );

  return (
    <div
      className={`rounded-xl border-2 border-dashed text-center transition ${
        dragActive ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300 bg-white'
      } ${compact ? 'p-3' : 'p-6 sm:p-8'}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input ref={inputRef} type="file" accept="image/*" onChange={handleChange} className="hidden" />

      {compact ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-600">Want to try a different room?</p>
          <button
            type="button"
            onClick={openPicker}
            disabled={isLoading}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-indigo-600 px-4 text-sm text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {isLoading ? spinner : <Upload className="h-4 w-4" />}
            {isLoading ? 'Uploading…' : 'Replace photo'}
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="rounded-full bg-indigo-100 p-4">
            <ImageIcon className="h-10 w-10 text-indigo-600" />
          </div>
          <div>
            <p className="text-base font-medium text-gray-700 sm:text-lg">
              <span className="pointer-coarse:hidden">Drag and drop your room photo here</span>
              <span className="hidden pointer-coarse:inline">Take or choose a photo of your room</span>
            </p>
            <p className="mt-1 text-sm text-gray-500 pointer-coarse:hidden">or browse from your device</p>
          </div>
          <button
            type="button"
            onClick={openPicker}
            disabled={isLoading}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-indigo-600 px-5 text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {isLoading ? spinner : <Upload className="h-4 w-4" />}
            {isLoading ? 'Uploading…' : 'Upload image'}
          </button>
          <p className="text-xs text-gray-500">JPG, PNG, WEBP or HEIC, up to 10 MB</p>
        </div>
      )}
    </div>
  );
}
