import React, { useEffect } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const shippingFee = 0; // Free / no shipping fee
  const total = subtotal; // Total equals item subtotal exactly

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-in fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#EDE4D4] border-l border-[#D4C6B2] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-[#D4C6B2] flex items-center justify-between bg-[#E5DBCA]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#5B1D2E]" />
              <h2 className="text-lg font-serif font-semibold text-[#241A1A]">
                Shopping Bag
              </h2>
              <span className="text-xs font-mono text-[#5E5252] tabular-nums">
                ({items.reduce((sum, item) => sum + item.quantity, 0)})
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close bag"
              className="p-1.5 rounded-lg text-[#5E5252] hover:text-[#241A1A] hover:bg-[#DDD1BE] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-[#D4C6B2]">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <ShoppingBag className="w-10 h-10 text-[#B8A793] mx-auto stroke-[1.5]" />
                <p className="text-base font-serif text-[#241A1A]">Your bag is empty</p>
                <p className="text-xs text-[#5E5252] max-w-xs mx-auto">
                  Explore curated Italian leather bags and modern footwear from Amimo.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-[#5B1D2E] text-white text-xs font-semibold tracking-wider uppercase rounded-lg hover:bg-[#481624] transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item, index) => (
                <div key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize}`} className="py-4 flex gap-4">
                  {/* Thumbnail */}
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-sm font-semibold text-[#241A1A] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(index)}
                          aria-label="Remove item"
                          className="text-[#7A6B6B] hover:text-[#5B1D2E] p-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#5E5252] mt-0.5">
                        <span className="flex items-center gap-1">
                          <span
                            className="w-2 h-2 rounded-full border border-black/10 inline-block"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          {item.selectedColor.name}
                        </span>
                        <span>·</span>
                        <span>{item.selectedSize}</span>
                      </div>
                    </div>

                    {/* Stepper & Price in KSh */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-[#D4C6B2] rounded-md bg-white">
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs font-medium hover:bg-[#E5DBCA] text-[#241A1A]"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs font-mono tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs font-medium hover:bg-[#E5DBCA] text-[#241A1A]"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-bold font-mono text-[#241A1A] tabular-nums">
                        {formatKES(item.product.price * item.quantity)}
                      </span>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary in KES */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#D4C6B2] bg-[#E5DBCA] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5E5252]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums font-semibold text-[#241A1A]">{formatKES(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#241A1A] pt-2 border-t border-[#D4C6B2]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums text-base text-[#5B1D2E] font-bold">
                    {formatKES(total)}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={onCheckout}
                className="w-full py-3.5 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold tracking-wider uppercase rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#5E5252]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#5B1D2E]" />
                <span>M-Pesa, Card & Encrypted SSL Checkout</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};