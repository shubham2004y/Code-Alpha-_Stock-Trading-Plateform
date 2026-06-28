import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  LineChart, 
  Wallet, 
  History, 
  LogOut,
  Menu,
  X,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeSidebar = () => setIsOpen(false);

  const navLinkClass = ({ isActive }) => 
    `flex items-center gap-4 px-5 py-3.5 rounded-xl font-medium transition-all duration-300 ${
      isActive 
        ? 'bg-indigo-500/15 text-indigo-400 font-semibold shadow-[inset_4px_0_0_0_#6366f1]' 
        : 'text-slate-400 hover:bg-white/5 hover:text-white'
    }`;

  return (
    <>
      <button 
        className="md:hidden fixed top-4 left-4 z-[101] bg-slate-900 border border-slate-700 text-white p-2 rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className={`fixed inset-y-0 left-0 w-[260px] bg-[#0b0f19] border-r border-white/5 flex flex-col z-[100] transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-indigo-500" size={28} />
            <span className="font-display text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-indigo-300">
              StockSim
            </span>
          </div>
        </div>

        <div className="px-6 mb-6">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-indigo-500/30">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-white text-sm">{user?.username}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]"></span>
                <span className="text-xs text-emerald-500 font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 flex flex-col gap-2">
          <NavLink to="/" onClick={closeSidebar} className={navLinkClass} end>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/market" onClick={closeSidebar} className={navLinkClass}>
            <LineChart size={20} />
            <span>Market</span>
          </NavLink>
          <NavLink to="/portfolio" onClick={closeSidebar} className={navLinkClass}>
            <Wallet size={20} />
            <span>Portfolio</span>
          </NavLink>
          <NavLink to="/transactions" onClick={closeSidebar} className={navLinkClass}>
            <History size={20} />
            <span>Transactions</span>
          </NavLink>
        </nav>

        <div className="p-6 border-t border-white/5">
          <button 
            className="w-full flex items-center justify-center gap-3 px-5 py-3.5 bg-transparent border border-white/10 text-slate-400 rounded-xl font-semibold transition-all hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-500"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[99]"
          onClick={closeSidebar}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
