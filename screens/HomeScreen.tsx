
import React from 'react';
import { Event } from '../types';
import { MOCK_EVENTS } from '../constants';

interface HomeScreenProps {
  onSelectEvent: (event: Event) => void;
  onNavigateAdmin: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectEvent, onNavigateAdmin }) => {
  return (
    <div className="pb-24">
      <header className="sticky top-0 z-50 bg-charcoal/95 dark:bg-charcoal/95 backdrop-blur-xl px-4 py-4 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="bg-saffron/10 p-2 rounded-lg">
            <span className="material-symbols-outlined text-saffron block">location_on</span>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-bold">Current HQ</p>
            <div className="flex items-center gap-1">
              <h2 className="text-white text-sm font-bold leading-tight">Washington, D.C.</h2>
              <span className="material-symbols-outlined text-xs text-saffron">expand_more</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onNavigateAdmin}
            className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-charcoal-light border border-white/10 shadow-lg"
          >
            <span className="material-symbols-outlined text-white">shield</span>
            <span className="absolute -top-0.5 -right-0.5 size-3 bg-saffron rounded-full border-2 border-charcoal"></span>
          </button>
        </div>
      </header>

      <main>
        <div className="px-4 py-6 bg-gradient-to-b from-charcoal to-transparent">
          <div className="flex gap-2">
            <label className="flex flex-1 h-12">
              <div className="flex w-full flex-1 items-stretch rounded-xl bg-charcoal-light border border-white/5 shadow-inner focus-within:border-saffron/50 transition-colors">
                <div className="text-gray-400 flex items-center justify-center pl-4">
                  <span className="material-symbols-outlined text-xl">search</span>
                </div>
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 text-white placeholder:text-gray-500 px-3 text-sm font-medium" 
                  placeholder="Search rallies & summits..."
                />
              </div>
            </label>
            <button className="flex size-12 items-center justify-center rounded-xl bg-charcoal-light border border-white/5 text-saffron hover:bg-saffron hover:text-charcoal transition-all">
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
        </div>

        <section>
          <div className="px-4 flex items-center justify-between mb-4">
            <h2 className="text-white text-xl font-extrabold tracking-tight">Mega Rallies</h2>
            <span className="text-[10px] text-saffron font-bold uppercase tracking-widest bg-saffron/10 px-2 py-1 rounded">LIVE NOW</span>
          </div>
          <div className="flex overflow-x-auto custom-scrollbar gap-4 px-4 pb-4">
            {MOCK_EVENTS.filter(e => e.isLive).map(event => (
              <div 
                key={event.id}
                onClick={() => onSelectEvent(event)}
                className="flex-none w-[85vw] max-w-[400px] aspect-[16/10] rounded-2xl relative overflow-hidden group border border-white/10 cursor-pointer transition-transform active:scale-[0.98]"
              >
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${event.imageUrl})` }}></div>
                <div className="absolute inset-0 banner-gradient"></div>
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <div className="mb-auto">
                    <span className="inline-block bg-saffron text-charcoal text-[10px] font-black px-2 py-1 rounded-sm uppercase tracking-tighter">Primary Choice</span>
                  </div>
                  <h3 className="text-white text-2xl font-black leading-tight mb-1">{event.title}</h3>
                  <div className="flex items-center gap-3 text-white/70 text-xs font-semibold">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">calendar_today</span> {event.date}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">location_on</span> {event.location}</span>
                  </div>
                  <button className="mt-4 w-full bg-white text-charcoal py-2.5 rounded-lg font-bold text-sm tracking-wide">SECURE PASS</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 px-4">
           <div className="flex gap-3 overflow-x-auto custom-scrollbar">
              <div className="flex h-10 shrink-0 items-center gap-x-2 rounded-xl bg-saffron px-5 border border-saffron shadow-lg shadow-saffron/20">
                <p className="text-charcoal text-xs font-black uppercase tracking-wider">All Events</p>
              </div>
              <div className="flex h-10 shrink-0 items-center gap-x-2 rounded-xl bg-charcoal-light px-5 border border-white/10">
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full"></div>
                <p className="text-white text-xs font-bold uppercase tracking-wider">Rallies</p>
              </div>
              <div className="flex h-10 shrink-0 items-center gap-x-2 rounded-xl bg-charcoal-light px-5 border border-white/10">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                <p className="text-white text-xs font-bold uppercase tracking-wider">Conferences</p>
              </div>
           </div>
        </section>

        <section className="mt-8 px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-xl font-extrabold tracking-tight">Recommended</h2>
            <button className="text-saffron text-xs font-black uppercase tracking-widest">See All</button>
          </div>
          <div className="flex flex-col gap-4">
            {MOCK_EVENTS.map(event => (
              <div 
                key={event.id}
                onClick={() => onSelectEvent(event)}
                className="flex gap-4 p-4 bg-charcoal-light rounded-2xl border border-white/5 hover:border-saffron/30 transition-all cursor-pointer"
              >
                <div className="w-24 h-24 rounded-xl bg-center bg-cover flex-shrink-0 relative overflow-hidden border border-white/10" style={{ backgroundImage: `url(${event.imageUrl})` }}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  {event.ward && <div className="absolute top-1.5 left-1.5 bg-charcoal px-1.5 py-0.5 rounded text-[8px] font-black text-white uppercase border border-white/20">{event.ward}</div>}
                  {event.category === 'Conferences' && <div className="absolute top-1.5 left-1.5 bg-charcoal px-1.5 py-0.5 rounded text-[8px] font-black text-white uppercase border border-white/20">Debate</div>}
                </div>
                <div className="flex flex-col justify-between py-0.5 flex-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-white text-base font-bold leading-tight line-clamp-1">{event.title}</h3>
                      <span className="material-symbols-outlined text-gray-500 text-lg">bookmark</span>
                    </div>
                    <p className="text-saffron text-[10px] font-black mt-1 uppercase tracking-wider">SUN, OCT 27 • 2:00 PM</p>
                    <p className="text-gray-400 text-xs mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">location_on</span> {event.location}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-white text-sm font-black">${event.price.toFixed(2)} {event.price === 0 && <span className="text-[9px] text-gray-500 font-bold ml-1 uppercase">Free Entry</span>}</span>
                    <button className="bg-saffron text-charcoal text-[10px] font-black px-4 py-2 rounded-lg uppercase tracking-tighter">Register</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-charcoal/90 backdrop-blur-2xl border-t border-white/10 px-8 py-3 flex justify-between items-center z-50">
        <div className="flex flex-col items-center gap-1 text-saffron">
          <span className="material-symbols-outlined fill-1">home</span>
          <span className="text-[9px] font-black uppercase tracking-tighter">Home</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-500">
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="text-[9px] font-bold uppercase tracking-tighter">Tickets</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-500">
          <div className="relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 size-1.5 bg-saffron rounded-full"></span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-tighter">Alerts</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-500">
          <span className="material-symbols-outlined">shield_person</span>
          <span className="text-[9px] font-bold uppercase tracking-tighter">ID Card</span>
        </div>
      </nav>
    </div>
  );
};

export default HomeScreen;
