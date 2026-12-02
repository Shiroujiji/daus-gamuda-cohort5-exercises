import { useState } from "react";

const PRIORITIES = ["High", "Medium", "Low"];
const CATEGORIES = ["Work", "Personal", "Study", "Health"];

// Returns a YYYY-MM-DD string offset from today (local time)
function dateFromToday(offsetDays) {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toLocaleDateString("en-CA");
}

function isOverdue(task) {
    // YYYY-MM-DD strings compare correctly as plain strings
    return !task.completed && task.dueDate !== "" && task.dueDate < dateFromToday(0);
}

function getPriorityColor(priority) {
    if (priority === "High") return "crimson";
    if (priority === "Medium") return "darkorange";
    return "seagreen";
}

function TaskManager() {
    const [tasks, setTasks] = useState([
        { id: 1, title: "Finish React assignment", priority: "High", category: "Study", dueDate: dateFromToday(-2), completed: false },
        { id: 2, title: "Team meeting prep", priority: "Medium", category: "Work", dueDate: dateFromToday(1), completed: false },
        { id: 3, title: "Morning jog", priority: "Low", category: "Health", dueDate: dateFromToday(0), completed: true },
    ]);
    const [nextId, setNextId] = useState(4);
    const [selectedIds, setSelectedIds] = useState([]);

    // Form state
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [dueDate, setDueDate] = useState("");

    // Filter state
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const addTask = (e) => {
        e.preventDefault();
        if (title.trim() === "") return;

        setTasks([
            ...tasks,
            { id: nextId, title: title.trim(), priority, category, dueDate, completed: false },
        ]);
        setNextId(nextId + 1);
        setTitle("");
        setDueDate("");
    };

    const toggleComplete = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const toggleSelected = (id) => {
        setSelectedIds(
            selectedIds.includes(id)
                ? selectedIds.filter((selectedId) => selectedId !== id)
                : [...selectedIds, id]
        );
    };

    const clearFilters = () => {
        setStatusFilter("All");
        setPriorityFilter("All");
        setCategoryFilter("All");
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesStatus =
            statusFilter === "All" ||
            (statusFilter === "Completed" && task.completed) ||
            (statusFilter === "Pending" && !task.completed) ||
            (statusFilter === "Overdue" && isOverdue(task));
        const matchesPriority = priorityFilter === "All" || task.priority === priorityFilter;
        const matchesCategory = categoryFilter === "All" || task.category === categoryFilter;
        return matchesStatus && matchesPriority && matchesCategory;
    });

    // Bulk actions only apply to tasks currently visible
    const visibleSelectedIds = filteredTasks
        .filter((task) => selectedIds.includes(task.id))
        .map((task) => task.id);

    const allVisibleSelected =
        filteredTasks.length > 0 && visibleSelectedIds.length === filteredTasks.length;

    const toggleSelectAll = () => {
        const visibleIds = filteredTasks.map((task) => task.id);
        if (allVisibleSelected) {
            setSelectedIds(selectedIds.filter((id) => !visibleIds.includes(id)));
        } else {
            setSelectedIds([...new Set([...selectedIds, ...visibleIds])]);
        }
    };

    const deleteSelected = () => {
        setTasks(tasks.filter((task) => !visibleSelectedIds.includes(task.id)));
        setSelectedIds(selectedIds.filter((id) => !visibleSelectedIds.includes(id)));
    };

    const filtersActive =
        statusFilter !== "All" || priorityFilter !== "All" || categoryFilter !== "All";

    // Different empty states depending on why the list is empty
    let listContent;
    if (tasks.length === 0) {
        listContent = <p>No tasks yet. Add your first task above.</p>;
    } else if (filteredTasks.length === 0) {
        listContent = (
            <div>
                <p>
                    No {statusFilter !== "All" ? statusFilter.toLowerCase() : ""} tasks
                    {priorityFilter !== "All" ? ` with ${priorityFilter} priority` : ""}
                    {categoryFilter !== "All" ? ` in ${categoryFilter}` : ""}.
                </p>
                {filtersActive && <button onClick={clearFilters}>Clear filters</button>}
            </div>
        );
    } else {
        listContent = filteredTasks.map((task) => (
            <div
                key={task.id}
                style={{
                    padding: "8px",
                    marginBottom: "6px",
                    border: isOverdue(task) ? "2px solid crimson" : "1px solid #ccc",
                    background: isOverdue(task) ? "#fff0f0" : "white",
                    opacity: task.completed ? 0.6 : 1,
                }}
            >
                <input
                    type="checkbox"
                    checked={selectedIds.includes(task.id)}
                    onChange={() => toggleSelected(task.id)}
                    title="Select"
                />{" "}
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                    title="Mark complete"
                />{" "}
                <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                    {task.title}
                </span>{" "}
                <span style={{ color: getPriorityColor(task.priority), fontWeight: "bold" }}>
                    [{task.priority}]
                </span>{" "}
                <span>({task.category})</span>
                {task.dueDate && <span> - Due: {task.dueDate}</span>}
                {isOverdue(task) && (
                    <span style={{ color: "crimson", fontWeight: "bold" }}> OVERDUE</span>
                )}
            </div>
        ));
    }

    return (
        <div style={{ padding: "16px", maxWidth: "700px" }}>
            <h2>Task Manager</h2>

            <h3>Add Task</h3>
            <form onSubmit={addTask}>
                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />{" "}
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    {PRIORITIES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                    ))}
                </select>{" "}
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>{" "}
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />{" "}
                <button type="submit">Add</button>
            </form>

            <h3>Filters</h3>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Overdue">Overdue</option>
            </select>{" "}
            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="All">All priorities</option>
                {PRIORITIES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                ))}
            </select>{" "}
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="All">All categories</option>
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                ))}
            </select>

            <h3>Tasks ({filteredTasks.length})</h3>

            {filteredTasks.length > 0 && (
                <div style={{ marginBottom: "8px" }}>
                    <label>
                        <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleSelectAll}
                        />{" "}
                        Select all
                    </label>{" "}
                    <button onClick={deleteSelected} disabled={visibleSelectedIds.length === 0}>
                        Delete selected ({visibleSelectedIds.length})
                    </button>
                </div>
            )}

            {listContent}
        </div>
    );
}

export default TaskManager;
