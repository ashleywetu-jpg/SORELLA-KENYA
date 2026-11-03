import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  isOpen,
  onClose,
  title,
  content,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-[#EDE4D4] w-full max-w-lg rounded-xl border border-[#D4C6B2] shadow-2xl p-6 sm:p-8 space-y-4 relative text-[#241A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#5E5252] hover:text-[#241A1A]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#E5DBCA] border border-[#D4C6B2] flex items-center justify-center text-[#5B1D2E]">
            <ShieldCheck className="w-5 h-5 stroke-[1.8]" />
          </div>
          <div>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5B1D2E]">
              Client Policy · Shop with Amimo
            </span>
            <h3 className="text-xl font-serif font-semibold text-[#241A1A]">
              {title}
            </h3>
          </div>
        </div>

        <div className="text-xs sm:text-sm text-[#5E5252] leading-relaxed pt-2 border-t border-[#D4C6B2]">
          <p>{content}</p>
        </div>

        <div className="pt-3 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
