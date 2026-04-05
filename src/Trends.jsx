import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyData } from './data/financialData';

const data = monthlyData;

const Trends = () => {
  return (
    <>
    <h2 style = {{ marginTop: '40px' }}>Balance Trends</h2>
    <ResponsiveContainer width="100%" height={500}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={ (v) => `$${(v / 1000).toFixed(0)}k` } />
        <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Monthly Balance']} />
        <Legend />
        <Line type="monotone" dataKey="balance" name="Balance" stroke="#8884d8" activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="income" name="Income" stroke="#52da13" activeDot={{ r: 6 }} />
        <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#e20000" activeDot={{ r: 6 }} />
      </LineChart>

    </ResponsiveContainer>
    </>
  )
}

export default Trends