import React from 'react';
import { SummaryCard } from '../types';
import './SummaryCards.css';

interface SummaryCardsProps {
  cards: SummaryCard[];
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ cards }) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="summary-cards">
      {cards.map((card, index) => (
        <div key={index} className="card">
          <div className="card-header">
            <span className="card-title">{card.title}</span>
            <div className={`card-icon ${card.iconClass}`}>
              {card.icon}
            </div>
          </div>
          <div className="card-value">
            {formatCurrency(card.value)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
