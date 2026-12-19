import React, { useState } from 'react';
import { 
  X, Check, Calendar, Repeat, Sliders, Clock,
  Sun, Moon, Book, Dumbbell, GlassWater, Brain, Heart, Flame, 
  Footprints, Apple, Smile, Code, Music, Target, Zap, Coffee, 
  type LucideIcon 
} from 'lucide-react';
import { type Habit, type Weekday, type HabitFrequencyType, type HabitEndRuleType } from '../../types';
import { colorStyles } from '../../utils/colorStyles';

// 16 Icon Options
const iconOptions: { key: string; icon: LucideIcon }[] = [
  { key: 'Sun', icon: Sun },
  { key: 'Moon', icon: Moon },
  { key: 'Book', icon: Book },
  { key: 'Dumbbell', icon: Dumbbell },
  { key: 'GlassWater', icon: GlassWater },
  { key: 'Brain', icon: Brain },
  { key: 'Heart', icon: Heart },
  { key: 'Flame', icon: Flame },
  { key: 'Footprints', icon: Footprints },
  { key: 'Apple', icon: Apple },
  { key: 'Smile', icon: Smile },
  { key: 'Code', icon: Code },
  { key: 'Music', icon: Music },
  { key: 'Target', icon: Target },
  { key: 'Zap', icon: Zap },
  { key: 'Coffee', icon: Coffee },
];

// Tailwind solid background map for fixing color picker dots display
const colorPalette: Record<string, string> = {
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
  lime: 'bg-lime-500',
  green: 'bg-green-500',
  sky: 'bg-sky-500',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
};

const WEEKDAYS: { key: Weekday; label: string }[] = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
  { key: 'sat', label: 'Sat' },
  { key: 'sun', label: 'Sun' },
];

interface CreateHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (habit: Omit<Habit, 'id'>) => void;
}

