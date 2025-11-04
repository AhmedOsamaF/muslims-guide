import React, { useState } from 'react';
import { PRAYERS_DATA } from '../constants';
import { Prayer, PrayerStatus } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const PrayerStatusButton: React.FC<{
  status: PrayerStatus;
  currentStatus: PrayerStatus;
  onClick: (status: PrayerStatus) => void;
}> = ({ status, currentStatus, onClick }) => {
  const { t } = useLanguage();
  const isActive = status === currentStatus;
  let bgColor = 'bg-gray-200';
  let textColor = 'text-gray-600';

  if (isActive) {
    switch (status) {
      case PrayerStatus.Done:
        bgColor = 'bg-accent';
        textColor = 'text-white';
        break;
      case PrayerStatus.Missed:
        bgColor = 'bg-red-300';
        textColor = 'text-red-800';
        break;
      case PrayerStatus.Qada:
        bgColor = 'bg-yellow-300';
        textColor = 'text-yellow-800';
        break;
    }
  }

  return (
    <button
      onClick={() => onClick(status)}
      className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${bgColor} ${textColor}`}
    >
      {t.prayerStatus[status]}
    </button>
  );
};

const PrayerRow: React.FC<{ prayer: Prayer, onStatusChange: (name: string, status: PrayerStatus) => void }> = ({ prayer, onStatusChange }) => {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm mb-3 border border-secondary">
      <div>
        <p className="font-semibold text-lg text-text-primary">{prayer.name}</p>
        <p className="text-sm text-text-secondary">{prayer.time}</p>
      </div>
      <div className="flex space-x-2">
        <PrayerStatusButton status={PrayerStatus.Done} currentStatus={prayer.status} onClick={(s) => onStatusChange(prayer.name, s)} />
        <PrayerStatusButton status={PrayerStatus.Missed} currentStatus={prayer.status} onClick={(s) => onStatusChange(prayer.name, s)} />
        <PrayerStatusButton status={PrayerStatus.Qada} currentStatus={prayer.status} onClick={(s) => onStatusChange(prayer.name, s)} />
      </div>
    </div>
  );
};

const PrayerTracker: React.FC = () => {
  const [prayers, setPrayers] = useState<Prayer[]>(PRAYERS_DATA);
  const { t } = useLanguage();

  const handleStatusChange = (name: string, status: PrayerStatus) => {
    setPrayers(prevPrayers =>
      prevPrayers.map(p =>
        p.name === name ? { ...p, status: p.status === status ? PrayerStatus.Pending : status } : p
      )
    );
  };
  
  const completionPercentage = Math.round((prayers.filter(p => p.status === PrayerStatus.Done).length / prayers.length) * 100);

  return (
    <div className="p-4">
        <div className="bg-gradient-to-r from-[#EFE7DD] to-[#D9CBB0] p-4 rounded-xl mb-6 text-center shadow-md">
            <h2 className="text-2xl font-bold text-text-primary">{t.prayerTracker.title}</h2>
            <p className="text-text-secondary">{t.prayerTracker.quote}</p>
            <div className="w-full bg-secondary rounded-full h-2.5 mt-4">
                <div className="bg-accent h-2.5 rounded-full" style={{ width: `${completionPercentage}%` }}></div>
            </div>
            <p className="text-sm text-accent font-semibold mt-2">{completionPercentage}% {t.prayerTracker.completed}</p>
        </div>

      {prayers.map(prayer => (
        <PrayerRow key={prayer.name} prayer={prayer} onStatusChange={handleStatusChange} />
      ))}
    </div>
  );
};

export default PrayerTracker;
