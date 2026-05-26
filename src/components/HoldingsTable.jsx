import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Eye } from 'lucide-react';

const HoldingsTable = ({ holdings, selectedHoldings, onToggleSelection, onToggleSelectAll }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'coin', direction: 'asc' });
  const [showAll, setShowAll] = useState(false);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(val);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedHoldings = [...holdings].sort((a, b) => {
    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];
    
    // Handle nested objects if needed, but for now flat keys are enough
    if (typeof aValue === 'string') {
      return sortConfig.direction === 'asc' 
        ? aValue.localeCompare(bValue) 
        : bValue.localeCompare(aValue);
    }
    return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
  });

  const displayHoldings = showAll ? sortedHoldings : sortedHoldings.slice(0, 8);
  const isAllSelected = holdings.length > 0 && selectedHoldings.length === holdings.length;

  return (
    <div className="table-container glass animate-fade-in">
      <div className="table-header-actions">
        <h2>Asset Holdings</h2>
        <button className="btn btn-view-all" onClick={() => setShowAll(!showAll)}>
          <Eye size={16} />
          {showAll ? 'View Less' : 'View All'}
        </button>
      </div>

      <div className="table-wrapper">
        <table className="holdings-table">
          <thead>
            <tr>
              <th className="checkbox-col">
                <input 
                  type="checkbox" 
                  checked={isAllSelected} 
                  onChange={onToggleSelectAll}
                />
              </th>
              <th onClick={() => handleSort('coin')}>
                Asset {sortConfig.key === 'coin' && (sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
              </th>
              <th onClick={() => handleSort('averageBuyPrice')}>
                Holdings / Avg. Buy Price
              </th>
              <th onClick={() => handleSort('currentPrice')}>
                Current Price
              </th>
              <th onClick={() => handleSort('stcg.gain')}>
                Short-Term Gain
              </th>
              <th onClick={() => handleSort('ltcg.gain')}>
                Long-Term Gain
              </th>
              <th>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {displayHoldings.map((asset, index) => {
              const isSelected = selectedHoldings.some(h => h.coin === asset.coin && h.coinName === asset.coinName);
              return (
                <tr key={`${asset.coin}-${index}`} className={isSelected ? 'selected' : ''}>
                  <td>
                    <input 
                      type="checkbox" 
                      checked={isSelected}
                      onChange={() => onToggleSelection(asset)}
                    />
                  </td>
                  <td>
                    <div className="asset-info">
                      <img src={asset.logo} alt={asset.coin} className="asset-logo" />
                      <div className="asset-names">
                        <span className="coin-symbol">{asset.coin}</span>
                        <span className="coin-name">{asset.coinName}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="data-stack">
                      <span>{asset.totalHolding.toFixed(4)}</span>
                      <span className="sub-text">{formatCurrency(asset.averageBuyPrice)}</span>
                    </div>
                  </td>
                  <td>{formatCurrency(asset.currentPrice)}</td>
                  <td>
                    <div className="data-stack">
                      <span className={asset.stcg.gain >= 0 ? 'text-success' : 'text-danger'}>
                        {formatCurrency(asset.stcg.gain)}
                      </span>
                      <span className="sub-text">{asset.stcg.balance.toFixed(4)}</span>
                    </div>
                  </td>
                  <td>
                    <div className="data-stack">
                      <span className={asset.ltcg.gain >= 0 ? 'text-success' : 'text-danger'}>
                        {formatCurrency(asset.ltcg.gain)}
                      </span>
                      <span className="sub-text">{asset.ltcg.balance.toFixed(4)}</span>
                    </div>
                  </td>
                  <td>
                    <div className="amount-sell">
                      {isSelected ? asset.totalHolding.toFixed(4) : '-'}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default HoldingsTable;
