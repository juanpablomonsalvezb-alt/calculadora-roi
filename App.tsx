
import React, { useState, useMemo, useCallback } from 'react';
import { CalculationResults, ScenarioResult } from './types';

const App: React.FC = () => {
  const [ticket, setTicket] = useState<number>(120);
  const [investment, setInvestment] = useState<number>(5000);
  const [duration, setDuration] = useState<number>(30);
  const [margin, setMargin] = useState<number>(30);
  const [isCalculated, setIsCalculated] = useState<boolean>(true);

  const calculateScenario = (
    baseRoas: number, 
    label: string, 
    inv: number, 
    tick: number, 
    marg: number,
    days: number
  ): ScenarioResult => {
    const revenue = inv * baseRoas;
    const grossProfit = revenue * (marg / 100);
    const netProfit = grossProfit - inv;
    const sales = revenue / tick;
    const cpa = inv / sales;
    const breakEvenSales = inv / (tick * (marg / 100));
    const dailyNetProfit = netProfit / (days || 1);

    return {
      label,
      netProfit,
      roas: baseRoas,
      sales,
      cpa,
      breakEvenSales,
      dailyNetProfit
    };
  };

  const results = useMemo(() => {
    return {
      realistic: calculateScenario(3.2, 'Escenario Realista', investment, ticket, margin, duration),
      pessimistic: calculateScenario(1.2, 'Pesimista', investment, ticket, margin, duration),
      optimistic: calculateScenario(5.8, 'Optimista', investment, ticket, margin, duration),
    };
  }, [ticket, investment, margin, duration]);

  const dailySpend = useMemo(() => investment / (duration || 1), [investment, duration]);

  return (
    <div className="min-h-screen bg-background-dark font-display text-white">
      <div className="max-w-md mx-auto min-h-screen flex flex-col border-x border-white/5 bg-background-dark shadow-2xl relative">
        <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
          <div className="size-10 flex items-center justify-center rounded-full bg-primary/10">
            <span className="material-symbols-outlined text-primary">analytics</span>
          </div>
          <h1 className="text-lg font-extrabold">ROI Calculator Pro</h1>
          <button onClick={() => { setTicket(120); setInvestment(5000); setDuration(30); }} className="text-primary font-bold text-sm">Reset</button>
        </header>

        <main className="flex-1 p-4 space-y-6 overflow-y-auto no-scrollbar">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Ticket ($)</label>
              <input type="number" value={ticket} onChange={e => setTicket(Number(e.target.value))} className="w-full bg-card-dark border-input-border rounded-xl h-12 px-4 font-bold focus:ring-primary"/>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Inversión ($)</label>
              <input type="number" value={investment} onChange={e => setInvestment(Number(e.target.value))} className="w-full bg-card-dark border-input-border rounded-xl h-12 px-4 font-bold focus:ring-primary"/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Duración (Días)</label>
              <input type="number" value={duration} onChange={e => setDuration(Number(e.target.value))} className="w-full bg-card-dark border-input-border rounded-xl h-12 px-4 font-bold focus:ring-primary"/>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Diario Est.</label>
              <div className="h-12 flex items-center px-4 bg-primary/5 border border-primary/20 rounded-xl font-bold text-primary">
                ${dailySpend.toFixed(0)}
              </div>
            </div>
          </div>

          <div className="bg-card-dark p-4 rounded-2xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-gray-400 uppercase">Margen de Ganancia</label>
              <span className="text-primary font-black">{margin}%</span>
            </div>
            <input type="range" min="1" max="100" value={margin} onChange={e => setMargin(Number(e.target.value))} className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none accent-primary"/>
          </div>

          <div className="h-px bg-white/5"></div>

          {isCalculated && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-primary/10 border border-primary/30 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="material-symbols-outlined text-6xl">trending_up</span>
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 block">Escenario Realista</span>
                <h2 className="text-4xl font-black mb-1">${results.realistic.netProfit.toLocaleString()}</h2>
                <p className="text-xs text-gray-400">Beneficio Neto Estimado</p>
                <div className="mt-6 flex gap-4">
                   <div className="flex-1 bg-background-dark/50 p-3 rounded-xl">
                      <p className="text-[10px] text-gray-500 uppercase font-black">ROAS</p>
                      <p className="text-xl font-bold text-white">{results.realistic.roas}x</p>
                   </div>
                   <div className="flex-1 bg-background-dark/50 p-3 rounded-xl">
                      <p className="text-[10px] text-gray-500 uppercase font-black">Ganancia/Día</p>
                      <p className="text-xl font-bold text-emerald-400">${results.realistic.dailyNetProfit?.toFixed(0)}</p>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card-dark border border-white/5 p-4 rounded-2xl">
                  <span className="text-[10px] font-black text-red-500 uppercase mb-2 block">Pesimista</span>
                  <p className="text-xl font-bold">${results.pessimistic.netProfit.toLocaleString()}</p>
                </div>
                <div className="bg-card-dark border border-white/5 p-4 rounded-2xl">
                  <span className="text-[10px] font-black text-emerald-500 uppercase mb-2 block">Optimista</span>
                  <p className="text-xl font-bold">${results.optimistic.netProfit.toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
