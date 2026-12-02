import { useState } from "react";

const CATEGORIES = ["Food", "Transport", "Bills", "Entertainment", "Other"];

function PersonalExpenseTracker() {
    const [expenses, setExpenses] = useState([]);
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [filter, setFilter] = useState("All");
    const [nextId, setNextId] = useState(1);

    const addExpense = (e) => {
        e.preventDefault();

        const parsedAmount = parseFloat(amount);
        if (description.trim() === "" || isNaN(parsedAmount) || parsedAmount <= 0) {
            return;
        }

        const newExpense = {
            id: nextId,
            description: description.trim(),
            amount: parsedAmount,
            category: category,
        };

        setExpenses([...expenses, newExpense]);
        setNextId(nextId + 1);
        setDescription("");
        setAmount("");
        setCategory(CATEGORIES[0]);
    };

    const deleteExpense = (id) => {
        setExpenses(expenses.filter((expense) => expense.id !== id));
    };

    const filteredExpenses =
        filter === "All"
            ? expenses
            : expenses.filter((expense) => expense.category === filter);

    const totalExpenses = filteredExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    return (
        <div>
            <h2>Personal Expense Tracker</h2>

            <h3>Add Expense</h3>
            <form onSubmit={addExpense}>
                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
                <button type="submit">Add</button>
            </form>

            <h3>Filter by Category</h3>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="All">All</option>
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}
            </select>

            <h3>Expenses</h3>
            {filteredExpenses.length === 0 && <p>No expenses to show.</p>}
            {filteredExpenses.map((expense) => (
                <div key={expense.id}>
                    {expense.description} - ${expense.amount.toFixed(2)} ({expense.category})
                    <button onClick={() => deleteExpense(expense.id)}>Delete</button>
                </div>
            ))}

            <h3>
                Total{filter !== "All" ? ` (${filter})` : ""}: ${totalExpenses.toFixed(2)}
            </h3>
        </div>
    );
}

export default PersonalExpenseTracker;
