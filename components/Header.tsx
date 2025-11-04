import React from 'react';
import { User } from '../types';
import { LogoutIcon, GlobeIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

interface HeaderProps {
    user: User;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
    const { language, toggleLanguage, t } = useLanguage();

    return (
        <header className="bg-white p-4 border-b border-secondary shadow-sm">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-text-primary">{t.header.title}</h1>
                    <p className="text-xs text-text-secondary">{t.header.date}</p>
                </div>
                <div className="flex items-center space-x-3">
                     <button onClick={toggleLanguage} className="text-gray-500 hover:text-accent transition-colors p-1">
                        <GlobeIcon className="w-6 h-6" />
                    </button>
                    <div className="text-end hidden sm:block">
                         <p className="text-sm font-medium text-text-primary">{user.name}</p>
                         <p className="text-xs text-text-secondary">{user.email}</p>
                    </div>
                     <button onClick={onLogout} className="text-gray-500 hover:text-accent transition-colors">
                        <LogoutIcon />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
