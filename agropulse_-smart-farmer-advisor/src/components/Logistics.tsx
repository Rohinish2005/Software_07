import React, { useState } from 'react';
import { Truck, Star, Phone, MapPin, ShieldCheck, Search, Filter, MessageSquare, ChevronRight, CheckCircle2, User } from 'lucide-react';
import { motion } from 'motion/react';
import { DriverProfile } from '../types';

const MOCK_DRIVERS: DriverProfile[] = [
  { id: '1', name: 'Rajinder Kumar', vehicleType: 'Heavy Truck (12T)', vehicleNumber: 'PB 10 AC 4522', rating: 4.9, phone: '+91 98765-43210', currentLocation: 'Ludhiana Mandi', isAvailable: true },
  { id: '2', name: 'Jaswinder Singh', vehicleType: 'Mini Truck (2T)', vehicleNumber: 'PB 08 BX 9102', rating: 4.7, phone: '+91 98765-43211', currentLocation: 'Amritsar', isAvailable: true },
  { id: '3', name: 'Manpreet Sodhi', vehicleType: 'Tractor Trolley', vehicleNumber: 'PB 12 GT 5561', rating: 4.5, phone: '+91 98765-43212', currentLocation: 'Local Farm Area', isAvailable: false },
  { id: '4', name: 'Gurpreet Brar', vehicleType: 'Heavy Truck (10T)', vehicleNumber: 'PB 01 KH 2234', rating: 4.8, phone: '+91 98765-43213', currentLocation: 'Jalandhar Bypass', isAvailable: true },
];

const Logistics: React.FC = () => {
  const [selectedDriver, setSelectedDriver] = useState<DriverProfile | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Market Logistics</h2>
          <p className="text-slate-500 font-medium italic font-serif text-lg">Connect with verified drivers for crop transport.</p>
        </div>
        <div className="flex bg-white border border-slate-200 rounded-2xl p-1 shadow-sm">
          <div className="flex items-center gap-2 px-4 py-2 text-emerald-600 bg-emerald-50 rounded-xl font-bold text-xs uppercase tracking-widest border border-emerald-100">
            <CheckCircle2 size={16} /> 12 Active Drivers
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-4 rounded-[32px] border border-slate-200 shadow-sm flex items-center gap-4">
             <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search drivers by location or vehicle type..."
                  className="w-full pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium"
                />
             </div>
             <button className="p-3 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all">
                <Filter size={18} />
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_DRIVERS.map((driver) => (
              <motion.div 
                key={driver.id}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedDriver(driver)}
                className={`group cursor-pointer bg-white p-6 rounded-[32px] border-2 transition-all relative overflow-hidden
                  ${selectedDriver?.id === driver.id ? 'border-emerald-500 shadow-xl' : 'border-slate-100 hover:border-emerald-200 hover:shadow-lg'}`}
              >
                {!driver.isAvailable && (
                  <div className="absolute top-0 right-0 p-4">
                    <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Busy</span>
                  </div>
                )}
                
                <div className="flex gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl 
                    ${driver.isAvailable ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    <User size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 leading-tight">{driver.name}</h4>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Star size={14} className="fill-amber-400 text-amber-400" />
                      <span className="text-sm font-bold text-slate-700">{driver.rating}</span>
                      <span className="text-slate-300 mx-1">•</span>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{driver.vehicleType}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-500">
                    <Truck size={16} className="text-emerald-500" />
                    <span className="text-sm font-bold text-slate-700">{driver.vehicleNumber}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500">
                    <MapPin size={16} className="text-blue-500" />
                    <span className="text-sm font-medium">{driver.currentLocation}</span>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                   <button className="flex-1 py-3 bg-slate-900 border border-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                     <MessageSquare size={14} /> Chat
                   </button>
                   <button className="flex-1 py-3 border border-emerald-500 text-emerald-600 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all">
                     View Route
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:-rotate-12 transition-transform duration-700">
                <ShieldCheck size={200} />
             </div>
             <div className="relative z-10">
               <h3 className="text-xl font-bold font-serif italic text-emerald-400 mb-6 tracking-tight">Verified Transport</h3>
               <p className="text-sm text-slate-300 leading-relaxed font-medium italic mb-8">
                 "All drivers in our network undergo thorough background checks and vehicle inspections. Your transport is fully insured against cargo damage or theft."
               </p>
               
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Safety Status</span>
                    <span className="text-xs font-black text-emerald-400 uppercase">Optimal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-400 w-full" />
                    </div>
                  </div>
               </div>
             </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-8 rounded-[40px] shadow-sm relative overflow-hidden">
             <div className="absolute -bottom-8 -right-8 opacity-20 rotate-12">
                <Truck size={120} className="text-amber-600" />
             </div>
             <h4 className="text-amber-900 font-bold mb-2 flex items-center gap-2">
               <Star size={16} className="fill-amber-500 text-amber-500" /> Driver of the Month
             </h4>
             <p className="text-amber-900/70 text-xs font-medium leading-relaxed mb-6">
               Jaswinder Singh completed 45 trips this month with zero delays and 100% customer satisfaction.
             </p>
             <button className="bg-amber-600 text-white px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-amber-700 transition-all">
               Call Jaswinder
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logistics;
