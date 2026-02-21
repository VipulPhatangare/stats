import React, { useState, useEffect } from 'react';
import FitnessCard from './FitnessCard';
import Chart from './Chart';
import { getAllFitnessData, logout } from '../services/api';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [fitnessData, setFitnessData] = useState({
    steps: 0,
    heartRate: 0,
    sleep: 0,
    calories: 0,
    bloodOxygen: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFitnessData();
  }, []);

  const fetchFitnessData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllFitnessData();
      setFitnessData(data);
    } catch (err) {
      console.error('Error fetching fitness data:', err);
      setError('Failed to fetch fitness data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      onLogout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🏃‍♂️ Fitness Dashboard</h1>
          <div className="user-info">
            {user.picture && <img src={user.picture} alt={user.name} className="user-avatar" />}
            <span className="user-name">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchFitnessData} className="retry-btn">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading fitness data...</p>
          </div>
        ) : (
          <>
            <div className="cards-grid">
              <FitnessCard
                title="Steps"
                value={fitnessData.steps.toLocaleString()}
                unit="steps"
                icon="👟"
                color="#4285F4"
              />
              <FitnessCard
                title="Heart Rate"
                value={fitnessData.heartRate}
                unit="bpm"
                icon="❤️"
                color="#EA4335"
              />
              <FitnessCard
                title="Sleep"
                value={fitnessData.sleep}
                unit="hours"
                icon="😴"
                color="#34A853"
              />
              <FitnessCard
                title="Calories"
                value={fitnessData.calories.toLocaleString()}
                unit="kcal"
                icon="🔥"
                color="#FBBC05"
              />
              <FitnessCard
                title="Blood Oxygen"
                value={fitnessData.bloodOxygen}
                unit="%"
                icon="🩸"
                color="#9C27B0"
              />
            </div>

            <div className="chart-section">
              <Chart data={fitnessData} />
            </div>

            <button onClick={fetchFitnessData} className="refresh-btn">
              🔄 Refresh Data
            </button>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
