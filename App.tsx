
import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AppState, AppSettings, EmergencyContact, CheckInLog } from './types';
import { INITIAL_STATE } from './constants';

// Views
import Dashboard from './views/Dashboard';
import Settings from './views/Settings';
import Contacts from './views/Contacts';
import History from './views/History';

// Context
interface AppContextType {
  state: AppState;
  checkIn: () => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  addContact: (contact: Omit<EmergencyContact, 'id'>) => void;
  removeContact: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'HOME', icon: 'dashboard', path: '/' },
    { label: 'LOGS', icon: 'history', path: '/history' },
    { label: 'CONTACTS', icon: 'contacts', path: '/contacts' },
    { label: 'SETTINGS', icon: 'settings', path: '/settings' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background-light dark:bg-background-dark max-w-[1280px] mx-auto overflow-hidden">
      {/* PC Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-white/5 p-6">
        <div className="flex items-center gap-3 mb-12">
          <span className="material-symbols-outlined text-primary text-4xl">shield</span>
          <h1 className="text-xl font-bold tracking-tight uppercase">Are You OK?</h1>
        </div>
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-primary text-background-dark font-bold shadow-lg shadow-primary/20'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 dark:text-slate-400'
              }`}
            >
              <span className={`material-symbols-outlined ${location.pathname === item.path ? 'fill-icon' : ''}`}>
                {item.icon}
              </span>
              <span className="text-sm tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="mt-auto p-4 rounded-xl bg-primary/5 border border-primary/20">
          <p className="text-xs font-medium text-primary uppercase mb-1">Status</p>
          <p className="text-sm font-bold">System Armed</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative pb-24 md:pb-0 h-screen">
        <div className="max-w-4xl mx-auto w-full min-h-full">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 pb-safe z-50">
        <div className="flex justify-around items-center h-16 px-4">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                location.pathname === item.path ? 'text-primary' : 'text-slate-400'
              }`}
            >
              <span className={`material-symbols-outlined text-[24px] ${location.pathname === item.path ? 'fill-icon' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-bold tracking-tighter uppercase">{item.label}</span>
              {location.pathname === item.path && <div className="h-1 w-1 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('are_you_ok_state');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('are_you_ok_state', JSON.stringify(state));
  }, [state]);

  const checkIn = useCallback(() => {
    setState(prev => ({
      ...prev,
      lastCheckIn: Date.now(),
      logs: [{
        id: Date.now().toString(),
        type: 'Manual',
        timestamp: Date.now(),
        message: 'Confirmed via app'
      }, ...prev.logs.slice(0, 49)]
    }));
  }, []);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings }
    }));
  };

  const addContact = (contact: Omit<EmergencyContact, 'id'>) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: Date.now().toString()
    };
    setState(prev => ({
      ...prev,
      contacts: [...prev.contacts, newContact]
    }));
  };

  const removeContact = (id: string) => {
    setState(prev => ({
      ...prev,
      contacts: prev.contacts.filter(c => c.id !== id)
    }));
  };

  // Automated Alert logic (simulated)
  useEffect(() => {
    const intervalId = setInterval(() => {
      const { interval, gracePeriodMinutes } = state.settings;
      const hours = parseInt(interval.replace('h', ''));
      const threshold = (hours * 3600 * 1000) + (gracePeriodMinutes * 60 * 1000);
      const timeSinceLast = Date.now() - state.lastCheckIn;

      if (timeSinceLast > threshold && state.isSystemArmed) {
        // Find if we already have an alert log recently
        const recentAlert = state.logs.find(l => l.type === 'Alert' && (Date.now() - l.timestamp < threshold));
        if (!recentAlert) {
          setState(prev => ({
            ...prev,
            logs: [{
              id: `alert-${Date.now()}`,
              type: 'Alert',
              timestamp: Date.now(),
              message: 'Emergency protocol triggered: Missed check-in',
              contactsNotified: prev.contacts.map(c => c.name)
            }, ...prev.logs]
          }));
          alert("ALERT: Check-in window passed! Emergency emails sent to your contacts.");
        }
      }
    }, 10000); // Check every 10s

    return () => clearInterval(intervalId);
  }, [state.lastCheckIn, state.settings, state.isSystemArmed, state.logs, state.contacts]);

  return (
    <AppContext.Provider value={{ state, checkIn, updateSettings, addContact, removeContact }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;
