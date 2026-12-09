import { Cloudinary } from '@cloudinary/url-gen';

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim() ?? '';

export const CLOUDINARY_CONFIG = {
  cloudName,
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET?.trim() || 'try-before-buy',
} as const;

/** True when the required environment variables have been provided. */
export const isCloudinaryConfigured = cloudName.length > 0 && cloudName !== 'your_cloud_name';

/** Single shared Cloudinary instance (don't re-create it on every render). */
export const cld = new Cloudinary({
  cloud: { cloudName: cloudName || 'demo' },
  url: { secure: true },
});
