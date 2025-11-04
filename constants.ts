import { Prayer, PrayerStatus, HadithCategory, DuaaCategory, User, SunnahPractice, DhikrOption } from './types';

export const USER_DATA: User = {
    name: "ahmedosamafawzy",
    email: "ahmedosamafawzy@yahoo.com"
};

export const PRAYERS_DATA: Prayer[] = [
  { name: 'Fajr', time: '04:30 AM', status: PrayerStatus.Pending },
  { name: 'Dhuhr', time: '01:15 PM', status: PrayerStatus.Pending },
  { name: 'Asr', time: '04:45 PM', status: PrayerStatus.Pending },
  { name: 'Maghrib', time: '07:00 PM', status: PrayerStatus.Pending },
  { name: 'Isha', time: '08:30 PM', status: PrayerStatus.Pending },
];

export const HADITH_CATEGORIES: HadithCategory[] = [
    {
        name_en: "Faith (Iman)",
        name_ar: "الإيمان",
        hadiths: [
            { id: 1, text: "The Prophet (ﷺ) said, 'Religion is very easy and whoever overburdens himself in his religion will not be able to continue in that way...'", source: "Bukhari" },
            { id: 2, text: "Actions are but by intention and every man shall have but that which he intended.", source: "Bukhari, Muslim" },
        ]
    },
    {
        name_en: "Manners (Adab)",
        name_ar: "الأدب",
        hadiths: [
            { id: 1, text: "The Prophet (ﷺ) said: 'The best among you are those who have the best manners and character.'", source: "Bukhari" },
            { id: 2, text: "A Muslim is the one from whose tongue and hands the Muslims are safe.", source: "Muslim" },
        ]
    }
];

export const DUAA_CATEGORIES: DuaaCategory[] = [
    {
        name_en: "Morning",
        name_ar: "الصباح",
        duas: [
            { title_en: "Upon Waking Up", title_ar: "عند الاستيقاظ", arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", translation: "All praise is for Allah who gave us life after having taken it from us and unto Him is the resurrection." }
        ]
    },
    {
        name_en: "Evening",
        name_ar: "المساء",
        duas: [
            { title_en: "In The Evening", title_ar: "في المساء", arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ", translation: "We have reached the evening and at this very time unto Allah belongs all sovereignty, and all praise is for Allah." }
        ]
    },
    {
        name_en: "Gratitude",
        name_ar: "الشكر",
        duas: [
            { title_en: "For Gratitude", title_ar: "للشكر", arabic: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ", translation: "O Allah, whatever blessing has been received by me or anyone of Your creation is from You alone, You have no partner. For You is all praise and unto You is all thanks."}
        ]
    }
];

export const SUNNAH_PRACTICES_DATA: SunnahPractice[] = [
  { en: "Using Miswak before prayer", ar: "استخدام السواك قبل الصلاة" },
  { en: "Smiling at others", ar: "التبسم في وجه الآخرين" },
  { en: "Visiting the sick", ar: "عيادة المريض" },
  { en: "Entering the mosque with the right foot", ar: "دخول المسجد بالقدم اليمنى" },
  { en: "Sleeping on the right side", ar: "النوم على الشق الأيمن" },
  { en: "Eating with the right hand", ar: "الأكل باليد اليمنى" },
  { en: "Saying 'Bismillah' before eating", ar: "قول 'بسم الله' قبل الأكل" },
  { en: "Reciting Ayatul Kursi after every prayer", ar: "قراءة آية الكرسي بعد كل صلاة" },
  { en: "Making Dua for others", ar: "الدعاء للآخرين" }
];

export const DHIKR_OPTIONS_DATA: DhikrOption[] = [
  { name_en: 'SubhanAllah', name_ar: 'سبحان الله', target: 33 },
  { name_en: 'Alhamdulillah', name_ar: 'الحمد لله', target: 33 },
  { name_en: 'Allahu Akbar', name_ar: 'الله أكبر', target: 33 },
  { name_en: 'La ilaha illallah', name_ar: 'لا إله إلا الله', target: 100 },
];


export const ANALYTICS_DATA = {
    prayerStats: {
        totalCompleted: 5,
        currentStreak: 1,
        longestStreak: 1,
        weeklyCompletion: [
            { name: 'Mon', completed: 0 },
            { name: 'Tue', completed: 0 },
            { name: 'Wed', completed: 0 },
            { name: 'Thu', completed: 0 },
            { name: 'Fri', completed: 0 },
            { name: 'Sat', completed: 5 },
            { name: 'Sun', completed: 0 },
        ]
    },
    quranProgress: {
        versesRead: 1,
        totalVerses: 6236,
        surahsCompleted: 0,
        totalSurahs: 114,
        favoriteReciter: "Sheikh Mishary Rashid Alafasy",
    },
    duaaStats: {
        recited: 0,
        total: 51,
        favorite: 0,
    },
    hadithStats: {
        read: 0,
        total: 45,
        favorite: 0
    },
    personalRecords: {
        mostReadSurah: "Start Reading",
        mostReadHadith: "Start Reading",
        mostCountedTasbeeh: "SubhanAllah",
        favoriteReciter: "Not Set",
        mostActiveDay: "Saturday",
    }
};