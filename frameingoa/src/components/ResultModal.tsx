import React from 'react';

interface ResultModalProps {
  resultUrl: string;
  format: 'pfp' | 'builder';
  onDownload: () => void;
  onShare: () => void;
  onCreateAnother: () => void;
  onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  resultUrl,
  format,
  onDownload,
  onShare,
  onCreateAnother,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-2xl font-bold text-white">
            {format === 'pfp' ? '🎉 PFP Ready!' : '🆔 Builder ID Ready!'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Preview */}
        <div className="p-6">
          <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-6">
            <img
              src={resultUrl}
              alt="Generated frame preview"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={onDownload}
              className="w-full py-4 px-6 bg-hh-orange hover:bg-orange-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PNG
            </button>

            <button
              onClick={onShare}
              className="w-full py-4 px-6 bg-[#1DA1F2] hover:bg-blue-600 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share to X
            </button>

            <button
              onClick={onCreateAnother}
              className="w-full py-4 px-6 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-lg transition-colors"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
