
import React, { useState } from 'react';
import { Event, TicketTier } from '../types';

interface CheckoutScreenProps {
  event: Event;
  tier: TicketTier;
  onPay: () => void;
  onBack: () => void;
}

const CheckoutScreen: React.FC<CheckoutScreenProps> = ({ event, tier, onPay, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'net'>('upi');
  
  const subtotal = tier.price;
  const serviceFee = tier.price * 0.05;
  const tax = tier.price * 0.18;
  const total = subtotal + serviceFee + tax;

  return (
    <div className="min-h-screen bg-charcoal text-white flex flex-col">
      <header className="sticky top-0 z-50 flex items-center bg-charcoal p-4 border-b border-white/5 justify-between">
        <button onClick={onBack} className="text-white flex size-10 items-center justify-center hover:bg-white/10 rounded-full transition-colors">
          <span className="material-symbols-outlined !text-2xl">chevron_left</span>
        </button>
        <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Checkout</h2>
        <div className="size-10"></div>
      </header>

      <div className="flex flex-col gap-4 p-6 bg-charcoal/50 backdrop-blur-md">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-1">Final Step</p>
            <p className="text-white text-xl font-bold leading-none">Payment Selection</p>
          </div>
          <p className="text-gray-400 text-sm font-medium">3 of 3</p>
        </div>
        <div className="rounded-full bg-white/10 h-2.5 w-full overflow-hidden">
          <div className="h-full rounded-full bg-primary shadow-[0_0_15px_rgba(255,153,51,0.5)] transition-all duration-500" style={{ width: '100%' }}></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-6 pb-48">
        <div className="pt-2">
          <h3 className="text-white text-sm font-black uppercase tracking-widest mb-4">Order Summary</h3>
          <div className="flex items-stretch justify-between gap-4 rounded-2xl bg-charcoal-light p-4 border border-white/5 shadow-xl">
            <div className="flex flex-col gap-1 flex-1">
              <div className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 border border-primary/20 w-fit mb-1">
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider">{tier.category}</span>
              </div>
              <p className="text-white text-base font-bold leading-tight">{event.title}</p>
              <p className="text-gray-400 text-sm font-normal">Section A • VIP Row, Seat 12</p>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="material-symbols-outlined text-sm text-primary">calendar_today</span>
                <p className="text-gray-400 text-xs font-medium">{event.date} • 09:00 AM</p>
              </div>
            </div>
            <div className="w-20 h-20 bg-center bg-no-repeat bg-cover rounded-xl shrink-0 border border-white/10" style={{ backgroundImage: `url(${event.imageUrl})` }}></div>
          </div>
        </div>

        <div className="bg-charcoal-light/50 rounded-2xl p-5 border border-white/5 space-y-3">
          <div className="flex justify-between items-center text-sm">
            <p className="text-gray-400">{tier.name} (x1)</p>
            <p className="text-white font-medium">${subtotal.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center text-sm">
            <p className="text-gray-400">Service Fee</p>
            <p className="text-white font-medium">${serviceFee.toFixed(2)}</p>
          </div>
          <div className="flex justify-between items-center text-sm">
            <p className="text-gray-400">Tax (GST 18%)</p>
            <p className="text-white font-medium">${tax.toFixed(2)}</p>
          </div>
          <div className="h-px bg-white/10 my-1"></div>
          <div className="flex justify-between items-center">
            <p className="text-white font-bold">Total Amount</p>
            <p className="text-primary text-2xl font-black tracking-tight">${total.toFixed(2)}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary fill-1">verified_user</span>
            <h3 className="text-white text-sm font-black uppercase tracking-widest">Secure Payment</h3>
          </div>
          
          <div className="space-y-3">
            <div 
              onClick={() => setPaymentMethod('upi')}
              className={`flex flex-col border-2 rounded-2xl overflow-hidden transition-all cursor-pointer ${
                paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-white/10 bg-charcoal-light'
              }`}
            >
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === 'upi' ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-white/5 border border-white/10'}`}>
                    <span className={`material-symbols-outlined ${paymentMethod === 'upi' ? 'text-charcoal font-bold' : 'text-white'}`}>account_balance_wallet</span>
                  </div>
                  <div>
                    <p className="text-white text-base font-bold">UPI</p>
                    <p className="text-gray-400 text-xs">G-Pay, PhonePe, BHIM</p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-primary' : 'border-white/20'}`}>
                  {paymentMethod === 'upi' && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                </div>
              </div>
              {paymentMethod === 'upi' && (
                <div className="px-4 pb-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-primary text-[10px] font-black uppercase tracking-widest ml-1">Enter UPI ID</label>
                    <input className="w-full bg-charcoal border border-white/10 rounded-xl p-3.5 text-sm text-white placeholder:text-gray-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="username@bank" />
                  </div>
                </div>
              )}
            </div>

            <div 
              onClick={() => setPaymentMethod('card')}
              className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-white/10 bg-charcoal-light'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === 'card' ? 'bg-primary shadow-lg shadow-primary/30' : 'bg-white/5 border border-white/10'}`}>
                  <span className={`material-symbols-outlined ${paymentMethod === 'card' ? 'text-charcoal font-bold' : 'text-white'}`}>credit_card</span>
                </div>
                <div>
                  <p className="text-white text-base font-bold">Credit / Debit Card</p>
                  <p className="text-gray-400 text-xs">Visa, Mastercard, Amex</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-primary' : 'border-white/20'}`}>
                  {paymentMethod === 'card' && <div className="w-3 h-3 rounded-full bg-primary"></div>}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 py-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary fill-1">lock</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">SSL Secure</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary fill-1">shield</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">PCI Level 1</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-5 bg-charcoal/90 backdrop-blur-xl border-t border-white/10 z-30">
        <button 
          onClick={onPay}
          className="w-full bg-primary hover:brightness-110 active:scale-[0.98] text-charcoal font-black text-lg py-5 rounded-2xl flex items-center justify-center gap-3 shadow-[0_8px_30px_rgba(255,153,51,0.3)] transition-all"
        >
          <span className="material-symbols-outlined fill-1">lock</span>
          <span>Pay ${total.toFixed(2)} Now</span>
        </button>
        <div className="flex items-center justify-center gap-1 mt-4">
          <span className="material-symbols-outlined text-[12px] text-gray-500">info</span>
          <p className="text-center text-gray-500 text-[10px] font-medium">By paying, you agree to our Terms and Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutScreen;
