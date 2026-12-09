/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Your Cloudinary product environment cloud name. */
  readonly VITE_CLOUDINARY_CLOUD_NAME: string;
  /** Name of an *unsigned* upload preset. Defaults to "try-before-buy". */
  readonly VITE_CLOUDINARY_UPLOAD_PRESET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
