import React, { useState, useEffect } from 'react';
import { FaWifi, FaSignal, FaExclamationTriangle } from 'react-icons/fa';

const NetworkSignal = () => {

    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [effectiveType, setEffectiveType] = useState(navigator.connection?.effectiveType || 'unknown');

    const getSignalIcon = (effectiveType) => {
        switch (effectiveType) {
            case '4g':
                return <FaWifi className="text-green-500 text-2xl" />;
            case '3g':
                return <FaSignal className="text-yellow-500 text-2xl" />;
            case '2g':
                return <FaSignal className="text-orange-500 text-2xl" />;
            case 'slow-2g':
                return <FaSignal className="text-red-500 text-2xl" />;
            default:
                return <FaExclamationTriangle className="text-red-500 text-2xl" />;
        }
    };

    useEffect(() => {
        const updateConnectionStatus = () => {
            setIsOnline(navigator.onLine);
            if (navigator.connection) {
                setEffectiveType(navigator.connection.effectiveType);
            }
        };

        window.addEventListener('online', updateConnectionStatus);
        window.addEventListener('offline', updateConnectionStatus);

        if (navigator.connection) {
            navigator.connection.addEventListener('change', updateConnectionStatus);
        }

        updateConnectionStatus();

        return () => {
            window.removeEventListener('online', updateConnectionStatus);
            window.removeEventListener('offline', updateConnectionStatus);
            if (navigator.connection) {
                navigator.connection.removeEventListener('change', updateConnectionStatus);
            }
        };
    }, []);

    return (
        <div className="flex items-center justify-center">
            {isOnline ? getSignalIcon(effectiveType) : <FiWifiOff className="text-red-500 text-2xl" />}
        </div>
    );
};

export default NetworkSignal;
