import React, { useRef, useCallback, useEffect } from 'react';
import type { CropState } from '../types';

interface ImageEditorProps {
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  crop: CropState;
  onCropChange: (crop: CropState) => void;
  format: 'pfp' | 'builder';
}

export const ImageEditor: React.FC<ImageEditorProps> = ({
  imageSrc,
  imageWidth,
  imageHeight,
  crop,
  onCropChange,
  format,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = React.useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const [lastPosition, setLastPosition] = React.useState({ x: 0, y: 0 });
  const [lastTouchDistance, setLastTouchDistance] = React.useState<number | null>(null);

  // Calculate aspect ratio based on format
  const targetRatio = format === 'pfp' ? 1 : 1080 / 1350;

  // Update container size on mount and resize
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Calculate displayed image dimensions (cover fit)
  const displayedDimensions = React.useMemo(() => {
    if (!containerSize.width || !containerSize.height) return { width: 0, height: 0 };

    const sourceRatio = imageWidth / imageHeight;
    let displayWidth: number;
    let displayHeight: number;

    if (sourceRatio > targetRatio) {
      // Source is wider - fit by height
      displayHeight = containerSize.height;
      displayWidth = displayHeight * sourceRatio;
    } else {
      // Source is taller - fit by width
      displayWidth = containerSize.width;
      displayHeight = displayWidth / sourceRatio;
    }

    // Apply zoom
    const scaledWidth = displayWidth * crop.scale;
    const scaledHeight = displayHeight * crop.scale;

    return { width: scaledWidth, height: scaledHeight };
  }, [containerSize, imageWidth, imageHeight, targetRatio, crop.scale]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    setLastPosition({ x: e.clientX, y: e.clientY });
    (e.target as Element).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastPosition.x;
    const deltaY = e.clientY - lastPosition.y;

    setLastPosition({ x: e.clientX, y: e.clientY });

    onCropChange({
      ...crop,
      offsetX: crop.offsetX + deltaX,
      offsetY: crop.offsetY + deltaY,
    });
  }, [isDragging, lastPosition, crop, onCropChange]);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as Element).releasePointerCapture(e.pointerId);
  }, []);

  // Touch gestures for pinch-to-zoom
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setLastTouchDistance(distance);
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 2 && lastTouchDistance !== null) {
      e.preventDefault();
      
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );

      const delta = distance - lastTouchDistance;
      const scaleDelta = delta / 100;

      const newScale = Math.max(0.5, Math.min(5, crop.scale + scaleDelta));
      
      onCropChange({
        ...crop,
        scale: newScale,
      });

      setLastTouchDistance(distance);
    }
  }, [lastTouchDistance, crop, onCropChange]);

  const handleTouchEnd = useCallback(() => {
    setLastTouchDistance(null);
  }, []);

  // Wheel zoom for desktop
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    
    const scaleDelta = -e.deltaY / 500;
    const newScale = Math.max(0.5, Math.min(5, crop.scale + scaleDelta));

    onCropChange({
      ...crop,
      scale: newScale,
    });
  }, [crop, onCropChange]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-lg touch-manipulation"
      style={{ 
        aspectRatio: targetRatio,
        maxHeight: '60vh',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      <img
        src={imageSrc}
        alt="Upload preview"
        className="absolute select-none pointer-events-none"
        style={{
          width: displayedDimensions.width,
          height: displayedDimensions.height,
          left: containerSize.width / 2 - displayedDimensions.width / 2 + crop.offsetX,
          top: containerSize.height / 2 - displayedDimensions.height / 2 + crop.offsetY,
          transform: 'translate(0, 0)',
        }}
        draggable={false}
      />

      {/* Overlay guide */}
      <div className="absolute inset-0 border-2 border-white/30 pointer-events-none">
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="border border-white/10" />
          ))}
        </div>
      </div>

      {/* Instructions overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2 text-sm text-white/80 pointer-events-none">
        <span className="hidden md:inline">Drag to reposition • Scroll to zoom</span>
        <span className="md:hidden">Drag to reposition • Pinch to zoom</span>
      </div>
    </div>
  );
};
