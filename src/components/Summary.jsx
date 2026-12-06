function Summary({ expenses }) {
  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )

  return (
    <div className="summary">
      <h2>Total Expenses</h2>
      <h3>₦{total.toLocaleString()}</h3>
    </div>
  )
}

export default Summary