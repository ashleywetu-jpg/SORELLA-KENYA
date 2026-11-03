import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';

interface AnnouncementBarProps {
  onPromoClick?: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onPromoClick }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside 
      aria-label="Announcement"
      className="bg-[#5B1D2E] text-[#EDE4D4] text-xs font-medium py-2 px-4 transition-all duration-300 relative border-b border-[#4A1624]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left spacer for optical center balance on desktop */}
        <div className="hidden md:block w-28 text-[11px] text-[#D8B4BE] uppercase tracking-wider">
          Shop with Amimo
        </div>

        {/* Center message in Kenyan Shillings */}
        <div className="flex-1 flex items-center justify-center gap-2 text-center">
          <span className="tracking-wide">
            Free Express Courier Delivery Across Kenya on Orders Over <strong className="font-semibold text-white">KSh 15,000</strong>
          </span>
          <span className="text-[#CBA8B2]" aria-hidden="true">|</span>
          <button
            onClick={onPromoClick}
            className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1"
          >
            <span>Complimentary 30-Day Returns</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Dismiss button */}
        <div className="w-28 flex justify-end">
          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss announcement"
            className="p-1 text-[#D8B4BE] hover:text-white transition-colors rounded hover:bg-[#4A1624]/60"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
