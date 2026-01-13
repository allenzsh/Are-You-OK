
import { AppState, EmergencyContact, CheckInLog } from './types';

export const INITIAL_CONTACTS: EmergencyContact[] = [
  {
    id: '1',
    name: 'Jane Doe',
    relation: 'Sister',
    email: 'jane.doe@example.com',
    type: 'Primary',
    method: 'Email',
    avatar: 'https://picsum.photos/seed/jane/200'
  },
  {
    id: '2',
    name: 'Mark Smith',
    relation: 'Partner',
    email: 'mark.smith@example.com',
    type: 'Secondary',
    method: 'Email',
    avatar: 'https://picsum.photos/seed/mark/200'
  }
];

export const INITIAL_LOGS: CheckInLog[] = [
  {
    id: '1',
    type: 'Manual',
    timestamp: Date.now() - 7200000, // 2h ago
    message: 'Confirmed via app'
  },
  {
    id: '2',
    type: 'Auto-Motion',
    timestamp: Date.now() - 86400000, // yesterday
    message: 'Home sensors detected activity'
  },
  {
    id: '3',
    type: 'Missed',
    timestamp: Date.now() - 172800000, // 2 days ago
    message: 'Window closed without response'
  }
];

export const INITIAL_STATE: AppState = {
  settings: {
    dailyCheckIn: true,
    smartReminders: true,
    autoAlert: true,
    interval: '24h',
    gracePeriodMinutes: 30
  },
  contacts: INITIAL_CONTACTS,
  logs: INITIAL_LOGS,
  lastCheckIn: Date.now() - 7200000,
  isSystemArmed: true
};
