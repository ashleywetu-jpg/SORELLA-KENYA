import React, { useState } from 'react';
import { X, CheckCircle, Shield, Truck, CreditCard, ArrowLeft, Smartphone } from 'lucide-react';
import { CartItem } from '../types/store';
import { formatKES } from '../utils/formatCurrency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderComplete,
}) => {
  const [formData, setFormData] = useState({
    fullName: 'Wanjiru Mwangi',
    email: 'wanjiru.mwangi@example.com',
    phone: '+254 712 345 678',
    address: 'Rhapta Road, Westlands, Apt 4C',
    city: 'Nairobi',
    postalCode: '00100',
    country: 'Kenya',
    paymentMethod: 'mpesa',
    mpesaNumber: '0712345678',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Formats each line item with quantity, product name, selected color, and exact size
    const itemsSummary = items
      .map((item) => `${item.quantity}x ${item.product.name} (Color: ${item.selectedColor.name}, Size: ${item.selectedSize || 'Standard'})`)
      .join('; ');

    const payload = {
      fullName: formData.fullName,
      full_name: formData.fullName,
      
      phoneNumber: formData.phone,
      phone_number: formData.phone,
      
      email: formData.email,
      
      town: formData.city,
      city: formData.city,
      
      streetAddress: formData.address,
      street_address: formData.address,
      
      paymentMethod: formData.paymentMethod,
      payment_method: formData.paymentMethod,
      
      totalAmount: total,
      total_amount: total,
      
      items: itemsSummary,
      itemsSummary: itemsSummary,
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        setOrderNumber(data.order_number || `SK-${Math.floor(100000 + Math.random() * 900000)}`);
        setOrderPlaced(true);
        onOrderComplete();
      } else {
        console.error('Order submission failed:', await response.text());
        alert('Failed to place order. Please try again.');
      }
    } catch (error) {
      console.error('Network error placing order:', error);
      alert('Could not connect to backend server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-[#EDE4D4] w-full max-w-2xl rounded-xl border border-[#D4C6B2] shadow-2xl overflow-hidden relative max-h-[92vh] flex flex-col text-[#241A1A]">
        
        {/* Header */}
        <div className="p-5 border-b border-[#D4C6B2] flex items-center justify-between bg-[#E5DBCA]">
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-serif text-lg font-semibold text-[#241A1A]">
                {orderPlaced ? 'Order Confirmation' : 'Express Checkout'}
              </h3>
              <span className="font-cursive text-xl text-[#5B1D2E]">Sorella Kenya</span>
            </div>
            <p className="text-xs text-[#5E5252]">
              {orderPlaced ? 'Thank you for shopping with Sorella Kenya' : 'Secure Kenyan & Global Atelier Dispatch'}
            </p>
          </div>
          <button
            onClick={orderPlaced ? handleResetAndClose : onClose}
            className="p-1.5 rounded-lg text-[#5E5252] hover:text-[#241A1A] hover:bg-[#DDD1BE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderPlaced ? (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-[#5B1D2E]/10 text-[#5B1D2E] mx-auto flex items-center justify-center">
              <CheckCircle className="w-10 h-10 stroke-[1.8]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#5B1D2E] font-semibold">
                Order #{orderNumber} Confirmed
              </span>
              <h2 className="font-serif text-xl font-bold text-[#241A1A] mt-2">
                Order Confirmation · Sorella Kenya
              </h2>
              <p className="text-xs text-[#5E5252]">
                Thank you for shopping with Sorella Kenya.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#E5DBCA] rounded-xl border border-[#D4C6B2] p-5 text-left text-xs space-y-3 max-w-md mx-auto">
              <div className="flex justify-between border-b border-[#D4C6B2] pb-2 font-medium text-[#241A1A]">
                <span>Recipient:</span>
                <span className="text-right text-[#5E5252]">{formData.fullName}, {formData.city}</span>
              </div>
              <div className="flex justify-between border-b border-[#D4C6B2] pb-2 font-medium text-[#241A1A]">
                <span>Payment:</span>
                <span className="text-right text-[#5B1D2E] font-semibold uppercase">{formData.paymentMethod}</span>
              </div>
              
              {/* Itemized list in receipt */}
              <div className="border-b border-[#D4C6B2] pb-2 space-y-1">
                <span className="font-semibold text-[#241A1A]">Items Ordered:</span>
                {items.map((item, i) => (
                  <div key={i} className="flex justify-between text-[#5E5252] text-[11px]">
                    <span>{item.quantity}x {item.product.name} ({item.selectedSize})</span>
                    <span className="font-mono">{formatKES(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between border-b border-[#D4C6B2] pb-2 font-medium text-[#241A1A]">
                <span>Estimated Delivery:</span>
                <span className="text-right text-[#241A1A] font-semibold">1–2 Days (Nairobi) / 2–3 Days Nationwide</span>
              </div>
              <div className="flex justify-between font-bold text-[#241A1A] pt-1">
                <span>Total Paid:</span>
                <span className="font-mono tabular-nums text-base text-[#5B1D2E]">{formatKES(total)}</span>
              </div>
            </div>

            <button
              onClick={handleResetAndClose}
              className="px-8 py-3 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold tracking-wider uppercase rounded-lg transition-colors cursor-pointer"
            >
              Back to Storefront
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            
            {/* Detailed Itemized Order Summary Box */}
            <div className="bg-[#E5DBCA] rounded-lg p-4 border border-[#D4C6B2] space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-[#D4C6B2] pb-2">
                <span className="font-semibold text-[#5B1D2E] uppercase tracking-wider">
                  Order Items ({items.reduce((s, i) => s + i.quantity, 0)})
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[#5E5252]">Total Due:</span>
                  <span className="font-mono font-bold text-base text-[#5B1D2E] tabular-nums">
                    {formatKES(total)}
                  </span>
                </div>
              </div>

              {/* Individual Item breakdown showing Size & Color */}
              <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                {items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-[#241A1A]">{item.product.name}</p>
                      <p className="text-[11px] text-[#5E5252]">
                        Color: <span className="font-medium text-[#241A1A]">{item.selectedColor.name}</span> | 
                        Size: <span className="font-semibold text-[#5B1D2E]">{item.selectedSize || 'One Size'}</span> | 
                        Qty: <span className="font-medium text-[#241A1A]">{item.quantity}</span>
                      </p>
                    </div>
                    <span className="font-mono font-semibold text-[#241A1A]">
                      {formatKES(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5B1D2E]">
                1. Delivery Location in Kenya
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[#5E5252] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white border border-[#D4C6B2] rounded-lg px-3 py-2 text-[#241A1A] focus:outline-none focus:border-[#5B1D2E]"
                  />
                </div>
                <div>
                  <label className="block text-[#5E5252] mb-1">Phone Number (M-Pesa SMS)</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#D4C6B2] rounded-lg px-3 py-2 text-[#241A1A] focus:outline-none focus:border-[#5B1D2E]"
                  />
                </div>
                <div>
                  <label className="block text-[#5E5252] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#D4C6B2] rounded-lg px-3 py-2 text-[#241A1A] focus:outline-none focus:border-[#5B1D2E]"
                  />
                </div>
                <div>
                  <label className="block text-[#5E5252] mb-1">Town / County</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white border border-[#D4C6B2] rounded-lg px-3 py-2 text-[#241A1A] focus:outline-none focus:border-[#5B1D2E]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[#5E5252] mb-1">Street Address / Estate / Landmark</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-white border border-[#D4C6B2] rounded-lg px-3 py-2 text-[#241A1A] focus:outline-none focus:border-[#5B1D2E]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3 pt-2 border-t border-[#D4C6B2]">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#5B1D2E]">
                2. Payment Method
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'mpesa' })}
                  className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'mpesa'
                      ? 'border-[#5B1D2E] bg-[#DECFA] font-medium text-[#241A1A] ring-1 ring-[#5B1D2E]'
                      : 'border-[#D4C6B2] text-[#5E5252] hover:border-[#5B1D2E]/40 bg-white'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-[#2E6B4F]" />
                  <span>Lipa na M-Pesa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'credit-card' })}
                  className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'credit-card'
                      ? 'border-[#5B1D2E] bg-[#DECFA] font-medium text-[#241A1A] ring-1 ring-[#5B1D2E]'
                      : 'border-[#D4C6B2] text-[#5E5252] hover:border-[#5B1D2E]/40 bg-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#5B1D2E]" />
                  <span>Card / Apple Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className={`p-3 rounded-lg border flex items-center gap-2 cursor-pointer transition-all ${
                    formData.paymentMethod === 'cod'
                      ? 'border-[#5B1D2E] bg-[#DECFA] font-medium text-[#241A1A] ring-1 ring-[#5B1D2E]'
                      : 'border-[#D4C6B2] text-[#5E5252] hover:border-[#5B1D2E]/40 bg-white'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#5B1D2E]" />
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {formData.paymentMethod === 'mpesa' && (
                <div className="p-3 bg-[#E5DBCA] rounded-lg border border-[#D4C6B2] text-xs space-y-1">
                  <p className="font-semibold text-[#241A1A]">M-Pesa STK Push Prompt</p>
                  <p className="text-[#5E5252]">
                    An instant PIN prompt will be sent directly to your phone ({formData.phone}) upon placing order.
                  </p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="pt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 text-xs font-medium text-[#5E5252] hover:text-[#241A1A] flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Bag</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-[#5B1D2E] hover:bg-[#481624] text-white text-xs font-semibold tracking-wider uppercase rounded-lg transition-all shadow-sm active:scale-[0.99] cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Confirming Order with Sorella Kenya...' : `Place Order · ${formatKES(total)}`}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};