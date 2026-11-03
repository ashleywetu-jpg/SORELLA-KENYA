import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_BAGS_IMAGE, CATEGORY_SHOES_IMAGE } from '../data/products';
import { ProductCategory } from '../types/store';

interface CategorySpotlightProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export const CategorySpotlight: React.FC<CategorySpotlightProps> = ({ onSelectCategory }) => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#D4C6B2]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5B1D2E]">
            Curated Categories
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#241A1A] mt-1.5 [text-wrap:balance]">
            Architectural Form. Handcrafted Leather.
          </h2>
        </div>
        <p className="text-sm text-[#5E5252] max-w-md">
          Two dedicated universes engineered with minimalist proportions, premium full-grain hides, and effortless day-to-evening utility.
        </p>
      </div>

      {/* 2-Column Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Spotlight Card 1: Handbags & Leather Goods */}
        <div 
          onClick={() => onSelectCategory('bags')}
          className="group relative rounded-xl overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] hover:border-[#5B1D2E]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          {/* Image Container */}
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDD1BE] relative">
            <img
              src={CATEGORY_BAGS_IMAGE}
              alt="Sculptural leather bags in rich burgundy and dark espresso"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          </div>

          {/* Content Block */}
          <div className="p-6 sm:p-8 flex items-center justify-between gap-4 bg-[#EDE4D4]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5E5252] tracking-wider uppercase mb-1">
                <span>01</span>
                <span aria-hidden="true">·</span>
                <span>Totes, Crossbodies & Satchels</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif text-[#241A1A] group-hover:text-[#5B1D2E] transition-colors">
                The Leather Bag Edit
              </h3>
              <p className="text-xs text-[#5E5252] mt-1">
                Full-grain Italian calfskin with solid brushed hardware
              </p>
            </div>

            <button
              aria-label="Explore leather bags"
              className="w-11 h-11 rounded-lg border border-[#D4C6B2] group-hover:border-[#5B1D2E] group-hover:bg-[#5B1D2E] group-hover:text-white text-[#241A1A] flex items-center justify-center transition-all shrink-0 bg-[#E5DBCA]"
            >
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Spotlight Card 2: Modern Footwear */}
        <div 
          onClick={() => onSelectCategory('shoes')}
          className="group relative rounded-xl overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] hover:border-[#5B1D2E]/60 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          {/* Image Container */}
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDD1BE] relative">
            <img
              src={CATEGORY_SHOES_IMAGE}
              alt="Contemporary leather loafers and minimal sneakers on stone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          </div>

          {/* Content Block */}
          <div className="p-6 sm:p-8 flex items-center justify-between gap-4 bg-[#EDE4D4]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#5E5252] tracking-wider uppercase mb-1">
                <span>02</span>
                <span aria-hidden="true">·</span>
                <span>Loafers, Mules & Minimal Lows</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif text-[#241A1A] group-hover:text-[#5B1D2E] transition-colors">
                Sculpted Footwear
              </h3>
              <p className="text-xs text-[#5E5252] mt-1">
                Blake-stitched soles, padded glove lining, featherweight comfort
              </p>
            </div>

            <button
              aria-label="Explore sculpted footwear"
              className="w-11 h-11 rounded-lg border border-[#D4C6B2] group-hover:border-[#5B1D2E] group-hover:bg-[#5B1D2E] group-hover:text-white text-[#241A1A] flex items-center justify-center transition-all shrink-0 bg-[#E5DBCA]"
            >
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
