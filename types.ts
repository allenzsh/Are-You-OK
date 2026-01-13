
export type CheckInInterval = '12h' | '24h' | '48h';

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  email: string;
  type: 'Primary' | 'Secondary';
  method: 'Email' | 'SMS' | 'Call';
  avatar?: string;
}

export interface CheckInLog {
  id: string;
  type: 'Manual' | 'Auto-Motion' | 'Auto-Device' | 'Missed' | 'Alert';
  timestamp: number;
  message: string;
  contactsNotified?: string[];
}

export interface AppSettings {
  dailyCheckIn: boolean;
  smartReminders: boolean;
  autoAlert: boolean;
  interval: CheckInInterval;
  gracePeriodMinutes: number;
}

export interface AppState {
  settings: AppSettings;
  contacts: EmergencyContact[];
  logs: CheckInLog[];
  lastCheckIn: number;
  isSystemArmed: boolean;
}
