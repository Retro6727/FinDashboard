import React, { useState } from 'react'
import { transactions } from './data/FinancialData'

const Transactions = () => {
  const [search, setSearch] = useState('')
  const [typefilter, setTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState('latest')
  const [role, setRole] = useState('viewer') // ✅ moved inside

  const filteredData = transactions
    .filter((txn) => {
      const matchesSearch =
        txn.description.toLowerCase().includes(search.toLowerCase()) ||
        txn.category.toLowerCase().includes(search.toLowerCase())

      const matchesType =
        typefilter === 'all' || txn.type === typefilter

      return matchesSearch && matchesType
    })
    .sort((a, b) => {
      if (sortBy === 'latest') return new Date(b.date) - new Date(a.date)
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date)
      if (sortBy === 'amount-asc') return a.amount - b.amount
      if (sortBy === 'amount-desc') return b.amount - a.amount
      return 0
    })

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Transactions</h2>
      <div style={{ marginBottom: '10px' }}>
        <label>Role: </label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />

        <select
          onChange={(e) => setTypeFilter(e.target.value)}
          value={typefilter}
          style={{ padding: '8px', marginRight: '10px' }}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          onChange={(e) => setSortBy(e.target.value)}
          value={sortBy}
          style={{ padding: '8px' }}
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="amount-asc">Amount ↑</option>
          <option value="amount-desc">Amount ↓</option>
        </select>
      </div>

      {role === 'admin' && (
        <button style={{ marginBottom: '10px' }}>
          + Add Transaction
        </button>
      )}


      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((txn) => (
            <tr key={txn.id}>
              <td>{txn.date}</td>

              {/* Editable only for admin */}
              <td>
                {role === 'admin' ? (
                  <input defaultValue={txn.description} />
                ) : (
                  txn.description
                )}
              </td>

              <td
                style={{
                  color: txn.type === 'income' ? 'lightgreen' : 'red',
                }}
              >
                ₹{Math.abs(txn.amount)}
              </td>

              <td>{txn.category}</td>
              <td>{txn.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Transactions