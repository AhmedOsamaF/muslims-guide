export enum Tab {
  Prayers = 'Prayers',
  Quran = 'Quran',
  Hadith = 'Hadith',
  Duaa = 'Duaa',
  Sunnah = 'Prophet',
  Tasbeeh = 'Tasbeeh',
  Qibla = 'Qibla',
  Fasting = 'Ramadan',
  Profile = 'Profile',
}

export enum PrayerStatus {
  Pending = 'Pending',
  Done = 'Done',
  Missed = 'Missed',
  Qada = 'Qada',
}

export interface Prayer {
  name: string;
  time: string;
  status: PrayerStatus;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  revelationType: string;
  numberOfAyahs: number;
}

export interface Ayah {
  number: number;
  text: string;
  translation: string;
  audio: string; // Now a URL
}

export interface SurahDetail extends Surah {
  ayahs: Ayah[];
}


export interface Hadith {
  id: number;
  text: string;
  source: string;
}

export interface HadithCategory {
  name_en: string;
  name_ar: string;
  hadiths: Hadith[];
}

export interface Duaa {
  title_en: string;
  title_ar: string;
  arabic: string;
  translation: string;
}

export interface DuaaCategory {
    name_en: string;
    name_ar: string;
    duas: Duaa[];
}

export interface User {
    name: string;
    email: string;
}

export interface SunnahPractice {
    en: string;
    ar: string;
}

export interface DhikrOption {
    name_en: string;
    name_ar: string;
    target: number;
}