function ExpenseItem({ expense, onDelete }) {
  return (
    <div>
      <h3>{expense.title}</h3>
      <p>Amount: ₦{expense.amount}</p>
      <p>Category: {expense.category}</p>

      <button onClick={() => onDelete(expense.id)}>
        Delete
      </button>
    </div>
  )
}

export default ExpenseItem