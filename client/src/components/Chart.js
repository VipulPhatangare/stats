import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Chart.css';

const Chart = ({ data }) => {
  const chartData = [
    {
      name: 'Steps',
      value: data.steps,
      fill: '#4285F4'
    },
    {
      name: 'Heart Rate',
      value: data.heartRate,
      fill: '#EA4335'
    },
    {
      name: 'Sleep (hrs)',
      value: data.sleep,
      fill: '#34A853'
    },
    {
      name: 'Calories',
      value: data.calories,
      fill: '#FBBC05'
    }
  ];

  return (
    <div className="chart-container">
      <h2>Today's Activity Overview</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
