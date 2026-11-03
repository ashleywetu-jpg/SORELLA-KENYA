import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: 'all' | 'bags' | 'shoes' | 'new-arrivals') => void;
  onOpenPolicy: (title: string, content: string) => void;
  onOpenSizeGuide?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenPolicy, onOpenSizeGuide }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#E5DBCA] border-t border-[#D4C6B2] pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-[#241A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#D4C6B2]">
          
          {/* Col 1: Brand & Atelier Note */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl sm:text-2xl font-serif tracking-wide font-semibold text-[#241A1A] uppercase">
                Sorella
              </span>
              <span className="font-cursive text-3xl sm:text-4xl text-[#5B1D2E] font-normal tracking-normal -ml-0.5">
                Kenya
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5E5252] leading-relaxed max-w-sm">
              Contemporary leather footwear and sculpted bags crafted in collaboration with independent Italian master tanneries and dispatched directly to your doorstep in Kenya.
            </p>
            <div className="text-xs text-[#5E5252]">
              <span>Direct Atelier Dispatch</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Nairobi & European Workshops</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[#5B1D2E]">
              Collections
            </h4>
            <ul className="space-y-2 text-xs text-[#5E5252]">
              <li>
                <button
                  onClick={() => onSelectCategory('all')}
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Shop All Pieces
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('shoes')}
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Sculpted Shoes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('bags')}
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Leather Bags & Totes
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('new-arrivals')}
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  New Autumn Arrivals
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Policies */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[#5B1D2E]">
              Client Concierge
            </h4>
            <ul className="space-y-2 text-xs text-[#5E5252]">
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-[#241A1A] transition-colors cursor-pointer text-[#5B1D2E] font-medium"
                >
                  Size & Fit Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onOpenPolicy(
                      'Shipping & Dispatch Policy',
                      'Orders are verified and dispatched within 24 business hours. We offer tracked courier delivery across Nairobi and all 47 counties in Kenya. Complimentary delivery is automatically unlocked on all orders over KSh 15,000.'
                    )
                  }
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Shipping & Tracking
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onOpenPolicy(
                      '30-Day Return & Exchange Guarantee',
                      'We want you to love your pieces from Amimo. Return any unworn item in original condition within 30 days for an effortless exchange or 100% full refund.'
                    )
                  }
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  30-Day Returns & Exchanges
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onOpenPolicy(
                      '2-Year Craftsmanship Guarantee',
                      'Every bag and pair of shoes is covered by our 2-year warranty against manufacturing defects, stitching flaws, and hardware failures.'
                    )
                  }
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Craftsmanship Warranty
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    onOpenPolicy(
                      'Privacy & Secure Purchasing',
                      'Your privacy is sacred. We never sell customer records. All checkout interactions use industry-standard 256-bit SSL encryption and verified Lipa na M-Pesa protocols.'
                    )
                  }
                  className="hover:text-[#241A1A] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter Subscription */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold tracking-wider uppercase text-[#5B1D2E]">
              The Sorella Journal
            </h4>
            <p className="text-xs text-[#5E5252] leading-relaxed">
              Subscribe for private capsule releases, leather care insights, and invitations to small-batch drops.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 bg-white border border-[#D4C6B2] rounded-lg px-3.5 py-2.5 text-xs text-[#241A1A] placeholder-[#7A6B6B] focus:outline-none focus:border-[#5B1D2E]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 flex items-center justify-center gap-1.5"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-[#2E6B4F] pt-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Welcome to Sorella Kenya. Your 10% welcome voucher is on its way.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A6B6B] gap-4">
          <p>© 2026 Sorella Kenya. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#241A1A] cursor-pointer">Instagram</span>
            <span className="hover:text-[#241A1A] cursor-pointer">WhatsApp Concierge</span>
            <span className="hover:text-[#241A1A] cursor-pointer">Editorial Lookbook</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
