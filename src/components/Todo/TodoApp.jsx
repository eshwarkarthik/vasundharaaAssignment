import { useState, useEffect } from "react"

export default function TodoApp() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  )
  const [text, setText] = useState("")
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!text.trim()) return
    setTasks([...tasks, { id: Date.now(), text, completed: false }])
    setText("")
  }

  const toggleTask = id => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = id => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const visibleTasks = tasks.filter(t =>
    filter === "active" ? !t.completed :
    filter === "completed" ? t.completed : true
  )

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Todo App</h2>

      <input
        value={text}
        onChange={e => setText(e.target.value)}
        className="border p-2 mr-2"
        placeholder="Add task"
      />
      <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>

      <div className="mt-4 space-x-2">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {visibleTasks.map(task => (
        <div key={task.id} className="flex justify-between mt-3">
          <span
            onClick={() => toggleTask(task.id)}
            className={task.completed ? "line-through" : ""}
          >
            {task.text}
          </span>
          <button onClick={() => deleteTask(task.id)} className="text-red-500">X</button>
        </div>
      ))}
    </div>
  )
}
