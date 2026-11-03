import React from 'react';
import { Truck, ShieldCheck, Lock, Headphones } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    {
      icon: Truck,
      title: 'Fast Dispatch',
      description: 'Dispatched within 24 hours with tracked express courier across Nairobi & Kenya.'
    },
    {
      icon: ShieldCheck,
      title: 'Quality Guaranteed',
      description: 'Certified Tuscan full-grain leather backed by a 2-year craftsmanship warranty.'
    },
    {
      icon: Lock,
      title: 'Secure Checkout',
      description: 'M-Pesa Express, Apple Pay, and 256-bit bank encrypted card payments.'
    },
    {
      icon: Headphones,
      title: '24/7 Dedicated Support',
      description: 'Dedicated customer care team available around the clock via WhatsApp and email.'
    }
  ];

  return (
    <section className="border-y border-[#D4C6B2] bg-[#E5DBCA]/90 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#EDE4D4] border border-[#D4C6B2] flex items-center justify-center shrink-0 text-[#5B1D2E]">
                  <Icon className="w-5 h-5 stroke-[1.6]" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold tracking-wide text-[#241A1A]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#5E5252] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
