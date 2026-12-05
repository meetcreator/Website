import React, { useState } from 'react';
import { Plot } from '../types';
import { formatCurrencyINR } from '../utils/formatters';
import { 
  X, 
  CheckCircle2, 
  PhoneCall, 
  Calendar, 
  User, 
  Mail, 
  Car, 
  ShieldCheck 
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  plot?: Plot | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, plot }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitDate, setVisitDate] = useState('2026-10-25');
  const [chauffeur, setChauffeur] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 text-slate-800">
      <div className="relative w-full max-w-lg bg-white border border-amber-300 rounded-3xl p-6 sm:p-8 flex flex-col gap-5 shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-400 text-amber-800">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-slate-900 text-lg">
                Bespoke Site Visit & Reservation
              </h3>
              <p className="text-xs text-slate-500">
                Sevasi-Bhayli Corridor • Dedicated Wealth & Architectural Desk
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col items-center text-center gap-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-600/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-2xl text-slate-900 mb-1">
                Reservation Request Recorded
              </h4>
              <p className="text-xs text-slate-600 max-w-xs mx-auto font-medium">
                Our Senior Vice President of Client Experience will connect with you within 2 business hours.
              </p>
            </div>

            {plot && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-amber-300 text-xs text-left w-full shadow-xs">
                <div className="text-amber-900 font-bold mb-0.5">Assigned Asset: {plot.id} — {plot.name}</div>
                <div className="text-slate-600">Area: {plot.areaSqFt} sq.ft • Investment: {formatCurrencyINR(plot.basePrice)}</div>
                {chauffeur && (
                  <div className="text-emerald-700 text-[11px] mt-1 flex items-center gap-1 font-semibold">
                    <Car className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Complimentary Mercedes-Benz S-Class Chauffeur Scheduled</span>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-xs">
            
            {plot && (
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-300 flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-800">Selected Plot</span>
                  <div className="font-bold text-slate-900 text-sm">{plot.id} • {plot.areaSqFt} sq.ft</div>
                  <div className="text-[11px] text-slate-600">{plot.facing} Facing • {plot.dimensions.width}' × {plot.dimensions.length}'</div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-amber-900 font-mono">
                    {formatCurrencyINR(plot.basePrice)}
                  </span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-600 uppercase font-bold">Full Name</label>
                <div className="relative mt-1">
                  <User className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maharaja Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:border-amber-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-600 uppercase font-bold">Contact Number (+91)</label>
                <div className="relative mt-1">
                  <PhoneCall className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:border-amber-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-600 uppercase font-bold">Email Address</label>
              <div className="relative mt-1">
                <Mail className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="patel@familyoffice.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:border-amber-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-600 uppercase font-bold">Preferred Preview Date</label>
              <div className="relative mt-1">
                <Calendar className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:border-amber-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Chauffeur Toggle */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-amber-700" />
                <div>
                  <div className="text-xs font-bold text-slate-900">Private Luxury Airport / Station Chauffeur</div>
                  <div className="text-[10px] text-slate-500">Pick up from Vadodara Airport (BDQ) or Alkapuri</div>
                </div>
              </div>
              <input
                type="checkbox"
                checked={chauffeur}
                onChange={(e) => setChauffeur(e.target.checked)}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:brightness-105 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-600/25 mt-2"
            >
              Confirm Confidential Preview
            </button>

            <div className="text-center text-[10px] text-slate-500 flex items-center justify-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Strict Non-Disclosure & Privacy Assurance</span>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
