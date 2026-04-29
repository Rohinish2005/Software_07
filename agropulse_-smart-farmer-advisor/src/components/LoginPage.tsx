import React from 'react';
import { Sprout, ShieldCheck, TrendingUp, Bug, ArrowRight } from 'lucide-react';
import { loginWithGoogle } from '../lib/firebase';
import { motion } from 'motion/react';

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/20 blur-[120px] rounded-full -mr-64 -mt-64 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full -ml-64 -mb-64" />

      <div className="max-w-md w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 border border-slate-800 p-10 rounded-[40px] shadow-2xl text-center"
        >
          <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/20 rotate-3 transform transition-transform hover:rotate-0 cursor-pointer">
            <Sprout size={40} className="text-white" />
          </div>

          <h1 className="text-4xl font-extrabold text-white tracking-tighter mb-2">AgroPulse</h1>
          <p className="text-slate-400 font-medium mb-10">Empowering farmers with AI-driven intelligence.</p>

          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-emerald-500/30 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white uppercase tracking-wider">Secure Analysis</p>
                <p className="text-xs text-slate-500">Bank-grade data protection</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-colors group">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white uppercase tracking-wider">Yield Prediction</p>
                <p className="text-xs text-slate-500">Machine learning algorithms</p>
              </div>
            </div>
          </div>

          <button 
            onClick={loginWithGoogle}
            className="w-full py-5 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl group overflow-hidden relative"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            <span>Continue with Google</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="mt-8 text-xs text-slate-500 font-medium">
            By continuing, you agree to our <span className="text-slate-400 cursor-pointer hover:underline">Terms of Service</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
