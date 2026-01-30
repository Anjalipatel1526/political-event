
import React, { useState, useEffect } from 'react';

interface ScannerScreenProps {
  onBack: () => void;
}

const ScannerScreen: React.FC<ScannerScreenProps> = ({ onBack }) => {
  const [showGrant, setShowGrant] = useState(false);

  useEffect(() => {
    // Simulate a successful scan after 2 seconds
    const timer = setTimeout(() => {
      setShowGrant(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-charcoal text-white font-display h-screen overflow-hidden flex flex-col">
      <div className="relative z-50 flex items-center bg-charcoal/95 backdrop-blur-xl p-4 justify-between border-b border-white/10">
        <button onClick={onBack} className="flex size-12 shrink-0 items-center justify-start text-white/70 hover:text-white transition-colors">
          <span className="material-symbols-outlined cursor-pointer">arrow_back_ios</span>
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-white text-lg font-bold uppercase">Gate 1 Entry</h2>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
            <p className="text-[10px] text-white/50 font-bold tracking-[0.1em]">LIVE VALIDATION</p>
          </div>
        </div>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center rounded-full h-10 w-10 bg-white/5 border border-white/10">
            <span className="material-symbols-outlined text-[20px]">flashlight_on</span>
          </button>
        </div>
      </div>

      <div className="relative flex-1 bg-black overflow-hidden flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hall" 
            className="w-full h-full object-cover opacity-40 blur-sm" 
            src="https://picsum.photos/seed/hall/1000/1500" 
          />
        </div>
        <div className="absolute inset-0 z-10 scanner-overlay"></div>
        
        <div className="relative z-20 flex flex-col items-center gap-12">
          <div className="w-72 h-72 relative">
            <div className="absolute -top-2 -left-2 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-2xl"></div>
            <div className="absolute -top-2 -right-2 w-12 h-12 border-t-4 border-r-4 border-primary rounded-tr-2xl"></div>
            <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b-4 border-l-4 border-primary rounded-bl-2xl"></div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 border-b-4 border-r-4 border-primary rounded-br-2xl"></div>
            
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary/80 animate-bounce shadow-[0_0_15px_rgba(255,153,51,0.8)]"></div>
            
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <div className="w-24 h-24 border border-dashed border-white rounded-full"></div>
            </div>
          </div>
          <div className="bg-charcoal/80 backdrop-blur-xl px-8 py-3 rounded-full border border-white/10 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">center_focus_strong</span>
            <p className="text-white/90 text-sm font-semibold tracking-wide uppercase">Scan Attendee Ticket</p>
          </div>
        </div>

        {showGrant && (
          <div className="absolute top-8 left-0 right-0 z-40 flex justify-center px-6 pointer-events-none transition-all animate-bounce">
            <div className="w-full max-w-sm bg-green-500/20 backdrop-blur-2xl border border-green-500/40 text-white rounded-2xl p-5 flex items-center gap-4 shadow-2xl">
              <div className="size-14 bg-green-500 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-3xl font-bold">check_circle</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-xl text-white">Access Granted</h3>
                  <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-bold tracking-wider">VIP</span>
                </div>
                <p className="text-white/80 text-sm font-medium mt-0.5">Jane Doe • Gate 1 Entry</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-[280px] left-0 right-0 z-30">
        <div className="flex items-center justify-center gap-6 p-4">
          <button className="flex items-center justify-center rounded-2xl size-14 bg-charcoal/60 backdrop-blur-md text-white border border-white/10 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[24px]">photo_library</span>
          </button>
          <button className="flex items-center justify-center rounded-full size-24 bg-primary text-charcoal shadow-2xl ring-8 ring-white/5 active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-[44px] font-bold">qr_code_2</span>
          </button>
          <button className="flex items-center justify-center rounded-2xl size-14 bg-charcoal/60 backdrop-blur-md text-white border border-white/10 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[24px]">flip_camera_ios</span>
          </button>
        </div>
      </div>

      <div className="relative z-50 bg-charcoal rounded-t-[2.5rem] border-t border-white/5">
        <div className="flex h-8 w-full items-center justify-center">
          <div className="h-1.5 w-16 rounded-full bg-white/10"></div>
        </div>
        <div className="px-8 pb-10 pt-2">
          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Current Capacity Status</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-white text-4xl font-bold tracking-tighter">1,240</h2>
                <span className="text-white/30 text-lg font-medium">/ 5,000</span>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-lg flex items-center gap-1 mb-1">
                <span className="material-symbols-outlined text-sm font-bold">trending_up</span>
                <span className="text-xs font-bold">24.8%</span>
              </div>
              <p className="text-white/40 text-[10px] font-bold uppercase">Occupancy</p>
            </div>
          </div>
          <div className="w-full bg-white/5 h-4 rounded-full mb-10 p-1 border border-white/5">
            <div className="bg-primary h-full w-[24.8%] rounded-full relative overflow-hidden transition-all duration-1000">
              <div className="absolute inset-0 bg-white/20 mix-blend-overlay"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-5 px-4 rounded-2xl font-bold transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-primary">keyboard</span>
              <span className="text-sm">Manual Entry</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-2 bg-primary text-charcoal py-5 px-4 rounded-2xl font-extrabold shadow-lg shadow-primary/20 active:scale-[0.98]">
              <span className="material-symbols-outlined">receipt_long</span>
              <span className="text-sm">Entry Log</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerScreen;
