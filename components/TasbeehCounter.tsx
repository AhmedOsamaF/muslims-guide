import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { DHIKR_OPTIONS_DATA } from '../constants';
import { DhikrOption } from '../types';

const TasbeehCounter: React.FC = () => {
  const [count, setCount] = useState(0);
  const [selectedDhikr, setSelectedDhikr] = useState<DhikrOption>(DHIKR_OPTIONS_DATA[0]);
  const { language, t } = useLanguage();

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleReset = () => {
    setCount(0);
  };
  
  const handleSelectDhikr = (dhikr: DhikrOption) => {
    setSelectedDhikr(dhikr);
    setCount(0);
  }

  const progressPercentage = Math.min((count / selectedDhikr.target) * 100, 100);

  return (
    <div className="p-4 flex flex-col items-center justify-center h-full">
        <div className="w-full mb-6">
            <div className="flex justify-center space-x-2 flex-wrap">
                {DHIKR_OPTIONS_DATA.map(d => (
                    <button 
                        key={d.name_en}
                        onClick={() => handleSelectDhikr(d)}
                        className={`px-3 py-1 mb-2 rounded-full text-sm font-medium transition-colors ${selectedDhikr.name_en === d.name_en ? 'bg-accent text-white' : 'bg-secondary text-text-secondary'}`}
                    >
                        {language === 'ar' ? d.name_ar : d.name_en}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="relative w-64 h-64 flex items-center justify-center">
            <svg className="absolute w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" stroke="#EAE0C8" strokeWidth="10" fill="none" />
                <circle 
                    cx="50" cy="50" r="45" 
                    stroke="#5E8C61" strokeWidth="10" fill="none"
                    strokeDasharray={2 * Math.PI * 45}
                    strokeDashoffset={(2 * Math.PI * 45) * (1 - progressPercentage / 100)}
                    transform="rotate(-90 50 50)"
                    className="transition-all duration-300"
                    strokeLinecap="round"
                />
            </svg>
            <div className="text-center">
                <p className="text-5xl font-bold text-text-primary">{count}</p>
                <p className="text-text-secondary">/ {selectedDhikr.target}</p>
            </div>
        </div>

      <div className="mt-8 flex flex-col items-center space-y-4 w-full max-w-xs">
         <button
          onClick={handleIncrement}
          className="w-48 h-48 bg-primary rounded-full text-white text-3xl font-bold shadow-lg transform active:scale-95 transition-transform duration-150 flex items-center justify-center"
        >
          {t.tasbeeh.tap}
        </button>
        <button
          onClick={handleReset}
          className="mt-4 px-6 py-2 bg-secondary text-text-secondary font-semibold rounded-full"
        >
          {t.tasbeeh.reset}
        </button>
      </div>
    </div>
  );
};

export default TasbeehCounter;