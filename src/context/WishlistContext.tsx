import { createContext, useContext, useState, type ReactNode } from 'react';
import { safeLocalStorageGet, safeLocalStorageSet } from '../utils/formatters';

interface WishlistContextValue {
  savedIds: string[];
  toggleSave: (id: string) => void;
  isSaved: (id: string) => boolean;
  compareIds: string[];
  toggleCompare: (id: string) => void;
  isCompared: (id: string) => boolean;
  clearCompare: () => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>(() => safeLocalStorageGet<string[]>('aurelia_wishlist', []));
  const [compareIds, setCompareIds] = useState<string[]>(() => safeLocalStorageGet<string[]>('aurelia_compare', []));

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      safeLocalStorageSet('aurelia_wishlist', next);
      return next;
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length >= 3
        ? [...prev.slice(1), id]
        : [...prev, id];
      safeLocalStorageSet('aurelia_compare', next);
      return next;
    });
  };

  const clearCompare = () => {
    setCompareIds([]);
    safeLocalStorageSet('aurelia_compare', []);
  };

  return (
    <WishlistContext.Provider
      value={{
        savedIds,
        toggleSave,
        isSaved: (id) => savedIds.includes(id),
        compareIds,
        toggleCompare,
        isCompared: (id) => compareIds.includes(id),
        clearCompare,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
