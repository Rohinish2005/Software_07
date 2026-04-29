import React from 'react';
import { Cloud, Thermometer, Droplets, Wind, AlertCircle, ArrowUpRight, ArrowDownRight, Minus, Sprout, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';

const data = [
  { name: 'Jan', yield: 400, price: 2400 },
  { name: 'Feb', yield: 300, price: 1398 },
  { name: 'Mar', yield: 200, price: 9800 },
  { name: 'Apr', yield: 278, price: 3908 },
  { name: 'May', yield: 189, price: 4800 },
  { name: 'Jun', yield: 239, price: 3800 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Farm Overview</h2>
          <p className="text-slate-500 font-medium">Welcome back, Farmer John. Here's your status.</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-3 flex items-center gap-3 shadow-sm italic font-serif">
            <Cloud className="text-emerald-500" />
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-tighter">Current Weather</p>
              <p className="text-sm font-bold text-slate-800">24°C • Partly Cloudy</p>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Crops', value: '4', change: '+1', icon: Sprout, color: 'bg-emerald-500' },
          { label: 'Total Land', value: '120.5', unit: 'Acres', icon: Wind, color: 'bg-blue-500' },
          { label: 'Yield Forecast', value: '+12%', sub: 'vs last season', icon: TrendingUp, color: 'bg-orange-500', positive: true },
          { label: 'Pest Risk', value: 'Low', sub: 'Monitoring active', icon: AlertCircle, color: 'bg-indigo-500' },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
              {React.createElement(stat.icon as any, { size: 24 })}
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
              {stat.unit && <span className="text-sm font-medium text-slate-400">{stat.unit}</span>}
            </div>
            {stat.sub && <p className="text-xs text-slate-400 mt-2 font-medium">{stat.sub}</p>}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Yield Prediction Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Yield Predictions</h3>
              <p className="text-sm text-slate-500">Projected output for the 2026 season</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium outline-none text-slate-600 focus:ring-2 focus:ring-emerald-500/20">
              <option>All Crops</option>
              <option>Corn</option>
              <option>Wheat</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="yield" stroke="#10b981" fillOpacity={1} fill="url(#colorYield)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Market Prices */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <TrendingUp size={160} />
          </div>
          <h3 className="text-xl font-bold mb-6 tracking-tight relative z-10 font-serif italic text-emerald-400">Market Pulse</h3>
          <div className="space-y-6 relative z-10">
            {[
              { name: 'Corn (Maize)', price: '$180.50', trend: 'up', color: 'bg-emerald-500' },
              { name: 'Wheat', price: '$215.10', trend: 'down', color: 'bg-red-500' },
              { name: 'Soybeans', price: '$420.00', trend: 'up', color: 'bg-emerald-500' },
              { name: 'Rice', price: '$330.45', trend: 'stable', color: 'bg-slate-500' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{item.name}</p>
                    <p className="text-xs text-slate-400">Last updated today</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-100">{item.price}</p>
                  <div className="flex items-center gap-1 justify-end">
                    {item.trend === 'up' ? <ArrowUpRight size={14} className="text-emerald-400" /> : item.trend === 'down' ? <ArrowDownRight size={14} className="text-red-400" /> : <Minus size={14} className="text-slate-400" />}
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${item.trend === 'up' ? 'text-emerald-400' : item.trend === 'down' ? 'text-red-400' : 'text-slate-400'}`}>
                      {item.trend}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold rounded-2xl transition-all relative z-10 text-sm">
            View Market Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
