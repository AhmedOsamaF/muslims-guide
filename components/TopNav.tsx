import React from 'react';
import { Tab } from '../types';
import { PrayerIcon, QuranIcon, HadithIcon, TasbeehIcon, ProfileIcon, DuaaIcon, SunnahIcon, QiblaIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

interface TopNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{
  tab: Tab;
  icon: React.ReactElement<any>;
  activeTab: Tab;
  onClick: (tab: Tab) => void;
}> = ({ tab, icon, activeTab, onClick }) => {
  const isActive = activeTab === tab;
  const { t } = useLanguage();
  return (
    <button
      onClick={() => onClick(tab)}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
        isActive ? 'bg-accent text-white' : 'bg-secondary/50 text-text-primary'
      }`}
    >
      {React.cloneElement(icon, { className: `w-5 h-5`})}
      <span className="text-sm font-medium">{t.tabs[tab]}</span>
    </button>
  );
};


const TopNav: React.FC<TopNavProps> = ({ activeTab, setActiveTab }) => {
  const navTabs = [
      Tab.Profile, Tab.Prayers, Tab.Quran, Tab.Duaa, Tab.Hadith, Tab.Tasbeeh, Tab.Sunnah, Tab.Qibla
  ];

  return (
    <div className="bg-white p-2 border-b border-secondary">
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {navTabs.map(tab => (
            <NavItem 
                key={tab}
                tab={tab}
                icon={getIconForTab(tab)}
                activeTab={activeTab}
                onClick={setActiveTab}
            />
        ))}
      </div>
    </div>
  );
};

const getIconForTab = (tab: Tab) => {
    switch (tab) {
        case Tab.Profile: return <ProfileIcon />;
        case Tab.Prayers: return <PrayerIcon />;
        case Tab.Quran: return <QuranIcon />;
        case Tab.Duaa: return <DuaaIcon />;
        case Tab.Hadith: return <HadithIcon />;
        case Tab.Tasbeeh: return <TasbeehIcon />;
        case Tab.Sunnah: return <SunnahIcon />;
        case Tab.Qibla: return <QiblaIcon />;
        default: return <ProfileIcon />;
    }
}

export default TopNav;
