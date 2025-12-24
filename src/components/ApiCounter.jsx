import React, { useEffect, useState } from 'react';
import { getCounters } from '../utils/api';

export default function ApiCounter({ type, label }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const counters = getCounters();
            setCount(counters[type]);
        }, 100);

        return () => clearInterval(interval);
    }, [type]);

    return (
        <div className={`api-counter ${type}`}>
            <div className="counter-label">{label}</div>
            <div className="counter-value">{count}</div>
            <div className="counter-text">API Calls</div>
        </div>
    );
}
