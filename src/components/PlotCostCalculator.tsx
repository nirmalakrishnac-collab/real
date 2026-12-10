import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/properties';

interface PlotCostCalculatorProps {
  onLockQuote: (projectName: string, summary: string) => void;
}

const SIZE_PRESETS = [150, 165, 200, 267, 300, 400];

export function PlotCostCalculator({ onLockQuote }: PlotCostCalculatorProps) {
  const [projectId, setProjectId] = useState(PROJECTS[0].id);
  const [sqYards, setSqYards] = useState(200);
  const [selectedExtraIndex, setSelectedExtraIndex] = useState<number>(-1);
  const [includeBankLoan, setIncludeBankLoan] = useState<boolean>(false);

  const project = useMemo(
    () => PROJECTS.find((p) => p.id === projectId) || PROJECTS[0],
    [projectId]
  );

  const facingAndRoadOptions = useMemo(
    () => project.extraCharges.filter((c) => c.category === 'facing' || c.category === 'road'),
    [project]
  );

  const bankLoanCharge = useMemo(
    () => project.extraCharges.find((c) => c.label.toLowerCase().includes('bank loan'))?.amount || 0,
    [project]
  );

  const corpusFundCharge = useMemo(
    () => project.extraCharges.find((c) => c.category === 'fund')?.amount || 0,
    [project]
  );

  const selectedExtra =
    selectedExtraIndex >= 0 && selectedExtraIndex < facingAndRoadOptions.length
      ? facingAndRoadOptions[selectedExtraIndex]
      : null;

  const perSqYdTotal =
    project.basicPrice +
    (selectedExtra ? selectedExtra.amount : 0) +
    (includeBankLoan ? bankLoanCharge : 0) +
    corpusFundCharge;

  const grandTotal = perSqYdTotal * sqYards;

  // Indicative EMI for 70% loan (or 50% for SGD Eon City) at 8.75% p.a. over 15 years
  const loanRatio = project.id === 'sgd-eon-city' ? 0.5 : 0.7;
  const loanPrincipal = grandTotal * loanRatio;
  const monthlyRate = 0.0875 / 12;
  const months = 15 * 12;
  const indicativeEmi = Math.round(
    (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  );

  const handleProjectChange = (nextId: string) => {
    setProjectId(nextId);
    setSelectedExtraIndex(-1);
  };

  const handleLock = () => {
    const summary = `Estimated ${sqYards} Sq.Yds at ${project.name} (${
      selectedExtra ? selectedExtra.label : 'Standard Plot'
    }${includeBankLoan ? ` + Bank Loan (${Math.round(loanRatio * 100)}%)` : ''}) — ₹${perSqYdTotal.toLocaleString(
      'en-IN'
    )}/Sq.Yd · Approx. ₹${(grandTotal / 100000).toFixed(2)} Lakhs.`;
    onLockQuote(project.name, summary);
  };

  return (
    <section
      aria-labelledby="estimator-heading"
      className="bg-gradient-to-br from-[#0F2650] via-[#0A1B3B] to-[#07142B] text-white rounded-2xl p-7 sm:p-10 lg:p-12 border border-[#DFB96E]/35 shadow-[0_28px_72px_rgba(7,20,43,0.28)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#F1D99F]">
            <Calculator className="h-4 w-4" />
            <span>Bespoke Investment &amp; EMI Estimator</span>
          </div>
          <h2
            id="estimator-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight"
          >
            Calculate Your Exact Hyderabad Plot Allocation
          </h2>
          <p className="text-sm leading-relaxed text-slate-200/90">
            Configure plot dimensions, road width, and Vaastu facing directly from official SGD Developers rate sheets. Every rupee—including corpus fund and bank loan charges—is itemized transparently.
          </p>

          {/* Itemized Live Rate Summary */}
          <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>Base Rate ({project.name})</span>
              <span className="font-mono tabular-nums text-white">₹{project.basicPrice.toLocaleString('en-IN')}/Sq.Yd</span>
            </div>
            {selectedExtra && (
              <div className="flex items-center justify-between text-slate-300">
                <span className="truncate pr-2">{selectedExtra.label}</span>
                <span className="font-mono tabular-nums text-[#F1D99F]">+₹{selectedExtra.amount.toLocaleString('en-IN')}/Sq.Yd</span>
              </div>
            )}
            {corpusFundCharge > 0 && (
              <div className="flex items-center justify-between text-slate-300">
                <span>Corpus Fund</span>
                <span className="font-mono tabular-nums text-white">+₹{corpusFundCharge}/Sq.Yd</span>
              </div>
            )}
            {includeBankLoan && (
              <div className="flex items-center justify-between text-slate-300">
                <span>Bank Loan Processing</span>
                <span className="font-mono tabular-nums text-[#F1D99F]">+₹{bankLoanCharge}/Sq.Yd</span>
              </div>
            )}
            <div className="pt-2 border-t border-white/10 font-mono text-[11px] tabular-nums text-slate-300 space-y-0.5">
              <p className="text-[#F1D99F]">{project.approvalCode}</p>
              <p>{project.reraNumber}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#07142B]/85 border border-[#DFB96E]/20 rounded-xl p-6 sm:p-8 space-y-6">
          {/* Venture Selector */}
          <div>
            <label className="block text-xs font-bold text-[#F1D99F] mb-2.5">
              1. Select Signature Estate
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PROJECTS.map((p) => {
                const active = p.id === project.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleProjectChange(p.id)}
                    className={`px-3.5 py-3 rounded-md text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#DFB96E] text-[#061126] border-[#F1D99F]'
                        : 'bg-[#0D2146] text-white border-white/15 hover:border-[#DFB96E]/60'
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{p.name}</div>
                    <div
                      className={`text-[11px] font-mono tabular-nums mt-0.5 ${
                        active ? 'text-[#061126]/85 font-bold' : 'text-[#F1D99F]'
                      }`}
                    >
                      ₹{p.basicPrice.toLocaleString('en-IN')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plot Size Slider + Quick Presets */}
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <label htmlFor="plot-size-range" className="text-xs font-bold text-[#F1D99F]">
                2. Plot Dimensions (Square Yards)
              </label>
              <span className="font-mono text-base font-semibold tabular-nums text-white">
                {sqYards} Sq.Yds{' '}
                <span className="text-xs font-normal text-slate-300">
                  ({(sqYards * 9).toLocaleString('en-IN')} Sq.Ft)
                </span>
              </span>
            </div>
            <input
              id="plot-size-range"
              type="range"
              min={150}
              max={400}
              step={5}
              value={sqYards}
              onChange={(e) => setSqYards(Number(e.target.value))}
              className="w-full accent-[#DFB96E] cursor-pointer"
            />
            <div className="flex flex-wrap items-center gap-2">
              {SIZE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSqYards(preset)}
                  className={`px-2.5 py-1 text-[11px] font-mono tabular-nums rounded border transition-colors cursor-pointer ${
                    sqYards === preset
                      ? 'bg-[#DFB96E]/20 border-[#DFB96E] text-[#F1D99F] font-semibold'
                      : 'bg-[#0D2146]/70 border-white/10 text-slate-300 hover:border-[#DFB96E]/50'
                  }`}
                >
                  {preset} Sq.Yd
                </button>
              ))}
            </div>
          </div>

          {/* Facing & Loan Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="facing-select" className="block text-xs font-bold text-[#F1D99F] mb-1.5">
                3. Facing / Road Premium
              </label>
              <select
                id="facing-select"
                value={selectedExtraIndex}
                onChange={(e) => setSelectedExtraIndex(Number(e.target.value))}
                className="w-full px-3.5 py-3 text-sm bg-[#0D2146] border border-[#DFB96E]/25 rounded-md text-white focus:border-[#DFB96E]"
              >
                <option value={-1} className="bg-[#0A1B3B] text-white">
                  Standard West / North Plot (₹0 extra)
                </option>
                {facingAndRoadOptions.map((opt, idx) => (
                  <option key={opt.label} value={idx} className="bg-[#0A1B3B] text-white">
                    {opt.label} (+₹{opt.amount.toLocaleString('en-IN')}/Sq.Yd)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-3 px-4 py-3 bg-[#0D2146] border border-[#DFB96E]/25 rounded-md cursor-pointer select-none hover:border-[#DFB96E]/60 transition-colors">
                <input
                  type="checkbox"
                  checked={includeBankLoan}
                  onChange={(e) => setIncludeBankLoan(e.target.checked)}
                  className="h-4 w-4 accent-[#DFB96E] rounded"
                />
                <span className="text-xs font-medium text-slate-100">
                  Include Bank Loan (+₹{bankLoanCharge}/Sq.Yd)
                </span>
              </label>
            </div>
          </div>

          {/* Live Breakdown & CTA */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div>
              <p className="text-xs text-slate-300">
                Effective Rate:{' '}
                <span className="font-mono font-semibold tabular-nums text-white">
                  ₹{perSqYdTotal.toLocaleString('en-IN')} / Sq.Yd
                </span>
              </p>
              <p className="mt-1 font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#F1D99F]">
                ₹{(grandTotal / 100000).toFixed(2)} Lakhs
              </p>
              <p className="text-[11px] font-mono tabular-nums text-slate-300">
                {includeBankLoan
                  ? `Est. EMI (${Math.round(loanRatio * 100)}% Loan · 15 Yrs): ₹${indicativeEmi.toLocaleString('en-IN')}/mo`
                  : `Exact Total: ₹${grandTotal.toLocaleString('en-IN')} (excl. govt. registration)`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLock}
              className="gold-sheen-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[#061126] text-xs font-bold tracking-wide rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_28px_rgba(200,155,60,0.3)]"
            >
              Lock Quote &amp; Book Visit
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
