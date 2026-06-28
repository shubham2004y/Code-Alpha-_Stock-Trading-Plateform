import React, { useState } from 'react';
import api from '../api/axios';
import { X, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TradeModal = ({ isOpen, onClose, stock, type, maxShares = null, onSuccess }) => {
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  if (!isOpen || !stock) return null;

  const isBuy = type === 'BUY';
  const totalValue = (parseFloat(quantity || 0) * stock.currentPrice);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!quantity || quantity <= 0) {
      setError('Quantity must be greater than 0');
      return;
    }

    if (!isBuy && maxShares && parseInt(quantity) > maxShares) {
      setError(`You only own ${maxShares} shares`);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const endpoint = isBuy ? '/trade/buy' : '/trade/sell';
      await api.post(endpoint, {
        symbol: stock.symbol,
        quantity: parseInt(quantity)
      });
      
      onSuccess();
      setQuantity('');
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Transaction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden shadow-black/50">
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className={isBuy ? 'text-emerald-500' : 'text-rose-500'}>
              {isBuy ? 'Buy' : 'Sell'}
            </span> 
            {stock.symbol}
          </h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-6 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div>
              <div className="text-sm text-slate-400">Current Price</div>
              <div className="text-lg font-bold text-white">
                ₹{stock.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-400">Company</div>
              <div className="font-semibold text-slate-200">{stock.companyName}</div>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-2">
              <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={16} />
              <p className="text-rose-200 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Quantity
                {!isBuy && maxShares && <span className="text-slate-500 ml-2">(Max: {maxShares})</span>}
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max={!isBuy ? maxShares : undefined}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  placeholder="0"
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(e.target.value);
                    setError('');
                  }}
                  autoFocus
                />
              </div>
            </div>

            <div className="flex justify-between items-center mb-8 text-sm">
              <span className="text-slate-400">Estimated Total</span>
              <span className="text-xl font-bold text-white">
                ₹{totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading || !quantity}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${
                isBuy 
                  ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20 disabled:bg-emerald-800/50' 
                  : 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20 disabled:bg-rose-800/50'
              } disabled:opacity-50 disabled:cursor-not-allowed border-none`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                isBuy ? 'Confirm Purchase' : 'Confirm Sale'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TradeModal;
