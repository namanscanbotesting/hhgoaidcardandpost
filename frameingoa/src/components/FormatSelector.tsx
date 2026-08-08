import React from 'react';
import type { FormatType } from '../types';

interface FormatSelectorProps {
  selectedFormat: FormatType;
  onFormatChange: (format: FormatType) => void;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({
  selectedFormat,
  onFormatChange,
}) => {
  return (
    <div className="flex gap-4 mb-8">
      <button
        onClick={() => onFormatChange('pfp')}
        className={`flex-1 py-4 px-6 rounded-lg font-bold transition-all duration-200 border-2 ${
          selectedFormat === 'pfp'
            ? 'bg-hh-orange border-hh-orange text-white shadow-lg scale-105'
            : 'bg-transparent border-gray-600 text-gray-400 hover:border-gray-400'
        }`}
        aria-pressed={selectedFormat === 'pfp'}
      >
        <div className="text-center">
          <div className="text-2xl mb-1">📸</div>
          <div className="text-sm uppercase tracking-wider">PFP Frame</div>
          <div className="text-xs opacity-70 mt-1">1080 × 1080</div>
        </div>
      </button>
      
      <button
        onClick={() => onFormatChange('builder')}
        className={`flex-1 py-4 px-6 rounded-lg font-bold transition-all duration-200 border-2 ${
          selectedFormat === 'builder'
            ? 'bg-hh-teal border-hh-teal text-white shadow-lg scale-105'
            : 'bg-transparent border-gray-600 text-gray-400 hover:border-gray-400'
        }`}
        aria-pressed={selectedFormat === 'builder'}
      >
        <div className="text-center">
          <div className="text-2xl mb-1">🆔</div>
          <div className="text-sm uppercase tracking-wider">Builder ID</div>
          <div className="text-xs opacity-70 mt-1">1080 × 1350</div>
        </div>
      </button>
    </div>
  );
};
