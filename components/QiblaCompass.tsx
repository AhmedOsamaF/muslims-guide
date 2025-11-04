import React, { useState, useEffect } from 'react';
import { CompassIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';

const QiblaCompass: React.FC = () => {
    const [location, setLocation] = useState<{ lat: number, lon: number } | null>(null);
    const [distance, setDistance] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { language, t } = useLanguage();
    
    // In a real app, this would be calculated based on location.
    // Here we just use a fixed value for demonstration.
    const qiblaDirection = 45; 
    const kaabaCoords = { lat: 21.4225, lon: 39.8262 };

    useEffect(() => {
        if (!navigator.geolocation) {
            setError(t.qibla.errorBrowser);
            return;
        }

        const success = (position: GeolocationPosition) => {
            setLocation({
                lat: position.coords.latitude,
                lon: position.coords.longitude
            });
            setError(null);
        };

        const errorCallback = () => {
            setError(t.qibla.errorPermission);
        };

        navigator.geolocation.getCurrentPosition(success, errorCallback);
    }, [t]);

    useEffect(() => {
        if (location) {
            // Haversine formula to calculate distance
            const R = 6371; // Radius of Earth in kilometers
            const dLat = (kaabaCoords.lat - location.lat) * (Math.PI / 180);
            const dLon = (kaabaCoords.lon - location.lon) * (Math.PI / 180);
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(location.lat * (Math.PI / 180)) * Math.cos(kaabaCoords.lat * (Math.PI / 180)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const d = R * c;
            setDistance(d);
        }
    }, [location]);

    return (
        <div className="p-4 flex flex-col items-center justify-center h-full text-center">
            
            <div className="bg-gradient-to-br from-[#EFE7DD] to-[#D9CBB0] p-4 rounded-xl mb-6 w-full max-w-sm">
                <h2 className="text-2xl font-bold text-text-primary">{t.qibla.title}</h2>
                <p className="text-text-secondary mt-1">{t.qibla.subtitle}</p>
            </div>

            <div className="w-64 h-64 rounded-full bg-white shadow-xl flex items-center justify-center relative border-8 border-secondary">
                <div className="absolute w-full h-full p-2" style={{ transform: `rotate(${qiblaDirection}deg)` }}>
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-accent">
                        <path d="M50 0 L60 20 L50 15 L40 20 Z" />
                    </svg>
                </div>
                <CompassIcon />
            </div>

            <div className="mt-6 p-4 bg-white rounded-lg shadow-sm w-full max-w-sm border border-secondary">
                {error && <p className="text-red-500">{error}</p>}
                {location ? (
                    <div>
                        <p className="font-semibold text-text-primary">{t.qibla.yourLocation}</p>
                        <p className="text-sm text-text-secondary font-poppins">Lat: {location.lat.toFixed(4)}, Lon: {location.lon.toFixed(4)}</p>
                        
                        {distance !== null && (
                            <div className="mt-3">
                                <p className="font-semibold text-text-primary">{t.qibla.distanceToMakkah}</p>
                                <p className="text-lg text-accent font-bold">
                                    {Math.round(distance).toLocaleString()} {t.qibla.km}
                                </p>
                            </div>
                        )}
                        <p className="mt-2 text-xs text-gray-400">{t.qibla.demoNote}</p>

                    </div>
                ) : !error ? (
                    <p className="text-text-secondary">{t.qibla.fetching}</p>
                ) : null}
            </div>
        </div>
    );
};

export default QiblaCompass;
