import React from 'react';
import { DUAA_CATEGORIES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const DuaaList: React.FC = () => {
  const { language, t } = useLanguage();
  return (
    <div className="p-4">
      <div className="bg-gradient-to-r from-[#D9CBB0] to-[#EFE7DD] p-4 rounded-xl mb-6 text-center shadow-md">
        <h2 className="text-2xl font-bold text-text-primary">{t.duaaList.title}</h2>
        <p className="text-text-secondary">{t.duaaList.subtitle}</p>
      </div>
      
      {DUAA_CATEGORIES.map(category => (
          <div key={category.name_en} className="mb-6">
              <h3 className="text-xl font-semibold text-text-primary mb-3 pb-1 border-b-2 border-primary">{language === 'ar' ? category.name_ar : category.name_en}</h3>
              {category.duas.map(duaa => (
                  <div key={duaa.title_en} className="bg-white p-4 rounded-lg shadow-sm border border-secondary mb-3">
                      <h4 className="font-semibold text-accent">{language === 'ar' ? duaa.title_ar : duaa.title_en}</h4>
                      <p className="font-amiri text-2xl text-end my-3 text-text-primary leading-loose">{duaa.arabic}</p>
                      <p className="text-sm text-text-secondary italic">"{duaa.translation}"</p>
                  </div>
              ))}
          </div>
      ))}
    </div>
  );
};

export default DuaaList;