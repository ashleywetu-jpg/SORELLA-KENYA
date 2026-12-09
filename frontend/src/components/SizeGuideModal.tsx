import React, { useState, useEffect } from 'react';
import { X, Ruler, Briefcase, Check, Info, HelpCircle } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'shoes' | 'bags';
}

interface ShoeSizeRow {
  eu: number;
  usWomen: string;
  usMen: string;
  uk: string;
  cm: number;
  inches: number;
}

const SHOE_SIZE_DATA: ShoeSizeRow[] = [
  { eu: 36, usWomen: '5.5', usMen: '4.0', uk: '3.5', cm: 23.0, inches: 9.06 },
  { eu: 37, usWomen: '6.5', usMen: '5.0', uk: '4.5', cm: 23.5, inches: 9.25 },
  { eu: 38, usWomen: '7.5', usMen: '6.0', uk: '5.5', cm: 24.2, inches: 9.53 },
  { eu: 39, usWomen: '8.5', usMen: '7.0', uk: '6.5', cm: 25.0, inches: 9.84 },
  { eu: 40, usWomen: '9.5', usMen: '7.5', uk: '7.0', cm: 25.7, inches: 10.12 },
  { eu: 41, usWomen: '10.5', usMen: '8.5', uk: '8.0', cm: 26.4, inches: 10.39 },
  { eu: 42, usWomen: '11.5', usMen: '9.5', uk: '9.0', cm: 27.0, inches: 10.63 },
  { eu: 43, usWomen: '12.5', usMen: '10.5', uk: '10.0', cm: 27.7, inches: 10.91 },
  { eu: 44, usWomen: '13.5', usMen: '11.5', uk: '11.0', cm: 28.4, inches: 11.18 },
  { eu: 45, usWomen: '14.5', usMen: '12.5', uk: '12.0', cm: 29.0, inches: 11.42 },
];

interface BagDimensionRow {
  model: string;
  category: string;
  dimensionsCm: string;
  dimensionsIn: string;
  capacityLitres: string;
  deviceFit: string;
  weightGrams: string;
  bestFor: string;
}

