import React from 'react';

interface ImageComparatorProps {
  originalUrl: string;
  generatedUrl: string | null;
  onDownload: () => void;
}

export const ImageComparator: React.FC<ImageComparatorProps> = ({ originalUrl, generatedUrl, onDownload }) => {
  if (!generatedUrl) return null;

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* Original */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Original</span>
        <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm group">
          <img 
            src={originalUrl} 
            alt="Original Upload" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Result */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-green-600 uppercase tracking-wider flex items-center gap-2">
          ✨ Result
        </span>
        <div className="relative aspect-square w-full rounded-xl overflow-hidden border-2 border-green-500 bg-slate-100 shadow-md group">
          <img 
            src={generatedUrl} 
            alt="AI Generated Result" 
            className="w-full h-full object-contain"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
        </div>
        <button
          onClick={onDownload}
          className="mt-2 w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white py-2.5 px-4 rounded-lg font-medium transition-all active:scale-[0.98]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Download Image
        </button>
      </div>
    </div>
  );
};