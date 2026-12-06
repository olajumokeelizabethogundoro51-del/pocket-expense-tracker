import ExpenseItem from './ExpenseItem'

function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="expense-list">
      <h2>My Expenses</h2>

      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  )
}

export default ExpenseList