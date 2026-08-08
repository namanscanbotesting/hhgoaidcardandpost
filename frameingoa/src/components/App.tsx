import React, { useState, useCallback, useRef } from 'react';
import { Header } from './Header';
import { FormatSelector } from './FormatSelector';
import { UploadArea } from './UploadArea';
import { ImageEditor } from './ImageEditor';
import { BuilderForm } from './BuilderForm';
import { ResultModal } from './ResultModal';
import type { FormatType, ImageState, CropState, BuilderInfo } from '../types';
import { DEFAULT_CROP, DEFAULT_BUILDER_INFO } from '../types';
import { processUploadedImage, generateBuilderTitle } from '../utils/imageUtils';
import { generatePfpImage, generateBuilderImage } from '../utils/frameRenderer';
import { downloadBlob, shareToX } from '../utils/canvasUtils';

export const App: React.FC = () => {
  // State
  const [format, setFormat] = useState<FormatType>('pfp');
  const [image, setImage] = useState<ImageState>({
    file: null,
    src: null,
    width: 0,
    height: 0,
  });
  const [crop, setCrop] = useState<CropState>(DEFAULT_CROP);
  const [builderInfo, setBuilderInfo] = useState<BuilderInfo>(DEFAULT_BUILDER_INFO);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [generatedBlob, setGeneratedBlob] = useState<Blob | null>(null);

  const imageElementRef = useRef<HTMLImageElement | null>(null);

  // Handle image upload
  const handleImageUpload = useCallback(async (file: File) => {
    setError(null);
    setIsGenerating(true);

    try {
      const { src, width, height } = await processUploadedImage(file);
      
      setImage({
        file,
        src,
        width,
        height,
      });
      
      // Reset crop when new image is uploaded
      setCrop(DEFAULT_CROP);
      
      // Auto-generate builder title if stack is provided
      if (builderInfo.stack) {
        setBuilderInfo(prev => ({
          ...prev,
          generatedTitle: generateBuilderTitle(prev.stack),
        }));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsGenerating(false);
    }
  }, [builderInfo.stack]);

  // Handle format change
  const handleFormatChange = useCallback((newFormat: FormatType) => {
    setFormat(newFormat);
    setCrop(DEFAULT_CROP);
    setResultUrl(null);
    setGeneratedBlob(null);
  }, []);

  // Handle builder info change
  const handleBuilderInfoChange = useCallback((info: BuilderInfo) => {
    setBuilderInfo(info);
    
    // Auto-generate title when stack changes
    if (info.stack && info.stack !== builderInfo.stack) {
      info.generatedTitle = generateBuilderTitle(info.stack);
      setBuilderInfo(info);
    }
  }, [builderInfo.stack]);

  // Generate final image
  const handleGenerate = useCallback(async () => {
    if (!image.src || !image.file) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Create image element for canvas rendering
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = image.src!;
      });

      imageElementRef.current = img;

      let blob: Blob;
      
      if (format === 'pfp') {
        blob = await generatePfpImage(img, crop);
      } else {
        blob = await generateBuilderImage(img, crop, builderInfo);
      }

      const url = URL.createObjectURL(blob);
      setResultUrl(url);
      setGeneratedBlob(blob);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate image');
    } finally {
      setIsGenerating(false);
    }
  }, [image, crop, format, builderInfo]);

  // Handle download
  const handleDownload = useCallback(() => {
    if (!generatedBlob) return;

    const filename = format === 'pfp' 
      ? 'frameinGoa-pfp.png'
      : `frameinGoa-builder-${builderInfo.name || 'identity'}.png`;

    downloadBlob(generatedBlob, filename);
  }, [generatedBlob, format, builderInfo.name]);

  // Handle share to X
  const handleShare = useCallback(() => {
    const captions = {
      pfp: "Just framed my profile for HH Goa 2026! 🌴🔥 Less noise. More signal. #FrameInGoa",
      builder: "Just created my Builder ID for HH Goa 2026! 🛠️ Ready to ship. #FrameInGoa",
    };

    shareToX(captions[format]);
  }, [format]);

  // Reset and create another
  const handleCreateAnother = useCallback(() => {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }
    setResultUrl(null);
    setGeneratedBlob(null);
    setImage({
      file: null,
      src: null,
      width: 0,
      height: 0,
    });
    setCrop(DEFAULT_CROP);
    setBuilderInfo(DEFAULT_BUILDER_INFO);
    setError(null);
  }, [resultUrl]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (resultUrl) {
        URL.revokeObjectURL(resultUrl);
      }
      if (image.src) {
        URL.revokeObjectURL(image.src);
      }
    };
  }, [resultUrl, image.src]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-hh-dark to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Header />

        {/* Format Selector */}
        <FormatSelector selectedFormat={format} onFormatChange={handleFormatChange} />

        {/* Main Content */}
        <main className="space-y-6">
          {!image.src ? (
            // Upload State
            <UploadArea onImageUpload={handleImageUpload} isLoading={isGenerating} />
          ) : (
            // Editor State
            <div className="animate-fade-in">
              {/* Image Editor */}
              <ImageEditor
                imageSrc={image.src}
                imageWidth={image.width}
                imageHeight={image.height}
                crop={crop}
                onCropChange={setCrop}
                format={format}
              />

              {/* Controls */}
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setCrop(DEFAULT_CROP)}
                  className="flex-1 py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
                >
                  Reset Crop
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex-1 py-3 px-4 bg-hh-teal hover:bg-teal-600 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold rounded-lg transition-colors"
                >
                  {isGenerating ? 'Generating...' : 'Generate'}
                </button>
              </div>

              {/* Builder Form (only for Builder ID format) */}
              {format === 'builder' && (
                <div className="mt-6 animate-slide-up">
                  <BuilderForm
                    builderInfo={builderInfo}
                    onInfoChange={handleBuilderInfoChange}
                  />
                </div>
              )}

              {/* Back button */}
              <button
                onClick={() => {
                  if (image.src) URL.revokeObjectURL(image.src);
                  setImage({ file: null, src: null, width: 0, height: 0 });
                }}
                className="mt-4 text-gray-400 hover:text-white text-sm transition-colors"
              >
                ← Choose different photo
              </button>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-900/30 border border-red-800 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>Built for Hacker House Goa 2026</p>
          <p className="mt-1">Photos stay on your device · No signup required</p>
        </footer>
      </div>

      {/* Result Modal */}
      {resultUrl && (
        <ResultModal
          resultUrl={resultUrl}
          format={format}
          onDownload={handleDownload}
          onShare={handleShare}
          onCreateAnother={handleCreateAnother}
          onClose={() => setResultUrl(null)}
        />
      )}
    </div>
  );
};
