import { useState } from 'react'

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0 || !category) {
      alert('Please fill in all fields correctly.')
      return
    }

    onAdd({
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category: category
    })

    setTitle('')
    setAmount('')
    setCategory('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Expense</h2>

      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select category</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Other">Other</option>
      </select>

      <button type="submit">Add Expense</button>
    </form>
  )
}

export default ExpenseForm
