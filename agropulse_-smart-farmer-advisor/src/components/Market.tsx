import React, { useState, useEffect } from 'react';
import { TrendingUp, BarChart3, Globe, Zap, ArrowUpRight, ArrowDownRight, Minus, Loader2, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { motion } from 'motion/react';
import { geminiService } from '../services/geminiService';

const Market: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('Rice');
  const [predictionData, setPredictionData] = useState<any[]>([]);

  const crops = ['Rice', 'Wheat', 'Maize', 'Soybeans', 'Potato', 'Sugarcane'];

  useEffect(() => {
    const fetchPredictions = async () => {
      setLoading(true);
      try {
        const data = await geminiService.getMarketPredictor(selectedCrop);
        setPredictionData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchPredictions();
  }, [selectedCrop]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Market Intelligence</h2>
          <p className="text-slate-500 font-medium">Real-time local pricing and AI trend forecasting.</p>
        </div>
        <div className="flex bg-slate-900/5 p-1 rounded-2xl gap-1">
          {crops.slice(0, 4).map(crop => (
            <button
              key={crop}
              onClick={() => setSelectedCrop(crop)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all
                ${selectedCrop === crop ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {crop}
            </button>
          ))}
          <button className="px-3 py-2 text-slate-400 hover:text-slate-900 transition-colors">
            <Filter size={14} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Prediction */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm flex flex-col min-h-[450px]">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-emerald-500" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Price Projection</h3>
                <p className="text-sm font-medium text-slate-400 uppercase tracking-tighter italic">Source: AI Global Market Analysis</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={12} /> Live Predicton
            </div>
          </div>

          <div className="flex-1 w-full relative">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Loader2 className="animate-spin text-emerald-500 mb-4" size={32} />
                <p className="text-sm font-medium text-slate-400 italic font-serif">Synthesizing macro-economic vectors...</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={predictionData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '16px' }}
                    cursor={{ stroke: '#10b981', strokeWidth: 2, strokeDasharray: '5 5' }}
                  />
                  <Area type="step" dataKey="price" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorPrice)" animationDuration={2000} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Global Market Stats */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-xl relative overflow-hidden group">
            <div className="absolute -bottom-10 -right-10 opacity-30 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Globe size={240} className="text-emerald-500" />
            </div>
            <h3 className="text-lg font-bold mb-8 tracking-tight font-serif italic text-emerald-400 uppercase">Regional Mandi Prices</h3>
            <div className="space-y-4">
              {[
                { market: 'Amritsar', price: '₹2,450', diff: '+2.1%', up: true },
                { market: 'Chandigarh', price: '₹2,380', diff: '-0.5%', up: false },
                { market: 'Delhi (Central)', price: '₹2,510', diff: '+1.8%', up: true },
                { market: 'Ludhiana', price: '₹2,420', diff: '0.0%', up: null },
              ].map((m) => (
                <div key={m.market} className="bg-white/5 border border-white/10 p-5 rounded-3xl flex items-center justify-between hover:bg-white/10 transition-colors">
                  <div>
                    <p className="text-sm font-bold text-slate-100">{m.market}</p>
                    <p className="text-xs text-slate-500 font-medium tracking-tight">Per Quintal</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-black text-slate-50 text-shadow-sm">{m.price}</p>
                    <div className="flex items-center gap-1 justify-end">
                      {m.up === true ? <ArrowUpRight size={14} className="text-emerald-400" /> : m.up === false ? <ArrowDownRight size={14} className="text-red-400" /> : <Minus size={14} className="text-slate-400" />}
                      <span className={`text-[10px] font-bold ${m.up === true ? 'text-emerald-400' : m.up === false ? 'text-red-400' : 'text-slate-400'}`}>{m.diff}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border-2 border-slate-900 p-8 rounded-[40px] shadow-[8px_8px_0px_#0f172a]">
             <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Inventory Status</h4>
             <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl font-black text-slate-900">420</span>
                <span className="text-sm font-bold text-slate-500 mb-1">Tons Stored</span>
             </div>
             <p className="text-xs text-slate-500 font-medium leading-normal mb-6">
                Predicted price peak in **45 days**. AI suggests holding 60% of current inventory.
             </p>
             <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-2xl transition-all flex items-center justify-center gap-2">
               Sell via Agri-Connect <ChevronRight size={16} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Market;
