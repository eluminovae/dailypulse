import React, { useState } from 'react';
import { X, BatteryFull, BatteryMedium, BatteryLow } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';

interface MorningCheckInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckInStatus = 'fresh' | 'tired' | 'broken';

export const MorningCheckInModal: React.FC<MorningCheckInModalProps> = ({ isOpen, onClose }) => {
  const [selected, setSelected] = useState<CheckInStatus>('fresh');
  const user = useUserStore((state) => state.users[0]);
  const updateUser = useUserStore((state) => state.updateUser);

  if (!isOpen || !user) return null;

  const handleSubmit = () => {
    let energy = 100;
    if (selected === 'tired') energy = 80;
    else if (selected === 'broken') energy = 50;

    updateUser(user.id, {
      energy,
      lastCheckIn: new Date().toISOString(),
    });
    onClose();
  };

  const options: { id: CheckInStatus; label: string; st: string; icon: typeof BatteryFull; color: string }[] = [
    {
      id: 'fresh',
      label: 'Fresh and full of energy',
      st: '100 ST',
      icon: BatteryFull,
      color: 'text-emerald-500 border-emerald-500/30 bg-emerald-500/5',
    },
    {
      id: 'tired',
      label: 'I would like to sleep more',
      st: '80 ST',
      icon: BatteryMedium,
      color: 'text-amber-500 border-amber-500/30 bg-amber-500/5',
    },
    {
      id: 'broken',
      label: 'Completely broken',
      st: '50 ST',
      icon: BatteryLow,
      color: 'text-rose-500 border-rose-500/30 bg-rose-500/5',
    },
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div 
        className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-100 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5"/>
        </button>

        <h2 className="text-2xl font-bold mb-1 text-slate-900 dark:text-white">Morning Check-in</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          How are you feeling today? Select your status to set your energy points.
        </p>

        <div className="space-y-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = selected === opt.id;
            return (
              <label
                key={opt.id}
                className={`flex items-center justify-between p-3.5 border-2 rounded-xl cursor-pointer transition-all ${
                  isSelected
                    ? `${opt.color} border-current shadow-sm`
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="state"
                    value={opt.id}
                    checked={isSelected}
                    onChange={() => setSelected(opt.id)}
                    className="sr-only"
                  />
                  <Icon className="w-5 h-5 shrink-0"/>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{opt.label}</span>
                </div>
                <span className="text-xs font-bold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {opt.st}
                </span>
              </label>
            );
          })}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleSubmit}
            className="w-full py-2.5 px-4 bg-dp-neon-green hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg transition-all active:scale-[0.98]"
          >
            Start Day
          </button>
        </div>
      </div>
    </div>
  );
};