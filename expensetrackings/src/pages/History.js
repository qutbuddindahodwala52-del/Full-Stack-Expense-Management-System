import React from 'react';
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";

const History = ({ transactions, onBack }) => {
  return (
    <div className="container">
      <header className="app-header">
        <div className="flex-row">
          <button onClick={onBack} className="btn-icon"><ArrowLeft size={20} /></button>
          <span className="title-md">Transaction History</span>
        </div>
      </header>
      <div className="dashboard-content" style={{ marginTop: '30px' }}>
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '20px' }}>
            <span className="title-md">All Transactions</span>
            <span className="text-muted">{transactions.length} entries</span>
          </div>
          {transactions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-secondary)' }}><p>No transactions found.</p></div>
          ) : (
            <div style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '5px' }}>
              {transactions.map((t) => (
                <div key={t._id} className="transaction-item">
                  <div className="flex-row">
                    <div style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: t.type === 'income' ? '#dcfce7' : '#fee2e2', color: t.type === 'income' ? '#16a34a' : '#dc2626' }}>{t.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}</div>
                    <div><div style={{fontWeight: 600}}>{t.category}</div><div className="text-muted" style={{ fontSize: 13 }}>{t.desc || 'No description'}</div><div className="text-muted" style={{ fontSize: 12 }}>{t.date}</div></div>
                  </div>
                  <div className="title-md"><span style={{color: t.type === 'income' ? '#16a34a' : '#dc2626'}}>{t.type === 'income' ? '+' : '-'} ₹{Number(t.amount).toLocaleString()}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default History;