import React, { useState } from 'react';
import { calculateEMI, formatCurrencyINR } from '../utils/formatters';
import { Calculator, ShieldCheck, Download, CheckCircle2, ChevronRight } from 'lucide-react';

export const PaymentCalculator: React.FC = () => {
  const [propertyPrice, setPropertyPrice] = useState<number>(24000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const downPaymentAmount = Math.round((propertyPrice * downPaymentPercent) / 100);
  const loanAmount = propertyPrice - downPaymentAmount;
  const emiData = calculateEMI(loanAmount, interestRate, tenureYears);

  const stampDuty = Math.round(propertyPrice * 0.049);
  const registrationFee = Math.round(propertyPrice * 0.01);
  const totalCommitment = propertyPrice + emiData.totalInterest + stampDuty + registrationFee;

  // Milestone Stages
  const milestones = [
    { stage: 'Earnest Booking & Agreement Signing', percent: 10, amount: propertyPrice * 0.10, status: 'Completed', details: '100% legal title clearance & RERA allocation receipt' },
    { stage: 'Completion of Plinth & Foundation Raft', percent: 20, amount: propertyPrice * 0.20, status: 'Achieved', details: 'Certified structural engineer geotechnical sign-off' },
    { stage: 'Superstructure Slab Castings (Phased)', percent: 30, amount: propertyPrice * 0.30, status: 'Current Active Phase', details: 'Tower Alpha casting 9th slab; Tower Beta 8th slab' },
    { stage: 'Internal Brickwork, MEP & Plastering', percent: 20, amount: propertyPrice * 0.20, status: 'Upcoming Q3 2025', details: 'Schindler elevators & concealed plumbing conduits' },
    { stage: 'Flooring, Sanitaryware & Glass Facade', percent: 15, amount: propertyPrice * 0.15, status: 'Upcoming Q2 2026', details: 'Italian marble laying and double-glazed curtain walls' },
    { stage: 'Occupancy Certificate (OC) & Key Handover', percent: 5, amount: propertyPrice * 0.05, status: 'Final Handover Dec 2026', details: 'Vadodara Municipal Corporation (VMC) Occupancy Certificate' },
  ];

  const handleDownloadSchedule = () => {
    setDownloadSuccess(true);
    const scheduleContent = `=====================================================
AURA ELEGANCE & ESTATE — VADODARA, GUJARAT
FINANCIAL AMORTIZATION & PAYMENT SCHEDULE
=====================================================
Property Consideration: ${formatCurrencyINR(propertyPrice)}
Self-Funded Down Payment (${downPaymentPercent}%): ${formatCurrencyINR(downPaymentAmount)}
Principal Bank Loan (HDFC/SBI Pre-Approved): ${formatCurrencyINR(loanAmount)}
Loan Tenure: ${tenureYears} Years (${tenureYears * 12} Monthly Installments)
Annual Interest Rate: ${interestRate}% p.a.

FINANCIAL OUTFLOW SUMMARY:
- Monthly Equated Installment (EMI): ${formatCurrencyINR(emiData.monthlyEmi)} / month
- Total Cumulative Interest Over Tenure: ${formatCurrencyINR(emiData.totalInterest)}
- Total Bank Repayment (Principal + Interest): ${formatCurrencyINR(loanAmount + emiData.totalInterest)}
- Gujarat Stamp Duty (4.9%): ${formatCurrencyINR(stampDuty)}
- Registration & Legal Charges (1.0%): ${formatCurrencyINR(registrationFee)}
- Total Grand Commitment Over 20 Years: ${formatCurrencyINR(totalCommitment)}

CONSTRUCTION-LINKED RERA GUJARAT MILESTONE PLAN:
1. Booking Agreement (10%): ${formatCurrencyINR(propertyPrice * 0.10)}
2. Foundation Plinth (20%): ${formatCurrencyINR(propertyPrice * 0.20)}
3. Superstructure Slabs (30%): ${formatCurrencyINR(propertyPrice * 0.30)}
4. Internal Brickwork & MEP (20%): ${formatCurrencyINR(propertyPrice * 0.20)}
5. Flooring & Finishing (15%): ${formatCurrencyINR(propertyPrice * 0.15)}
6. Possession & Handover (5%): ${formatCurrencyINR(propertyPrice * 0.05)}

Generated on: ${new Date().toLocaleDateString('en-IN')}
Aura Elegance Financial Advisory & Wealth Desk
=====================================================`;

    const blob = new Blob([scheduleContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aura_Elegance_Payment_Schedule_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloadSuccess(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-slate-800">
      
      {/* Header */}
      <div className="glass-panel p-4 sm:p-5 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-amber-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-700">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-wide">
              Financial Engineering & EMI Simulator
            </h2>
            <p className="text-xs text-slate-500">
              Interactive Loan Amortization & RERA Payment Milestone Schedule
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadSchedule}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs hover:bg-amber-100 transition-colors shadow-xs"
        >
          {downloadSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Schedule Saved!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 text-amber-700" />
              <span>Download Schedule</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Input Sliders */}
        <div className="lg:col-span-7 glass-panel p-5 sm:p-6 rounded-2xl flex flex-col gap-5 border border-amber-200/80 shadow-sm">
          
          {/* Property Value Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Total Property Consideration
              </label>
              <span className="font-mono font-bold text-base text-amber-800">
                {formatCurrencyINR(propertyPrice)}
              </span>
            </div>
            <input
              type="range"
              min={10000000}
              max={60000000}
              step={500000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full accent-amber-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-medium">
              <span>₹1.00 Cr (Minimum)</span>
              <span>₹6.00 Cr (Sky Villa)</span>
            </div>
          </div>

          {/* Down Payment % Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Down Payment Contribution ({downPaymentPercent}%)
              </label>
              <span className="font-mono font-bold text-sm text-emerald-700">
                {formatCurrencyINR(downPaymentAmount)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-medium">
              <span>10% (RERA Minimum)</span>
              <span>50% (Self-Funded)</span>
            </div>
          </div>

          {/* Loan Tenure & Interest Rate Side by Side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="flex flex-col gap-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-700 font-medium">Tenure (Years)</span>
                <span className="font-bold text-amber-800">{tenureYears} Years</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-amber-600 h-1.5 bg-slate-200 rounded cursor-pointer"
              />
            </div>

            <div className="flex flex-col gap-2 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-700 font-medium">Interest Rate (p.a.)</span>
                <span className="font-bold text-amber-800">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={7.0}
                max={12.0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-amber-600 h-1.5 bg-slate-200 rounded cursor-pointer"
              />
            </div>

          </div>

          {/* Principal Loan Amount Tag */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium">Total Bank Loan Principal:</span>
            <span className="font-mono font-bold text-slate-900 text-sm">{formatCurrencyINR(loanAmount)}</span>
          </div>

          {/* Gujarat Banking Partners Banner */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 text-[11px] text-slate-600">
            <span className="text-amber-800 font-bold">Pre-Approved Banking Partners:</span>
            <span>HDFC Bank • SBI • ICICI • Axis Bank (Instant sanction approvals)</span>
          </div>

        </div>

        {/* Right: EMI Result Card & Visual Amortization Donut Chart */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Big EMI Highlight Card */}
          <div className="glass-panel-gold p-6 rounded-2xl border border-amber-300 flex flex-col gap-4 text-center shadow-md">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-900 font-bold block mb-1">
                Estimated Monthly Outflow
              </span>
              <div className="text-3xl sm:text-4xl font-serif font-black text-amber-950">
                {formatCurrencyINR(emiData.monthlyEmi)}
                <span className="text-sm font-sans font-normal text-slate-600"> / mo</span>
              </div>
            </div>

            {/* Breakdown Mini Cards */}
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="bg-white p-3 rounded-xl border border-amber-200 shadow-xs">
                <span className="text-[10px] uppercase text-slate-500 font-medium block">Total Interest Payable</span>
                <span className="text-sm font-bold text-amber-900 font-mono">
                  {formatCurrencyINR(emiData.totalInterest)}
                </span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200 shadow-xs">
                <span className="text-[10px] uppercase text-slate-500 font-medium block">Total Outflow Over {tenureYears}y</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {formatCurrencyINR(downPaymentAmount + emiData.totalPayment)}
                </span>
              </div>
            </div>

            {/* Visual SVG Donut Amortization Chart */}
            <div className="bg-white p-4 rounded-xl border border-amber-200 flex flex-col gap-3 shadow-xs">
              <div className="text-xs font-bold text-slate-800 text-left">
                Capital Outflow Allocation
              </div>

              <div className="flex items-center justify-between gap-4">
                <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0 -rotate-90">
                  {/* Background Circle */}
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#F1F5F9" strokeWidth="16" />
                  
                  {/* Loan Principal Arc (Emerald) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="16"
                    strokeDasharray={`${(loanAmount / totalCommitment) * 238.7} 238.7`}
                    strokeDashoffset="0"
                  />
                  
                  {/* Interest Arc (Amber) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="16"
                    strokeDasharray={`${(emiData.totalInterest / totalCommitment) * 238.7} 238.7`}
                    strokeDashoffset={`-${(loanAmount / totalCommitment) * 238.7}`}
                  />
                </svg>

                <div className="flex-1 flex flex-col gap-1 text-[11px] text-left">
                  <div className="flex items-center justify-between text-emerald-700 font-bold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Principal Loan
                    </span>
                    <span>{formatCurrencyINR(loanAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between text-amber-700 font-bold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      Bank Interest
                    </span>
                    <span>{formatCurrencyINR(emiData.totalInterest)}</span>
                  </div>
                  <div className="flex items-center justify-between text-blue-700 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                      Down Payment
                    </span>
                    <span>{formatCurrencyINR(downPaymentAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600 font-medium">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                      Stamp Duty & Reg.
                    </span>
                    <span>{formatCurrencyINR(stampDuty + registrationFee)}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* RERA Construction-Linked Milestone Schedule */}
      <div className="glass-panel p-5 sm:p-6 rounded-2xl flex flex-col gap-4 border border-amber-200/80 shadow-sm">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h3 className="font-serif font-bold text-base text-slate-900">
              RERA Gujarat Construction-Linked Milestone Plan
            </h3>
          </div>
          <span className="text-xs text-slate-500">Zero Upfront Balloon Payments</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {milestones.map((m, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200 flex flex-col justify-between gap-2 shadow-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-50 text-amber-800 border border-amber-300">
                    Stage {idx + 1} • {m.percent}%
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">{m.status}</span>
                </div>
                <div className="text-xs font-bold text-slate-900">{m.stage}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{m.details}</div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                <span className="text-slate-500 text-[11px] font-medium">Due Milestone:</span>
                <span className="font-mono font-bold text-amber-800">{formatCurrencyINR(m.amount)}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
