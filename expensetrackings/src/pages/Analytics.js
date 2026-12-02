
import React from "react";
import { ArrowLeft, PieChart as PieIcon } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useNavigate } from "react-router-dom";

const Analytics = ({ transactions }) => {
  const navigate = useNavigate();

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16"];

  const processData = (type) => {
    const filtered = transactions.filter(t => t.type === type);

    if (filtered.length === 0) return [];

    const categoryTotals = {};

    filtered.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
    });

    return Object.entries(categoryTotals)
      .map(([cat, value], index) => ({
        name: cat,
        value: Math.round(value * 100) / 100,
        color: COLORS[index % COLORS.length]
      }))
      .sort((a, b) => b.value - a.value);
  };

  const expenseData = processData("expense");
  const incomeData = processData("income");

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          padding: '12px',
          boxShadow: 'var(--shadow-card)'
        }}>
          <p style={{ color: payload[0].payload.color, fontWeight: '600' }}>
            {payload[0].name}: ₹{payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="container">
      <header className="app-header">
        <div className="flex-row">
          <button onClick={() => navigate('/')} className="btn-icon">
            <ArrowLeft size={20} />
          </button>
          <span className="title-md">Analytics & Reports</span>
        </div>
      </header>

      <div className="dashboard-content" style={{ marginTop: '30px' }}>
        <div className="stats-grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px'
        }}>

          <div className="card">
            <div className="flex-row" style={{ marginBottom: 20 }}>
              <PieIcon size={20} className="text-muted" />
              <span className="title-md">Income Breakdown</span>
            </div>

            {incomeData.length > 0 ? (
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={incomeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {incomeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div style={{
                height: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)'
              }}>
                No income data available
              </div>
            )}
          </div>

          <div className="card">
            <div className="flex-row" style={{ marginBottom: 20 }}>
              <PieIcon size={20} className="text-muted" />
              <span className="title-md">Expense Breakdown</span>
            </div>

            {expenseData.length > 0 ? (
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={expenseData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {expenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div style={{
                height: 300,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)'
              }}>
                No expense data available
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Analytics;
