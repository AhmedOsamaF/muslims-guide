import React, { useState } from 'react';
import { CheckCircleIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { SUNNAH_PRACTICES_DATA } from '../constants';

const SunnahGuide: React.FC = () => {
    const [practiced, setPracticed] = useState<Set<string>>(new Set());
    const { language, t } = useLanguage();

    const togglePracticed = (practiceKey: string) => {
        setPracticed(prev => {
            const newSet = new Set(prev);
            if (newSet.has(practiceKey)) {
                newSet.delete(practiceKey);
            } else {
                newSet.add(practiceKey);
            }
            return newSet;
        });
    }

  return (
    <div className="p-4">
      <div className="bg-gradient-to-r from-[#EFE7DD] to-[#D9CBB0] p-4 rounded-xl mb-6 text-center shadow-md">
        <h2 className="text-2xl font-bold text-text-primary">{t.sunnahGuide.title}</h2>
        <p className="text-text-secondary">{t.sunnahGuide.subtitle}</p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-secondary">
          <h3 className="font-semibold text-lg text-text-primary mb-3">{t.sunnahGuide.dailyPractices}</h3>
          <ul>
              {SUNNAH_PRACTICES_DATA.map(practice => (
                  <li key={practice.en} className="flex items-center justify-between py-3 border-b border-secondary/50 last:border-b-0">
                      <span className={`${practiced.has(practice.en) ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                        {language === 'ar' ? practice.ar : practice.en}
                      </span>
                      <button onClick={() => togglePracticed(practice.en)} className={`${practiced.has(practice.en) ? 'text-accent' : 'text-gray-300'}`}>
                          <CheckCircleIcon />
                      </button>
                  </li>
              ))}
          </ul>
      </div>
    </div>
  );
};

export default SunnahGuide;