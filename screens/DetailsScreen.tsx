
import React from 'react';
import { Event } from '../types';

interface DetailsScreenProps {
  event: Event;
  onBook: () => void;
  onBack: () => void;
}

const DetailsScreen: React.FC<DetailsScreenProps> = ({ event, onBook, onBack }) => {
  return (
    <div className="relative min-h-screen bg-white dark:bg-charcoal-dark overflow-x-hidden pb-32">
      <div className="sticky top-0 z-50 flex items-center bg-white/90 dark:bg-charcoal/90 backdrop-blur-md p-4 border-b border-gray-200 dark:border-white/10 justify-between">
        <button onClick={onBack} className="flex size-10 shrink-0 items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined text-2xl font-bold">arrow_back_ios</span>
        </button>
        <h2 className="text-lg font-extrabold uppercase tracking-widest flex-1 text-center">Event Details</h2>
        <div className="flex w-10 items-center justify-end">
          <span className="material-symbols-outlined text-2xl">share</span>
        </div>
      </div>

      <div className="px-0 sm:px-4 sm:py-3">
        <div 
          className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden min-h-[300px] sm:rounded-2xl shadow-xl" 
          style={{ 
            backgroundImage: `linear-gradient(to bottom, rgba(34,34,34,0) 40%, rgba(34,34,34,0.9) 100%), url(${event.imageUrl})` 
          }}
        >
          <div className="p-6">
            <span className="bg-primary text-charcoal-dark text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">Official Rally</span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-8">
        <h1 className="text-charcoal dark:text-white tracking-tight text-[36px] font-black leading-[1.1]">{event.title}</h1>
      </div>

      <div className="flex items-center gap-4 bg-transparent px-5 py-6 justify-between border-b border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-4">
          <div className="bg-charcoal rounded-2xl h-14 w-14 flex items-center justify-center border-2 border-primary/20">
            <span className="material-symbols-outlined text-primary text-3xl">verified</span>
          </div>
          <div>
            <p className="text-charcoal dark:text-white text-lg font-extrabold leading-tight">Progressive Alliance Party</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-primary text-base font-bold">verified</span>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Verified Organization</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex px-5 gap-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center bg-charcoal dark:bg-white/10 rounded-xl">
            <span className="material-symbols-outlined text-primary text-xl">calendar_today</span>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Date</p>
            <span className="text-sm font-extrabold">{event.date}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center bg-charcoal dark:bg-white/10 rounded-xl">
            <span className="material-symbols-outlined text-primary text-xl">schedule</span>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Time</p>
            <span className="text-sm font-extrabold">10 AM - 4 PM</span>
          </div>
        </div>
      </div>

      <div className="px-5 py-4">
        <div className="bg-charcoal dark:bg-charcoal/50 rounded-2xl p-6 shadow-2xl">
          <p className="text-xs font-black text-primary/80 mb-4 uppercase tracking-[0.3em] text-center">Countdown to Unity</p>
          <div className="flex gap-4">
            <div className="flex grow basis-0 flex-col items-center gap-2">
              <p className="text-white text-3xl font-black tabular-nums">04</p>
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest">Days</p>
            </div>
            <div className="w-px h-10 bg-gray-700 self-center"></div>
            <div className="flex grow basis-0 flex-col items-center gap-2">
              <p className="text-white text-3xl font-black tabular-nums">12</p>
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest">Hours</p>
            </div>
            <div className="w-px h-10 bg-gray-700 self-center"></div>
            <div className="flex grow basis-0 flex-col items-center gap-2">
              <p className="text-white text-3xl font-black tabular-nums">30</p>
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest">Mins</p>
            </div>
            <div className="w-px h-10 bg-gray-700 self-center"></div>
            <div className="flex grow basis-0 flex-col items-center gap-2">
              <p className="text-white text-3xl font-black tabular-nums">45</p>
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest">Secs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-8">
        <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
          <span className="w-8 h-1.5 bg-primary rounded-full"></span>
          About the Event
        </h3>
        <p className="text-charcoal/80 dark:text-gray-300 text-base leading-[1.7] font-medium">
          {event.description} Experience keynote addresses from national leaders and participate in the future of our democracy.
        </p>
      </div>

      <div className="px-5 py-8 bg-charcoal dark:bg-charcoal-dark/50">
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-2xl font-black text-white flex items-center gap-2">
            <span className="w-8 h-1.5 bg-primary rounded-full"></span>
            Speakers
          </h3>
          <button className="text-primary text-xs font-black uppercase tracking-widest border-b-2 border-primary pb-1">See All</button>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
          {event.speakers.map(speaker => (
            <div key={speaker.id} className="flex flex-col items-center min-w-[140px] text-center group">
              <div className="w-28 h-28 rounded-2xl bg-gray-800 ring-4 ring-primary/10 group-hover:ring-primary transition-all duration-300 mb-4 bg-cover bg-center overflow-hidden grayscale group-hover:grayscale-0 shadow-lg" style={{ backgroundImage: `url(${speaker.imageUrl})` }}></div>
              <p className="font-extrabold text-white text-base leading-tight">{speaker.name}</p>
              <p className="text-[10px] text-primary mt-1.5 uppercase font-black tracking-widest">{speaker.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 py-10">
        <h3 className="text-2xl font-black mb-6 flex items-center gap-2 text-charcoal dark:text-white">
          <span className="w-8 h-1.5 bg-primary rounded-full"></span>
          Venue
        </h3>
        <div className="relative w-full h-56 rounded-3xl overflow-hidden mb-6 shadow-xl ring-1 ring-black/5">
          <div className="w-full h-full bg-gray-200 bg-cover bg-center grayscale contrast-125 opacity-80" style={{ backgroundImage: `url(https://picsum.photos/seed/map/800/600)` }}></div>
          <div className="absolute inset-0 bg-primary/10"></div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-charcoal text-primary p-4 rounded-2xl shadow-[0_0_30px_rgba(255,153,51,0.4)] animate-bounce">
              <span className="material-symbols-outlined text-3xl font-bold">location_on</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="font-black text-xl text-charcoal dark:text-white">{event.venue}</p>
            <p className="text-sm text-gray-500 font-bold mt-1">{event.location}</p>
          </div>
          <button className="bg-charcoal text-white dark:bg-white dark:text-charcoal font-black px-5 py-3 rounded-2xl text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg">
            <span className="material-symbols-outlined text-sm">directions</span>
            Navigate
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-charcoal-dark/95 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 p-6 pb-10 z-50 max-w-md mx-auto">
        <div className="flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">Admission</p>
            <p className="text-xl font-black text-charcoal dark:text-white">General</p>
          </div>
          <button 
            onClick={onBook}
            className="bg-primary hover:brightness-110 text-charcoal font-black py-5 px-12 rounded-2xl shadow-xl flex-1 text-base uppercase tracking-[0.1em] active:scale-[0.98] transition-all"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsScreen;
