import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Building2 } from 'lucide-react';
import { useNetwork } from './NetworkContext';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
}

export function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  priority = false,
  aspectClass = '',
  objectFit = 'cover',
}: SmartImageProps) {
  const { retryEpoch } = useNetwork();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [attempts, setAttempts] = useState(0);

  const cacheBustedSrc =
    attempts > 0 ? `${src}${src.includes('?') ? '&' : '?'}retry=${attempts}` : src;

  // Reset attempt counter only when src or network retryEpoch changes
  useEffect(() => {
    setAttempts(0);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [src, retryEpoch]);

  // Immediately mark loaded if the browser already resolved the image from cache before onLoad fires
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [cacheBustedSrc]);

  const handleError = () => {
    if (attempts < 2) {
      window.setTimeout(() => {
        setAttempts((prev) => prev + 1);
      }, 900 * (attempts + 1));
    } else {
      setStatus('error');
    }
  };

  const handleManualRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStatus('loading');
    setAttempts((prev) => prev + 1);
  };

  return (
    <div className={`relative overflow-hidden bg-[#132D5C] ${aspectClass} ${containerClassName}`}>
      {/* Smooth shimmer skeleton while loading */}
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 luxury-shimmer flex items-center justify-center pointer-events-none"
        >
          <div className="flex flex-col items-center gap-2 opacity-60">
            <div className="w-8 h-[1.5px] bg-[#E5C170] arch-progress-bar" />
          </div>
        </div>
      )}

      {/* Graceful Zero-Broken-Image fallback if offline or error */}
      {status === 'error' ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1F42] via-[#132F62] to-[#081833] p-6 text-center text-[#FDFBF6]">
          <Building2 className="h-7 w-7 text-[#E5C170] mb-2.5" />
          <p className="font-display text-sm font-medium text-white max-w-[220px]">{alt}</p>
          <button
            type="button"
            onClick={handleManualRetry}
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F4DFAA] border border-[#E5C170]/45 rounded-md hover:bg-[#E5C170]/15 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reload Image
          </button>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={cacheBustedSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={handleError}
          className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} transition-opacity duration-300 ease-out ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
