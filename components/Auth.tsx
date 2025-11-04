import React, { useState } from 'react';
import { User } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface AuthProps {
    onAuthSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { t } = useLanguage();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password || (!isLogin && !name)) {
            setError(t.auth.errorFillFields);
            return;
        }
        if (password.length < 6) {
            setError(t.auth.errorPasswordLength);
            return;
        }
        setError('');
        
        const user: User = {
            name: isLogin ? 'Test User' : name,
            email: email,
        };
        onAuthSuccess(user);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-text-primary">{t.auth.mainTitle}</h1>
                <p className="text-text-secondary mt-2">{t.auth.subtitle}</p>
            </div>

            <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-lg border border-secondary">
                <h2 className="text-2xl font-bold text-center text-text-primary mb-2">{isLogin ? t.auth.welcomeTitle : t.auth.createAccountTitle}</h2>
                <p className="text-center text-text-secondary text-sm mb-6">{isLogin ? t.auth.welcomeSubtitle : t.auth.createAccountSubtitle}</p>

                {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4">{error}</p>}
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="text-sm font-medium text-text-secondary" htmlFor="name">{t.auth.nameLabel}</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full mt-1 p-3 border border-secondary rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition"
                                placeholder={t.auth.namePlaceholder}
                            />
                        </div>
                    )}
                    <div>
                        <label className="text-sm font-medium text-text-secondary" htmlFor="email">{t.auth.emailLabel}</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full mt-1 p-3 border border-secondary rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition"
                            placeholder={t.auth.emailPlaceholder}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-text-secondary" htmlFor="password">{t.auth.passwordLabel}</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full mt-1 p-3 border border-secondary rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition"
                            placeholder={t.auth.passwordPlaceholder}
                        />
                        <p className="text-xs text-gray-400 mt-1">{t.auth.passwordHint}</p>
                    </div>
                    <button type="submit" className="w-full bg-accent text-white font-semibold p-3 rounded-lg hover:bg-accent/90 transition-colors shadow-sm">
                        {isLogin ? t.auth.signInButton : t.auth.createAccountButton}
                    </button>
                </form>

                <p className="text-center text-sm text-text-secondary mt-6">
                    {isLogin ? t.auth.noAccount : t.auth.hasAccount}
                    <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="font-semibold text-accent hover:underline">
                        {isLogin ? t.auth.signUpLink : t.auth.signInLink}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default Auth;
