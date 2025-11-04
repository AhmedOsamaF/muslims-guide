import React, { useState } from 'react';
import { HADITH_CATEGORIES } from '../constants';
import { ChevronDownIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

const HadithExplorer: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<string | null>(HADITH_CATEGORIES[0]?.name_en || null);
  const { language, t } = useLanguage();

  const toggleCategory = (name: string) => {
    setOpenCategory(prev => (prev === name ? null : name));
  };

  return (
    <div className="p-4">
        <div className="bg-gradient-to-r from-[#EFE7DD] to-[#D9CBB0] p-4 rounded-xl mb-6 text-center shadow-md">
            <h2 className="text-2xl font-bold text-text-primary">{t.hadithExplorer.title}</h2>
            <p className="text-text-secondary">{t.hadithExplorer.subtitle}</p>
        </div>

      {HADITH_CATEGORIES.map(category => (
        <div key={category.name_en} className="mb-3 bg-white rounded-lg shadow-sm border border-secondary overflow-hidden">
          <button
            onClick={() => toggleCategory(category.name_en)}
            className="w-full flex justify-between items-center p-4 text-start"
          >
            <h3 className="font-semibold text-lg text-text-primary">{language === 'ar' ? category.name_ar : category.name_en}</h3>
            <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${openCategory === category.name_en ? 'rotate-180' : ''}`} />
          </button>
          {openCategory === category.name_en && (
            <div className="p-4 border-t border-secondary bg-background/50">
              {category.hadiths.map(hadith => (
                <div key={hadith.id} className="mb-4 last:mb-0">
                  <p className="text-text-primary italic">"{hadith.text}"</p>
                  <p className="text-end text-sm font-semibold text-accent mt-1">- {hadith.source}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default HadithExplorer;