import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import StatCard from '../components/StatCard';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  History
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get('/dashboard');
        setDashboardData(response.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const { portfolio, recentTransactions, snapshots } = dashboardData || {};
  
  // Format snapshot data for the chart
  const chartData = (snapshots || []).map(snap => ({
    time: new Date(snap.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    value: snap.totalValue
  }));

  const isProfit = portfolio?.overallPnL >= 0;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Overview of your virtual trading performance</p>
        </div>
      </div>

      <div className="cards-grid">
        <StatCard 
          title="Cash Balance" 
          value={portfolio?.cashBalance} 
          icon={Wallet} 
          isCurrency={true} 
        />
        <StatCard 
          title="Total Portfolio Value" 
          value={portfolio?.totalValue} 
          icon={Activity} 
          isCurrency={true} 
        />
        <StatCard 
          title="Overall P&L" 
          value={Math.abs(portfolio?.overallPnL || 0)} 
          icon={isProfit ? TrendingUp : TrendingDown} 
          trend={isProfit ? 'up' : 'down'}
          trendValue={`${portfolio?.overallPnLPercent > 0 ? '+' : ''}${portfolio?.overallPnLPercent}%`}
          isCurrency={true} 
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Performance History</h2>
          </div>
          
          <div className="h-[300px] w-full">
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `₹${value}`}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                    itemStyle={{ color: '#818cf8' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#6366f1" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                Not enough data yet. Snapshots are taken every minute.
              </div>
            )}
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <History className="text-indigo-400" size={20} />
            <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
          </div>
          
          <div className="flex-1 flex flex-col gap-4">
            {recentTransactions && recentTransactions.length > 0 ? (
              recentTransactions.map(tx => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                      tx.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {tx.type}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{tx.symbol}</div>
                      <div className="text-xs text-slate-400">{tx.quantity} shares</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-white">
                      ₹{tx.totalValue.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-400">
                      @ ₹{tx.price.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-500 text-sm text-center">
                No recent transactions found. Head to the Market to start trading!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
