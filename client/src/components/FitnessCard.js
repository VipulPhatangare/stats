import React from 'react';
import './FitnessCard.css';

const FitnessCard = ({ title, value, unit, icon, color }) => {
  return (
    <div className="fitness-card" style={{ borderTopColor: color }}>
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-value">
          <span className="value">{value}</span>
          <span className="unit">{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default FitnessCard;
