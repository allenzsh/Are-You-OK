
import React, { useState, useEffect } from 'react';
import { useApp } from '../App';

const Dashboard: React.FC = () => {
  const { state, checkIn } = useApp();
  const [timeLeft, setTimeLeft] = useState<{ h: number, m: number, s: number }>({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const hoursLimit = parseInt(state.settings.interval.replace('h', ''));
      const targetTime = state.lastCheckIn + (hoursLimit * 3600 * 1000);
      const diff = Math.max(0, targetTime - Date.now());

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ h, m, s });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [state.lastCheckIn, state.settings.interval]);

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex flex-col h-full p-4 md:p-8">
      {/* Header Info */}
      <div className="flex justify-between items-center mb-8 md:mb-12">
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-[0.2em] dark:text-white">Overview</h2>
        <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined text-2xl">notifications</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-lg mx-auto w-full">
        {/* Timer Section */}
        <div className="text-center mb-10 w-full">
          <p className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">
            Next Check-in Required In
          </p>
          <div className="grid grid-cols-3 gap-3 md:gap-4 px-4">
            {[
              { val: timeLeft.h, label: 'Hours' },
              { val: timeLeft.m, label: 'Minutes' },
              { val: timeLeft.s, label: 'Seconds' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="h-16 md:h-20 flex items-center justify-center rounded-2xl bg-white dark:bg-card-dark border border-slate-200 dark:border-transparent shadow-sm">
                  <span className="text-2xl md:text-3xl font-bold tabular-nums">
                    {formatNum(item.val)}
                  </span>
                </div>
                <span className="text-[10px] md:text-xs font-bold uppercase text-slate-400 tracking-tighter">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Big Action Button */}
        <div className="relative group mb-10">
          <div className="absolute -inset-8 bg-primary/10 rounded-full blur-3xl animate-pulse group-hover:bg-primary/20 transition-all duration-700" />
          <button
            onClick={checkIn}
            className="relative z-10 w-56 h-56 md:w-64 md:h-64 rounded-full bg-primary flex flex-col items-center justify-center border-8 border-white dark:border-[#102122] shadow-[0_0_50px_rgba(19,224,237,0.3)] hover:shadow-[0_0_70px_rgba(19,224,237,0.5)] active:scale-95 transition-all duration-300"
          >
            <span className="material-symbols-outlined text-6xl md:text-7xl text-background-dark mb-2">touch_app</span>
            <span className="text-background-dark text-xl md:text-2xl font-black tracking-widest uppercase">I AM OK</span>
          </button>
        </div>

        {/* Status Card */}
        <div className="w-full bg-white dark:bg-card-dark rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-white/5 shadow-xl">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-custom shadow-[0_0_10px_#13e0ed]" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Protection</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-black">All Protected</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
              Your safety protocol is active. Contacts will be notified if you don't check in within <span className="text-primary font-bold">{timeLeft.h}h {timeLeft.m}m</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