export const CreateHabitModal: React.FC<CreateHabitModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [selectedIconKey, setSelectedIconKey] = useState('Sun');
  const [selectedColor, setSelectedColor] = useState('lime');

  // Frequency States
  const [freqType, setFreqType] = useState<HabitFrequencyType>('daily');
  const [selectedDays, setSelectedDays] = useState<Weekday[]>(['mon', 'tue', 'wed', 'thu', 'fri']);
  const [intervalDays, setIntervalDays] = useState<number>(2);
  const [timesPerWeek, setTimesPerWeek] = useState<number>(3);

  // End Rule States
  const [endRuleType, setEndRuleType] = useState<HabitEndRuleType>('none');
  const [endDate, setEndDate] = useState<string>('');
  const [targetCount, setTargetCount] = useState<number>(30);

  if (!isOpen) return null;

  const toggleDay = (day: Weekday) => {
    if (selectedDays.includes(day)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== day));
      }
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title: title.trim(),
      iconKey: selectedIconKey,
      color: selectedColor,
      streak: 0,
      completedCount: 0,
      frequency: {
        type: freqType,
        daysOfWeek: freqType === 'weekly' ? selectedDays : undefined,
        intervalDays: freqType === 'interval' ? intervalDays : undefined,
        timesPerWeek: freqType === 'flexible' ? timesPerWeek : undefined,
      },
      endRule: {
        type: endRuleType,
        endDate: endRuleType === 'date' ? endDate : undefined,
        targetCount: endRuleType === 'count' ? targetCount : undefined,
      },
    });

    // Reset Form
    setTitle('');
    setSelectedIconKey('Sun');
    setSelectedColor('lime');
    setFreqType('daily');
    setSelectedDays(['mon', 'tue', 'wed', 'thu', 'fri']);
    setIntervalDays(2);
    setTimesPerWeek(3);
    setEndRuleType('none');
    setEndDate('');
    setTargetCount(30);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div 
        className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5"/>
        </button>

        <h2 className="text-2xl font-bold mb-5 text-slate-900 dark:text-white">New Habit</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Habit Title */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Habit Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Morning Workout / Reading"
              className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-dp-neon-green"
              required
            />
          </div>

          {/* 16 Icon Picker Grid */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Icon
            </label>
            <div className="grid grid-cols-8 gap-2">
              {iconOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedIconKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedIconKey(opt.key)}
                    className={`p-2 rounded-xl border transition-all flex items-center justify-center ${
                      isSelected
                        ? 'border-dp-neon-green bg-dp-neon-green/10 text-dp-neon-green shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Icon className="w-5 h-5"/>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixed Color Picker */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Color Theme
            </label>
            <div className="flex gap-2 flex-wrap">
              {Object.keys(colorStyles).map((color) => {
                const isSelected = selectedColor === color;
                const bgClass = colorPalette[color] || 'bg-slate-500';
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full transition-transform flex items-center justify-center ${bgClass} ${
                      isSelected 
                        ? 'scale-110 ring-2 ring-offset-2 ring-slate-400 dark:ring-slate-600 dark:ring-offset-slate-900' 
                        : 'hover:scale-105'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 text-white"/>}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frequency Settings */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Frequency
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-slate-100 dark:bg-slate-800/60 rounded-xl">
              {[
                { id: 'daily', label: 'Daily', icon: Calendar },
                { id: 'weekly', label: 'Weekly', icon: Repeat },
                { id: 'interval', label: 'Interval', icon: Clock },
                { id: 'flexible', label: 'Flexible', icon: Sliders },
              ].map((mode) => {
                const Icon = mode.icon;
                const active = freqType === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setFreqType(mode.id as HabitFrequencyType)}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-medium transition-all ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4 mb-1"/>
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {freqType === 'weekly' && (
              <div className="space-y-3 mt-3 p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>Select days:</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDays(['mon', 'tue', 'wed', 'thu', 'fri'])}
                      className="text-xs text-dp-neon-green hover:underline font-medium"
                    >
                      Weekdays
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedDays(['sat', 'sun'])}
                      className="text-xs text-dp-neon-green hover:underline font-medium"
                    >
                      Weekends
                    </button>
                  </div>
                </div>

                <div className="flex justify-between gap-1">
                  {WEEKDAYS.map((day) => {
                    const isSelected = selectedDays.includes(day.key);
                    return (
                      <button
                        key={day.key}
                        type="button"
                        onClick={() => toggleDay(day.key)}
                        className={`w-9 h-9 rounded-xl font-bold text-xs transition-all ${
                          isSelected
                            ? 'bg-dp-neon-green text-white shadow-md'
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {freqType === 'interval' && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Repeat every:
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="2"
                    max="30"
                    value={intervalDays}
                    onChange={(e) => setIntervalDays(Math.max(2, Number(e.target.value)))}
                    className="w-16 px-3 py-1.5 text-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-sm text-slate-500">days</span>
                </div>
              </div>
            )}

            {freqType === 'flexible' && (
              <div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Weekly goal:
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={timesPerWeek}
                    onChange={(e) => setTimesPerWeek(Math.min(7, Math.max(1, Number(e.target.value))))}
                    className="w-16 px-3 py-1.5 text-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 font-bold text-slate-900 dark:text-white"
                  />
                  <span className="text-sm text-slate-500">times / week</span>
                </div>
              </div>
            )}
          </div>

          {/* End Rules */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              End Rule
            </label>

            <div className="space-y-2">
              <label className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <input
                  type="radio"
                  name="endRule"
                  checked={endRuleType === 'none'}
                  onChange={() => setEndRuleType('none')}
                  className="accent-dp-neon-green"
                />
                <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">Indefinitely (continuous habit)</span>
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="endRule"
                    checked={endRuleType === 'date'}
                    onChange={() => setEndRuleType('date')}
                    className="accent-dp-neon-green"
                  />
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">Until a specific date</span>
                </div>
                {endRuleType === 'date' && (
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="px-2.5 py-1 text-xs border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    required
                  />
                )}
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="endRule"
                    checked={endRuleType === 'count'}
                    onChange={() => setEndRuleType('count')}
                    className="accent-dp-neon-green"
                  />
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">Until completion count</span>
                </div>
                {endRuleType === 'count' && (
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min="1"
                      value={targetCount}
                      onChange={(e) => setTargetCount(Math.max(1, Number(e.target.value)))}
                      className="w-16 px-2 py-1 text-xs text-center border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold"
                      required
                    />
                    <span className="text-xs text-slate-500">times</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-slate-700 dark:text-slate-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-dp-neon-green hover:bg-green-600 text-white font-semibold shadow-lg transition-all active:scale-[0.98]"
            >
              Save Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};