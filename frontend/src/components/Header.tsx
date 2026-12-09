import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { ProductCategory } from '../types/store';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
  activeCategory,
  onSelectCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; category: ProductCategory; href: string }[] = [
    { label: 'Shop All', category: 'all', href: '#products' },
    { label: 'Shoes', category: 'shoes', href: '#products' },
    { label: 'Bags', category: 'bags', href: '#products' },
    { label: 'New Arrivals', category: 'new-arrivals', href: '#products' },
  ];

  const handleNavClick = (category: ProductCategory, href: string) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EDE4D4]/95 backdrop-blur-md border-b border-[#D4C6B2] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark: "Shop with Amimo" with "Amimo" in cursive */}
        <a
          href="#"
          className="group inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        >
          <span className="font-serif text-lg sm:text-2xl font-semibold tracking-wide text-[#241A1A] uppercase">
            SORELLA
          </span>
          <span className="font-cursive text-3xl sm:text-4xl text-[#5B1D2E] font-normal tracking-normal -ml-0.5">
            Kenya
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.1em] font-medium uppercase text-[#241A1A]">
          {navLinks.map((link) => {
            const isActive = activeCategory === link.category;
            return (
              <button
                key={link.category}
                onClick={() => handleNavClick(link.category, link.href)}
                className={`py-1 relative transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#5B1D2E] font-semibold' : 'text-[#645656] hover:text-[#241A1A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#5B1D2E]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Interactive Icons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            aria-label="Search catalog"
            className="p-2 text-[#241A1A] hover:text-[#5B1D2E] transition-colors rounded-lg hover:bg-[#E5DBCA] cursor-pointer"
          >
            <Search className="w-5 h-5 stroke-[1.5]" />
          </button>

          {/* Wishlist Trigger */}
          <button
            onClick={onOpenWishlist}
            aria-label="View saved items"
            className="p-2 text-[#241A1A] hover:text-[#5B1D2E] transition-colors rounded-lg hover:bg-[#E5DBCA] relative cursor-pointer"
          >
            <Heart className="w-5 h-5 stroke-[1.5]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#5B1D2E] text-white text-[10px] font-semibold flex items-center justify-center rounded-full tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            aria-label={`View shopping bag with ${cartCount} items`}
            className="flex items-center gap-2 px-3 py-2 text-white bg-[#5B1D2E] hover:bg-[#481624] transition-all rounded-lg text-xs font-medium tracking-wider uppercase cursor-pointer shadow-sm hover:shadow active:scale-[0.98]"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="px-1.5 py-0.2 bg-[#481624] text-white rounded text-[11px] font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 text-[#241A1A] hover:text-[#5B1D2E] rounded-lg hover:bg-[#E5DBCA]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#E5DBCA] border-b border-[#D4C6B2] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.category}
                onClick={() => handleNavClick(link.category, link.href)}
                className={`text-left py-2 text-sm font-medium tracking-wider uppercase ${
                  activeCategory === link.category ? 'text-[#5B1D2E] font-semibold' : 'text-[#241A1A]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-[#D4C6B2] flex items-center justify-between text-xs text-[#645656]">
            <span>Fast Express Delivery in Kenya</span>
            <span className="text-[#5B1D2E] font-bold">KES (KSh)</span>
          </div>
        </div>
      )}
    </header>
  );
};
