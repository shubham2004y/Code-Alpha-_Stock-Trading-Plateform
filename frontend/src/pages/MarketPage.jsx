import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { ArrowUpRight, ArrowDownRight, Search, Activity } from 'lucide-react';
import TradeModal from '../components/TradeModal';

const PriceChangeChip = ({ percentChange }) => {
  const isPositive = percentChange >= 0;
  return (
    <div className={`chip ${isPositive ? 'chip-success' : 'chip-danger'}`}>
      {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
      {Math.abs(percentChange)}%
    </div>
  );
};

const MarketPage = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [tradeModalConfig, setTradeModalConfig] = useState({ isOpen: false, stock: null });

  const fetchStocks = async () => {
    try {
      const response = await api.get('/market');
      setStocks(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch market data', error);
    }
  };

  useEffect(() => {
    fetchStocks();
    const interval = setInterval(fetchStocks, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const filteredStocks = stocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || 
    stock.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openBuyModal = (stock) => {
    setTradeModalConfig({ isOpen: true, stock });
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Market Overview</h1>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Live Simulated Market Data
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-500" />
          </div>
          <input
            type="text"
            className="form-input pl-10 py-2.5 bg-white/5 border-white/10"
            placeholder="Search stocks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-panel p-1">
        <div className="table-container m-0">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company Name</th>
                <th className="text-right">Current Price</th>
                <th className="text-right">24h Change</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-10">
                    <div className="flex items-center justify-center gap-3 text-slate-400">
                      <div className="w-5 h-5 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                      Loading market data...
                    </div>
                  </td>
                </tr>
              ) : filteredStocks.length > 0 ? (
                filteredStocks.map((stock) => (
                  <tr key={stock.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/20 text-indigo-400 font-bold">
                          {stock.symbol.charAt(0)}
                        </div>
                        <span className="font-bold text-white">{stock.symbol}</span>
                      </div>
                    </td>
                    <td className="text-slate-400">{stock.companyName}</td>
                    <td className="text-right font-semibold text-white">
                      ₹{stock.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right">
                      <PriceChangeChip percentChange={stock.percentChange} />
                    </td>
                    <td className="text-center">
                      <button 
                        onClick={() => openBuyModal(stock)}
                        className="px-4 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 font-semibold hover:bg-indigo-500 hover:text-white transition-all border border-indigo-500/20"
                      >
                        Trade
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-slate-500">
                    No stocks found matching "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TradeModal 
        isOpen={tradeModalConfig.isOpen}
        onClose={() => setTradeModalConfig({ isOpen: false, stock: null })}
        stock={tradeModalConfig.stock}
        type="BUY"
        onSuccess={fetchStocks}
      />
    </div>
  );
};

export default MarketPage;
