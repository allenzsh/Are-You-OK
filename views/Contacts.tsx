
import React, { useState } from 'react';
import { useApp } from '../App';
import { EmergencyContact } from '../types';

const Contacts: React.FC = () => {
  const { state, addContact, removeContact } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', relation: '', email: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newContact.name && newContact.email) {
      addContact({
        ...newContact,
        type: state.contacts.length === 0 ? 'Primary' : 'Secondary',
        method: 'Email',
        avatar: `https://picsum.photos/seed/${newContact.name}/200`
      });
      setNewContact({ name: '', relation: '', email: '' });
      setShowAdd(false);
    }
  };

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-widest dark:text-white">Emergency Contacts</h2>
          <p className="text-sm text-slate-500 mt-1">People notified if you miss a check-in.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="hidden md:flex items-center gap-2 bg-primary text-background-dark font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined">person_add</span>
          Add Contact
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.contacts.map((contact) => (
          <div key={contact.id} className="group bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/5 rounded-3xl p-5 md:p-6 flex items-center justify-between shadow-sm hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-4">
              <img src={contact.avatar} alt={contact.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/20" />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="font-bold text-lg">{contact.name}</h4>
                  <span className="text-[9px] px-2 py-0.5 bg-primary/10 text-primary rounded-full font-black uppercase tracking-widest">
                    {contact.relation || 'Contact'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium mb-1">{contact.email}</p>
                <div className="flex items-center gap-1">
                   <div className={`w-1.5 h-1.5 rounded-full ${contact.type === 'Primary' ? 'bg-primary' : 'bg-slate-400'}`} />
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{contact.type} Contact • {contact.method}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">edit</span>
              </button>
              <button
                onClick={() => removeContact(contact.id)}
                className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">delete</span>
              </button>
            </div>
          </div>
        ))}

        {/* Add Contact Card (Mobile UI Inspired) */}
        {!showAdd && (
          <button
            onClick={() => setShowAdd(true)}
            className="flex w-full items-center justify-center gap-3 p-8 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl text-slate-400 hover:border-primary hover:text-primary transition-all group"
          >
            <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-90">person_add</span>
            <span className="font-bold uppercase tracking-widest">Add Emergency Contact</span>
          </button>
        )}
      </div>

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background-dark/80 backdrop-blur-md">
          <div className="bg-white dark:bg-card-dark rounded-3xl p-6 w-full max-w-md shadow-2xl border border-white/10">
            <h3 className="text-xl font-black mb-6 uppercase">New Contact</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Full Name</label>
                <input
                  autoFocus
                  required
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                  placeholder="e.g. Sarah Johnson"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Relation</label>
                <input
                  required
                  value={newContact.relation}
                  onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                  placeholder="e.g. Sister, Friend"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Email Address</label>
                <input
                  required
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-surface-dark border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                  placeholder="e.g. name@example.com"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="flex-1 py-3 rounded-xl font-bold uppercase text-xs text-slate-400 bg-slate-100 dark:bg-white/5 hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl font-bold uppercase text-xs text-background-dark bg-primary shadow-lg shadow-primary/20"
                >
                  Add Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts;
