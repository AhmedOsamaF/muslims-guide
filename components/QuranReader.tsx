import React, { useState, useRef, useEffect } from 'react';
import { Surah, SurahDetail, Ayah } from '../types';
import { ChevronLeftIcon, PlayIcon, PauseIcon, SettingsIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

const QuranReader: React.FC = () => {
    const [surahs, setSurahs] = useState<Surah[]>([]);
    const [selectedSurah, setSelectedSurah] = useState<SurahDetail | null>(null);
    const [currentlyPlayingAyah, setCurrentlyPlayingAyah] = useState<number | null>(null);
    const [isSurahPlaying, setIsSurahPlaying] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [fontSize, setFontSize] = useState(30);
    const [lineHeight, setLineHeight] = useState(2);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { t } = useLanguage();

    const currentAudioRef = useRef<HTMLAudioElement | null>(null);
    const surahQueueRef = useRef<Ayah[]>([]);
    
    useEffect(() => {
        const fetchSurahList = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch('https://api.alquran.cloud/v1/surah');
                if (!response.ok) throw new Error('Failed to fetch surah list.');
                const data = await response.json();
                setSurahs(data.data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchSurahList();

        return () => { // Cleanup on unmount
            stopAndClearAudio();
        }
    }, []);

    const stopAndClearAudio = () => {
        if (currentAudioRef.current) {
            currentAudioRef.current.pause();
            currentAudioRef.current = null;
        }
        setCurrentlyPlayingAyah(null);
        setIsSurahPlaying(false);
        surahQueueRef.current = [];
    }

    const playAudio = (ayah: Ayah) => {
        if (!ayah.audio) return;
        
        stopAndClearAudio();
        
        const audio = new Audio(ayah.audio);
        currentAudioRef.current = audio;
        
        audio.play().catch(error => {
            console.error("Error playing audio:", error);
            stopAndClearAudio();
        });

        setCurrentlyPlayingAyah(ayah.number);
        
        audio.onended = () => {
            setCurrentlyPlayingAyah(null);
            currentAudioRef.current = null;

            if (isSurahPlaying && surahQueueRef.current.length > 0) {
                const nextAyah = surahQueueRef.current.shift();
                if(nextAyah) playAudio(nextAyah);
            } else {
                 setIsSurahPlaying(false);
            }
        };
    };
    
    const handlePlayPauseAyah = (ayah: Ayah) => {
        if(currentlyPlayingAyah === ayah.number) {
            stopAndClearAudio();
        } else {
             setIsSurahPlaying(false); // Stop surah playback if individual ayah is played
             surahQueueRef.current = [];
             playAudio(ayah);
        }
    }

    const handlePlayPauseSurah = () => {
        if (isSurahPlaying) {
            stopAndClearAudio();
        } else {
            if (selectedSurah) {
                const ayahsWithAudio = selectedSurah.ayahs.filter(a => a.audio);
                if (ayahsWithAudio.length > 0) {
                    surahQueueRef.current = [...ayahsWithAudio];
                    setIsSurahPlaying(true);
                    const firstAyah = surahQueueRef.current.shift();
                    if(firstAyah) playAudio(firstAyah);
                }
            }
        }
    }

    const handleSelectSurah = async (surahNumber: number) => {
        setLoading(true);
        setError(null);
        setSelectedSurah(null);
        try {
            const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,en.sahih,ar.alafasy`);
            if (!response.ok) throw new Error(`Failed to fetch data for Surah ${surahNumber}.`);
            
            const result = await response.json();
            const surahData = result.data[0];
            const translationData = result.data[1].ayahs;
            const audioData = result.data[2].ayahs;

            const ayahs: Ayah[] = surahData.ayahs.map((ayah: any, index: number) => ({
                number: ayah.numberInSurah,
                text: ayah.text,
                translation: translationData[index].text,
                audio: audioData[index].audio,
            }));

            const surahDetail: SurahDetail = {
                number: surahData.number,
                name: surahData.name,
                englishName: surahData.englishName,
                revelationType: surahData.revelationType,
                numberOfAyahs: surahData.numberOfAyahs,
                ayahs: ayahs
            };

            setSelectedSurah(surahDetail);

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (selectedSurah) {
        return (
            <div className="p-4">
                <button 
                    onClick={() => {
                        stopAndClearAudio();
                        setSelectedSurah(null);
                    }}
                    className="flex items-center space-x-2 text-accent font-semibold mb-4"
                >
                    <ChevronLeftIcon className="w-5 h-5 rtl:rotate-180" />
                    <span>{t.quranReader.back}</span>
                </button>
                 <div className="bg-gradient-to-r from-[#D9CBB0] to-[#EFE7DD] p-4 rounded-xl mb-6 shadow-md relative">
                    <div className="text-center">
                        <h2 className="font-amiri text-4xl font-bold text-text-primary">{selectedSurah.name}</h2>
                        <h3 className="text-2xl font-bold text-text-primary">{selectedSurah.englishName}</h3>
                        <p className="text-text-secondary uppercase text-sm mt-1">{selectedSurah.revelationType} - {selectedSurah.numberOfAyahs} {t.quranReader.ayahs}</p>
                        <button onClick={handlePlayPauseSurah} className="mt-4 px-4 py-2 bg-accent text-white rounded-full flex items-center justify-center mx-auto space-x-2">
                            {isSurahPlaying ? <PauseIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                            <span>{isSurahPlaying ? t.quranReader.pauseSurah : t.quranReader.playSurah}</span>
                        </button>
                    </div>
                     <button onClick={() => setShowSettings(!showSettings)} className="absolute top-2 right-2 rtl:right-auto rtl:left-2 text-gray-500 hover:text-accent transition-colors p-2 rounded-full bg-white/50">
                        <SettingsIcon className="w-5 h-5" />
                    </button>
                </div>
                
                {showSettings && (
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-secondary mb-4 transition-all duration-300">
                        <h4 className="text-lg font-bold mb-4 text-center text-text-primary">{t.quranReader.displaySettings}</h4>
                        <div className="flex justify-between items-center mb-3">
                            <label className="font-semibold text-text-primary">{t.quranReader.fontSize}</label>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => setFontSize(s => Math.max(16, s - 2))} className="w-8 h-8 rounded-full bg-secondary text-lg font-bold text-text-primary">-</button>
                                <span className="w-12 text-center font-mono text-sm">{fontSize}px</span>
                                <button onClick={() => setFontSize(s => Math.min(64, s + 2))} className="w-8 h-8 rounded-full bg-secondary text-lg font-bold text-text-primary">+</button>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <label className="font-semibold text-text-primary">{t.quranReader.lineSpacing}</label>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => setLineHeight(s => Math.max(1.5, s - 0.25))} className="w-8 h-8 rounded-full bg-secondary text-lg font-bold text-text-primary">-</button>
                                <span className="w-12 text-center font-mono text-sm">{lineHeight.toFixed(2)}</span>
                                <button onClick={() => setLineHeight(s => Math.min(3, s + 0.25))} className="w-8 h-8 rounded-full bg-secondary text-lg font-bold text-text-primary">+</button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="space-y-4">
                    {selectedSurah.ayahs.map(ayah => (
                        <div key={ayah.number} className={`p-4 rounded-lg shadow-sm border transition-colors duration-300 ${currentlyPlayingAyah === ayah.number ? 'bg-secondary border-primary' : 'bg-white border-secondary'}`}>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-bold text-accent bg-secondary px-2 py-1 rounded-full">{selectedSurah.number}:{ayah.number}</span>
                                {ayah.audio && (
                                     <button onClick={() => handlePlayPauseAyah(ayah)} className="text-primary hover:text-accent">
                                        {currentlyPlayingAyah === ayah.number ? <PauseIcon className="w-6 h-6"/> : <PlayIcon className="w-6 h-6"/>}
                                    </button>
                                )}
                            </div>
                            <p 
                                className="font-amiri text-end my-4 text-text-primary"
                                style={{ fontSize: `${fontSize}px`, lineHeight: `${lineHeight}`}}
                            >
                                {ayah.text}
                            </p>
                            <p className="text-sm text-text-secondary italic text-start">"{ayah.translation}"</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    
    if (loading && surahs.length === 0) {
        return <div className="p-4 text-center text-text-secondary">Loading Quran...</div>;
    }
    
    if (error) {
        return <div className="p-4 text-center text-red-500">Error: {error}</div>;
    }

    const quranCompleted = 1; // Mock percentage

    return (
        <div className="p-4">
            <div className="bg-gradient-to-r from-[#D9CBB0] to-[#EFE7DD] p-4 rounded-xl mb-6 text-center shadow-md">
                <h2 className="text-2xl font-bold text-text-primary">{t.quranReader.title}</h2>
                <p className="text-text-secondary">{t.quranReader.subtitle}</p>
                 <div className="mt-4">
                    <div className="w-full bg-secondary rounded-full h-2.5">
                        <div className="bg-accent h-2.5 rounded-full" style={{ width: `${quranCompleted}%` }}></div>
                    </div>
                    <p className="text-sm text-accent font-semibold mt-2">{quranCompleted}% {t.quranReader.read}</p>
                </div>
            </div>
            
             {loading && selectedSurah && <div className="text-center p-4">Loading Surah...</div>}

            {surahs.map(surah => (
                <button 
                    key={surah.number} 
                    onClick={() => handleSelectSurah(surah.number)}
                    className="w-full flex items-center justify-between p-4 bg-white rounded-lg shadow-sm mb-3 border border-secondary text-start hover:border-primary transition-colors"
                >
                    <div className="flex items-center">
                        <div className="w-10 h-10 bg-secondary text-accent rounded-md flex items-center justify-center font-bold text-sm">
                            {surah.number}
                        </div>
                        <div className="ms-4">
                            <p className="font-semibold text-text-primary">{surah.englishName}</p>
                            <p className="text-xs text-text-secondary uppercase">{surah.revelationType} - {surah.numberOfAyahs} {t.quranReader.ayahs.toUpperCase()}</p>
                        </div>
                    </div>
                    <p className="font-amiri text-2xl text-primary">{surah.name}</p>
                </button>
            ))}
        </div>
    );
};

export default QuranReader;
