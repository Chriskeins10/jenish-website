import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  title?: string;
  caption?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onSelectIndex,
  title,
  caption
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelectIndex((currentIndex - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') onSelectIndex((currentIndex + 1) % images.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery viewer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-lg transition-opacity duration-200"
    >
      {/* Top action bar */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10 px-2 sm:px-6">
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-wide text-white">{title || 'Architectural View'}</span>
          <span className="text-xs text-[#9CA3AF]">
            {currentIndex + 1} of {images.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2 text-[#9CA3AF] hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910]"
          aria-label="Close image viewer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative max-w-6xl max-h-[80vh] w-full px-4 sm:px-12 flex items-center justify-center">
        <img
          src={currentImage}
          alt={title || `View ${currentIndex + 1}`}
          className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
          referrerPolicy="no-referrer"
        />

        {/* Prev Button */}
        {images.length > 1 && (
          <button
            onClick={() => onSelectIndex((currentIndex - 1 + images.length) % images.length)}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#E5A910] hover:text-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910]"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next Button */}
        {images.length > 1 && (
          <button
            onClick={() => onSelectIndex((currentIndex + 1) % images.length)}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-[#E5A910] hover:text-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910]"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Caption or thumbnail strip below */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-col items-center justify-center text-center">
        {caption && (
          <p className="text-xs text-[#D1D5DB] max-w-xl px-4 py-1.5 bg-black/60 rounded-md backdrop-blur-sm mb-3">
            {caption}
          </p>
        )}
        
        {images.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto max-w-md py-1 px-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => onSelectIndex(idx)}
                className={`relative w-12 h-10 rounded-sm overflow-hidden shrink-0 border-2 transition-all ${
                  idx === currentIndex ? 'border-[#E5A910] scale-105' : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
