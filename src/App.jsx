import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const savedExpenses = localStorage.getItem('expenses')
      return savedExpenses ? JSON.parse(savedExpenses) : []
    } catch {
      return []
    }
  })

  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  function addExpense(newExpense) {
    setExpenses([...expenses, newExpense])
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  const filteredExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((expense) => expense.category === filter)

  return (
    <div className="app-container">
      <h1>Pocket Expense Tracker</h1>

      <Summary expenses={expenses} />

      <ExpenseForm onAdd={addExpense} />

      <select
  className="category-filter"
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
>
        <option value="All">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
      </select>

      <ExpenseList
        expenses={filteredExpenses}
        onDelete={deleteExpense}
      />
    </div>
  )
}

export default App
