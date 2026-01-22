import { useState } from "react";
import "./App.css";

function App() {
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Food");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expenseList, setExpenseList] = useState([]);

  function handleAddExpense() {
    if (expenseTitle && expenseAmount) {
      setExpenseList([
        ...expenseList,
        {
          id: Date.now(),
          title: expenseTitle,
          amount: Number(expenseAmount),
          category: expenseCategory
        }
      ]);
      setExpenseTitle("");
      setExpenseAmount("");
      setExpenseCategory("Food");
    }
  }

  function handleDeleteExpense(id) {
    setExpenseList(expenseList.filter(exp => exp.id !== id));
  }

  const filteredExpenses =
    selectedCategory === "All"
      ? expenseList
      : expenseList.filter(exp => exp.category === selectedCategory);

  const totalAmount =
    filteredExpenses.length === 0
      ? 0
      : filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="App">
      <h1>Expense Tracker</h1>

      <div className="expense-row">
        <input
          type="text"
          placeholder="Expense Title"
          value={expenseTitle}
          onChange={e => setExpenseTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={e => setExpenseAmount(e.target.value)}
        />

        <select
          value={expenseCategory}
          onChange={e => setExpenseCategory(e.target.value)}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Fuel</option>
          <option>College</option>
        </select>

        <button onClick={handleAddExpense}>Add Expense</button>
      </div>

      <hr />

      <div className="filter-center">
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          <option>All</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Fuel</option>
          <option>College</option>
        </select>
      </div>

      {filteredExpenses.length === 0 && <p>No expenses found</p>}

      <ul>
        {filteredExpenses.map(exp => (
          <li key={exp.id}>
            <span>
              {exp.title} — ₹{exp.amount} ({exp.category})
            </span>
            <button onClick={() => handleDeleteExpense(exp.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3>Total Amount: ₹{totalAmount}</h3>
    </div>
  );
}

export default App;
