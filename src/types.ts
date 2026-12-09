export interface PaintColor {
  id: string;
  name: string;
  hexCode: string;
  price: number;
}

export interface Surface {
  id: string;
  label: string;
  /** Natural-language object prompt for `e_gen_recolor`. */
  prompt: string;
}

export interface UploadedImage {
  publicId: string;
  width: number;
  height: number;
}
