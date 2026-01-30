
import React from 'react';
import { Event, TicketTier } from '../types';

interface PassScreenProps {
  event: Event;
  tier: TicketTier;
  onBack: () => void;
}

const PassScreen: React.FC<PassScreenProps> = ({ event, tier, onBack }) => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-50 flex items-center bg-white dark:bg-charcoal p-4 border-b border-gray-100 dark:border-gray-800 justify-between">
        <button onClick={onBack} className="text-charcoal dark:text-white flex size-10 items-center justify-center">
          <span className="material-symbols-outlined">arrow_back_ios</span>
        </button>
        <h2 className="text-charcoal dark:text-white text-lg font-bold flex-1 text-center">Entry Pass</h2>
        <div className="w-10 flex items-center justify-end">
          <span className="material-symbols-outlined">share</span>
        </div>
      </header>

      <div className="p-4 flex flex-col gap-6 pb-12 flex-1">
        <div className="vip-card-gradient shadow-2xl rounded-2xl overflow-hidden border-2 border-primary/20">
          <div className="flex justify-between items-center px-6 pt-6">
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/30">
              <span className="material-symbols-outlined text-sm font-bold">verified</span>
              <span className="text-[10px] font-bold tracking-widest uppercase">Verified Access</span>
            </div>
            <div className="metallic-gold font-extrabold text-sm tracking-widest">VIP GOLD PASS</div>
          </div>

          <div className="px-6 pt-4">
            <h1 className="text-white text-2xl font-extrabold leading-tight tracking-tight">{event.title}</h1>
            <p className="text-gray-400 text-sm font-medium mt-1">{event.venue}</p>
          </div>

          <div className="flex flex-col items-center justify-center py-8 px-6">
            <div className="p-1.5 bg-gradient-to-br from-primary to-charcoal rounded-2xl shadow-xl">
              <div className="bg-white p-4 rounded-xl">
                <div className="w-60 h-60 bg-white flex items-center justify-center relative">
                   <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=UNITY-PASS-2024-SECURE" 
                    alt="Entry QR"
                    className="w-full h-full object-contain"
                   />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 p-1.5 rounded-sm shadow-sm border border-gray-100 backdrop-blur-sm">
                      <span className="material-symbols-outlined text-charcoal text-xl">security</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col items-center gap-1">
              <p className="text-white font-mono text-sm font-bold tracking-[0.25em]">#UB-2024-VIP-9921</p>
              <div className="flex items-center gap-1.5 text-primary">
                <span className="material-symbols-outlined text-[14px]">token</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Dynamic Security Active</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0 px-1 py-1">
            <div className="w-6 h-6 -ml-3 bg-background-light dark:bg-background-dark rounded-full"></div>
            <div className="flex-1 border-t-2 border-dashed border-gray-600/50 mx-2"></div>
            <div className="w-6 h-6 -mr-3 bg-background-light dark:bg-background-dark rounded-full"></div>
          </div>

          <div className="flex flex-wrap gap-4 p-6 pt-2">
            <div className="flex min-w-[90px] flex-1 flex-col gap-1">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Gate</p>
              <p className="text-white tracking-tight text-xl font-bold leading-tight">Elite 01</p>
            </div>
            <div className="flex min-w-[90px] flex-1 flex-col gap-1 border-l border-gray-700 pl-4">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Zone</p>
              <p className="text-white tracking-tight text-xl font-bold leading-tight">Front Row</p>
            </div>
            <div className="flex min-w-[90px] flex-1 flex-col gap-1 border-l border-gray-700 pl-4">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Row</p>
              <p className="text-white tracking-tight text-xl font-bold leading-tight">Gold-A</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-charcoal rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-charcoal dark:text-white text-base font-bold mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">event_available</span>
            Event Timeline
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-800 text-sm">
              <p className="text-gray-500 font-medium">Date</p>
              <p className="text-charcoal dark:text-white font-bold">{event.date}</p>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-50 dark:border-gray-800 text-sm">
              <p className="text-gray-500 font-medium">VIP Lounge Opens</p>
              <p className="text-charcoal dark:text-white font-bold">07:30 AM</p>
            </div>
            <div className="flex justify-between items-center text-sm">
              <p className="text-gray-500 font-medium">Keynote Start</p>
              <p className="text-charcoal dark:text-white font-bold">09:00 AM</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-4 bg-primary text-charcoal text-base font-extrabold shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined mr-2">wallet</span>
            <span className="uppercase tracking-wide">Add to Apple Wallet</span>
          </button>
          <button className="flex w-full cursor-pointer items-center justify-center rounded-xl h-14 px-4 bg-white dark:bg-charcoal text-charcoal dark:text-white border-2 border-gray-200 dark:border-gray-700 font-bold">
            <span className="material-symbols-outlined mr-2">download</span>
            <span>Save Offline PDF</span>
          </button>
        </div>
      </div>

      <div className="mt-auto bg-gray-100 dark:bg-charcoal p-4 text-center border-t border-gray-200 dark:border-gray-800">
        <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-xs text-primary">verified_user</span>
          Highly Secure • One-Time Entry
        </p>
      </div>
    </div>
  );
};

export default PassScreen;
