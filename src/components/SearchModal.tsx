import React, { useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Product } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  searchQuery,
  setSearchQuery,
  onSelectProduct,
  products,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickTerms = ['Bags', 'Loafers', 'Tote', 'Derby', 'Sneaker', 'Crossbody', 'Burgundy'];

  const matchedProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-[#EDE4D4] w-full max-w-2xl rounded-xl border border-[#D4C6B2] shadow-2xl overflow-hidden text-[#241A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#D4C6B2] flex items-center gap-3 bg-[#E5DBCA]">
          <Search className="w-5 h-5 text-[#5B1D2E] stroke-[1.8]" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shoes, bags, leather goods (e.g. tote, loafer, sneaker)..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#241A1A] placeholder-[#7A6B6B] focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 text-[#7A6B6B] hover:text-[#241A1A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs uppercase tracking-wider font-semibold text-[#5B1D2E] px-2 py-1 rounded hover:bg-[#DDD1BE]"
          >
            Done
          </button>
        </div>

        {/* Quick Suggestion Tags */}
        <div className="p-4 bg-[#DECFA] border-b border-[#D4C6B2] flex items-center gap-2 flex-wrap text-xs">
          <span className="text-[#5E5252]">Popular:</span>
          {quickTerms.map((term) => (
            <button
              key={term}
              onClick={() => setSearchQuery(term)}
              className="px-2.5 py-1 rounded-md bg-white border border-[#D4C6B2] text-[#241A1A] hover:border-[#5B1D2E] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Live Search Results */}
        <div className="max-h-80 overflow-y-auto divide-y divide-[#D4C6B2]">
          {searchQuery.trim() === '' ? (
            <div className="p-8 text-center text-xs text-[#5E5252]">
              Type above to discover handcrafted leather pieces from Amimo.
            </div>
          ) : matchedProducts.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#5E5252]">
              No pieces match "{searchQuery}". Try "tote", "loafer", or "crossbody".
            </div>
          ) : (
            matchedProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onSelectProduct(p);
                  onClose();
                }}
                className="p-3 sm:p-4 hover:bg-[#E5DBCA] flex items-center gap-4 cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#241A1A] truncate">{p.name}</p>
                  <p className="text-xs text-[#5E5252] truncate">{p.subtitle}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-bold text-[#5B1D2E] tabular-nums">
                    {formatKES(p.price)}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#7A6B6B]" />
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
