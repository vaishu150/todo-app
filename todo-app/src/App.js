import { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      { text: task, completed: false, isEditing: false }
    ]);

    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const editTask = (index, newText) => {
    const updated = [...tasks];
    updated[index].text = newText;
    setTasks(updated);
  };

  const toggleEdit = (index) => {
    const updated = [...tasks];
    updated[index].isEditing = !updated[index].isEditing;
    setTasks(updated);
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>🚀 Pro To-Do App</h1>

        {/* INPUT */}
        <div style={styles.inputBox}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            style={styles.input}
          />
          <button onClick={addTask} style={styles.addBtn}>
            Add
          </button>
        </div>

        {/* FILTERS */}
        <div style={styles.filters}>
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("active")}>Active</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
          <button onClick={clearCompleted}>Clear Completed</button>
        </div>

        {/* TASK LIST */}
        <ul style={styles.list}>
          {filteredTasks.map((t, index) => (
            <li key={index} style={styles.item}>
              
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(index)}
              />

              {t.isEditing ? (
                <input
                  value={t.text}
                  onChange={(e) => editTask(index, e.target.value)}
                  style={styles.editInput}
                />
              ) : (
                <span
                  style={{
                    ...styles.text,
                    textDecoration: t.completed ? "line-through" : "none",
                    color: t.completed ? "gray" : "black"
                  }}
                >
                  {t.text}
                </span>
              )}

              <button onClick={() => toggleEdit(index)}>
                {t.isEditing ? "Save" : "Edit"}
              </button>

              <button onClick={() => deleteTask(index)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #667eea, #764ba2)"
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    width: "420px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    textAlign: "center"
  },
  inputBox: {
    display: "flex",
    marginBottom: "15px"
  },
  input: {
    flex: 1,
    padding: "10px"
  },
  addBtn: {
    marginLeft: "10px",
    background: "green",
    color: "white",
    border: "none",
    padding: "10px"
  },
  filters: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px",
    background: "#f1f1f1",
    marginTop: "8px",
    borderRadius: "5px"
  },
  text: {
    flex: 1,
    marginLeft: "10px"
  },
  editInput: {
    flex: 1,
    marginLeft: "10px",
    padding: "5px"
  }
};

export default App;