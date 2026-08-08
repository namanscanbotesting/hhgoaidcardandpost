export type FormatType = 'pfp' | 'builder';

export interface ImageState {
  file: File | null;
  src: string | null;
  width: number;
  height: number;
}

export interface CropState {
  scale: number;
  offsetX: number;
  offsetY: number;
}

export interface BuilderInfo {
  name: string;
  stack: string;
  generatedTitle: string;
}

export interface AppState {
  format: FormatType;
  image: ImageState;
  crop: CropState;
  builderInfo: BuilderInfo;
  isGenerating: boolean;
  resultUrl: string | null;
  error: string | null;
}

export const DEFAULT_CROP: CropState = {
  scale: 1,
  offsetX: 0,
  offsetY: 0,
};

export const DEFAULT_BUILDER_INFO: BuilderInfo = {
  name: '',
  stack: '',
  generatedTitle: '',
};

export const PFP_DIMENSIONS = { width: 1080, height: 1080 };
export const BUILDER_DIMENSIONS = { width: 1080, height: 1350 };
