import { Surface } from '../types';

/**
 * Surfaces the visitor can repaint. Each `prompt` is passed to Cloudinary's
 * generative recolor (`e_gen_recolor`) as a natural-language object description.
 * Selecting several surfaces sends them in one transformation:
 * `e_gen_recolor:prompt_(wall;ceiling);to-color_1e88e5;multiple_true`
 */
export const surfaces: Surface[] = [
  { id: 'walls', label: 'Walls', prompt: 'wall' },
  { id: 'ceiling', label: 'Ceiling', prompt: 'ceiling' },
  { id: 'doors', label: 'Doors', prompt: 'door' },
  { id: 'cabinets', label: 'Cabinets', prompt: 'cabinet' },
];

export const DEFAULT_SURFACE_IDS = ['walls'];
