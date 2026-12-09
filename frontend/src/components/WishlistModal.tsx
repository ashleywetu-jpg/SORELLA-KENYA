import React from 'react';
import { X, Heart, Trash2 } from 'lucide-react';
import { Product } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  products: Product[];
  onRemoveFromWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistIds,
  products,
  onRemoveFromWishlist,
  onQuickView,
}) => {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-[#EDE4D4] w-full max-w-lg rounded-xl border border-[#D4C6B2] shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-[#241A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#D4C6B2] flex items-center justify-between bg-[#E5DBCA]">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#5B1D2E] fill-[#5B1D2E]" />
            <h3 className="text-base font-serif font-semibold text-[#241A1A]">
              Saved Wishlist ({wishlistedProducts.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-[#5E5252] hover:text-[#241A1A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-6 overflow-y-auto divide-y divide-[#D4C6B2] flex-1">
          {wishlistedProducts.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#5E5252] space-y-2">
              <Heart className="w-8 h-8 text-[#B8A793] mx-auto stroke-[1.5]" />
              <p className="text-sm font-medium text-[#241A1A]">No saved pieces yet</p>
              <p>Click the heart icon on any shoe or bag to save for later.</p>
            </div>
          ) : (
            wishlistedProducts.map((p) => (
              <div key={p.id} className="py-3 flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-[#241A1A] truncate">{p.name}</h4>
                  <p className="text-[11px] text-[#5E5252] truncate">{p.subtitle}</p>
                  <p className="text-xs font-mono font-bold text-[#5B1D2E] mt-0.5 tabular-nums">
                    {formatKES(p.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onQuickView(p);
                      onClose();
                    }}
                    className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider bg-[#5B1D2E] text-white rounded-md hover:bg-[#481624] cursor-pointer"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onRemoveFromWishlist(p.id)}
                    aria-label="Remove item"
                    className="p-1.5 text-[#7A6B6B] hover:text-[#5B1D2E] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
