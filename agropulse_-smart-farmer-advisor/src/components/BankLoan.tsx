import React, { useState, useEffect } from 'react';
import { IndianRupee as Wallet, CreditCard, Clock, CheckCircle2, AlertCircle, Sparkles, Loader2, Landmark, Plus } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, query, where, getDocs, orderBy, Timestamp } from 'firebase/firestore';
import { LoanRequest } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const BankLoan: React.FC = () => {
  const [loans, setLoans] = useState<LoanRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    amount: 50000,
    purpose: 'Seeds and Fertilizer',
    term: 12
  });

  const GUEST_ID = 'guest_farmer_123';

  const fetchLoans = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'loans'), 
        where('userId', '==', GUEST_ID),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const fetchedLoans: LoanRequest[] = [];
      querySnapshot.forEach((doc) => {
        fetchedLoans.push({ id: doc.id, ...doc.data() } as LoanRequest);
      });
      setLoans(fetchedLoans);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'loans');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const newLoan = {
        userId: GUEST_ID,
        amount: formData.amount,
        purpose: formData.purpose,
        status: 'pending' as const,
        repaymentTerm: formData.term,
        createdAt: Date.now()
      };
      
      await addDoc(collection(db, 'loans'), newLoan);
      setShowForm(false);
      fetchLoans();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'loans');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Financing & Loans</h2>
          <p className="text-slate-500 font-medium font-serif italic text-lg">Invest in your harvest growth.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
        >
          {showForm ? 'Cancel Request' : <><Plus size={20} /> Apply for Loan</>}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {showForm && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white p-8 rounded-[40px] border-2 border-emerald-500/10 shadow-xl overflow-hidden"
              >
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Landmark className="text-emerald-500" /> New Application
                </h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Amount (₹)</label>
                    <input 
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Repayment Term (Months)</label>
                    <select 
                      value={formData.term}
                      onChange={(e) => setFormData({...formData, term: Number(e.target.value)})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-emerald-500/20 font-bold"
                    >
                      <option value={6}>6 Months</option>
                      <option value={12}>12 Months</option>
                      <option value={24}>24 Months</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Purpose of Loan</label>
                    <textarea 
                      value={formData.purpose}
                      onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium"
                      placeholder="e.g. Purchasing hybrid seeds and modern irrigation components"
                    />
                  </div>
                  <button 
                    disabled={submitting}
                    className="md:col-span-2 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {submitting ? <Loader2 className="animate-spin" /> : <><Sparkles size={20} className="text-emerald-400" /> Submit Application</>}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-white border border-slate-200 rounded-[40px] shadow-sm overflow-hidden min-h-[400px]">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Application History</h3>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase border border-amber-100">AI Verified Profiles Only</span>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {loading ? (
                <div className="flex items-center justify-center h-64">
                  <Loader2 className="animate-spin text-emerald-500" size={32} />
                </div>
              ) : loans.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center p-8">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <Landmark size={32} className="text-slate-300" />
                  </div>
                  <h4 className="font-bold text-slate-900">No Applications Found</h4>
                  <p className="text-slate-500 text-sm mt-1 max-w-xs">Start your first application to get AI-approved funding for your farm.</p>
                </div>
              ) : (
                loans.map((loan) => (
                  <div key={loan.id} className="group bg-slate-50 border border-slate-100 p-6 rounded-3xl flex items-center justify-between hover:bg-white hover:shadow-xl hover:border-emerald-500/20 transition-all cursor-default">
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white
                        ${loan.status === 'approved' ? 'bg-emerald-500' : loan.status === 'rejected' ? 'bg-red-500' : 'bg-slate-900'}
                        group-hover:scale-110 transition-transform shadow-lg shadow-black/5`}>
                        <Wallet size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xl font-black text-slate-900">₹{loan.amount.toLocaleString()}</h4>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border
                            ${loan.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                              loan.status === 'rejected' ? 'bg-red-50 text-red-600 border-red-100' : 
                              'bg-slate-100 text-slate-600 border-slate-200'}`}>
                            {loan.status}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-slate-500 italic max-w-xs truncate">"{loan.purpose}"</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest leading-none">
                          Applied on {new Date(loan.createdAt).toLocaleDateString()} • {loan.repaymentTerm} Months term
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">AI Risk Score</p>
                       <p className="text-lg font-black text-emerald-500">92/100</p>
                    </div>
                  </div>
                ))
              )
              }
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
            <div className="absolute -top-10 -right-10 opacity-10 group-hover:rotate-12 transition-transform duration-700">
               <CreditCard size={200} />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold font-serif italic text-emerald-400 mb-6 tracking-tight">Financing Insights</h3>
              <div className="space-y-6">
                <div className="space-y-1">
                  <div className="flex justify-between items-end mb-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Credit Health</p>
                    <p className="text-emerald-400 font-black">94%</p>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>
                
                <p className="text-sm text-slate-300 leading-relaxed font-medium italic">
                  "Farmer John, your credit score is in the top 5% of regional producers. You qualify for an subsidized 4.5% interest rate on new tractor loans."
                </p>
                
                <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-2xl transition-all shadow-lg text-sm uppercase tracking-widest">
                  View Eligible Grants
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-[40px] shadow-sm">
             <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-slate-400">Partner Banks</h4>
             <div className="space-y-4">
                {[
                  { name: 'National Agri Bank', rate: '5.2%', logo: 'NAB' },
                  { name: 'Rural Growth Corp', rate: '4.8%', logo: 'RGC' },
                  { name: 'Farmer First Bank', rate: '5.5%', logo: 'FFB' },
                ].map(bank => (
                  <div key={bank.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-emerald-50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center font-black text-xs text-white group-hover:bg-emerald-600 transition-colors">
                        {bank.logo}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{bank.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-emerald-600">{bank.rate}</p>
                      <p className="text-[10px] font-medium text-slate-400">Interest</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankLoan;
