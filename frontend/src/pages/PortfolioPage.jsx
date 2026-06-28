import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import StatCard from '../components/StatCard';
import { Wallet, Activity, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import TradeModal from '../components/TradeModal';

const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tradeModalConfig, setTradeModalConfig] = useState({ isOpen: false, stock: null, maxShares: null });

  const fetchPortfolio = async () => {
    try {
      const response = await api.get('/portfolio');
      setPortfolio(response.data);
    } catch (error) {
      console.error('Failed to fetch portfolio', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const openSellModal = (holding) => {
    setTradeModalConfig({ 
      isOpen: true, 
      stock: {
        symbol: holding.symbol,
        companyName: holding.companyName,
        currentPrice: holding.currentPrice
      },
      maxShares: holding.quantity
    });
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const isProfit = portfolio?.overallPnL >= 0;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">My Portfolio</h1>
          <p className="text-slate-400 mt-1">Manage your holdings and track performance</p>
        </div>
        <button 
          onClick={() => { setLoading(true); fetchPortfolio(); }}
          className="btn-secondary px-4 py-2 flex items-center gap-2 self-start md:self-auto"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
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

      <div className="glass-panel p-1">
        <div className="table-container m-0">
          <table className="premium-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th className="text-right">Shares</th>
                <th className="text-right">Avg Cost</th>
                <th className="text-right">Current Price</th>
                <th className="text-right">Current Value</th>
                <th className="text-right">Total P&L</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {portfolio?.holdings && portfolio.holdings.length > 0 ? (
                portfolio.holdings.map((holding) => (
                  <tr key={holding.symbol}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/20 text-indigo-400 font-bold">
                          {holding.symbol.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-white">{holding.symbol}</div>
                          <div className="text-xs text-slate-400 truncate max-w-[120px]">{holding.companyName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-right font-medium text-white">{holding.quantity}</td>
                    <td className="text-right text-slate-300">
                      ₹{holding.averageBuyPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right text-slate-300">
                      ₹{holding.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right font-bold text-white">
                      ₹{holding.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="text-right">
                      <div className={`font-semibold ${holding.pnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {holding.pnl >= 0 ? '+' : ''}₹{holding.pnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        <div className="text-xs opacity-80">
                          ({holding.pnlPercent >= 0 ? '+' : ''}{holding.pnlPercent}%)
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      <button 
                        onClick={() => openSellModal(holding)}
                        className="px-4 py-1.5 rounded-lg bg-rose-500/10 text-rose-400 font-semibold hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20"
                      >
                        Sell
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-16 text-slate-500">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                        <Wallet size={32} className="text-slate-600" />
                      </div>
                      <div>
                        <p className="text-lg font-medium text-slate-400">Your portfolio is empty</p>
                        <p className="text-sm">Head over to the Market to buy some stocks.</p>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TradeModal 
        isOpen={tradeModalConfig.isOpen}
        onClose={() => setTradeModalConfig({ isOpen: false, stock: null, maxShares: null })}
        stock={tradeModalConfig.stock}
        type="SELL"
        maxShares={tradeModalConfig.maxShares}
        onSuccess={fetchPortfolio}
      />
    </div>
  );
};

export default PortfolioPage;
