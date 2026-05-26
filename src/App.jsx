import React, { useState, useEffect, useMemo } from 'react';
import { holdingsData, capitalGainsData } from './data/mockData';
import GainsCard from './components/GainsCard';
import HoldingsTable from './components/HoldingsTable';
import { RefreshCw, TrendingDown } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);
  const [selectedHoldings, setSelectedHoldings] = useState([]);

  // Mock API Call
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleToggleSelection = (asset) => {
    setSelectedHoldings(prev => {
      const isSelected = prev.some(h => h.coin === asset.coin && h.coinName === asset.coinName);
      if (isSelected) {
        return prev.filter(h => !(h.coin === asset.coin && h.coinName === asset.coinName));
      } else {
        return [...prev, asset];
      }
    });
  };

  const handleToggleSelectAll = () => {
    if (selectedHoldings.length === holdingsData.length) {
      setSelectedHoldings([]);
    } else {
      setSelectedHoldings([...holdingsData]);
    }
  };

  const harvestedGains = useMemo(() => {
    const initial = capitalGainsData.capitalGains;
    
    let stcg = { ...initial.stcg };
    let ltcg = { ...initial.ltcg };

    selectedHoldings.forEach(holding => {
      // STCG Update
      if (holding.stcg.gain > 0) {
        stcg.profits += holding.stcg.gain;
      } else if (holding.stcg.gain < 0) {
        stcg.losses += Math.abs(holding.stcg.gain);
      }

      // LTCG Update
      if (holding.ltcg.gain > 0) {
        ltcg.profits += holding.ltcg.gain;
      } else if (holding.ltcg.gain < 0) {
        ltcg.losses += Math.abs(holding.ltcg.gain);
      }
    });

    return { stcg, ltcg };
  }, [selectedHoldings]);

  const calculateSavings = () => {
    const initial = capitalGainsData.capitalGains;
    const initialRealised = (initial.stcg.profits - initial.stcg.losses) + (initial.ltcg.profits - initial.ltcg.losses);
    
    const current = harvestedGains;
    const currentRealised = (current.stcg.profits - current.stcg.losses) + (current.ltcg.profits - current.ltcg.losses);
    
    // Savings only if tax-realised gains reduced
    // Note: The logic in prompt says "if Pre-harvesting realised capital gains > Post-harvesting capital gains"
    return initialRealised - currentRealised;
  };

  const savings = calculateSavings();

  if (loading) {
    return (
      <div className="loader-container">
        <RefreshCw className="spinner" size={48} />
        <p>Fetching your holdings...</p>
      </div>
    );
  }

  return (
    <div className="container animate-fade-in">
      <header className="app-header">
        <div className="logo-section">
          <TrendingDown size={32} color="#2563eb" />
          <h1>Tax Loss Harvesting</h1>
        </div>
        <div className="user-info">
          <span className="badge badge-blue">KoinX Internship Assignment</span>
        </div>
      </header>

      <main>
        <div className="gains-grid">
          <GainsCard 
            title="Pre-Harvesting" 
            data={capitalGainsData.capitalGains} 
            type="pre" 
          />
          <GainsCard 
            title="After Harvesting" 
            data={harvestedGains} 
            type="after" 
            savings={savings}
          />
        </div>

        <HoldingsTable 
          holdings={holdingsData} 
          selectedHoldings={selectedHoldings}
          onToggleSelection={handleToggleSelection}
          onToggleSelectAll={handleToggleSelectAll}
        />
      </main>

      <footer className="app-footer">
        <p>© 2026 KoinX Tax Loss Harvesting Tool. Built with ❤️ for KoinX.</p>
      </footer>

    </div>
  );
}

export default App;
