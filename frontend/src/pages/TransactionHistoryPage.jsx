import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { History, Search, Filter } from 'lucide-react';

const TransactionHistoryPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get('/transactions');
        setTransactions(response.data);
      } catch (error) {
        console.error('Failed to fetch transactions', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter(tx => {
    const matchesType = filterType === 'ALL' || tx.type === filterType;
    const matchesSearch = tx.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tx.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Transaction History</h1>
          <p className="text-slate-400 mt-1">Review your past trades and activity</p>
        </div>
      </div>

      <div className="glass-panel p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-500" />
            </div>
            <input
              type="text"
              className="form-input pl-10 py-2.5 bg-black/40 border-white/10"
              placeholder="Search symbol or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            <div className="text-slate-500 flex items-center gap-1 shrink-0 mr-2">
              <Filter size={16} /> <span className="text-sm font-medium">Filter:</span>
            </div>
            <button 
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${filterType === 'ALL' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
              onClick={() => setFilterType('ALL')}
            >
              All Trades
            </button>
            <button 
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${filterType === 'BUY' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
              onClick={() => setFilterType('BUY')}
            >
              Buys Only
            </button>
            <button 
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${filterType === 'SELL' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
              onClick={() => setFilterType('SELL')}
            >
              Sells Only
            </button>
          </div>
        </div>
      </div>

      <div className="glass-panel p-1">
        <div className="table-container m-0">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Stock</th>
                <th className="text-center">Type</th>
                <th className="text-right">Shares</th>
                <th className="text-right">Price per Share</th>
                <th className="text-right">Total Value</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-10">
                    <div className="flex items-center justify-center gap-3 text-slate-400">
                      <div className="w-5 h-5 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                      Loading history...
                    </div>
                  </td>
                </tr>
              ) : filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="text-slate-400">
                      {new Date(tx.timestamp).toLocaleString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      <div className="font-bold text-white">{tx.symbol}</div>
                      <div className="text-xs text-slate-400">{tx.companyName}</div>
                    </td>
                    <td className="text-center">
                      <span className={`badge ${tx.type === 'BUY' ? 'badge-buy' : 'badge-sell'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="text-right font-medium text-white">{tx.quantity}</td>
                    <td className="text-right text-slate-300">
                      ₹{tx.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right font-bold text-white">
                      ₹{tx.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-16 text-slate-500">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                        <History size={32} className="text-slate-600" />
                      </div>
                      <div>
                        <p className="text-lg font-medium text-slate-400">No transactions found</p>
                        <p className="text-sm">Try adjusting your filters or search term.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistoryPage;
