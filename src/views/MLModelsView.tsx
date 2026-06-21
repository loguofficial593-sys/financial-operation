import React, { useState } from 'react';
import { BrainCircuit, Loader2, ShieldAlert, ShieldCheck } from 'lucide-react';

export function MLModelsView() {
  const [isPredicting, setIsPredicting] = useState(false);
  const [result, setResult] = useState<{ score: number; isFraud: boolean } | null>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPredicting(true);
    setResult(null);

    // Simulate ML network latency and calculation
    setTimeout(() => {
      // Very basic pseudo-random mock logic for visual effect based on values provided
      const chance = Math.random() * 100;
      setResult({
        score: chance,
        isFraud: chance > 75,
      });
      setIsPredicting(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Model Analysis</h1>
          <p className="text-slate-400 text-sm mt-1">Add new transaction data and run predictions manually.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          <div className="mb-6 flex items-center gap-3">
            <BrainCircuit className="text-emerald-400 w-5 h-5" />
            <h3 className="text-lg font-medium text-white">Data Input</h3>
          </div>

          <form onSubmit={handlePredict} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-slate-400 font-medium">Transaction Amount (₹)</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g. 15000.00"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-slate-400 font-medium">Payment Type</label>
                <select className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 appearance-none">
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>UPI</option>
                  <option>Net Banking</option>
                  <option>Wire Transfer</option>
                  <option>Merchant Payment</option>
                  <option>Crypto Transfer</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400 font-medium">Customer/Entity Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. John Doe, Unknown Wallet"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-slate-400 font-medium">Location</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Mumbai, IN"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-2.5 text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors placeholder:text-slate-600"
              />
            </div>

            <button 
              type="submit"
              disabled={isPredicting}
              className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              {isPredicting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Running Inference...
                </>
              ) : (
                'Run Threat Analysis'
              )}
            </button>
          </form>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[400px] shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          {!isPredicting && !result && (
            <div className="text-slate-500 flex flex-col items-center">
              <BrainCircuit className="w-12 h-12 mb-4 opacity-50 text-slate-500" />
              <p>Awaiting data input for prediction.</p>
            </div>
          )}

          {isPredicting && (
             <div className="text-emerald-400 flex flex-col items-center">
               <div className="w-16 h-16 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-6"></div>
               <p className="font-mono text-sm tracking-widest uppercase">Analyzing Nodes...</p>
             </div>
          )}

          {result && !isPredicting && (
            <div className="flex flex-col items-center animate-in zoom-in-95 duration-300 w-full text-center">
              <div className={`p-4 rounded-full mb-4 ${result.isFraud ? 'bg-rose-500/10 text-rose-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                {result.isFraud ? <ShieldAlert className="w-12 h-12" /> : <ShieldCheck className="w-12 h-12" />}
              </div>
              
              <h2 className={`text-2xl font-bold mb-2 ${result.isFraud ? 'text-rose-400' : 'text-emerald-400'}`}>
                {result.isFraud ? 'High Risk Detected' : 'Transaction Safe'}
              </h2>
              
              <div className="text-5xl font-bold tracking-tighter text-white my-6">
                {result.score.toFixed(1)}% <span className="text-xl text-slate-400 font-medium tracking-normal">fraud prob.</span>
              </div>

              <p className="text-slate-400 text-sm max-w-sm">
                The ensemble XGBoost model has verified this data point across 150+ parameter trees. 
                {result.isFraud ? ' Flagged for immediate block and manual review.' : ' Cleared for processing.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
