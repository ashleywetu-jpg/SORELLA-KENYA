import React from 'react';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroSectionProps {
  onShopClick: () => void;
  onExploreBags: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopClick,
  onExploreBags,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D4C6B2] bg-[#EDE4D4]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center space-y-6">
            
            {/* Subtle unboxed metadata kicker */}
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-[#5B1D2E]">
              <span>Direct Atelier shipping</span>
              <span aria-hidden="true">·</span>
              <span>Nairobi & Global Delivery</span>
            </div>

            {/* Hero Headline with cursive Amimo touch */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-serif text-[#241A1A] leading-[1.12] tracking-tight [text-wrap:balance]">
              Elevated Essentials for Everyday Elegance
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[#5E5252] leading-relaxed max-w-xl">
              Curated by <span className="font-cursive text-2xl text-[#5B1D2E] font-normal">Amimo</span>. 
              Sculpted Italian leather handbags and modern footwear designed with quiet restraint, 
              delivered directly across Kenya with zero middleman retail markups.
            </p>

            {/* Action CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onShopClick}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#5B1D2E] hover:bg-[#481624] text-white text-sm font-semibold tracking-wider uppercase rounded-lg transition-all shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreBags}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[#D4C6B2] hover:border-[#5B1D2E] bg-[#E5DBCA] hover:bg-[#DDD2C0] text-[#241A1A] hover:text-[#5B1D2E] text-sm font-medium tracking-wider uppercase rounded-lg transition-colors cursor-pointer"
              >
                Discover Bags & Shoes
              </button>
            </div>

            {/* Micro proof line */}
            <div className="pt-4 border-t border-[#D4C6B2]/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#5E5252]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#5B1D2E] stroke-[1.8]" />
                <span>Fast Nairobi & Nationwide Dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5B1D2E] stroke-[1.8]" />
                <span>Certified Full-Grain Tuscan Leather</span>
              </div>
            </div>

          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div className="relative rounded-xl overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] shadow-sm group">
              <div className="aspect-[16/10] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={HERO_IMAGE}
                  alt="Editorial still life of sculpted leather loafers and luxury burgundy handbag on travertine plinth"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                
                {/* Refined subtle overlay badge with unboxed metadata in KSh */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-[#EDE4D4]/95 backdrop-blur-md border border-[#D4C6B2] p-3.5 rounded-lg shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#241A1A] tracking-wide uppercase">
                        The Signature Palette
                      </p>
                      <p className="text-[11px] text-[#5E5252]">
                        Deep Burgundy · Espresso Box Calf
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#5B1D2E] tabular-nums whitespace-nowrap">
                      KSh 16,000 – KSh 28,500
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
