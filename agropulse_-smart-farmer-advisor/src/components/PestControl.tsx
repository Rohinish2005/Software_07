import React, { useState } from 'react';
import { Bug, Search, AlertTriangle, ShieldCheck, Zap, Info, Loader2, Camera, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { geminiService } from '../services/geminiService';
import { PestReport } from '../types';

const PestControl: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState('');
  const [report, setReport] = useState<PestReport | null>(null);

  const handleAnalyze = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const result = await geminiService.analyzePest(description);
      setReport(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Pest Monitor</h2>
          <p className="text-slate-500 font-medium">Detect and manage infestations with AI precision.</p>
        </div>
        <div className="flex gap-2">
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 border border-emerald-200">
              <ShieldCheck size={14} /> Active Protection
            </span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 Diagnostic Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium text-slate-700 leading-relaxed"
                placeholder="Describe the pests, leaf patterns, or discoloration you're seeing..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-3xl hover:border-emerald-400 hover:bg-emerald-50/10 transition-all group text-slate-400 hover:text-emerald-500">
                <Camera size={32} className="mb-2 transition-transform group-hover:scale-110" />
                <span className="text-xs font-bold uppercase tracking-widest">Upload Photo</span>
              </button>
              <button 
                onClick={handleAnalyze}
                disabled={loading || !description}
                className="flex flex-col items-center justify-center p-6 bg-emerald-500 rounded-3xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 text-slate-900 font-bold"
              >
                {loading ? <Loader2 className="animate-spin mb-2" /> : <Sparkles size={32} className="mb-2" />}
                <span className="text-xs font-bold uppercase tracking-widest">Analyze Now</span>
              </button>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Info className="text-amber-600" size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-900 mb-1 tracking-tight">Recent Regional Alert</h4>
              <p className="text-xs text-amber-700 leading-relaxed">
                Increased locust activity reported 50 miles North. Monitor borders of wheat fields closely for early signs of swarm clusters.
              </p>
            </div>
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {!report ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] border-4 border-dashed border-slate-100 rounded-[40px] flex flex-col items-center justify-center text-center p-12"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <Bug size={40} className="text-slate-300" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Diagnostic Empty</h3>
                <p className="text-slate-500 text-sm max-w-xs mt-2 italic font-serif">
                  Describe symptoms or upload leaf photos to start the AI infestation analysis.
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="report"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <Zap size={200} />
                </div>

                <div className="flex items-center gap-3 text-emerald-400 mb-8">
                  <ShieldCheck size={24} />
                  <span className="text-xs font-bold uppercase tracking-widest">AI Expert Diagnosis</span>
                </div>

                <div className="space-y-8 relative z-10">
                  <div>
                    <h4 className="text-3xl font-extrabold tracking-tighter text-white mb-2">{report.pestName}</h4>
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border
                      ${report.severity === 'high' ? 'bg-red-500/20 border-red-500 text-red-500' : 
                        report.severity === 'medium' ? 'bg-orange-500/20 border-orange-500 text-orange-500' : 
                        'bg-emerald-500/20 border-emerald-500 text-emerald-500'}`}
                    >
                      <AlertTriangle size={12} />
                      Severity: {report.severity}
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
                    <h5 className="text-[11px] font-bold text-slate-500 uppercase mb-4 tracking-[0.2em]">Treatment Strategy</h5>
                    <p className="text-lg font-serif italic text-slate-200 leading-relaxed mb-6">
                      "{report.recommendedAction}"
                    </p>
                    <button className="flex items-center gap-2 text-emerald-400 font-bold text-sm hover:translate-x-1 transition-transform group">
                      Order Specialized Bio-Treatment <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Impact Radius</p>
                      <p className="text-base font-bold text-slate-200">Approx. 2.5 Miles</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Spread Speed</p>
                      <p className="text-base font-bold text-slate-200">Moderate / Wind</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PestControl;
