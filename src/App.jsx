import './App.css'
import { useState, useEffect } from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
const startingTasks = [
  { id: 1, text: "task 1", isCompleted: true },
  { id: 2, text: "task 2", isCompleted: false },
  { id: 3, text: "task 3", isCompleted: true },
]
function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTask = localStorage.getItem("tasks")
    return savedTask ? JSON.parse(savedTask) : []
  })
  useEffect(() =>{
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks])
  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      isCompleted: false,
    }
    setTasks([...tasks, newTask])
  }
  function deleteTask(idDeleteTask) {
    setTasks(tasks.filter(task => task.id !== idDeleteTask))
  }
  function toggleTask(idIsCompleted) {
    setTasks(
      tasks.map(task =>
        task.id === idIsCompleted ? { ...task, isCompleted: !task.isCompleted } : task
      )
    )
  }
  return (
    <>
      <h1>todo react</h1>
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
      <TaskForm onAdd={addTask} />
    </>
  )
}
export default App
