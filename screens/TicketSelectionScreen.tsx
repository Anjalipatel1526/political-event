
import React from 'react';
import { TicketTier } from '../types';
import { TICKET_TIERS } from '../constants';

interface TicketSelectionScreenProps {
  selectedTier: TicketTier | null;
  onSelectTier: (tier: TicketTier) => void;
  onContinue: () => void;
  onBack: () => void;
}

const TicketSelectionScreen: React.FC<TicketSelectionScreenProps> = ({ selectedTier, onSelectTier, onContinue, onBack }) => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-charcoal-dark overflow-y-auto pb-36">
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-charcoal/80 backdrop-blur-md border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center p-4 justify-between">
          <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-charcoal dark:text-white">Select Ticket</h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-6">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-charcoal dark:text-white">Choose your tier</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Role-based access selection</p>
          </div>
          <p className="text-sm font-semibold text-primary">Step 1/3</p>
        </div>
        <div className="rounded-full bg-gray-200 dark:bg-white/10 h-1.5 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '33%' }}></div>
        </div>
      </div>

      <div className="space-y-6 px-6">
        {TICKET_TIERS.map(tier => {
          const isSelected = selectedTier?.id === tier.id;
          const isInviteOnly = tier.status === 'Invite Only';

          return (
            <div 
              key={tier.id}
              onClick={() => onSelectTier(tier)}
              className={`relative flex flex-col rounded-2xl border transition-all cursor-pointer ${
                isSelected 
                  ? 'border-primary ring-2 ring-primary/50 bg-white dark:bg-charcoal shadow-xl' 
                  : 'border-gray-100 dark:border-white/5 bg-white dark:bg-charcoal shadow-sm'
              } ${isInviteOnly ? 'opacity-80 grayscale-[0.5]' : 'active:scale-[0.98]'} overflow-hidden`}
            >
              {tier.recommended && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full shadow-md flex items-center gap-1 uppercase tracking-tighter">
                    <span className="material-symbols-outlined text-[14px] leading-none">verified</span> Recommended
                  </span>
                </div>
              )}
              
              <div 
                className="w-full h-24 bg-center bg-no-repeat bg-cover opacity-80" 
                style={{ backgroundImage: `url(${tier.bannerUrl})` }}
              >
                <div className="w-full h-full bg-gradient-to-t from-white dark:from-charcoal to-transparent"></div>
              </div>

              <div className="p-5 -mt-10 relative">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${isSelected ? 'text-primary' : 'text-gray-400'}`}>
                      {tier.category}
                    </p>
                    <h4 className={`text-xl font-bold ${isInviteOnly ? 'text-gray-500' : 'text-charcoal dark:text-white'}`}>{tier.name}</h4>
                  </div>
                  <div className="text-right">
                    {isInviteOnly ? (
                      <p className="text-sm font-bold text-gray-400">Invite Only</p>
                    ) : (
                      <>
                        <p className="text-xl font-bold text-charcoal dark:text-white">${tier.price.toFixed(2)}</p>
                        <span className={`text-[10px] font-bold uppercase ${tier.status === 'Available' ? 'text-green-500' : 'text-primary'}`}>{tier.status}</span>
                      </>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.perks.map((perk, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                      <span className="material-symbols-outlined text-primary text-lg">
                        {isInviteOnly ? 'mail' : 'check_circle'}
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>

                <button className={`w-full h-12 border-2 rounded-xl font-bold transition-all flex items-center justify-center ${
                  isSelected 
                    ? 'bg-charcoal dark:bg-white text-white dark:text-charcoal border-transparent' 
                    : 'border-gray-100 dark:border-white/10 hover:border-primary/50 text-charcoal dark:text-white'
                }`}>
                  {isInviteOnly ? 'Request Invitation' : isSelected ? 'Selected' : `Select ${tier.category}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 dark:bg-charcoal/95 backdrop-blur-xl border-t border-gray-100 dark:border-white/10 p-4 pb-8 z-50">
        <div className="flex gap-4 items-center">
          <div className="flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Selected Total</p>
            <p className="text-2xl font-black text-charcoal dark:text-white">${selectedTier ? selectedTier.price.toFixed(2) : '0.00'}</p>
          </div>
          <button 
            onClick={onContinue}
            disabled={!selectedTier}
            className={`flex-[1.5] h-14 rounded-2xl font-black text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 ${
              selectedTier ? 'bg-primary text-white shadow-primary/30' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Continue
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketSelectionScreen;
