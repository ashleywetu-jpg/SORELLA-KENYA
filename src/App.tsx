/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategorySpotlight } from './components/CategorySpotlight';
import { FeaturedProductsGrid } from './components/FeaturedProductsGrid';
import { TrustStrip } from './components/TrustStrip';
import { EditorialStory } from './components/EditorialStory';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchModal } from './components/SearchModal';
import { WishlistModal } from './components/WishlistModal';
import { PolicyModal } from './components/PolicyModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { PRODUCTS } from './data/products';
import { Product, ProductCategory, ProductColor, CartItem } from './types/store';
import { Check, ShoppingBag } from 'lucide-react';

export default function App() {
  // Cart state persisted to localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('elevation_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/products/')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error loading products from Django:', err));
  }, []);
  
  // Wishlist state persisted to localStorage
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('elevation_wishlist');
      return saved ? JSON.parse(saved) : ['prod-bag-01', 'prod-shoe-01'];
    } catch {
      return ['prod-bag-01', 'prod-shoe-01'];
    }
  });

  // Active category & search filter
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideCategory, setSizeGuideCategory] = useState<'shoes' | 'bags'>('shoes');
  const [policyModal, setPolicyModal] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: '',
  });

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('elevation_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('elevation_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Add to cart handler
  const handleAddToCart = (
    product: Product,
    selectedColor: ProductColor,
    selectedSize: string,
    quantity = 1
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor.name === selectedColor.name &&
          item.selectedSize === selectedSize
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedColor, selectedSize, quantity }];
      }
    });

    showToast(`Added ${product.name} (${selectedColor.name}) to bag`);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
    } else {
      setCart((prev) => {
        const updated = [...prev];
        updated[index].quantity = newQty;
        return updated;
      });
    }
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from saved items');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Added to saved wishlist');
        return [...prev, productId];
      }
    });
  };

  const scrollToProducts = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: ProductCategory) => {
    setActiveCategory(cat);
    scrollToProducts();
  };

  const handleOpenPolicy = (title: string, content: string) => {
    setPolicyModal({ isOpen: true, title, content });
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#EDE4D4] text-[#241A1A] flex flex-col font-sans selection:bg-[#5B1D2E] selection:text-white">
      {/* 1. Announcement Bar */}
      <AnnouncementBar
        onPromoClick={() =>
          handleOpenPolicy(
            '30-Day Hassle-Free Returns & Exchanges',
            'Every pair of shoes and bag includes a 30-day trial period. If the fit or shade is not perfect, exchange it for another size or return for a 100% full refund with complimentary prepaid return labels.'
          )
        }
      />

      {/* 2. Top Navigation Bar (Strict 1-row, 3-zone contract) */}
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 3. Hero Section (Split layout with luxury editorial visual) */}
        <HeroSection
          onShopClick={scrollToProducts}
          onExploreBags={() => handleSelectCategory('bags')}
        />

        {/* 4. Category Spotlight (2-column Bags & Shoes visual cards) */}
        <CategorySpotlight onSelectCategory={handleSelectCategory} />

        {/* 5. Featured Products Grid (4-column with filters, sorting, swatches, quick view) */}
        <FeaturedProductsGrid
          products={products}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
        />

        {/* 6. Trust Signals / Value Props Strip */}
        <TrustStrip />

        {/* 7. Craftsmanship & Dropshipping Story */}
        <EditorialStory onExploreCollection={scrollToProducts} />
      </main>

      {/* 8. Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenPolicy={handleOpenPolicy}
        onOpenSizeGuide={() => {
          setSizeGuideCategory('shoes');
          setIsSizeGuideOpen(true);
        }}
      />

      {/* Modals & Overlays */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onOpenSizeGuide={(category) => {
          setSizeGuideCategory(category);
          setIsSizeGuideOpen(true);
        }}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        initialTab={sizeGuideCategory}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        onOrderComplete={() => setCart([])}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        products={PRODUCTS}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        products={PRODUCTS}
        onRemoveFromWishlist={handleToggleWishlist}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      <PolicyModal
        isOpen={policyModal.isOpen}
        onClose={() => setPolicyModal({ ...policyModal, isOpen: false })}
        title={policyModal.title}
        content={policyModal.content}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <aside
          aria-label="Notification"
          className="fixed bottom-6 right-6 z-50 bg-[#241A1A] text-[#EDE4D4] px-4 py-3 rounded-lg shadow-xl border border-[#D4C6B2]/40 flex items-center gap-3 text-xs tracking-wide animate-in fade-in slide-in-from-bottom-2 duration-200"
        >
          <div className="w-5 h-5 rounded-full bg-[#5B1D2E] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5 text-white" />
          </div>
          <span>{toastMessage}</span>
          <button
            onClick={() => setIsCartOpen(true)}
            className="ml-2 underline underline-offset-4 text-[#D8B4BE] hover:text-white font-medium cursor-pointer"
          >
            View Bag
          </button>
        </aside>
      )}
    </div>
  );
}
