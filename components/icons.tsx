import React from 'react';

const IconWrapper: React.FC<{ children: React.ReactNode, className?: string, style?: React.CSSProperties }> = ({ children, className, style }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-6 h-6 ${className}`} style={style} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        {children}
    </svg>
);

export const ProfileIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </IconWrapper>
);

export const PrayerIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
    </IconWrapper>
);

export const QuranIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </IconWrapper>
);

export const HadithIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </IconWrapper>
);

export const TasbeehIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.182-3.182m-1.5-1.5l-1.432-1.432a4.5 4.5 0 00-6.364 0l-1.432 1.432" />
    </IconWrapper>
);

export const ChevronDownIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </IconWrapper>
);

export const CheckCircleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.06-1.06l-3.25 3.25-1.5-1.5a.75.75 0 00-1.06 1.06l2 2a.75.75 0 001.06 0l3.75-3.75z" clipRule="evenodd" />
    </svg>
);

export const CompassIcon: React.FC = () => (
    <IconWrapper className="text-primary">
         <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21m-6.364-.636l1.591-1.591M20.364 5.636l-1.591 1.591M12 12l4.243 4.243" />
    </IconWrapper>
);

export const QiblaIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
    </IconWrapper>
);

export const DuaaIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </IconWrapper>
);

export const FastingIcon: React.FC = () => (
    <IconWrapper className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.59.372-3.108 1.04-4.425a9.72 9.72 0 00-8.28 9.72c0 5.385 4.365 9.75 9.75 9.75 2.833 0 5.405-1.2 7.252-3.148z" />
    </IconWrapper>
);

export const SunnahIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </IconWrapper>
);

export const LogoutIcon: React.FC = () => (
    <IconWrapper>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
    </IconWrapper>
);

export const ChartIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v16.5h16.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 16.5l3-3 3 3 3-3 3 3" />
    </IconWrapper>
);

export const KaabaIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" />
    </IconWrapper>
);

export const BookIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </IconWrapper>
);

export const DuaaHandsIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345h5.584a.563.563 0 01.328.958l-4.203 3.06a.563.563 0 00-.182.557l1.528 4.97a.563.563 0 01-.84.622l-4.203-3.06a.563.563 0 00-.65 0l-4.203 3.06a.563.563 0 01-.84-.622l1.528-4.97a.563.563 0 00-.182-.557l-4.204-3.06a.563.563 0 01.328-.958h5.584a.563.563 0 00.475-.345L11.48 3.5z" />
    </IconWrapper>
);

export const HadithScrollIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </IconWrapper>
);

export const FlameIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071 1.052A9.75 9.75 0 0110.5 12c0 5.385 4.365 9.75 9.75 9.75s9.75-4.365 9.75-9.75c0-3.309-1.64-6.23-4.098-8.125a.75.75 0 00-1.08.316l-1.84 3.901a.75.75 0 00.256 1.01l.24.16a.75.75 0 01.376.97l-1.373 4.805a.75.75 0 01-1.44-.412l1.09-3.815a.75.75 0 00-.376-.97l-.24-.16a.75.75 0 01-.256-1.01L12.963 2.286z" clipRule="evenodd" />
    </svg>
);


export const MedalIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M5.166 2.072A8.25 8.25 0 0112 2.25a8.25 8.25 0 016.834-.178l-.941-.941a.75.75 0 011.06-1.06l1.5 1.5a.75.75 0 010 1.06l-1.5 1.5a.75.75 0 11-1.06-1.06l.94-.94a6.75 6.75 0 00-5.834.146 8.23 8.23 0 01-1.5 2.383c.962.244 1.84.75 2.586 1.481a.75.75 0 01-1.06 1.061 8.23 8.23 0 01-1.5-2.383 6.75 6.75 0 00-5.834-.147l.94.94a.75.75 0 11-1.06 1.06l-1.5-1.5a.75.75 0 010-1.06l1.5-1.5a.75.75 0 011.06 1.06l-.94.94zM12 21a8.25 8.25 0 006.834-.178l-.941-.941a.75.75 0 111.06-1.06l1.5 1.5a.75.75 0 010 1.06l-1.5 1.5a.75.75 0 11-1.06-1.06l.94-.94a6.75 6.75 0 01-5.834.146 8.23 8.23 0 00-1.5 2.383c.962.244 1.84.75 2.586 1.481a.75.75 0 01-1.06 1.061 8.23 8.23 0 00-1.5-2.383 6.75 6.75 0 01-5.834-.147l.94.94a.75.75 0 11-1.06 1.06l-1.5-1.5a.75.75 0 010-1.06l1.5-1.5a.75.75 0 011.06 1.06l-.94.94A8.25 8.25 0 0012 21z" clipRule="evenodd" />
    </svg>
);

export const VersesIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 013.375 3.375M9 15l2.25 2.25L15 12" />
    </IconWrapper>
);

export const StarIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
    <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345h5.584a.563.563 0 01.328.958l-4.203 3.06a.563.563 0 00-.182.557l1.528 4.97a.563.563 0 01-.84.622l-4.203-3.06a.563.563 0 00-.65 0l-4.203 3.06a.563.563 0 01-.84-.622l1.528-4.97a.563.563 0 00-.182-.557l-4.204-3.06a.563.563 0 01.328-.958h5.584a.563.563 0 00.475-.345L11.48 3.5z" />
    </IconWrapper>
);

export const ReciterIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
     <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l9 7.5-9 7.5" />
    </IconWrapper>
);

export const CalendarIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
     <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
    </IconWrapper>
);
export const GrowingIcon: React.FC<{className?: string, style?: React.CSSProperties}> = ({className, style}) => (
     <IconWrapper className={className} style={style}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.976 5.196M21.75 3l-5.519 5.814" />
    </IconWrapper>
);

export const ChevronLeftIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </IconWrapper>
);

export const GlobeIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 0a8.25 8.25 0 0013.593 5.488 8.25 8.25 0 000-10.976A8.25 8.25 0 003.75 12z" />
    </IconWrapper>
);

export const PlayIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-6 h-6 ${className}`}>
        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
    </svg>
);

export const PauseIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-6 h-6 ${className}`}>
        <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 01.75-.75H9a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H7.5a.75.75 0 01-.75-.75V5.25zm7.5 0a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75V5.25z" clipRule="evenodd" />
    </svg>
);

export const SettingsIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-1.007 1.11-1.226l.56-1.682c.133-.396.583-.65 1.01-.65h.01c.427 0 .877.254 1.01.65l.56 1.682c.55.219 1.02.684 1.11 1.226l1.683.56c.396.133.65.583.65 1.01v.01c0 .427-.254.877-.65 1.01l-1.682.56c-.09.542-.56 1.007-1.11 1.226l-.56 1.682c-.133.396-.583.65-1.01.65h-.01c-.427 0-.877-.254-1.01-.65l-.56-1.682a2.25 2.25 0 01-1.11-1.226l-1.682-.56c-.396-.133-.65-.583-.65-1.01v-.01c0-.427.254.877.65-1.01l1.682-.56z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
    </IconWrapper>
);

export const SyncIcon: React.FC<{className?: string}> = ({className}) => (
    <IconWrapper className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.182-3.182m-3.182-3.182a8.25 8.25 0 00-11.667 0L2.985 15.356" />
    </IconWrapper>
);