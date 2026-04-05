import React from 'react';
import {
  PieChart, Pie, Cell,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { spendingData } from './data/FinancialData';

const COLORS = [
  '#00f5ff', '#ff006e', '#aaff00', '#bf5fff',
];

const tooltipStyle = {
  backgroundColor: '#0a0a1f',
  border: '1px solid rgba(0,245,255,0.25)',
  borderRadius: '10px',
  fontFamily: "'Space Mono', monospace",
  fontSize: '12px',
  color: '#00f5ff',
  boxShadow: '0 0 20px rgba(0,245,255,0.15)',
};

const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.05) return null;

  return (
    <text
      x={x} y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily="'Space Mono', monospace"
      fontSize={11}
      fill="#000"
      fontWeight="700"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const SpendingPie = () => (
  <>
    <h2 style={{ marginTop: '40px' }}>Spending Breakdown</h2>
    <p className="dash-sub">Quarterly expenses · 2025</p>
    <div className="trends-card" style={{ marginBottom: '40px' }}>
      <ResponsiveContainer width="100%" height={380}>
        <PieChart>

          <Pie
            data={spendingData}
            cx="50%"
            cy="50%"
            outerRadius={140}
            innerRadius={65}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={<CustomLabel />}
          >
            {spendingData.map((_, i) => (
              <Cell
                key={i}
                fill={COLORS[i % COLORS.length]}
                style={{ filter: `drop-shadow(0 0 6px ${COLORS[i % COLORS.length]})` }}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [`$${value.toLocaleString()}`, 'Expenses']}
            contentStyle={tooltipStyle}
            labelStyle={{ color: 'rgba(200,200,255,0.5)', marginBottom: 4, fontSize: 11 }}
          />

          <Legend
            iconType="square"
            iconSize={10}
            wrapperStyle={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px',
              color: 'rgba(200,200,255,0.5)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              paddingTop: '16px',
            }}
          />

        </PieChart>
      </ResponsiveContainer>
    </div>
  </>
);

export default SpendingPie;