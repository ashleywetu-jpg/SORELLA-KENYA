import React, { useState } from 'react';
import { Eye, Heart, ShoppingBag, Check } from 'lucide-react';
import { Product, ProductColor } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors?.[0] || { name: 'Default', hex: '#000' });
  const [isHovered, setIsHovered] = useState(false);
  const [isAddedRecently, setIsAddedRecently] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor, product.sizes?.[0] || 'One Size');
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1800);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col bg-[#EDE4D4] rounded-xl border border-[#D4C6B2] hover:border-[#5B1D2E]/50 hover:shadow-sm transition-all duration-300 overflow-hidden"
    >
      {/* Product Image Slot */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-square w-full bg-[#E5DBCA] overflow-hidden cursor-pointer"
      >
        {/* Fallback container if image fails or before load */}
        {(!imageLoaded || imageError) && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#DDD1BE] text-[#5E5252]">
            <span className="text-xs uppercase tracking-wider font-medium text-[#7A6B6B]">
              {product.name}
            </span>
          </div>
        )}

        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : product.image_url}
          alt={product.name}
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover object-center transition-all duration-500 ease-out ${
            imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'
          } group-hover:scale-105`}
        />

        {/* Top Badges / Tag & Wishlist Button */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <div>
            {product.isNewArrival ? (
              <span className="text-[11px] tracking-wider uppercase font-semibold text-[#5B1D2E] bg-[#EDE4D4]/95 backdrop-blur-sm px-2 py-0.5 rounded border border-[#D4C6B2]">
                New
              </span>
            ) : product.compareAtPrice ? (
              <span className="text-[11px] tracking-wider uppercase font-semibold text-[#8B263E] bg-[#EDE4D4]/95 backdrop-blur-sm px-2 py-0.5 rounded border border-[#D4C6B2]">
                Sale
              </span>
            ) : (
              <span />
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className="pointer-events-auto p-2 rounded-full bg-[#EDE4D4]/90 backdrop-blur-sm border border-[#D4C6B2] hover:bg-white text-[#241A1A] hover:text-[#5B1D2E] transition-colors shadow-sm cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? 'fill-[#5B1D2E] text-[#5B1D2E]' : 'stroke-[1.8]'
              }`}
            />
          </button>
        </div>

        {/* Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2 px-3 bg-[#EDE4D4]/95 hover:bg-white backdrop-blur-sm border border-[#D4C6B2] text-[#241A1A] hover:text-[#5B1D2E] text-xs font-medium tracking-wider uppercase rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            onClick={handleQuickAdd}
            disabled={isAddedRecently}
            className={`py-2 px-3 text-xs font-semibold tracking-wider uppercase rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0 ${
              isAddedRecently
                ? 'bg-[#2E6B4F] text-white'
                : 'bg-[#5B1D2E] hover:bg-[#481624] text-white'
            }`}
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Details Block */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3 bg-[#EDE4D4]">
        <div>
          {/* Subtle unboxed metadata */}
          <div className="flex items-center gap-2 text-[11px] text-[#5E5252] tracking-wider uppercase mb-1">
            <span>{product.category === 'bags' ? 'Bags' : 'Footwear'}</span>
            <span aria-hidden="true">·</span>
            <span>{product.stockStatus}</span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onQuickView(product)}
            className="text-base font-semibold text-[#241A1A] group-hover:text-[#5B1D2E] transition-colors cursor-pointer truncate"
          >
            {product.name}
          </h3>

          {/* Subtitle / Key spec */}
          <p className="text-xs text-[#5E5252] line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>
        </div>

        {/* Bottom Row: Swatches & Price in KES */}
        <div className="flex items-center justify-between pt-2 border-t border-[#D4C6B2]/70">
         {/* Color Swatches */}
          <div className="flex items-center gap-1.5" title={selectedColor.name}>
            {(product.colors || []).map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                  aria-label={`Select ${color.name} color`}
                  className={`w-3.5 h-3.5 rounded-full border transition-all cursor-pointer ${
                    isSelected
                      ? 'ring-1 ring-offset-1 ring-[#5B1D2E] border-white scale-110'
                      : 'border-[#BDB09E] hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>

          {/* Price formatted in Kenyan Shillings */}
          <div className="flex items-baseline gap-2 font-mono tabular-nums">
            {product.compareAtPrice && (
              <span className="text-xs text-[#7A6B6B] line-through">
                {formatKES(product.compareAtPrice)}
              </span>
            )}
            <span className="text-sm font-bold text-[#241A1A]">
              {formatKES(product.price)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
