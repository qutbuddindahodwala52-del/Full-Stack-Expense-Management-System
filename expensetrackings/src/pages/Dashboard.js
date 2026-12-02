
import React, { useState, useMemo, useEffect } from "react";
import {
  Wallet,
  LogOut,
  TrendingUp,
  TrendingDown,
  Trash2,
  Sun,
  Moon,
  BarChart2,
  PlusCircle,
  Info,
  Pencil
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import { apiRequest } from "../api";
import { useNavigate } from "react-router-dom";

const Dashboard = ({
  user,
  theme,
  toggleTheme,
  onLogout,
  transactions = [],
  setTransactions
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    desc: "",
    date: new Date().toISOString().split("T")[0],
    type: "income"
  });

  const [editId, setEditId] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  // FETCH TRANSACTIONS
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await apiRequest(
          "/transactions/get-transaction",
          "POST",
          { userid: user._id }
        );

        if (Array.isArray(data)) {
          setTransactions(data);
        }
      } catch (err) {
        console.error("Failed to load transactions", err);
      }
    };

    if (transactions.length === 0) {
      loadData();
    }
  }, [setTransactions, user._id, transactions.length]);

  // STATS & CALCULATIONS
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let inc = 0;
    let exp = 0;

    transactions.forEach((t) => {
      const amount = Number(t.amount);

      if (t.type === "income") inc += amount;
      if (t.type === "expense") exp += amount;
    });

    return {
      totalIncome: inc,
      totalExpense: exp,
      balance: inc - exp
    };
  }, [transactions]);

  const chartData = useMemo(() => {
    const last7 = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);

      const dateStr = d.toISOString().split("T")[0];

      const dayTrans = transactions.filter((t) =>
        t.date.startsWith(dateStr)
      );

      last7.push({
        name: d.toLocaleDateString("en-US", {
          weekday: "short"
        }),
        income: dayTrans
          .filter((t) => t.type === "income")
          .reduce((sum, t) => sum + Number(t.amount), 0),
        expense: dayTrans
          .filter((t) => t.type === "expense")
          .reduce((sum, t) => sum + Number(t.amount), 0)
      });
    }

    return last7;
  }, [transactions]);

  // HANDLERS
  const handleSubmitTransaction = async () => {
    if (!formData.amount || Number(formData.amount) <= 0) {
      return alert("Please enter a valid amount.");
    }

    setSubmitLoading(true);

    try {
      if (editId) {
        await apiRequest("/transactions/edit-transaction", "POST", {
          payload: {
            ...formData,
            userid: user._id
          },
          transactionId: editId
        });

        setTransactions((prev) =>
          prev.map((t) =>
            t._id === editId ? { ...t, ...formData } : t
          )
        );

        setEditId(null);
      } else {
        await apiRequest("/transactions/add-transaction", "POST", {
          ...formData,
          userid: user._id
        });

        const newData = await apiRequest(
          "/transactions/get-transaction",
          "POST",
          { userid: user._id }
        );

        setTransactions(newData);
      }

      setFormData({
        amount: "",
        category: "",
        desc: "",
        date: new Date().toISOString().split("T")[0],
        type: "income"
      });
    } catch (err) {
      alert("Failed to save transaction.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      await apiRequest("/transactions/delete-transaction", "POST", {
        transactionId: id
      });

      setTransactions(transactions.filter((t) => t._id !== id));
    } catch (err) {
      alert("Failed to delete.");
    }
  };

  const handleEdit = (txn) => {
    setFormData({
      type: txn.type,
      amount: txn.amount,
      category: txn.category,
      desc: txn.desc || "",
      date: txn.date.split("T")[0]
    });

    setEditId(txn._id);
  };

  // RENDER
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-gradient)" }}>
      <header className="app-header">
        <div className="flex-row">
          <div
            style={{
              background: "var(--primary)",
              padding: 8,
              borderRadius: 8,
              color: "white"
            }}
          >
            <Wallet size={24} />
          </div>

          <span className="title-lg">ExpenseTracker</span>
        </div>

        <div className="flex-row" style={{ gap: "12px" }}>
          <button
            className="btn-icon"
            onClick={toggleTheme}
            title="Toggle Theme"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button
            className="btn-icon"
            onClick={() => navigate("/about")}
          >
            <Info size={20} />
          </button>

          <button
            className="btn-icon"
            onClick={() => navigate("/analytics")}
          >
            <BarChart2 size={20} />
          </button>

          <button
            className="btn-icon"
            onClick={onLogout}
            style={{ color: "#ef4444" }}
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="container">
        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card income">
            <div>
              <div className="stat-label">Total Income</div>
              <div className="stat-value">
                ₹{totalIncome.toLocaleString()}
              </div>
            </div>

            <div className="stat-icon-circle">
              <TrendingUp size={28} />
            </div>
          </div>

          <div className="stat-card expense">
            <div>
              <div className="stat-label">Total Expenses</div>
              <div className="stat-value">
                ₹{totalExpense.toLocaleString()}
              </div>
            </div>

            <div className="stat-icon-circle">
              <TrendingDown size={28} />
            </div>
          </div>

          <div className="stat-card balance">
            <div>
              <div className="stat-label">Total Balance</div>
              <div className="stat-value">
                ₹{balance.toLocaleString()}
              </div>
            </div>

            <div
              className="stat-icon-circle"
              style={{
                color: balance >= 0 ? "#10b981" : "#ef4444"
              }}
            >
              <Wallet size={28} />
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Form */}
          <div className="card">
            <div
              className="flex-row"
              style={{
                marginBottom: 20,
                paddingBottom: 10,
                borderBottom: "1px solid var(--border-color)"
              }}
            >
              <PlusCircle size={20} color="var(--primary)" />

              <span
                className="title-lg"
                style={{ fontSize: 18, marginLeft: 10 }}
              >
                {editId ? "Edit Transaction" : "New Transaction"}
              </span>
            </div>

            <div className="toggle-container">
              <button
                className={`toggle-btn ${
                  formData.type === "income" ? "active income" : ""
                }`}
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "income",
                    category: ""
                  })
                }
              >
                Income
              </button>

              <button
                className={`toggle-btn ${
                  formData.type === "expense" ? "active expense" : ""
                }`}
                onClick={() =>
                  setFormData({
                    ...formData,
                    type: "expense",
                    category: ""
                  })
                }
              >
                Expense
              </button>
            </div>

            <div className="flex-col">
              <input
                type="number"
                className="input-field"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value
                  })
                }
              />

              <select
                className="input-field"
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value
                  })
                }
              >
                <option value="">Select Category</option>

                {formData.type === "income"
                  ? ["Salary", "Freelance", "Investment", "Other"].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      )
                    )
                  : [
                      "Food",
                      "Rent",
                      "Transport",
                      "Entertainment",
                      "Medical",
                      "Other"
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
              </select>

              <input
                type="date"
                className="input-field"
                value={formData.date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value
                  })
                }
              />

              <input
                type="text"
                className="input-field"
                placeholder="Description"
                value={formData.desc}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    desc: e.target.value
                  })
                }
              />

              <button
                className="btn-primary"
                style={{ marginTop: 10 }}
                onClick={handleSubmitTransaction}
                disabled={submitLoading}
              >
                {submitLoading
                  ? "Saving..."
                  : editId
                  ? "Update"
                  : "Save"}
              </button>

              {editId && (
                <button
                  onClick={() => {
                    setEditId(null);
                    setFormData({
                      ...formData,
                      amount: "",
                      desc: ""
                    });
                  }}
                  style={{
                    background: "none",
                    color: "#64748b",
                    marginTop: 10
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>

          {/* Charts & List */}
          <div className="flex-col">
            <div className="card" style={{ height: "350px" }}>
              <div className="title-lg" style={{ marginBottom: 20 }}>
                Last 7 Days
              </div>

              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    fontSize={12}
                    stroke={theme === "dark" ? "#94a3b8" : "#64748b"}
                  />

                  <YAxis
                    fontSize={12}
                    stroke={theme === "dark" ? "#94a3b8" : "#64748b"}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card-bg)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-main)"
                    }}
                  />

                  <Bar
                    dataKey="income"
                    fill="#22c55e"
                    radius={[4, 4, 0, 0]}
                  />

                  <Bar
                    dataKey="expense"
                    fill="#ef4444"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <div className="title-lg" style={{ marginBottom: 20 }}>
                Recent Transactions
              </div>

              {transactions.length === 0 ? (
                <p style={{ color: "#94a3b8", textAlign: "center" }}>
                  No transactions yet.
                </p>
              ) : (
                transactions.slice(0, 5).map((t) => (
                  <div key={t._id} className="transaction-item">
                    <div className="flex-row">
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          background:
                            t.type === "income" ? "#dcfce7" : "#fee2e2",
                          color:
                            t.type === "income" ? "#16a34a" : "#dc2626",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        {t.type === "income" ? (
                          <TrendingUp size={20} />
                        ) : (
                          <TrendingDown size={20} />
                        )}
                      </div>

                      <div>
                        <div style={{ fontWeight: 600 }}>
                          {t.category}
                        </div>

                        <div
                          className="text-muted"
                          style={{ fontSize: 12 }}
                        >
                          {new Date(t.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="flex-row">
                      <span
                        style={{
                          fontWeight: 700,
                          color:
                            t.type === "income" ? "#16a34a" : "#dc2626"
                        }}
                      >
                        {t.type === "income" ? "+" : "-"} ₹
                        {Number(t.amount).toLocaleString()}
                      </span>

                      <button
                        className="btn-icon"
                        onClick={() => handleEdit(t)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        className="btn-icon"
                        onClick={() => handleDelete(t._id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
