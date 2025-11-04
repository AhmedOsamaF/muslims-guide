import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ANALYTICS_DATA, USER_DATA } from '../constants';
import { BookIcon, DuaaHandsIcon, HadithScrollIcon, FlameIcon, MedalIcon, ChartIcon, ProfileIcon, VersesIcon, KaabaIcon, StarIcon, ReciterIcon, CalendarIcon, GrowingIcon, TasbeehIcon, SyncIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

type ProfileView = 'Overview' | 'Prayer Stats' | 'Quran Progress' | 'Duaa' | 'Hadith';

const StatCard: React.FC<{ icon: React.ReactElement<any>, value: string | number, label: string, color: string }> = ({ icon, value, label, color }) => (
    <div className={`p-4 rounded-xl flex items-center space-x-4`} style={{ backgroundColor: `${color}20`}}>
        <div className="p-2 rounded-full" style={{ backgroundColor: `${color}40`}}>
            {React.cloneElement(icon, { className: 'w-6 h-6', style: { color } })}
        </div>
        <div>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
            <p className="text-sm text-text-secondary">{label}</p>
        </div>
    </div>
);

const SubNavButton: React.FC<{ label: string, active: boolean, onClick: () => void, icon: React.ReactNode }> = ({ label, active, onClick, icon }) => {
    return (
        <button onClick={onClick} className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors duration-200 ${active ? 'bg-accent text-white' : 'bg-secondary/50 text-text-primary'}`}>
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}

const PersonalRecordCard: React.FC<{icon: React.ReactElement<any>, title: string, value: string, description: string, color: string}> = ({icon, title, value, description, color}) => (
    <div className="bg-white p-4 rounded-xl border border-secondary shadow-sm">
        <div className="flex items-center space-x-3 mb-2">
             <div className="p-1.5 rounded-full" style={{ backgroundColor: `${color}20`}}>
                {React.cloneElement(icon, { className: 'w-5 h-5', style: { color } })}
            </div>
            <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">{title}</p>
        </div>
        <p className="text-lg font-bold text-text-primary">{value}</p>
        <p className="text-xs text-text-secondary mt-1">{description}</p>
    </div>
);

const ProfileAnalytics: React.FC = () => {
    const [profileView, setProfileView] = useState<ProfileView>('Overview');
    const [analyticsData, setAnalyticsData] = useState(() => {
        const storedAnalytics = localStorage.getItem('islamic-guide-analytics');
        return storedAnalytics ? JSON.parse(storedAnalytics) : ANALYTICS_DATA;
    });
    const [syncMessage, setSyncMessage] = useState<string>('');
    const { language, t } = useLanguage();

    const handleSync = () => {
        localStorage.setItem('islamic-guide-analytics', JSON.stringify(analyticsData));
        setSyncMessage(t.profile.syncSuccess);
        setTimeout(() => setSyncMessage(''), 3000);
    };

    const renderProfileContent = () => {
        const chartMargin = language === 'ar' ? { top: 5, right: 0, left: 0, bottom: 5 } : { top: 5, right: 0, left: -20, bottom: 5 };
        const yAxisOrientation = language === 'ar' ? 'right' : 'left';

        switch (profileView) {
            case 'Prayer Stats':
                return (
                    <div>
                         <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.prayerStats}</h3>
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <StatCard icon={<KaabaIcon />} value={analyticsData.prayerStats.totalCompleted} label={t.profile.totalPrayersCompleted} color="#5E8C61" />
                            <StatCard icon={<FlameIcon />} value={`${analyticsData.prayerStats.currentStreak} ${t.profile.currentStreakDesc.split(' ')[0]}`} label={t.profile.currentStreak} color="#CBB693" />
                            <StatCard icon={<MedalIcon />} value={`${analyticsData.prayerStats.longestStreak} ${t.profile.longestStreakDesc.split(' ')[0]}`} label={t.profile.longestStreak} color="#A3B18A" />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.weeklyPrayerProgress}</h3>
                         <div style={{ width: '100%', height: 200 }}>
                            <ResponsiveContainer>
                                <BarChart data={analyticsData.prayerStats.weeklyCompletion} margin={chartMargin}>
                                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis fontSize={12} tickLine={false} axisLine={false} orientation={yAxisOrientation} />
                                    <Tooltip wrapperStyle={{ fontSize: '12px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }} />
                                    <Bar dataKey="completed" fill="#5E8C61" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                );
            case 'Quran Progress':
                 return (
                    <div>
                         <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.quranProgress}</h3>
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <StatCard icon={<VersesIcon />} value={analyticsData.quranProgress.versesRead} label={t.profile.versesRead} color="#5E8C61" />
                            <StatCard icon={<BookIcon />} value={analyticsData.quranProgress.surahsCompleted} label="Surahs Completed" color="#CBB693" />
                            <StatCard icon={<ChartIcon />} value={`${(analyticsData.quranProgress.versesRead / analyticsData.quranProgress.totalVerses).toFixed(1)}`} label={t.profile.averageDailyVerses} color="#A3B18A" />
                        </div>
                         <h3 className="text-xl font-bold mb-4 text-text-primary">Reading Insights</h3>
                         <div className="space-y-4">
                            <div className="bg-white p-4 rounded-lg border border-secondary">
                                <p className="text-sm font-medium text-text-secondary">{t.profile.overallProgress}</p>
                                <div className="w-full bg-secondary rounded-full h-2.5 mt-2">
                                    <div className="bg-accent h-2.5 rounded-full" style={{ width: `${(analyticsData.quranProgress.versesRead / analyticsData.quranProgress.totalVerses) * 100}%` }}></div>
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded-lg border border-secondary flex justify-between items-center">
                                 <p className="text-sm font-medium text-text-secondary">{t.profile.favoriteReciter}</p>
                                 <p className="font-semibold text-accent">{analyticsData.quranProgress.favoriteReciter}</p>
                            </div>
                         </div>
                    </div>
                );
            case 'Duaa':
                 return (
                    <div>
                         <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.duaa}</h3>
                        <div className="grid grid-cols-2 gap-4">
                             <StatCard icon={<DuaaHandsIcon />} value={analyticsData.duaaStats.recited} label={`${t.profile.duaasRecitedOutOf} ${analyticsData.duaaStats.total})`} color="#A3B18A" />
                             <StatCard icon={<StarIcon />} value={analyticsData.duaaStats.favorite} label={t.profile.favoriteDuaas} color="#CBB693" />
                        </div>
                    </div>
                 );
            case 'Hadith':
                 return (
                    <div>
                         <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.hadith}</h3>
                        <div className="grid grid-cols-2 gap-4">
                             <StatCard icon={<HadithScrollIcon />} value={analyticsData.hadithStats.read} label={`${t.profile.hadithReadOutOf} ${analyticsData.hadithStats.total})`} color="#D9AAB7" />
                             <StatCard icon={<StarIcon />} value={analyticsData.hadithStats.favorite} label={t.profile.favoriteHadith} color="#EAE0C8" />
                        </div>
                    </div>
                );
            case 'Overview':
            default:
                return (
                    <div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <StatCard icon={<KaabaIcon />} value={analyticsData.prayerStats.totalCompleted} label={t.profile.totalPrayers} color="#5E8C61" />
                            <StatCard icon={<VersesIcon />} value={analyticsData.quranProgress.versesRead} label={t.profile.versesRead} color="#A3B18A" />
                            <StatCard icon={<DuaaHandsIcon />} value={analyticsData.duaaStats.recited} label={t.profile.duaasRecited} color="#CBB693" />
                            <StatCard icon={<HadithScrollIcon />} value={analyticsData.hadithStats.read} label={t.profile.hadithRead} color="#D9AAB7" />
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-secondary mb-6">
                            <h3 className="text-xl font-bold mb-2 text-text-primary">{t.profile.weeklyPrayerProgress}</h3>
                             <div style={{ width: '100%', height: 200 }}>
                                <ResponsiveContainer>
                                    <BarChart data={analyticsData.prayerStats.weeklyCompletion} margin={chartMargin}>
                                        <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis fontSize={12} tickLine={false} axisLine={false} orientation={yAxisOrientation}/>
                                        <Tooltip wrapperStyle={{ fontSize: '12px', background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }} />
                                        <Bar dataKey="completed" fill="#5E8C61" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="bg-white p-4 rounded-xl border border-secondary">
                                <h3 className="text-lg font-bold mb-3 text-text-primary">{t.profile.achievements}</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3 bg-yellow-50 p-3 rounded-lg">
                                        <FlameIcon className="w-6 h-6 text-yellow-500" />
                                        <div>
                                            <p className="font-semibold text-text-primary">{t.profile.currentStreak}</p>
                                            <p className="text-sm text-text-secondary">{analyticsData.prayerStats.currentStreak} {t.profile.currentStreakDesc}</p>
                                        </div>
                                    </div>
                                     <div className="flex items-center space-x-3 bg-green-50 p-3 rounded-lg">
                                        <MedalIcon className="w-6 h-6 text-green-500" />
                                        <div>
                                            <p className="font-semibold text-text-primary">{t.profile.longestStreak}</p>
                                            <p className="text-sm text-text-secondary">{analyticsData.prayerStats.longestStreak} {t.profile.longestStreakDesc}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded-xl border border-secondary">
                                <h3 className="text-lg font-bold mb-3 text-text-primary">{t.profile.recentPerformance}</h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-text-secondary">{t.profile.thisWeek}</p>
                                        <div className="w-full bg-secondary rounded-full h-2.5 mt-1">
                                            <div className="bg-accent h-2.5 rounded-full" style={{ width: `14%` }}></div>
                                        </div>
                                    </div>
                                     <div>
                                        <p className="text-sm font-medium text-text-secondary">{t.profile.thisMonth}</p>
                                        <div className="w-full bg-secondary rounded-full h-2.5 mt-1">
                                            <div className="bg-accent h-2.5 rounded-full" style={{ width: `3%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-xl font-bold mb-4 text-text-primary">{t.profile.personalRecords}</h3>
                             <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                <PersonalRecordCard icon={<BookIcon/>} title={t.profile.mostReadSurah} value={analyticsData.personalRecords.mostReadSurah} description={`1 ${t.profile.mostReadSurahDesc}`} color="#5E8C61" />
                                <PersonalRecordCard icon={<HadithScrollIcon/>} title={t.profile.mostReadHadith} value={analyticsData.personalRecords.mostReadHadith} description={t.profile.mostReadHadithDesc} color="#D9AAB7" />
                                <PersonalRecordCard icon={<TasbeehIcon/>} title={t.profile.mostCounted} value={analyticsData.personalRecords.mostCountedTasbeeh} description={`10 ${t.profile.mostCountedDesc}`} color="#A3B18A" />
                                <PersonalRecordCard icon={<ReciterIcon/>} title={t.profile.favoriteReciter} value={analyticsData.personalRecords.favoriteReciter} description={t.profile.favoriteReciterDesc} color="#6B8A9E" />
                                <PersonalRecordCard icon={<CalendarIcon/>} title={t.profile.mostActiveDay} value={analyticsData.personalRecords.mostActiveDay} description={`5 ${t.profile.mostActiveDayDesc}`} color="#CBB693" />
                                <PersonalRecordCard icon={<GrowingIcon/>} title={t.profile.keepGrowing} value="Track Progress" description={t.profile.keepGrowingDesc} color="#8884d8" />
                            </div>
                        </div>

                    </div>
                );
        }
    }


    return (
        <div className="p-4 bg-background">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-secondary mb-6">
                <div className="flex items-center">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                        <ProfileIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="ms-4 flex-grow">
                        <h2 className="text-xl font-bold text-text-primary">{t.profile.title}</h2>
                        <p className="text-sm text-text-secondary">{USER_DATA.email}</p>
                        <div className="flex items-center space-x-4 text-xs mt-1">
                            <div className="flex items-center space-x-1">
                                <FlameIcon className="w-4 h-4 text-yellow-500" />
                                <span>{analyticsData.prayerStats.currentStreak} {t.profile.dayStreak}</span>
                            </div>
                             <div className="flex items-center space-x-1">
                                <VersesIcon className="w-4 h-4 text-green-500" />
                                <span>{analyticsData.quranProgress.versesRead} {t.profile.versesRead}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={handleSync} className="p-2 rounded-full bg-secondary hover:bg-primary/50 text-accent transition-colors" aria-label={t.profile.syncAriaLabel}>
                        <SyncIcon className="w-6 h-6" />
                    </button>
                </div>

                {syncMessage && <p role="status" aria-live="polite" className="mt-4 text-sm text-center text-accent bg-accent/10 p-2 rounded-lg">{syncMessage}</p>}

                <div className="mt-4 flex space-x-2 overflow-x-auto pb-2">
                    <SubNavButton label={t.profile.overview} active={profileView === 'Overview'} onClick={() => setProfileView('Overview')} icon={<ChartIcon className="w-4 h-4" />} />
                    <SubNavButton label={t.profile.prayerStats} active={profileView === 'Prayer Stats'} onClick={() => setProfileView('Prayer Stats')} icon={<KaabaIcon className="w-4 h-4" />} />
                    <SubNavButton label={t.profile.quranProgress} active={profileView === 'Quran Progress'} onClick={() => setProfileView('Quran Progress')} icon={<BookIcon className="w-4 h-4" />} />
                    <SubNavButton label={t.profile.duaa} active={profileView === 'Duaa'} onClick={() => setProfileView('Duaa')} icon={<DuaaHandsIcon className="w-4 h-4" />} />
                    <SubNavButton label={t.profile.hadith} active={profileView === 'Hadith'} onClick={() => setProfileView('Hadith')} icon={<HadithScrollIcon className="w-4 h-4" />} />
                </div>
            </div>

            {renderProfileContent()}
        </div>
    );
};

export default ProfileAnalytics;