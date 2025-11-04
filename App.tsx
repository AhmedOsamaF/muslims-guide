import React, { useState, useEffect } from 'react';
import { Tab, User } from './types';
import PrayerTracker from './components/PrayerTracker';
import QuranReader from './components/QuranReader';
import HadithExplorer from './components/HadithExplorer';
import DuaaList from './components/DuaaList';
import SunnahGuide from './components/SunnahGuide';
import TasbeehCounter from './components/TasbeehCounter';
import QiblaCompass from './components/QiblaCompass';
import FastingTracker from './components/FastingTracker';
import Auth from './components/Auth';
import Header from './components/Header';
import TopNav from './components/TopNav';
import ProfileAnalytics from './components/ProfileAnalytics';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const MainApp: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Profile);
  const { language, t } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = t.header.title;
  }, [language, t]);

  useEffect(() => {
    const storedUser = localStorage.getItem('islamic-guide-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleAuthSuccess = (authedUser: User) => {
    localStorage.setItem('islamic-guide-user', JSON.stringify(authedUser));
    setUser(authedUser);
    setActiveTab(Tab.Profile);
  };

  const handleLogout = () => {
    localStorage.removeItem('islamic-guide-user');
    setUser(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Prayers:
        return <PrayerTracker />;
      case Tab.Quran:
        return <QuranReader />;
      case Tab.Hadith:
        return <HadithExplorer />;
      case Tab.Duaa:
        return <DuaaList />;
      case Tab.Sunnah:
        return <SunnahGuide />;
      case Tab.Tasbeeh:
        return <TasbeehCounter />;
      case Tab.Qibla:
        return <QiblaCompass />;
      case Tab.Fasting:
        return <FastingTracker />;
      case Tab.Profile:
      default:
        return <ProfileAnalytics />;
    }
  };

  if (!user) {
    return <Auth onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className={`${language === 'ar' ? 'font-amiri' : 'font-poppins'} bg-background min-h-screen text-text-primary`}>
      <div className="max-w-md mx-auto bg-white shadow-lg flex flex-col h-screen">
        <Header user={user} onLogout={handleLogout} />
        <TopNav activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-grow overflow-y-auto bg-background">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => (
    <LanguageProvider>
        <MainApp />
    </LanguageProvider>
);

export default App;
