import React, { useCallback } from 'react';
import { isValidImageFile } from '../utils/imageUtils';

interface UploadAreaProps {
  onImageUpload: (file: File) => void;
  isLoading: boolean;
}

export const UploadArea: React.FC<UploadAreaProps> = ({ onImageUpload, isLoading }) => {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    
    if (!isValidImageFile(file)) {
      alert('Please upload a valid image file (JPG, PNG, or HEIC)');
      return;
    }
    
    onImageUpload(file);
  }, [onImageUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  }, [handleFiles]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-300 cursor-pointer ${
        isDragging
          ? 'border-hh-teal bg-hh-teal/10 scale-102'
          : 'border-gray-600 hover:border-gray-400 bg-gray-900/50'
      }`}
    >
      <input
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={isLoading}
        aria-label="Upload image"
      />
      
      <div className="text-center pointer-events-none">
        <div className="text-5xl mb-4">📁</div>
        <h3 className="text-xl font-bold text-white mb-2">
          {isLoading ? 'Processing...' : 'Drop your photo here'}
        </h3>
        <p className="text-gray-400 mb-4">or click to browse</p>
        <div className="flex justify-center gap-2 text-sm text-gray-500">
          <span className="px-2 py-1 bg-gray-800 rounded">JPG</span>
          <span className="px-2 py-1 bg-gray-800 rounded">PNG</span>
          <span className="px-2 py-1 bg-gray-800 rounded">HEIC</span>
        </div>
      </div>
      
      {isDragging && (
        <div className="absolute inset-0 flex items-center justify-center bg-hh-teal/20 rounded-xl">
          <div className="text-2xl font-bold text-hh-teal">Release to upload</div>
        </div>
      )}
    </div>
  );
};
