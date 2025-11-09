import React, { useState, useEffect } from 'react';
import { BLOCKED_COUNTRY_CODES, checkUserLocation } from '../lib/geolocation';
import { ShieldExclamationIcon, ArrowPathIcon } from './shared/icons/Icons';

type GeolocationStatus = 'loading' | 'allowed' | 'blocked';

const GeolocationBlocker: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [status, setStatus] = useState<GeolocationStatus>('loading');
    const [country, setCountry] = useState<string | null>(null);

    useEffect(() => {
        const verifyLocation = async () => {
            try {
                const userCountry = await checkUserLocation();
                setCountry(userCountry);
                if (BLOCKED_COUNTRY_CODES.includes(userCountry)) {
                    setStatus('blocked');
                } else {
                    setStatus('allowed');
                }
            } catch (error) {
                console.error("Geolocation check failed:", error);
                // Fail-safe: ALLOW access if the check fails to prevent blocking users unnecessarily on a demo app.
                setStatus('allowed');
                setCountry('Unknown');
            }
        };

        verifyLocation();
    }, []);

    if (status === 'loading') {
        return (
            <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
                <ArrowPathIcon className="w-12 h-12 animate-spin text-indigo-500" />
                <p className="mt-4 text-lg">Verifying your location...</p>
            </div>
        );
    }

    if (status === 'blocked') {
        return (
            <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-center text-white p-4">
                <ShieldExclamationIcon className="w-20 h-20 text-red-500" />
                <h1 className="text-3xl font-bold mt-4">Access Denied</h1>
                <p className="mt-2 text-gray-300 max-w-md">
                    Due to financial regulations and data protection laws, NexusTrade AI® is not available in your region ({country || 'undetermined'}). We apologize for any inconvenience.
                </p>
            </div>
        );
    }

    return <>{children}</>;
};

export default GeolocationBlocker;