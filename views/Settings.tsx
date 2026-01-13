
import React from 'react';
import { useApp } from '../App';
import { CheckInInterval } from '../types';

const Settings: React.FC = () => {
  const { state, updateSettings } = useApp();

  const toggles = [
    { key: 'dailyCheckIn', label: 'Daily Check-in', desc: 'Confirm you\'re okay once a day', icon: 'check_circle' },
    { key: 'smartReminders', label: 'Smart Reminders', desc: 'Gentle nudges before the deadline', icon: 'notifications_active' },
    { key: 'autoAlert', label: 'Auto-Alert', desc: 'Notify contacts if check-in is missed', icon: 'emergency' }
  ] as const;

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-black uppercase tracking-widest dark:text-white">Safety Rules</h2>
        <p className="text-sm text-slate-500 mt-1">Configure how the system protects you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Rules Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold px-1">Core Rules</h3>
          <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-sm">
            {toggles.map((item, idx) => (
              <div key={item.key} className={`p-4 md:p-6 flex items-center justify-between transition-colors hover:bg-slate-50 dark:hover:bg-white/5 ${idx !== toggles.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-base">{item.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSettings({ [item.key]: !state.settings[item.key] })}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none ${state.settings[item.key] ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${state.settings[item.key] ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule Config */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold px-1">Schedule Configuration</h3>
          <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-sm space-y-8">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-4">How often should we check on you?</p>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-card-dark p-1 rounded-2xl">
                {(['12h', '24h', '48h'] as CheckInInterval[]).map((val) => (
                  <button
                    key={val}
                    onClick={() => updateSettings({ interval: val })}
                    className={`py-3 rounded-xl font-bold text-sm transition-all ${
                      state.settings.interval === val
                        ? 'bg-white dark:bg-surface-dark text-primary shadow-lg'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium text-slate-500">Grace Period</p>
                <span className="text-primary font-black">{state.settings.gracePeriodMinutes} min</span>
              </div>
              <input
                type="range"
                min="0"
                max="120"
                step="5"
                value={state.settings.gracePeriodMinutes}
                onChange={(e) => updateSettings({ gracePeriodMinutes: parseInt(e.target.value) })}
                className="w-full h-2 bg-slate-100 dark:bg-card-dark rounded-full appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between mt-2 px-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Immediate</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">2 Hours</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 flex justify-center">
        <button className="bg-primary text-background-dark font-black px-12 py-4 rounded-2xl shadow-[0_8px_30px_rgba(19,224,237,0.3)] hover:scale-105 active:scale-95 transition-all uppercase tracking-widest">
          Save All Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;