const BAG_DIMENSIONS_DATA: BagDimensionRow[] = [
  {
    model: 'Atelier Structured Tote (Standard)',
    category: 'Tote',
    dimensionsCm: '38 × 28 × 14 cm',
    dimensionsIn: '15.0 × 11.0 × 5.5 in',
    capacityLitres: '14.8 L',
    deviceFit: 'Up to 14" MacBook Pro + iPad',
    weightGrams: '820 g',
    bestFor: 'Daily office commute, notebooks, water bottle'
  },
  {
    model: 'Atelier Structured Tote (Grande)',
    category: 'Tote',
    dimensionsCm: '42 × 32 × 16 cm',
    dimensionsIn: '16.5 × 12.6 × 6.3 in',
    capacityLitres: '21.5 L',
    deviceFit: 'Up to 16" MacBook Pro + Tech Pouch',
    weightGrams: '960 g',
    bestFor: 'Executive travel, overnight trips, files'
  },
  {
    model: 'Lucca Sculpted Crossbody',
    category: 'Crossbody',
    dimensionsCm: '22 × 17 × 7 cm',
    dimensionsIn: '8.6 × 6.7 × 2.7 in',
    capacityLitres: '2.6 L',
    deviceFit: 'iPhone 16 Pro Max, Kindle Paperwhite',
    weightGrams: '480 g',
    bestFor: 'City explorations, keys, compact wallet, lip care'
  },
  {
    model: 'Venezia Daily Top-Handle',
    category: 'Satchel',
    dimensionsCm: '32 × 24 × 12 cm',
    dimensionsIn: '12.6 × 9.4 × 4.7 in',
    capacityLitres: '9.2 L',
    deviceFit: 'iPad Pro 11", A5 planner, sunglasses case',
    weightGrams: '710 g',
    bestFor: 'Gallery openings, meetings, day-to-evening dining'
  },
  {
    model: 'Bologna Soft Pleat Shoulder Bag',
    category: 'Shoulder Bag',
    dimensionsCm: '35 × 22 × 10 cm',
    dimensionsIn: '13.8 × 8.6 × 3.9 in',
    capacityLitres: '7.7 L',
    deviceFit: 'Standard iPad, paperback novel, card case',
    weightGrams: '540 g',
    bestFor: 'Relaxed urban errands, weekend brunch, fluid styling'
  }
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'shoes',
}) => {
  const [activeTab, setActiveTab] = useState<'shoes' | 'bags'>(initialTab);
  const [shoeUnit, setShoeUnit] = useState<'cm' | 'inches'>('cm');
  const [shoeGender, setShoeGender] = useState<'women' | 'men'>('women');
  const [selectedShoeEu, setSelectedShoeEu] = useState<number | null>(null);
  const [userFootLength, setUserFootLength] = useState<string>('');
  const [bagUnit, setBagUnit] = useState<'cm' | 'inches'>('cm');
  const [bagDeviceFilter, setBagDeviceFilter] = useState<string>('all');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Recommended shoe size based on entered foot length
  const recommendedShoe = userFootLength.trim()
    ? SHOE_SIZE_DATA.find((row) => {
        const val = parseFloat(userFootLength);
        if (isNaN(val)) return false;
        if (shoeUnit === 'cm') {
          return val <= row.cm;
        } else {
          return val <= row.inches;
        }
      })
    : null;

  const filteredBags = bagDeviceFilter === 'all'
    ? BAG_DIMENSIONS_DATA
    : BAG_DIMENSIONS_DATA.filter((b) =>
        b.deviceFit.toLowerCase().includes(bagDeviceFilter.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-[#EDE4D4] w-full max-w-4xl max-h-[90vh] rounded-xl border border-[#D4C6B2] shadow-2xl flex flex-col overflow-hidden relative text-[#241A1A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-[#D4C6B2] flex items-center justify-between bg-[#E5DBCA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white border border-[#D4C6B2] flex items-center justify-center text-[#5B1D2E]">
              <Ruler className="w-5 h-5 stroke-[1.8]" />
            </div>
            <div>
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#5B1D2E]">
                Fitting & Proportions · Shop with Amimo
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#241A1A]">
                Comprehensive Size & Dimension Guide
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="p-2 rounded-lg text-[#5E5252] hover:text-[#241A1A] hover:bg-[#DDD1BE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection Bar */}
        <div className="px-6 pt-4 pb-2 border-b border-[#D4C6B2] bg-[#EDE4D4] flex items-center justify-between flex-wrap gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('shoes')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === 'shoes'
                  ? 'bg-[#5B1D2E] text-white shadow-sm'
                  : 'bg-[#E5DBCA] text-[#5E5252] hover:text-[#241A1A] border border-[#D4C6B2]'
              }`}
            >
              Footwear Sizing (EU / US / UK)
            </button>

            <button
              onClick={() => setActiveTab('bags')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === 'bags'
                  ? 'bg-[#5B1D2E] text-white shadow-sm'
                  : 'bg-[#E5DBCA] text-[#5E5252] hover:text-[#241A1A] border border-[#D4C6B2]'
              }`}
            >
              Bag Dimensions & Capacity (Liters)
            </button>
          </div>

          {/* Unit / Preference Toggles depending on active tab */}
          {activeTab === 'shoes' ? (
            <div className="flex items-center gap-3 text-xs">
              {/* Gender selector */}
              <div className="inline-flex p-0.5 bg-[#E5DBCA] rounded-lg border border-[#D4C6B2]">
                <button
                  onClick={() => setShoeGender('women')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    shoeGender === 'women'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  Women's
                </button>
                <button
                  onClick={() => setShoeGender('men')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    shoeGender === 'men'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  Men's
                </button>
              </div>

              {/* Unit selector */}
              <div className="inline-flex p-0.5 bg-[#E5DBCA] rounded-lg border border-[#D4C6B2]">
                <button
                  onClick={() => setShoeUnit('cm')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    shoeUnit === 'cm'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  CM
                </button>
                <button
                  onClick={() => setShoeUnit('inches')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    shoeUnit === 'inches'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  Inches
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-xs">
              {/* Bag unit */}
              <div className="inline-flex p-0.5 bg-[#E5DBCA] rounded-lg border border-[#D4C6B2]">
                <button
                  onClick={() => setBagUnit('cm')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    bagUnit === 'cm'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  Metric (cm / L)
                </button>
                <button
                  onClick={() => setBagUnit('inches')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    bagUnit === 'inches'
                      ? 'bg-white text-[#241A1A] shadow-xs font-semibold'
                      : 'text-[#5E5252]'
                  }`}
                >
                  Imperial (inches)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#EDE4D4]">
          {activeTab === 'shoes' ? (
            /* Footwear Section */
            <div className="space-y-6">
              
              {/* Interactive Fit Finder Tool */}
              <div className="bg-[#E5DBCA] border border-[#D4C6B2] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5B1D2E]">
                    Instant Fit Calculator
                  </h4>
                  <p className="text-xs text-[#5E5252]">
                    Enter your measured heel-to-toe length to reveal your recommended European & US size.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    placeholder={shoeUnit === 'cm' ? 'e.g. 25.5' : 'e.g. 10.0'}
                    value={userFootLength}
                    onChange={(e) => setUserFootLength(e.target.value)}
                    className="w-28 bg-white border border-[#D4C6B2] rounded-lg px-3 py-1.5 text-xs text-[#241A1A] font-mono focus:outline-none focus:border-[#5B1D2E]"
                  />
                  <span className="text-xs font-medium text-[#5E5252]">
                    {shoeUnit === 'cm' ? 'cm' : 'in'}
                  </span>

                  {recommendedShoe && (
                    <div className="bg-[#5B1D2E] text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      <span>
                        Recommend: EU {recommendedShoe.eu} (US{' '}
                        {shoeGender === 'women'
                          ? recommendedShoe.usWomen
                          : recommendedShoe.usMen}
                        )
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive Shoe Table */}
              <div className="border border-[#D4C6B2] rounded-xl overflow-hidden shadow-xs bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#E5DBCA] text-[#241A1A] font-semibold border-b border-[#D4C6B2]">
                        <th className="py-3 px-4">EU Size</th>
                        <th className="py-3 px-4">
                          {shoeGender === 'women' ? "US Women's" : "US Men's"}
                        </th>
                        <th className="py-3 px-4">UK Size</th>
                        <th className="py-3 px-4">
                          Foot Length ({shoeUnit === 'cm' ? 'Centimeters' : 'Inches'})
                        </th>
                        <th className="py-3 px-4 text-right">Fitting Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D4C6B2] font-mono tabular-nums">
                      {SHOE_SIZE_DATA.map((row) => {
                        const isHighlighted = selectedShoeEu === row.eu;
                        const isRecommended =
                          recommendedShoe && recommendedShoe.eu === row.eu;

                        return (
                          <tr
                            key={row.eu}
                            onClick={() =>
                              setSelectedShoeEu(
                                selectedShoeEu === row.eu ? null : row.eu
                              )
                            }
                            className={`transition-colors cursor-pointer ${
                              isRecommended
                                ? 'bg-[#5B1D2E]/10 font-semibold'
                                : isHighlighted
                                ? 'bg-[#E5DBCA]'
                                : 'hover:bg-[#EDE4D4]/50'
                            }`}
                          >
                            <td className="py-3 px-4 font-bold text-[#5B1D2E]">
                              EU {row.eu}
                            </td>
                            <td className="py-3 px-4 text-[#241A1A]">
                              US {shoeGender === 'women' ? row.usWomen : row.usMen}
                            </td>
                            <td className="py-3 px-4 text-[#5E5252]">
                              UK {row.uk}
                            </td>
                            <td className="py-3 px-4 text-[#241A1A]">
                              {shoeUnit === 'cm' ? `${row.cm.toFixed(1)} cm` : `${row.inches.toFixed(2)} in`}
                            </td>
                            <td className="py-3 px-4 text-right font-sans text-[11px] text-[#5E5252]">
                              {row.eu <= 38
                                ? 'True to European size'
                                : row.eu === 41 || row.eu === 42
                                ? 'Most popular standard'
                                : 'True to size'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* How to Measure & Fit Advice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#E5DBCA] p-4 rounded-xl border border-[#D4C6B2] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#5B1D2E] uppercase tracking-wider">
                    <Info className="w-4 h-4" />
                    <span>How to Measure Your Foot Length</span>
                  </div>
                  <ol className="list-decimal pl-4 text-xs text-[#5E5252] space-y-1 leading-relaxed">
                    <li>Stand upright on a flat surface with your heel against a wall.</li>
                    <li>Place a piece of blank paper beneath your foot.</li>
                    <li>Mark the furthest point of your longest toe with a pencil.</li>
                    <li>Measure the distance between the wall and mark using a metric ruler.</li>
                  </ol>
                </div>

                <div className="bg-[#E5DBCA] p-4 rounded-xl border border-[#D4C6B2] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#5B1D2E] uppercase tracking-wider">
                    <HelpCircle className="w-4 h-4" />
                    <span>Between Sizes or Wide Feet?</span>
                  </div>
                  <p className="text-xs text-[#5E5252] leading-relaxed">
                    Our leather shoes are hand-welted from supple Italian box calf and Napa leather that molds naturally to your feet within 2 to 3 wears. If you are typically a half-size or wear thick socks, we recommend sizing up to the next full EU size.
                  </p>
                </div>
              </div>

            </div>
          ) : (
            /* Bag Dimensions & Capacity Section */
            <div className="space-y-6">
              
              {/* Bag Filter Strip */}
              <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="text-[#5E5252]">Filter by Device Compatibility:</span>
                <div className="flex gap-1.5">
                  {[
                    { label: 'All Silhouettes', value: 'all' },
                    { label: '16" Laptop', value: '16"' },
                    { label: '14" Laptop', value: '14"' },
                    { label: 'iPad / Compact', value: 'iPad' }
                  ].map((f) => (
                    <button
                      key={f.value}
                      onClick={() => setBagDeviceFilter(f.value)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                        bagDeviceFilter === f.value
                          ? 'bg-[#5B1D2E] text-white'
                          : 'bg-[#E5DBCA] text-[#5E5252] border border-[#D4C6B2]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Bag Table */}
              <div className="border border-[#D4C6B2] rounded-xl overflow-hidden shadow-xs bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#E5DBCA] text-[#241A1A] font-semibold border-b border-[#D4C6B2]">
                        <th className="py-3 px-4">Silhouettes</th>
                        <th className="py-3 px-4">Dimensions (W × H × D)</th>
                        <th className="py-3 px-4">Capacity</th>
                        <th className="py-3 px-4">Device Compatibility</th>
                        <th className="py-3 px-4">Dry Weight</th>
                        <th className="py-3 px-4 text-right">Ideal Use Case</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D4C6B2]">
                      {filteredBags.map((bag) => (
                        <tr key={bag.model} className="hover:bg-[#EDE4D4]/50 transition-colors">
                          <td className="py-3 px-4">
                            <div className="font-semibold text-[#241A1A]">{bag.model}</div>
                            <div className="text-[11px] text-[#5B1D2E] uppercase tracking-wider font-mono">
                              {bag.category}
                            </div>
                          </td>
                          <td className="py-3 px-4 font-mono tabular-nums text-[#241A1A]">
                            {bagUnit === 'cm' ? bag.dimensionsCm : bag.dimensionsIn}
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold text-[#5B1D2E] tabular-nums">
                            {bag.capacityLitres}
                          </td>
                          <td className="py-3 px-4 text-[#241A1A]">
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5 text-[#5E5252] shrink-0" />
                              <span>{bag.deviceFit}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono tabular-nums text-[#5E5252]">
                            {bag.weightGrams}
                          </td>
                          <td className="py-3 px-4 text-right text-[11px] text-[#5E5252]">
                            {bag.bestFor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bag Volume Reference Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#E5DBCA] p-4 rounded-xl border border-[#D4C6B2] space-y-1.5">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5B1D2E]">
                    Compact Carry (2.5L – 3L)
                  </span>
                  <h4 className="text-sm font-semibold text-[#241A1A]">Crossbody & Pouches</h4>
                  <p className="text-xs text-[#5E5252] leading-relaxed">
                    Designed for your smartphone, passport, lip balm, keys, sunglasses, and cardholder with no excess bulk.
                  </p>
                </div>

                <div className="bg-[#E5DBCA] p-4 rounded-xl border border-[#D4C6B2] space-y-1.5">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5B1D2E]">
                    Medium Day Carry (7L – 10L)
                  </span>
                  <h4 className="text-sm font-semibold text-[#241A1A]">Top-Handle & Satchels</h4>
                  <p className="text-xs text-[#5E5252] leading-relaxed">
                    Accommodates iPad Pro 11", cosmetic valet, small thermal bottle, journal, and daily necessities.
                  </p>
                </div>

                <div className="bg-[#E5DBCA] p-4 rounded-xl border border-[#D4C6B2] space-y-1.5">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#5B1D2E]">
                    Full Commute & Travel (14L – 22L)
                  </span>
                  <h4 className="text-sm font-semibold text-[#241A1A]">Architectural Totes</h4>
                  <p className="text-xs text-[#5E5252] leading-relaxed">
                    Engineered to hold 14" to 16" laptops, charger bricks, notebooks, change of shoes, and weekend travel essentials.
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#D4C6B2] bg-[#E5DBCA] flex items-center justify-between text-xs text-[#5E5252]">
          <div className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#2E6B4F]" />
            <span>Complimentary exchange in Kenya within 30 days if your selected size does not fit.</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
