import React from 'react';
import { Cloud, Thermometer, Droplets, Wind, Sun, CloudRain, CloudLightning, MapPin, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

const WeatherCenter: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" />
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Weather Forecast</h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <MapPin size={16} className="text-emerald-500" />
            Ludhiana, Punjab • Updated 5m ago
          </p>
        </div>
        <div className="text-right relative z-10">
           <div className="flex items-center gap-4">
              <Sun className="text-amber-500" size={48} />
              <div>
                <p className="text-4xl font-black text-slate-900 tracking-tighter">32°C</p>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Sunny Day</p>
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Weekly Forecast */}
          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold mb-8 tracking-tight">Next 7 Days</h3>
            <div className="grid grid-cols-7 gap-4">
              {[
                { day: 'Mon', icon: Sun, temp: '32°', color: 'text-amber-500' },
                { day: 'Tue', icon: Cloud, temp: '30°', color: 'text-slate-400' },
                { day: 'Wed', icon: CloudRain, temp: '28°', color: 'text-blue-500' },
                { day: 'Thu', icon: CloudLightning, temp: '26°', color: 'text-indigo-500' },
                { day: 'Fri', icon: Sun, temp: '31°', color: 'text-amber-500' },
                { day: 'Sat', icon: Sun, temp: '34°', color: 'text-amber-500' },
                { day: 'Sun', icon: Sun, temp: '35°', color: 'text-amber-500' },
              ].map((d, i) => (
                <div key={i} className="flex flex-col items-center p-4 rounded-3xl hover:bg-slate-50 transition-colors cursor-pointer group">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">{d.day}</p>
                  <d.icon className={`${d.color} mb-4 transition-transform group-hover:scale-110`} size={32} />
                  <p className="text-lg font-black text-slate-900">{d.temp}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <Navigation size={200} className="rotate-45" />
             </div>
             <h3 className="text-2xl font-bold mb-4 tracking-tighter italic font-serif text-emerald-400">AI Weather Note</h3>
             <p className="text-lg text-slate-300 leading-relaxed font-medium italic">
                "Heavy rainfall expected this Wednesday. AI suggests delaying fertilizer application by 48 hours to prevent nitrogen leaching. Monitor drainage in Plot B."
             </p>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
             <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-slate-400">Environment Details</h4>
             <div className="space-y-6">
               {[
                 { label: 'Humidity', value: '42%', icon: Droplets, color: 'text-blue-500' },
                 { label: 'UV Index', value: '7 (High)', icon: Sun, color: 'text-amber-500' },
                 { label: 'Wind Speed', value: '14 km/h', icon: Wind, color: 'text-emerald-500' },
                 { label: 'Rain Prob.', value: '5%', icon: CloudRain, color: 'text-indigo-500' },
               ].map(stat => (
                 <div key={stat.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <stat.icon className={stat.color} size={20} />
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{stat.label}</span>
                    </div>
                    <span className="text-sm font-black text-slate-900">{stat.value}</span>
                 </div>
               ))}
             </div>
           </div>

           <div className="bg-emerald-500 p-8 rounded-[40px] shadow-lg shadow-emerald-500/20 relative group overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-20 transition-transform group-hover:scale-125">
                <Sun size={120} />
             </div>
             <h4 className="text-slate-900 font-bold mb-2">Ideal Farming Time</h4>
             <p className="text-slate-900/70 text-xs font-medium leading-relaxed mb-6">
               Conditions are perfect for harvesting wheat and preparing soil for next rotation.
             </p>
             <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all">
               Update Schedule
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCenter;
