import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface EditorialStoryProps {
  onExploreCollection: () => void;
}

export const EditorialStory: React.FC<EditorialStoryProps> = ({ onExploreCollection }) => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-[#D4C6B2] bg-[#EDE4D4]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Visual Composition */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-xl overflow-hidden border border-[#D4C6B2] bg-[#E5DBCA] shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Atelier craft leather and shoes craftsmanship"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Floating Atelier Note */}
          <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:right-6 bg-[#EDE4D4] p-5 rounded-xl border border-[#D4C6B2] shadow-md max-w-xs hidden sm:block">
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5B1D2E] block mb-1">
              Shop with <span className="font-cursive text-base normal-case">Amimo</span>
            </span>
            <p className="text-xs text-[#241A1A] font-medium leading-relaxed">
              "True luxury is not defined by excessive logos or retail markups, but by the weight of authentic leather in your hands."
            </p>
          </div>
        </div>

        {/* Right Editorial Story */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-[#5B1D2E]">
            <span>Our Atelier Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-[#241A1A] leading-tight [text-wrap:balance]">
            Exceptional Craftsmanship. Direct From Master Workshops.
          </h2>

          <p className="text-sm sm:text-base text-[#5E5252] leading-relaxed">
            Founded by <span className="font-cursive text-xl text-[#5B1D2E]">Amimo</span>, our storefront is rooted in a simple belief: you deserve heirloom-grade shoes and leather bags without traditional middlemen and 400% retail markups.
          </p>

          <p className="text-sm text-[#5E5252] leading-relaxed">
            By dispatching directly from small-batch artisanal workshops to customers in Kenya and globally, we preserve traditional cobbling while offering honest, transparent prices in Kenyan Shillings.
          </p>

          <div className="space-y-3 pt-2">
            {[
              '100% Certified Full-Grain Tuscan hides with natural vegetable dyes',
              'Blake-stitched and channel-welted soles for lifetime resoling',
              'Fair wages and ethical atelier standards verified by independent audits',
              'Plastic-free, 100% recyclable molded fiber packaging'
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 text-xs sm:text-sm text-[#241A1A]">
                <div className="w-5 h-5 rounded-full bg-[#5B1D2E]/10 text-[#5B1D2E] flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </div>
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              onClick={onExploreCollection}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#5B1D2E] hover:text-[#481624] border-b border-[#5B1D2E] pb-1 hover:border-[#481624] transition-colors cursor-pointer"
            >
              <span>Explore The Full Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
