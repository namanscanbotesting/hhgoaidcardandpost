import { PFP_DIMENSIONS, BUILDER_DIMENSIONS, type CropState } from '../types';

/**
 * Calculate cover crop parameters
 * Ensures the source image fully covers the destination without stretching
 */
export function calculateCoverCrop(
  sourceWidth: number,
  sourceHeight: number,
  destWidth: number,
  destHeight: number,
  crop: CropState
) {
  // Calculate scale to cover (source fully covers destination)
  const sourceRatio = sourceWidth / sourceHeight;
  const destRatio = destWidth / destHeight;
  
  let scale: number;
  if (sourceRatio > destRatio) {
    // Source is wider - scale by height
    scale = destHeight / sourceHeight;
  } else {
    // Source is taller - scale by width
    scale = destWidth / sourceWidth;
  }
  
  // Apply user's zoom scale
  const finalScale = scale * crop.scale;
  
  // Calculate scaled dimensions
  const scaledWidth = sourceWidth * finalScale;
  const scaledHeight = sourceHeight * finalScale;
  
  // Calculate offsets (center + user offset)
  const offsetX = (destWidth - scaledWidth) / 2 + crop.offsetX * finalScale;
  const offsetY = (destHeight - scaledHeight) / 2 + crop.offsetY * finalScale;
  
  return {
    sx: Math.max(0, -offsetX / finalScale),
    sy: Math.max(0, -offsetY / finalScale),
    sWidth: Math.min(sourceWidth, destWidth / finalScale),
    sHeight: Math.min(sourceHeight, destHeight / finalScale),
    dx: Math.max(0, offsetX),
    dy: Math.max(0, offsetY),
    dWidth: scaledWidth,
    dHeight: scaledHeight,
    finalScale,
  };
}

/**
 * Draw image with cover crop on canvas
 */
export function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  destWidth: number,
  destHeight: number,
  crop: CropState
) {
  const cropParams = calculateCoverCrop(
    img.width,
    img.height,
    destWidth,
    destHeight,
    crop
  );
  
  ctx.drawImage(
    img,
    cropParams.sx,
    cropParams.sy,
    cropParams.sWidth,
    cropParams.sHeight,
    cropParams.dx,
    cropParams.dy,
    cropParams.dWidth,
    cropParams.dHeight
  );
}

/**
 * Create canvas element for rendering
 */
export function createCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }
  
  // Enable high-quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  
  return { canvas, ctx };
}

/**
 * Get output dimensions based on format
 */
export function getOutputDimensions(format: 'pfp' | 'builder') {
  return format === 'pfp' ? PFP_DIMENSIONS : BUILDER_DIMENSIONS;
}

/**
 * Convert canvas to blob for download
 */
export async function canvasToBlob(canvas: HTMLCanvasElement, quality = 1.0): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create image blob'));
        }
      },
      'image/png',
      quality
    );
  });
}

/**
 * Trigger file download
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Share to X (Twitter) with text
 */
export function shareToX(text: string): void {
  const encodedText = encodeURIComponent(text);
  const xUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
  window.open(xUrl, '_blank', 'noopener,noreferrer,width=600,height=400');
}

/**
 * Share image using Web Share API if available
 */
export async function shareImageWithWebShare(file: File, text: string): Promise<boolean> {
  if (!navigator.share) {
    return false;
  }
  
  try {
    await navigator.share({
      title: 'FrameInGoa',
      text: text,
      files: [file],
    });
    return true;
  } catch (error) {
    console.log('Web Share failed or cancelled:', error);
    return false;
  }
}
