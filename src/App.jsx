import React, { useState } from 'react';
import ApiCounter from './components/ApiCounter';
import WithoutQuery from './components/WithoutQuery';
import WithQuery from './components/WithQuery';
import { resetCounters } from './utils/api';

function App() {
    const [key, setKey] = useState(0);

    const handleReset = () => {
        resetCounters();
        setKey(prev => prev + 1); // Force remount
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>TanStack Query Demo</h1>
                <p className="subtitle">See the dramatic difference in API calls</p>
                <button onClick={handleReset} className="reset-button">
                    Reset Demo
                </button>
            </header>

            <div className="counters-row">
                <ApiCounter type="without" label="Without TanStack Query" />
                <ApiCounter type="with" label="With TanStack Query" />
            </div>

            <div className="comparison-container" key={key}>
                <div className="panel without-panel">
                    <div className="panel-header">
                        <h2>Traditional Approach</h2>
                        <p>useState + useEffect</p>
                    </div>
                    <div className="panel-content">
                        <WithoutQuery />
                    </div>
                    <div className="panel-footer">
                        <div className="info-badge bad">
                            Refetches on every navigation
                        </div>
                    </div>
                </div>

                <div className="divider"></div>

                <div className="panel with-panel">
                    <div className="panel-header">
                        <h2>TanStack Query</h2>
                        <p>useQuery with smart caching</p>
                    </div>
                    <div className="panel-content">
                        <WithQuery />
                    </div>
                    <div className="panel-footer">
                        <div className="info-badge good">
                            Instant navigation with cache
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
