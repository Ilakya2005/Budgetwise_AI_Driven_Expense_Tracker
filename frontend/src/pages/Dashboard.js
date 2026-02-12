import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./Dashboard.css";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  BarChart, Bar, ResponsiveContainer
} from "recharts";

const Dashboard = ({ logout }) => {
  const [active, setActive] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [fullName, setFullName] = useState(localStorage.getItem("userName") || "");
  const [userEmail] = useState(localStorage.getItem("userEmail") || "");


  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const [incomeAmount, setIncomeAmount] = useState("");
  const [incomeType, setIncomeType] = useState("month-start");
  const [incomeDate, setIncomeDate] = useState("");

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const today = new Date().toISOString().split("T")[0];
  const currentYear = new Date().getFullYear();

  const userId = localStorage.getItem("userId");
  const numericUserId = Number(userId);

  const BASE_URL = "http://localhost:8080/api";

  const categories = [
    "Food", "Rent", "Travel", "Shopping",
    "Medical", "Education", "Entertainment",
    "Utilities", "Others",
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // ========================== Dark Mode ==========================
  useEffect(() => {
    const mode = localStorage.getItem("darkMode");
    if (mode) setDarkMode(mode === "true");
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode);
  };

  // ========================== Logout ==========================
  const handleLogout = useCallback(() => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    logout();
  }, [logout]);

  // ========================== Backend Fetch Functions ==========================
  const fetchUser = useCallback(async () => {
    if (isNaN(numericUserId)) return;

    try {
      const res = await axios.get(`${BASE_URL}/users/${numericUserId}`);
      setFullName(res.data.name);
      localStorage.setItem("userName", res.data.name);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  }, [numericUserId]);

  const fetchExpenses = useCallback(async () => {
    if (isNaN(numericUserId)) return;

    try {
      const res = await axios.get(`${BASE_URL}/expenses/user/${numericUserId}`);
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    }
  }, [numericUserId]);

  const fetchIncomes = useCallback(async () => {
    if (isNaN(numericUserId)) return;

    try {
      const res = await axios.get(`${BASE_URL}/income/${numericUserId}`);
      setIncomes(res.data);
    } catch (err) {
      console.error("Error fetching incomes:", err);
    }
  }, [numericUserId]);

  useEffect(() => {
    if (!userId || isNaN(numericUserId)) {
      handleLogout();
      return;
    }

    fetchUser();
    fetchExpenses();
    fetchIncomes();
  }, [userId, numericUserId, fetchUser, fetchExpenses, fetchIncomes, handleLogout]);

  // ========================== Expense Handlers ==========================
  const addExpense = async () => {
    if (!title || !amount || !date || isNaN(numericUserId)) return;

    const newExpense = { title, amount: Number(amount), category, date };

    try {
      if (editingIndex !== null) {
        const expenseId = expenses[editingIndex].id;
        const res = await axios.put(`${BASE_URL}/expenses/${expenseId}`, newExpense);
        const updated = [...expenses];
        updated[editingIndex] = res.data;
        setExpenses(updated);
        setEditingIndex(null);
      } else {
        const res = await axios.post(`${BASE_URL}/expenses/user/${numericUserId}`, newExpense);
        setExpenses([...expenses, res.data]);
      }

      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      setActive("dashboard");
    } catch (err) {
      console.error("Error adding/updating expense:", err);
    }
  };

  const editExpense = (index) => {
    const exp = expenses[index];
    setTitle(exp.title);
    setAmount(exp.amount);
    setCategory(exp.category);
    setDate(exp.date);
    setEditingIndex(index);
    setActive("edit-form");
  };

  const deleteExpense = async (index) => {
    if (isNaN(numericUserId)) return;

    try {
      const expenseId = expenses[index].id;
      await axios.delete(`${BASE_URL}/expenses/${expenseId}`);
      setExpenses(expenses.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Error deleting expense:", err);
    }
  };

  // ========================== Income Handlers ==========================
  const addIncome = async () => {
    if (!incomeAmount || isNaN(numericUserId)) return;

    if (!incomeDate) return;

let creditDate = incomeDate;


    const incomeObj = { amount: Number(incomeAmount), type: incomeType, creditDate };

    try {
      const res = await axios.post(`${BASE_URL}/income/${numericUserId}`, incomeObj);
      setIncomes([...incomes, res.data]);
      setIncomeAmount("");
      setIncomeDate("");
    } catch (err) {
      console.error("Error adding income:", err);
    }
  };

  // ========================== Calculations ==========================
  const monthlyExpenses = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
  });

  const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

  const yearlyTotal = expenses
    .filter((e) => new Date(e.date).getFullYear() === selectedYear)
    .reduce((sum, e) => sum + e.amount, 0);

  const usableIncome = incomes.reduce((sum, i) => {
    const credit = new Date(i.creditDate);
    credit.setHours(0, 0, 0, 0);

    const todayOnly = new Date();
    todayOnly.setHours(0, 0, 0, 0);

    return credit <= todayOnly ? sum + i.amount : sum;
  }, 0);

  const monthStartIncome = incomes
    .filter((i) => i.type === "month-start")
    .reduce((sum, i) => sum + i.amount, 0);

  const monthEndIncome = incomes
    .filter((i) => i.type === "month-end")
    .reduce((sum, i) => sum + i.amount, 0);

  const remainingMoney = Math.max(0, usableIncome - yearlyTotal);

  const monthlyExpenseByCategory = categories.map((cat) => {
    const total = expenses
      .filter((e) => {
        const d = new Date(e.date);
        return (
          d.getMonth() === selectedMonth &&
          d.getFullYear() === selectedYear &&
          e.category === cat
        );
      })
      .reduce((sum, e) => sum + e.amount, 0);

    return { category: cat, total };
  });

  // ========================== Render Content ==========================
  const renderContent = () => {
    switch (active) {

      case "add":
      case "edit-form":
        return (
          <div className={`content-card form-card ${darkMode ? "dark" : ""}`}>
            <h3>{active === "add" ? "Add Expense" : "Edit Expense"}</h3>

            <div className="form-row">
              <input
                placeholder="Expense Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>

              <input
                type="date"
                max={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <button onClick={addExpense}>
                {active === "add" ? "Add Expense" : "Update Expense"}
              </button>
            </div>
          </div>
        );

      case "edit":
        return (
          <div className={`content-card list-card ${darkMode ? "dark" : ""}`}>
            <h3>Edit Expenses</h3>

            {expenses.map((exp, index) => (
              <div key={index} className="expense-card">
                <div className="expense-row">
                  <input value={exp.title} readOnly />
                  <input value={exp.amount} readOnly />
                  <input value={exp.category} readOnly />
                  <input type="date" value={exp.date} readOnly />

                  <button onClick={() => editExpense(index)}>Edit</button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteExpense(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case "view":
        return (
          <div className={`content-card ${darkMode ? "dark" : ""}`}>
            <h3>Monthly & Yearly Expense View</h3>

            <div className="monthly-total-row">
              <p>
                <strong>Monthly Total ({months[selectedMonth]}):</strong> ₹{monthlyTotal}
              </p>

              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
              >
                {months.map((m, i) => (
                  <option key={i} value={i}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="monthly-total-row">
              <p>
                <strong>Yearly Total ({selectedYear}):</strong> ₹{yearlyTotal}
              </p>

              <input
                type="number"
                value={selectedYear}
                max={currentYear}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val <= currentYear && val >= 1970) setSelectedYear(val);
                }}
                className="year-input"
              />
            </div>
          </div>
        );

      default:
        return (
          <>
            <section className="summary-grid">
              <div className={`summary-card ${darkMode ? "dark" : ""}`}>
                <h4>Add Income</h4>

                <div className="profile-row income-row">
                  <select
                    value={incomeType}
                    onChange={(e) => setIncomeType(e.target.value)}
                  >
                    <option value="month-start">Month Start Income</option>
                    <option value="month-end">Month End Income</option>
                  </select>

                  <input
                    type="number"
                    placeholder="Income Amount"
                    value={incomeAmount}
                    onChange={(e) => setIncomeAmount(e.target.value)}
                  />

                  <input
                    type="date"
                    value={incomeDate}
                    onChange={(e) => setIncomeDate(e.target.value)}
                    className="full-width"
/>

                </div>

                <button className="add-income-btn" onClick={addIncome}>
                  Add Income
                </button>
              </div>

              <div className={`summary-card ${darkMode ? "dark" : ""}`}>
                <h4>Income Summary</h4>
                <input
                  className="income-box"
                  value={`Month Start Income: ₹${monthStartIncome}`}
                  readOnly
                />
                <input
                  className="income-box"
                  value={`Month End Income: ₹${monthEndIncome}`}
                  readOnly
                />
                <input
                  className="remaining-balance"
                  value={`Remaining Balance: ₹${remainingMoney}`}
                  readOnly
                />
              </div>
              
              <div className={`summary-card ${darkMode ? "dark" : ""}`}>
                <h4>Expenses Overview</h4>
                <p>
                  <strong>Monthly Total:</strong> ₹{monthlyTotal}
                </p>
                <p>
                  <strong>Yearly Total:</strong> ₹{yearlyTotal}
                </p>
              </div>

              <div className={`summary-card ${darkMode ? "dark" : ""}`}>
                <h4>Total Expenses</h4>
                <p>₹{yearlyTotal}</p>
              </div>
            </section>

            <div className={`content-card ${darkMode ? "dark" : ""}`} style={{ marginTop: "20px" }}>
              <h3>Monthly Expenses - {months[selectedMonth]} {selectedYear}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyExpenseByCategory} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#444" : "#ccc"} />
                  <XAxis dataKey="category" stroke={darkMode ? "#f5f5f5" : "#333"} />
                  <YAxis stroke={darkMode ? "#f5f5f5" : "#333"} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="total" stroke="#334ddf" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={monthlyExpenseByCategory} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#444" : "#ccc"} />
                  <XAxis dataKey="category" stroke={darkMode ? "#f5f5f5" : "#333"} />
                  <YAxis stroke={darkMode ? "#f5f5f5" : "#333"} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="total" fill="#21baed" />
                </BarChart>
              </ResponsiveContainer>
            </div>

          </>
        );
    }
  };

  return (
    <div className={`dashboard-container ${darkMode ? "dark" : ""}`}>
      <aside className="sidebar">
        <h2 className="logo">BudgetWise AI</h2>
       

        <nav className="nav-menu">
          <button onClick={() => setActive("dashboard")}>Dashboard</button>
          <button onClick={() => setActive("add")}>Add Expenses</button>
          <button onClick={() => setActive("edit")}>View Expenses</button>
          <button onClick={() => setActive("view")}>Monthly / Yearly View</button>
        </nav>

        <button className="dark-mode-btn" onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="dashboard-header">
  <h1>Hello, {fullName || userId} 👋</h1>
  <p>{userEmail}</p>
  <p>Manage your finances intelligently</p>
</header>


        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
