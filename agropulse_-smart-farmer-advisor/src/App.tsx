import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, logout } from './lib/firebase';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Planner from './components/Planner';
import Market from './components/Market';
import PestControl from './components/PestControl';
import WeatherCenter from './components/WeatherCenter';
import BankLoan from './components/BankLoan';
import Logistics from './components/Logistics';
import LoginPage from './components/LoginPage';
import { Loader2, LogOut } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'planner':
        return <Planner />;
      case 'market':
        return <Market />;
      case 'pests':
        return <PestControl />;
      case 'weather':
        return <WeatherCenter />;
      case 'loans':
        return <BankLoan />;
      case 'logistics':
        return <Logistics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFB] font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="ml-64 p-10 max-w-7xl mx-auto min-h-screen relative">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-emerald-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
        {renderContent()}
      </main>
      
      {/* Decorative Gradient Overlays */}
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />
    </div>
  );
}
