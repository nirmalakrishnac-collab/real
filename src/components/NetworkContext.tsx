import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { WifiOff, RefreshCw, SignalLow } from 'lucide-react';
import { BRAND_ASSETS } from '../data/properties';

interface NetworkContextValue {
  isOnline: boolean;
  isSlowConnection: boolean;
  retryEpoch: number;
  triggerRetry: () => void;
}

const NetworkContext = createContext<NetworkContextValue>({
  isOnline: true,
  isSlowConnection: false,
  retryEpoch: 0,
  triggerRetry: () => {},
});

export function useNetwork() {
  return useContext(NetworkContext);
}

interface NavigatorConnection {
  effectiveType?: string;
  addEventListener?: (event: string, cb: () => void) => void;
  removeEventListener?: (event: string, cb: () => void) => void;
}

export function NetworkProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isSlowConnection, setIsSlowConnection] = useState<boolean>(false);
  const [retryEpoch, setRetryEpoch] = useState<number>(0);
  const [isReconnecting, setIsReconnecting] = useState<boolean>(false);
  const [showInitialPreloader, setShowInitialPreloader] = useState<boolean>(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowInitialPreloader(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  const checkConnectionQuality = useCallback(() => {
    const nav = navigator as Navigator & { connection?: NavigatorConnection };
    const effectiveType = nav.connection?.effectiveType;
    if (effectiveType === 'slow-2g' || effectiveType === '2g') {
      setIsSlowConnection(true);
    } else {
      setIsSlowConnection(false);
    }
  }, []);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setIsReconnecting(false);
      setRetryEpoch((prev) => prev + 1);
      checkConnectionQuality();
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    checkConnectionQuality();

    const nav = navigator as Navigator & { connection?: NavigatorConnection };
    nav.connection?.addEventListener?.('change', checkConnectionQuality);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      nav.connection?.removeEventListener?.('change', checkConnectionQuality);
    };
  }, [checkConnectionQuality]);

  const triggerRetry = useCallback(() => {
    setIsReconnecting(true);
    window.setTimeout(() => {
      setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);
      setRetryEpoch((prev) => prev + 1);
      setIsReconnecting(false);
      checkConnectionQuality();
    }, 650);
  }, [checkConnectionQuality]);

  return (
    <NetworkContext.Provider value={{ isOnline, isSlowConnection, retryEpoch, triggerRetry }}>
      {/* Luxury Royal Sapphire & Champagne Brand Curtain */}
      <div
        aria-hidden={!showInitialPreloader}
        className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#07142B] transition-opacity duration-300 ease-out ${
          showInitialPreloader ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-6 text-center">
          <div className="bg-white rounded-xl h-[92px] w-[150px] overflow-hidden flex items-center justify-center border border-[#DFB96E]/45 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <img
              src={BRAND_ASSETS.logo}
              alt="SGD Prime Properties"
              className="h-[128px] w-[128px] max-w-none object-contain object-center"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-48 h-[2px] bg-white/15 overflow-hidden rounded-full">
            <div className="h-full w-1/2 bg-[#DFB96E] arch-progress-bar" />
          </div>
        </div>
      </div>

      {/* Real-time Offline / Network Recovery Luxury Overlay */}
      {!isOnline && (
        <div
          role="alert"
          aria-live="assertive"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#061126]/95 backdrop-blur-md px-6"
        >
          <div className="max-w-md w-full bg-[#0A1B3B] text-white border border-[#DFB96E]/40 rounded-xl p-8 text-center shadow-2xl">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#C89B3C]/20 border border-[#DFB96E]/50 text-[#F1D99F]">
              <WifiOff className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white">
              Connection Interrupted
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
              Your internet connection paused. SGD Prime Properties is standing by to restore layout maps, official brochures, and pricing automatically.
            </p>
            <div className="mt-6 w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
              <div className="h-full w-1/2 bg-[#DFB96E] arch-progress-bar" />
            </div>
            <button
              type="button"
              onClick={triggerRetry}
              disabled={isReconnecting}
              className="gold-sheen-btn mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 text-[#061126] text-sm font-bold rounded-md transition-all whitespace-nowrap disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${isReconnecting ? 'animate-spin' : ''}`} />
              {isReconnecting ? 'Restoring Connection...' : 'Retry Connection'}
            </button>
          </div>
        </div>
      )}

      {/* Subtle Slow-Network Optimization Notice */}
      {isOnline && isSlowConnection && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-[70] flex items-center gap-3 bg-[#0A1B3B] text-white border border-[#DFB96E]/40 px-4 py-2.5 rounded-md shadow-xl text-xs"
        >
          <SignalLow className="h-4 w-4 text-[#DFB96E] shrink-0" />
          <span>Slow connection detected — optimizing visual loading</span>
          <button
            type="button"
            onClick={triggerRetry}
            className="text-[#F1D99F] underline underline-offset-2 font-medium whitespace-nowrap cursor-pointer"
          >
            Refresh
          </button>
        </div>
      )}

      {children}
    </NetworkContext.Provider>
  );
}
