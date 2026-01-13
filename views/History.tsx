
import React from 'react';
import { useApp } from '../App';

const History: React.FC = () => {
  const { state } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'Manual': return { icon: 'back_hand', color: 'text-primary', bg: 'bg-primary/10' };
      case 'Auto-Motion': return { icon: 'sensors', color: 'text-emerald-400', bg: 'bg-emerald-400/10' };
      case 'Auto-Device': return { icon: 'smartphone', color: 'text-emerald-400', bg: 'bg-emerald-400/10' };
      case 'Missed': return { icon: 'timer_off', color: 'text-orange-400', bg: 'bg-orange-400/10' };
      case 'Alert': return { icon: 'emergency_share', color: 'text-red-400', bg: 'bg-red-400/10' };
      default: return { icon: 'info', color: 'text-slate-400', bg: 'bg-slate-400/10' };
    }
  };

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDateLabel = (ts: number) => {
    const d = new Date(ts);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return 'TODAY';
    if (d.toDateString() === yesterday.toDateString()) return 'YESTERDAY';
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' }).toUpperCase();
  };

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-black uppercase tracking-widest dark:text-white">Check-in History</h2>
        <p className="text-sm text-slate-500 mt-1">Review your recent activity and alerts.</p>
      </div>

      <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="mb-10 flex flex-col md:flex-row gap-6 md:items-center justify-between p-6 bg-slate-50 dark:bg-card-dark rounded-2xl border border-slate-100 dark:border-white/5">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Current Status</p>
            <h3 className="text-2xl md:text-3xl font-black">All Safe</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <p className="text-sm text-slate-400">Last manual check-in: <span className="text-white font-medium">{formatTime(state.lastCheckIn)}</span></p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-slate-100 dark:bg-white/5 hidden md:block" />
          
          <div className="space-y-8">
            {state.logs.map((log) => {
              const meta = getIcon(log.type);
              return (
                <div key={log.id} className="relative z-10 flex gap-5">
                  <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border border-white/10 shadow-lg ${meta.bg}`}>
                    <span className={`material-symbols-outlined ${meta.color} text-xl`}>{meta.icon}</span>
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className={`font-bold text-base md:text-lg ${log.type === 'Alert' ? 'text-red-400' : ''}`}>
                        {log.type.replace('-', ' ')} {log.type === 'Alert' ? '!' : 'Success'}
                      </h4>
                      <span className="text-[10px] font-black text-slate-400 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-md uppercase tracking-widest">
                        {formatDateLabel(log.timestamp)}
                      </span>
                    </div>
                    <p className={`text-sm ${log.type === 'Alert' ? 'text-red-400/80' : 'text-slate-400'}`}>
                      <span className="font-bold mr-2 text-xs opacity-60 uppercase">{formatTime(log.timestamp)}</span>
                      {log.message}
                    </p>
                    
                    {log.contactsNotified && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {log.contactsNotified.map((name, i) => (
                          <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-white/5 rounded-full border border-slate-100 dark:border-white/10">
                            <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <img src={`https://picsum.photos/seed/${name}/50`} className="w-full h-full object-cover" alt="" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase">{name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
