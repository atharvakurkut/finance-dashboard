import React from 'react';
import { Insight } from '../types';

interface InsightsProps {
  insights: Insight[];
}

const Insights: React.FC<InsightsProps> = ({ insights }) => {
  const formatValue = (value: string | number, type: 'text' | 'currency' | 'percentage'): string => {
    switch (type) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD'
        }).format(value as number);
      case 'percentage':
        return `${value}%`;
      default:
        return value.toString();
    }
  };

  return (
    <div className="insights-section">
      <h2 className="section-title">Financial Insights</h2>
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <div key={index} className="insight-card">
            <div className="insight-title">{insight.title}</div>
            <div className="insight-value">
              {formatValue(insight.value, insight.type)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
