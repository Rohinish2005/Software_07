import React, { useState } from 'react';
import { Sprout, MapPin, Layers, Calendar, ChevronRight, Sparkles, Loader2, IndianRupee, Map as MapIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { geminiService } from '../services/geminiService';
import { Recommendation } from '../types';
import ReactMarkdown from 'react-markdown';

const Planner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    location: 'Punjab, India',
    landArea: 10,
    soilType: 'Loamy',
    season: 'Kharif'
  });
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await geminiService.getCropRecommendations(
        formData.location,
        formData.landArea,
        formData.soilType
      );
      setRecommendation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Crop Planner</h2>
        <p className="text-slate-500 font-medium">Use AI to determine the best crops for your land.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <MapPin size={14} /> Location
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                  placeholder="City, Region"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Layers size={14} /> Land Area (Acres)
                </label>
                <input
                  type="number"
                  value={formData.landArea}
                  onChange={(e) => setFormData({...formData, landArea: Number(e.target.value)})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <MapIcon size={14} /> Soil Type
                </label>
                <select 
                  value={formData.soilType}
                  onChange={(e) => setFormData({...formData, soilType: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                >
                  <option>Loamy</option>
                  <option>Sandy</option>
                  <option>Clay</option>
                  <option>Silt</option>
                  <option>Black Soil</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Calendar size={14} /> Season
                </label>
                <select 
                  value={formData.season}
                  onChange={(e) => setFormData({...formData, season: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                >
                  <option>Kharif (Monsoon)</option>
                  <option>Rabi (Winter)</option>
                  <option>Zaid (Summer)</option>
                </select>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <Sparkles size={20} />
                  <span>Generate AI Recommendation</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* AI Result */}
        <div className="bg-slate-900 text-white p-1 rounded-3xl overflow-hidden shadow-2xl">
          <div className="h-full bg-slate-900 p-8 rounded-[22px] flex flex-col">
            <div className="flex items-center gap-2 text-emerald-400 mb-6">
              <Sparkles size={18} />
              <span className="text-xs font-bold uppercase tracking-widest">AI Strategic Insights</span>
            </div>

            {!recommendation && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Sprout size={32} className="text-slate-500" />
                </div>
                <h4 className="text-xl font-bold text-slate-200">Ready to Analyze</h4>
                <p className="text-slate-400 text-sm max-w-xs mt-2">
                  Adjust your parameters and click generate to see AI-driven crop suggestions.
                </p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500 animate-pulse" />
                </div>
                <p className="text-slate-300 font-medium italic font-serif">Consulting agricultural data models...</p>
              </div>
            )}

            {recommendation && !loading && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar"
              >
                <div className="grid grid-cols-2 gap-4">
                   {recommendation.idealCrops.map((crop, i) => (
                    <div key={i} className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-slate-900">
                        {i + 1}
                      </div>
                      <span className="font-bold text-emerald-300">{crop}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 rounded-2xl p-6 space-y-4">
                  <div>
                    <h5 className="text-xs font-bold text-slate-500 uppercase mb-2 tracking-widest">Strategic Rationale</h5>
                    <p className="text-slate-200 leading-relaxed text-sm italic font-serif hover:text-white transition-colors">
                      "{recommendation.rationale}"
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/10">
                    <div>
                      <h5 className="text-xs font-bold text-slate-500 uppercase mb-1 tracking-widest">Expected Yield</h5>
                      <p className="text-lg font-bold text-emerald-400">{recommendation.potentialYield}</p>
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-500 uppercase mb-1 tracking-widest">Est. Profit</h5>
                      <p className="text-lg font-bold text-orange-400">{recommendation.estimatedRevenue}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 border-2 border-emerald-500/30 hover:bg-emerald-500 hover:text-slate-900 rounded-2xl transition-all font-bold text-emerald-400 group">
                  Download Detailed Farm Plan
                  <ChevronRight size={18} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;
