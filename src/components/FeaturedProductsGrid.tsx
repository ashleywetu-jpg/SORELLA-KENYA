import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Product, ProductCategory, ProductColor } from '../types/store';
import { ProductCard } from './ProductCard';

interface FeaturedProductsGridProps {
  products: Product[];
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, color: ProductColor, size: string) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
  searchQuery: string;
  onClearSearch: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const FeaturedProductsGrid: React.FC<FeaturedProductsGridProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  onQuickView,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  searchQuery,
  onClearSearch,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const categories: { label: string; value: ProductCategory }[] = [
    { label: 'All Essentials', value: 'all' },
    { label: 'Shoes', value: 'shoes' },
    { label: 'Bags', value: 'bags' },
    { label: 'New Arrivals', value: 'new-arrivals' },
  ];

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (activeCategory === 'bags') {
      list = list.filter((p) => p.category === 'bags');
    } else if (activeCategory === 'shoes') {
      list = list.filter((p) => p.category === 'shoes');
    } else if (activeCategory === 'new-arrivals') {
      list = list.filter((p) => p.isNewArrival);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.materials.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        // maintain default curated order
        break;
    }

    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section id="products" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-[#D4C6B2] gap-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1D2E]">
            The Permanent Collection
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#241A1A] mt-1.5 [text-wrap:balance]">
            Timeless Modern Pieces
          </h2>
        </div>

        {/* Filter Bar Controls */}
        <div className="flex flex-wrap items-center gap-4 justify-between md:justify-end">
          {/* Category Tabs */}
          <div className="inline-flex p-1 bg-[#E5DBCA] rounded-lg border border-[#D4C6B2]">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => onSelectCategory(cat.value)}
                  className={`px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#5B1D2E] text-white shadow-sm'
                      : 'text-[#5E5252] hover:text-[#241A1A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 text-xs text-[#5E5252]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#5B1D2E]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#E5DBCA] border border-[#D4C6B2] rounded-lg px-2.5 py-1.5 text-xs text-[#241A1A] font-medium focus:outline-none focus:border-[#5B1D2E] cursor-pointer"
            >
              <option value="featured">Sort: Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search Filter Indicator if active */}
      {searchQuery && (
        <div className="py-4 flex items-center justify-between text-xs text-[#5E5252] border-b border-[#D4C6B2]/70">
          <div>
            Showing results matching <span className="font-semibold text-[#241A1A]">"{searchQuery}"</span> ({filteredProducts.length} items)
          </div>
          <button
            onClick={onClearSearch}
            className="text-[#5B1D2E] underline underline-offset-4 font-medium hover:text-[#481624] cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* Count Tracker */}
      <div className="pt-6 pb-4 flex items-center justify-between text-xs text-[#7A6B6B]">
        <span className="font-mono tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Design' : 'Designs'} Available
        </span>
        <span className="hidden sm:inline">Handcrafted in Tuscany & Northern Italy · Dispatched in Kenya</span>
      </div>

      {/* 4-Column Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              isWishlisted={wishlist.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-[#E5DBCA] rounded-xl border border-[#D4C6B2] p-8 max-w-lg mx-auto">
          <p className="text-base font-semibold text-[#241A1A]">No pieces found</p>
          <p className="text-xs text-[#5E5252] mt-1.5">
            Try adjusting your search or select another category above.
          </p>
          <button
            onClick={() => {
              onSelectCategory('all');
              onClearSearch();
            }}
            className="mt-4 px-4 py-2 bg-[#5B1D2E] text-white text-xs font-semibold uppercase tracking-wider rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
