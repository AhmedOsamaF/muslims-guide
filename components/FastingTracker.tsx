import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

enum FastingStatus {
  Pending,
  Fasted,
  Missed
}

const FastingTracker: React.FC = () => {
  const { t } = useLanguage();
  const today = new Date().getDate();
  const daysInMonth = 30; // For Ramadan
  const [fastingDays, setFastingDays] = useState<FastingStatus[]>(
    Array(daysInMonth).fill(FastingStatus.Pending)
  );

  const handleDayClick = (index: number) => {
    setFastingDays(prev => {
      const newDays = [...prev];
      newDays[index] = (newDays[index] + 1) % 3;
      return newDays;
    });
  };

  const getDayClass = (status: FastingStatus, isToday: boolean) => {
    let baseClass = "w-10 h-10 rounded-full flex items-center justify-center font-semibold cursor-pointer transition-all duration-200 ";
    if (isToday) {
        baseClass += " ring-2 ring-primary ring-offset-2 ";
    }
    switch (status) {
      case FastingStatus.Fasted:
        return baseClass + 'bg-accent text-white';
      case FastingStatus.Missed:
        return baseClass + 'bg-red-300 text-red-800 line-through';
      default:
        return baseClass + 'bg-secondary text-text-secondary hover:bg-primary/50';
    }
  };

  const fastedCount = fastingDays.filter(d => d === FastingStatus.Fasted).length;
  const completionPercentage = Math.round((fastedCount / daysInMonth) * 100);

  return (
    <div className="p-4">
      <div className="bg-gradient-to-r from-[#D9CBB0] to-[#EFE7DD] p-4 rounded-xl mb-6 text-center shadow-md">
        <h2 className="text-2xl font-bold text-text-primary">{t.fastingTracker.title}</h2>
        <p className="text-text-secondary">{t.fastingTracker.subtitle}</p>
        <div className="w-full bg-secondary rounded-full h-2.5 mt-4">
            <div className="bg-accent h-2.5 rounded-full" style={{ width: `${completionPercentage}%` }}></div>
        </div>
        <p className="text-sm text-accent font-semibold mt-2">{fastedCount} / {daysInMonth} {t.fastingTracker.daysFasted}</p>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center bg-white p-4 rounded-lg shadow-sm border border-secondary">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
          <div key={d} className="font-bold text-text-secondary text-sm">{d}</div>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => (
          <div key={day} onClick={() => handleDayClick(day - 1)} className={getDayClass(fastingDays[day - 1], day === today)}>
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FastingTracker;
