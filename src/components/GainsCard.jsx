import React from 'react';

const GainsCard = ({ title, data, type = 'pre', savings = 0 }) => {
  const isAfter = type === 'after';
  
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(val);
  };

  const calculateNet = (profits, losses) => profits - losses;
  
  const stcgNet = calculateNet(data.stcg.profits, data.stcg.losses);
  const ltcgNet = calculateNet(data.ltcg.profits, data.ltcg.losses);
  const totalRealised = stcgNet + ltcgNet;

  return (
    <div className={`card ${isAfter ? 'after-harvest-card' : 'pre-harvest-card'} glass`}>
      <h3 className="card-title">{title}</h3>
      
      <div className="gains-section">
        <div className="gain-row header">
          <span>Type</span>
          <span>Profits</span>
          <span>Losses</span>
          <span>Net Gains</span>
        </div>
        
        <div className="gain-row">
          <span className="type-label">Short Term</span>
          <span className="text-success">{formatCurrency(data.stcg.profits)}</span>
          <span className="text-danger">{formatCurrency(data.stcg.losses)}</span>
          <span className={stcgNet >= 0 ? 'text-success' : 'text-danger'}>
            {formatCurrency(stcgNet)}
          </span>
        </div>

        <div className="gain-row">
          <span className="type-label">Long Term</span>
          <span className="text-success">{formatCurrency(data.ltcg.profits)}</span>
          <span className="text-danger">{formatCurrency(data.ltcg.losses)}</span>
          <span className={ltcgNet >= 0 ? 'text-success' : 'text-danger'}>
            {formatCurrency(ltcgNet)}
          </span>
        </div>
      </div>

      <div className="realised-gains-box">
        <span className="text-secondary">Realised Capital Gains</span>
        <h2 className={totalRealised >= 0 ? 'text-success' : 'text-danger'}>
          {formatCurrency(totalRealised)}
        </h2>
      </div>

      {isAfter && savings > 0 && (
        <div className="savings-banner animate-fade-in">
          <p>You're going to save <span className="highlight">{formatCurrency(savings)}</span></p>
        </div>
      )}
    </div>
  );
};

export default GainsCard;
