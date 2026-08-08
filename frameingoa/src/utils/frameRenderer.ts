import { createCanvas, drawCoverImage } from './canvasUtils';
import type { CropState, BuilderInfo } from '../types';

/**
 * Draw HH Goa frame overlay for PFP (1080x1080)
 */
function drawPfpFrame(ctx: CanvasRenderingContext2D) {
  const width = 1080;
  const height = 1080;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Draw gradient background border/frame
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#FF6B35');  // Orange
  gradient.addColorStop(0.5, '#00B4A6'); // Teal
  gradient.addColorStop(1, '#1A4D8F');   // Blue
  
  // Outer frame border
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 60;
  ctx.strokeRect(30, 30, width - 60, height - 60);
  
  // Inner decorative lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(50, 50, width - 100, height - 100);
  
  // Corner accents
  const cornerSize = 80;
  ctx.fillStyle = '#FFD166'; // Yellow
  
  // Top-left corner
  ctx.beginPath();
  ctx.moveTo(30, 30);
  ctx.lineTo(30 + cornerSize, 30);
  ctx.lineTo(30, 30 + cornerSize);
  ctx.closePath();
  ctx.fill();
  
  // Bottom-right corner
  ctx.beginPath();
  ctx.moveTo(width - 30, height - 30);
  ctx.lineTo(width - 30 - cornerSize, height - 30);
  ctx.lineTo(width - 30, height - 30 - cornerSize);
  ctx.closePath();
  ctx.fill();
  
  // Top branding bar
  ctx.fillStyle = 'rgba(13, 17, 23, 0.9)';
  ctx.fillRect(0, 0, width, 100);
  
  // HH GOA 2026 text
  ctx.fillStyle = '#FF6B35';
  ctx.font = 'bold 48px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HACKER HOUSE', width / 2, 45);
  
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 36px system-ui, sans-serif';
  ctx.fillText('GOA 2026', width / 2, 85);
  
  // Bottom info bar
  ctx.fillStyle = 'rgba(13, 17, 23, 0.9)';
  ctx.fillRect(0, height - 80, width, 80);
  
  // Event details
  ctx.fillStyle = '#00B4A6';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GOA, INDIA · 28–31 OCT 2026', width / 2, height - 45);
  
  // Hashtag
  ctx.fillStyle = '#FFD166';
  ctx.font = 'bold 32px monospace';
  ctx.fillText('#FrameInGoa', width / 2, height - 20);
  
  // Decorative scanlines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  for (let y = 100; y < height - 80; y += 20) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

/**
 * Draw HH Goa frame overlay for Builder ID (1080x1350)
 */
function drawBuilderFrame(
  ctx: CanvasRenderingContext2D,
  builderInfo: BuilderInfo
) {
  const width = 1080;
  const height = 1350;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Background gradient
  const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
  bgGradient.addColorStop(0, '#0D1117');
  bgGradient.addColorStop(1, '#161B22');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);
  
  // Side accent bars
  ctx.fillStyle = '#FF6B35';
  ctx.fillRect(0, 0, 20, height);
  ctx.fillRect(width - 20, 0, 20, height);
  
  // Top section with photo area marker
  const photoTop = 80;
  const photoHeight = 720;
  
  // Photo frame
  ctx.strokeStyle = '#00B4A6';
  ctx.lineWidth = 8;
  ctx.strokeRect(60, photoTop, width - 120, photoHeight);
  
  // Top branding
  ctx.fillStyle = 'rgba(13, 17, 23, 0.95)';
  ctx.fillRect(0, 0, width, 140);
  
  // HH GOA text
  ctx.fillStyle = '#FF6B35';
  ctx.font = 'bold 56px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HACKER HOUSE', width / 2, 55);
  
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 42px system-ui, sans-serif';
  ctx.fillText('GOA 2026', width / 2, 105);
  
  // Builder info section (below photo)
  const infoStart = photoTop + photoHeight + 60;
  
  // Name
  if (builderInfo.name) {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 64px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(builderInfo.name.toUpperCase(), width / 2, infoStart);
  }
  
  // Generated title
  if (builderInfo.generatedTitle) {
    ctx.fillStyle = '#FFD166';
    ctx.font = 'italic bold 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(builderInfo.generatedTitle, width / 2, infoStart + 70);
  }
  
  // Stack/Role
  if (builderInfo.stack) {
    ctx.fillStyle = '#00B4A6';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`[${builderInfo.stack.toUpperCase()}]`, width / 2, infoStart + 130);
  }
  
  // Bottom section
  const bottomStart = height - 180;
  
  // Decorative line
  ctx.strokeStyle = '#FF6B35';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(100, bottomStart);
  ctx.lineTo(width - 100, bottomStart);
  ctx.stroke();
  
  // Event info
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '32px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GOA, INDIA · 28–31 OCT 2026', width / 2, bottomStart + 50);
  
  // Hashtag
  ctx.fillStyle = '#FF6B35';
  ctx.font = 'bold 40px monospace';
  ctx.fillText('#FrameInGoa', width / 2, bottomStart + 110);
  
  // Builder ID label
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.font = '24px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BUILDER ID', 80, 60);
  
  // Decorative elements
  ctx.fillStyle = 'rgba(0, 180, 166, 0.1)';
  ctx.beginPath();
  ctx.arc(width - 80, height - 80, 100, 0, Math.PI * 2);
  ctx.fill();
  
  // Grid pattern in background
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 140);
    ctx.lineTo(x, height - 180);
    ctx.stroke();
  }
  for (let y = 140; y < height - 180; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

/**
 * Generate PFP frame image
 */
export async function generatePfpImage(
  img: HTMLImageElement,
  crop: CropState
): Promise<Blob> {
  const { canvas, ctx } = createCanvas(1080, 1080);
  
  // Draw user's photo with crop
  drawCoverImage(ctx, img, 1080, 1080, crop);
  
  // Draw frame overlay
  drawPfpFrame(ctx);
  
  // Convert to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to generate image'));
      },
      'image/png'
    );
  });
}

/**
 * Generate Builder ID image
 */
export async function generateBuilderImage(
  img: HTMLImageElement,
  crop: CropState,
  builderInfo: BuilderInfo
): Promise<Blob> {
  const { canvas, ctx } = createCanvas(1080, 1350);
  
  // Fill background
  ctx.fillStyle = '#0D1117';
  ctx.fillRect(0, 0, 1080, 1350);
  
  // Draw user's photo with crop (positioned in top section)
  const photoX = 60;
  const photoY = 80;
  const photoWidth = 960;
  const photoHeight = 720;
  
  // Create temporary canvas for cropped photo
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = photoWidth;
  tempCanvas.height = photoHeight;
  const tempCtx = tempCanvas.getContext('2d');
  
  if (tempCtx) {
    tempCtx.imageSmoothingEnabled = true;
    tempCtx.imageSmoothingQuality = 'high';
    drawCoverImage(tempCtx, img, photoWidth, photoHeight, crop);
    
    // Draw cropped photo onto main canvas
    ctx.drawImage(tempCanvas, photoX, photoY);
  }
  
  // Draw frame overlay with builder info
  drawBuilderFrame(ctx, builderInfo);
  
  // Convert to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to generate image'));
      },
      'image/png'
    );
  });
}
