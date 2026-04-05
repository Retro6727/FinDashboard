import React from 'react';
import './App.css';
import Card from "react-bootstrap/Card";
import Trends from './Trends';
import SpendingBreakdown from './SpendingBreakdown';
import { totals } from './data/FinancialData';
import SpendingPie from './SpendingBreakdown';
import Transactions from './Transactions';


const stats = [
  {label: 'Total Balance', value: totals.balance},
  {label: 'Total Income', value: totals.income},
  {label: 'Total Expenses', value: totals.expenses},
]

const Dashboard = () => {
  return (
    <>
    <title>FinFish - Your Financial Dashboard</title>
    <div style={{ display: 'flex', gap: '5px', alignItems: 'center', margin: { marginBottom: '40%' } }}>
      <h1 style={{ color: 'rgb(108, 84, 207)' }}>Fin</h1>
      <h1 style={{ color: 'rgb(227, 60, 9)' }}>Fish</h1>
    </div>
    <h2>Dashboard</h2>
    <div className="cards-container">
      {stats.map((s, i) => (
          <Card key={i} className="custom-card" style={{ '--accent': s.accent }}>
            <Card.Header>{s.label}: </Card.Header>
            <Card.Body>
              ${s.value.toLocaleString()}
              <div className="card-body-meta">{s.meta}</div>
              <div className="card-bar">
                <div className="card-bar-fill" style={{ width: `${s.bar}%` }} />
              </div>
            </Card.Body>
          </Card>
        ))}
    </div>
    <Trends />
    <SpendingPie />
    <Transactions />
    </>
  )
}

export default Dashboard