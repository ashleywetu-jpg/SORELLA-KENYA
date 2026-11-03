import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, Check, Heart, Ruler } from 'lucide-react';
import { Product, ProductColor } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

const getImageUrl = (url?: string | null) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return null;
  // Cloudinary / full external URLs return as-is
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `http://127.0.0.1:8000${url.startsWith('/') ? '' : '/'}${url}`;
};

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: ProductColor, size: string, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenSizeGuide: (category: 'shoes' | 'bags') => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  onOpenSizeGuide,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'shipping'>('details');

 useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0] || { name: 'Default', hex: '#000' });
      
      // 👉 Give shoes/bags default sizes if product.sizes is missing from Django
      const fallbackSizes = product.category === 'bags' 
        ? ['Standard', 'Large'] 
        : ['EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42'];
      
      const availableSizes = product.sizes && product.sizes.length > 0 ? product.sizes : fallbackSizes;
      setSelectedSize(availableSizes[0]);

      setSelectedImage(getImageUrl((product as any).image_url || product.image));
      setQuantity(1);
      setAddedNotice(false);
    }
  }, [product])

  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product || !selectedColor) return null;

  const handleAdd = () => {
    // Pass the selectedSize along with product, color, and quantity
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
    }, 2000);
  };

 const mainImageUrl = getImageUrl((product as any).image_url || product.image);
 const secondaryImageUrl = getImageUrl((product as any).secondaryImage || (product as any).secondary_image);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#EDE4D4] w-full max-w-4xl max-h-[92vh] rounded-xl border border-[#D4C6B2] shadow-2xl overflow-hidden flex flex-col md:flex-row relative text-[#241A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#EDE4D4]/90 hover:bg-white border border-[#D4C6B2] text-[#241A1A] hover:text-[#5B1D2E] transition-colors cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Visual Gallery */}
        <div className="md:w-1/2 p-6 bg-[#E5DBCA] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#D4C6B2]">
          <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-[#D4C6B2] bg-white flex items-center justify-center">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <span className="text-xs text-[#7A6B6B]">No image available</span>
            )}
          </div>

          {/* Alternate Angle Thumbnails */}
          <div className="flex items-center gap-3 mt-4">
            {mainImageUrl && (
              <button
                onClick={() => setSelectedImage(mainImageUrl)}
                className={`w-16 h-16 rounded-md overflow-hidden border cursor-pointer transition-all ${
                  selectedImage === mainImageUrl
                    ? 'border-[#5B1D2E] ring-1 ring-[#5B1D2E]'
                    : 'border-[#D4C6B2] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={mainImageUrl} alt="Angle 1" className="w-full h-full object-cover" />
              </button>
            )}

            {secondaryImageUrl && (
              <button
                onClick={() => setSelectedImage(secondaryImageUrl)}
                className={`w-16 h-16 rounded-md overflow-hidden border cursor-pointer transition-all ${
                  selectedImage === secondaryImageUrl
                    ? 'border-[#5B1D2E] ring-1 ring-[#5B1D2E]'
                    : 'border-[#D4C6B2] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={secondaryImageUrl} alt="Angle 2" className="w-full h-full object-cover" />
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Purchase Module */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] bg-[#EDE4D4]">
          <div className="space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#5B1D2E]">
                  {product.category === 'bags' ? 'Handcrafted Bag' : 'Modern Footwear'}
                </span>
                <span className="text-xs text-[#5E5252]">
                  {product.stockStatus}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif text-[#241A1A] mt-1 font-semibold">
                {product.name}
              </h2>

              {/* Price & Rating in KES */}
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-baseline gap-3 font-mono tabular-nums">
                  <span className="text-2xl font-bold text-[#241A1A]">
                    {formatKES(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#7A6B6B] line-through">
                      {formatKES(product.compareAtPrice)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#5E5252]">
                  <div className="flex text-[#5B1D2E]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#5B1D2E]" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#241A1A]">{product.rating}</span>
                  <span>({product.reviewCount})</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#5E5252] mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Color Selection */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#241A1A]">
                  Color: <span className="text-[#5E5252]">{selectedColor.name}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {(product.colors || []).map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#5B1D2E] bg-[#E5DBCA] font-semibold text-[#241A1A]'
                          : 'border-[#D4C6B2] text-[#5E5252] hover:border-[#5B1D2E]/40'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#241A1A]">Size & Proportion</span>
                <button
                  type="button"
                  onClick={() => onOpenSizeGuide(product.category)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#5B1D2E] hover:text-[#481624] font-medium underline underline-offset-4 cursor-pointer transition-colors"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Open Size Guide</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(product.sizes || []).map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-2 rounded-lg border text-xs cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#5B1D2E] text-white border-[#5B1D2E] font-medium'
                          : 'border-[#D4C6B2] text-[#241A1A] hover:border-[#5B1D2E]/60 bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* Stepper */}
                <div className="flex items-center border border-[#D4C6B2] rounded-lg bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-xs font-semibold hover:bg-[#E5DBCA] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-mono font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-xs font-semibold hover:bg-[#E5DBCA] transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag Button in KES */}
                <button
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-6 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-[0.98] ${
                    addedNotice
                      ? 'bg-[#2E6B4F] text-white'
                      : 'bg-[#5B1D2E] hover:bg-[#481624] text-white'
                  }`}
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added To Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add To Bag · {formatKES(product.price * quantity)}</span>
                    </>
                  )}
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Wishlist toggle"
                  className="p-3 rounded-lg border border-[#D4C6B2] hover:border-[#5B1D2E] text-[#241A1A] hover:text-[#5B1D2E] bg-white transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? 'fill-[#5B1D2E] text-[#5B1D2E]' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Informational Tabs */}
              <div className="pt-4 border-t border-[#D4C6B2]">
                <div className="flex gap-4 border-b border-[#D4C6B2]/60 pb-2 text-xs">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`pb-1 transition-colors cursor-pointer ${
                      activeTab === 'details'
                        ? 'text-[#5B1D2E] font-semibold border-b border-[#5B1D2E]'
                        : 'text-[#5E5252] hover:text-[#241A1A]'
                    }`}
                  >
                    Details & Dimensions
                  </button>
                  <button
                    onClick={() => setActiveTab('materials')}
                    className={`pb-1 transition-colors cursor-pointer ${
                      activeTab === 'materials'
                        ? 'text-[#5B1D2E] font-semibold border-b border-[#5B1D2E]'
                        : 'text-[#5E5252] hover:text-[#241A1A]'
                    }`}
                  >
                    Craft & Materials
                  </button>
                  <button
                    onClick={() => setActiveTab('shipping')}
                    className={`pb-1 transition-colors cursor-pointer ${
                      activeTab === 'shipping'
                        ? 'text-[#5B1D2E] font-semibold border-b border-[#5B1D2E]'
                        : 'text-[#5E5252] hover:text-[#241A1A]'
                    }`}
                  >
                    Shipping & Returns
                  </button>
                </div>

                <div className="pt-3 text-xs text-[#5E5252] leading-relaxed">
                  {activeTab === 'details' && (
                    <ul className="list-disc pl-4 space-y-1">
                      {(product.features || []).map((feat, idx) => (
                        <li key={idx}>{feat}</li>
                      ))}
                      {product.dimensions && (
                        <li><strong>Dimensions:</strong> {product.dimensions}</li>
                      )}
                    </ul>
                  )}

                  {activeTab === 'materials' && (
                    <p>{product.materials}</p>
                  )}

                  {activeTab === 'shipping' && (
                    <p>
                      Dispatches within 24 hours. Complimentary express courier delivery across Nairobi and nationwide in Kenya. Easy 30-day exchange and returns.
                    </p>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};