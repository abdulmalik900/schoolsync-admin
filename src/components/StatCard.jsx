import React from 'react';
import './StatCard.css';

const StatCard = ({ title, value, icon, colorClass, loading }) => {
  return (
    <div className={`stat-card card ${colorClass}`}>
      <div className="stat-content">
        <h3 className="stat-title">{title}</h3>
        {loading ? (
          <div className="stat-skeleton"></div>
        ) : (
          <div className="stat-value">{value}</div>
        )}
      </div>
      <div className="stat-icon-wrapper">
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
