import React, { useState } from 'react';
import { Lock, Flame, Delete, Users, AlertCircle, ArrowLeft } from 'lucide-react';
import { STAFF_PROFILES } from '../services/mockData';

/**
 * Staff PIN Login Screen — Matching Reference Split Card Design
 * Left Panel: Dark espresso brand panel with staff role cards & demo PIN badges
 * Right Panel: Clean light keypad with 4-digit PIN entry & Launch Terminal button
 */
export default function StaffLogin({ onLoginSuccess, onBackToHome }) {
  const [selectedStaff, setSelectedStaff] = useState(STAFF_PROFILES[0]);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleDigit = (digit) => {
    setError('');
    if (pin.length < 4) {
      setPin((prev) => prev + digit);
    }
  };

  const handleClear = () => {
    setPin('');
    setError('');
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setError('');
  };

  const handleSelectProfile = (staff) => {
    setSelectedStaff(staff);
    setPin('');
    setError('');
  };

  const handleLaunch = (e) => {
    if (e) e.preventDefault();
    if (pin !== selectedStaff.pin) {
      setError(`Invalid PIN for ${selectedStaff.name}. Use Demo PIN ${selectedStaff.pin}.`);
      return;
    }
    onLoginSuccess(selectedStaff);
  };

  const firstName = selectedStaff.name.split(' ')[0];

  return (
    <div className="min-h-screen bg-[#120d0a] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-5xl w-full rounded-[28px] overflow-hidden shadow-2xl border border-[#2f241d] grid grid-cols-1 lg:grid-cols-12 bg-white">
        {/* LEFT PANEL — Dark Espresso Staff Profile Selector */}
        <div className="lg:col-span-6 bg-[#17110d] text-white p-7 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Top Row: Badge + Back to Home */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#251c16] border border-[#3a2c22] text-xs font-semibold text-[#f5b82e]">
                <Flame className="w-3.5 h-3.5 text-[#f96316]" />
                <span>Smart Hospitality POS &amp; Live KDS</span>
              </div>

              {onBackToHome && (
                <button
                  type="button"
                  onClick={onBackToHome}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-white transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Home</span>
                </button>
              )}
            </div>

            {/* Brand Title */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
              ARF Flavors <span className="text-[#f5b82e]">Bistro</span>
            </h1>
            <p className="text-stone-300 text-sm leading-relaxed mt-3">
              Select your staff profile and enter your PIN to launch your shift terminal.
              Managers can move between Cashier POS, Live Kitchen Display and Manager Ops at any time.
            </p>

            {/* Step 1 Header */}
            <div className="text-[11px] font-bold uppercase tracking-widest text-stone-400 mt-8 mb-3.5">
              1. CHOOSE STAFF PROFILE
            </div>

            {/* Staff Role Cards */}
            <div className="space-y-3">
              {STAFF_PROFILES.map((staff) => {
                const isSelected = selectedStaff.id === staff.id;
                return (
                  <button
                    key={staff.id}
                    type="button"
                    onClick={() => handleSelectProfile(staff)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#261d16] border-[#f5b82e] shadow-lg shadow-amber-500/10'
                        : 'bg-[#1e1712] border-[#2e231c] hover:border-stone-600'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl font-bold text-sm flex items-center justify-center shrink-0 ${staff.avatarBg}`}
                      >
                        {staff.initials}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-white text-sm sm:text-base">
                            {staff.name}
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#33271e] text-[#f5b82e]">
                            Demo PIN {staff.pin}
                          </span>
                        </div>
                        <div className="text-xs text-stone-400 mt-0.5">{staff.role}</div>
                      </div>
                    </div>

                    {/* Selection Radio Indicator */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                        isSelected
                          ? 'bg-[#f5b82e] border-[#f5b82e] text-[#140f0b]'
                          : 'border-stone-600'
                      }`}
                    >
                      {isSelected && (
                        <svg className="w-3.5 h-3.5 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Terminal Status Bar */}
          <div className="pt-8 mt-8 border-t border-[#2a2019] flex items-center justify-between text-xs text-stone-400">
            <span>Terminal ID: POS-COUNTER-01</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              KDS Sync Active
            </span>
          </div>
        </div>

        {/* RIGHT PANEL — White Keypad Clock-In */}
        <div className="lg:col-span-6 bg-[#fcfbfa] text-stone-900 p-7 sm:p-10 flex flex-col items-center justify-center">
          <div className="w-full max-w-xs text-center">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-5 h-5" />
            </div>

            <h2 className="font-display font-extrabold text-2xl text-stone-900">
              Clock in as {firstName}
            </h2>
            <p className="text-xs text-stone-500 mt-1">{selectedStaff.shift}</p>

            {/* 4 PIN Boxes */}
            <div className="grid grid-cols-4 gap-3 my-6">
              {[0, 1, 2, 3].map((idx) => {
                const filled = pin.length > idx;
                return (
                  <div
                    key={idx}
                    className={`h-14 rounded-2xl border-2 flex items-center justify-center text-2xl font-extrabold transition-all ${
                      filled
                        ? 'border-[#e07a16] bg-amber-50/60 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-300'
                    }`}
                  >
                    {filled ? '•' : ''}
                  </div>
                );
              })}
            </div>

            {error && (
              <div className="mb-4 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center justify-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2.5 mb-5">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  className="h-12 rounded-xl bg-stone-100 hover:bg-stone-200 active:scale-95 font-bold text-lg text-stone-800 transition"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClear}
                className="h-12 rounded-xl bg-stone-100 hover:bg-stone-200 active:scale-95 font-semibold text-sm text-stone-600 transition"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="h-12 rounded-xl bg-stone-100 hover:bg-stone-200 active:scale-95 font-bold text-lg text-stone-800 transition"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                aria-label="Backspace"
                className="h-12 rounded-xl bg-stone-100 hover:bg-stone-200 active:scale-95 flex items-center justify-center text-stone-700 transition"
              >
                <Delete className="w-5 h-5" />
              </button>
            </div>

            {/* Launch Terminal CTA */}
            <button
              type="button"
              onClick={handleLaunch}
              className="w-full py-3.5 px-5 rounded-xl bg-[#de7a16] hover:bg-[#c96a0e] active:scale-[0.99] text-white font-bold text-sm shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2 transition"
            >
              <Users className="w-4 h-4" />
              <span>
                {selectedStaff.defaultView === 'kds'
                  ? 'Launch Kitchen Display (KDS)'
                  : selectedStaff.defaultView === 'manager'
                  ? 'Launch Manager Dashboard'
                  : 'Launch POS Terminal'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPin(selectedStaff.pin)}
              className="mt-3 text-xs font-medium text-stone-400 hover:text-[#de7a16] transition"
            >
              Auto-fill Demo PIN ({selectedStaff.pin})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
