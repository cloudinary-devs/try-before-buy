import { CloudinaryImage } from '@cloudinary/url-gen';
import { generativeRecolor } from '@cloudinary/url-gen/actions/effect';
import { limitFit } from '@cloudinary/url-gen/actions/resize';
import { cld, CLOUDINARY_CONFIG } from '../config/cloudinary';
import { UploadedImage } from '../types';

/** Longest edge of the preview. Large enough for retina tablets, small enough to keep gen AI fast. */
export const PREVIEW_MAX_SIZE = 1200;
/** Free-plan image upload limit. Raise it if your plan allows larger files. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

/** Unsigned upload straight from the browser using an upload preset. */
export async function uploadImage(file: File): Promise<UploadedImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG, WEBP, HEIC…).');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`That image is larger than ${MAX_UPLOAD_BYTES / 1024 / 1024} MB. Please choose a smaller photo.`);
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY_CONFIG.cloudName)}/image/upload`,
    { method: 'POST', body: formData },
  );
  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.public_id) {
    throw new Error(data?.error?.message ?? `Upload failed (HTTP ${response.status}).`);
  }
  return { publicId: data.public_id, width: data.width, height: data.height };
}

interface RecolorOptions {
  /** `e_gen_recolor` object prompts, e.g. ["wall", "ceiling"]. */
  prompts: string[];
  /** Target color as a CSS hex code, e.g. "#1e88e5". */
  hexCode: string;
}

/**
 * Builds the delivery URL for the room photo.
 *
 * The image is resized *before* recoloring (`c_limit`) so the generative AI step
 * works on a smaller input and returns faster. The original (un-recolored) preview
 * uses the identical resize so it lines up pixel-for-pixel in the before/after mask.
 */
export function buildRoomImage(publicId: string, recolor?: RecolorOptions): CloudinaryImage {
  const image = cld.image(publicId).resize(limitFit().width(PREVIEW_MAX_SIZE).height(PREVIEW_MAX_SIZE));

  if (recolor && recolor.prompts.length > 0) {
    image.effect(
      generativeRecolor(recolor.prompts, recolor.hexCode.replace('#', '')).detectMultiple(),
    );
  }

  return image.format('auto').quality('auto');
}
